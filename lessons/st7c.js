LESSONS.push(
{
 "id": "st-7-3",
 "track": "statistics",
 "lang": "python",
 "packages": [
  "pandas",
  "numpy",
  "scipy",
  "matplotlib"
 ],
 "loopGuard": true,
 "files": [
  "orders",
  "customers",
  "payments",
  "deliveries"
 ],
 "setup": "import pandas as pd\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy import stats\n\norders = pd.read_csv(\"orders.csv\")\ncustomers = pd.read_csv(\"customers.csv\")\npayments = pd.read_csv(\"payments.csv\")\ndeliveries = pd.read_csv(\"deliveries.csv\")\n\norders[\"order_date\"] = pd.to_datetime(orders[\"order_date\"], errors=\"coerce\")\norders[\"cancelled\"] = (orders[\"order_status\"] == \"Cancelled\").astype(int)\n\ndeliveries[\"dispatch_date\"] = pd.to_datetime(deliveries[\"dispatch_date\"], errors=\"coerce\")\ndeliveries[\"delivery_date\"] = pd.to_datetime(deliveries[\"delivery_date\"], errors=\"coerce\")\ndeliveries[\"transit_days\"] = (\n    deliveries[\"delivery_date\"] - deliveries[\"dispatch_date\"]\n).dt.days\nreal_transit = deliveries.loc[\n    deliveries[\"transit_days\"].notna() & (deliveries[\"transit_days\"] >= 0), \"transit_days\"\n].astype(float).to_numpy()\n\n# customer_history: what each real customer did BEFORE 2026 (known before any experiment starts).\nhistory = (\n    orders[orders[\"order_date\"] < \"2026-01-01\"]\n    .merge(payments[[\"order_id\", \"amount\"]], on=\"order_id\", validate=\"one_to_one\")\n    .groupby(\"customer_id\")\n    .agg(orders_before=(\"order_id\", \"count\"), spend_before=(\"amount\", \"sum\"))\n    .reset_index()\n)\ncustomer_history = customers[[\"customer_id\", \"country\"]].merge(\n    history, on=\"customer_id\", how=\"left\", validate=\"one_to_one\"\n)\ncustomer_history[[\"orders_before\", \"spend_before\"]] = customer_history[[\"orders_before\", \"spend_before\"]].fillna(0)\n\n# ---------------------------------------------------------------------------------------\n# SIMULATED pilots. TradeFlow has no experiment logs, so these two pilots are simulated from\n# TradeFlow's REAL baselines (transit times, cancellation rate, order values). Because we\n# built them, we know the true effect, which lets us check our analysis against the truth.\n# ---------------------------------------------------------------------------------------\nsim = np.random.default_rng(7000)\nbase_cancel_rate = orders[\"cancelled\"].mean()\norder_values = payments[\"amount\"].to_numpy()\n\nn_express = 600\nexpress_pilot = pd.DataFrame({\n    \"arm\": [\"standard\"] * n_express + [\"express\"] * n_express,\n    \"transit_days\": np.concatenate([\n        sim.choice(real_transit, n_express),\n        sim.choice(real_transit, n_express) - 0.5,\n    ]),\n    \"order_value\": sim.choice(order_values, 2 * n_express),\n})\n\nn_reminder = 1100\nreminder_pilot = pd.DataFrame({\n    \"arm\": [\"control\"] * n_reminder + [\"reminder\"] * n_reminder,\n    \"cancelled\": np.concatenate([\n        (sim.random(n_reminder) < base_cancel_rate).astype(int),\n        (sim.random(n_reminder) < 0.028).astype(int),\n    ]),\n    \"order_value\": sim.choice(order_values, 2 * n_reminder),\n})\n\ndef welch_p_values(a, b):\n    \"\"\"Welch's t-test for many simulated experiments at once.\n    a and b are 2-D arrays: one row per experiment, one column per customer or delivery.\"\"\"\n    n1, n2 = a.shape[1], b.shape[1]\n    v1 = a.var(axis=1, ddof=1) / n1\n    v2 = b.var(axis=1, ddof=1) / n2\n    t = (a.mean(axis=1) - b.mean(axis=1)) / np.sqrt(v1 + v2)\n    df = (v1 + v2) ** 2 / (v1 ** 2 / (n1 - 1) + v2 ** 2 / (n2 - 1))\n    return 2 * stats.t.sf(np.abs(t), df)\n\n# Real order volume: orders per day in 2025.\norders_per_day = (orders[\"order_date\"].dt.year == 2025).sum() / 365\n\nrng = np.random.default_rng(7301)\n",
 "preloaded": [
  "orders_per_day",
  "real_transit",
  "welch_p_values",
  "rng",
  "stats"
 ],
 "title": "7.3 Sample size, test duration and the peeking problem",
 "tables": [],
 "intro": "The Operations Director is delighted with the reminder pilot and wants to test more ideas. The Finance Director is more cautious: <b>“Before you start another test, tell me how many orders you need, how long it will take, and what happens if we stop early because the first results look good.”</b><br><br>These are the questions that separate a professional experiment from a hopeful one. An experiment that is too small cannot detect a real effect (Lesson 5.4's low <b>power</b>). One that is stopped at the first good-looking result produces false alarms far more often than the 5% you think you are accepting. And at a company with TradeFlow's real volume, the arithmetic can be sobering.<br><br>In this lesson you will learn to <b>size an experiment</b> for a proportion and for an average, to translate sample size into <b>days at TradeFlow's real order rate</b>, to work backwards from a deadline to the <b>smallest effect you could detect</b>, and to see with a simulation exactly how <b>peeking</b> inflates false alarms and how to protect against it. You will use the real order history (about 7.9 orders a day in 2025) and TradeFlow's real delivery times.",
 "steps": [
  {
   "type": "explain",
   "title": "Size the test before you start",
   "body": "<p>In Lesson 5.4 you learned that <b>power</b> is the chance a test detects a real effect, and that it depends on four things: the sample size, the size of the real effect, the noise in the data, and α. Experiment design turns that into a planning step: you fix α (usually 0.05), the power you want (usually 80%) and the <b>minimum detectable effect (MDE)</b> worth finding, and then solve for how many units you need.</p>\n<p>For a <b>proportion</b> (such as the cancellation rate), the number needed <b>in each arm</b> is:</p>\n<p style=\"text-align:center\"><b>n per arm = (z<sub>α</sub> + z<sub>power</sub>)² × [ p₁(1−p₁) + p₂(1−p₂) ] ÷ (p₁ − p₂)²</b></p>\n<p>Here p₁ is the current rate and p₂ the rate you hope to reach. z<sub>α</sub> is about 1.96 (for α = 0.05, two-sided) and z<sub>power</sub> is about 0.84 (for 80% power). Look at what the formula says:</p>\n<ul><li>The gap p₁ − p₂ is <b>squared</b> on the bottom. Halve the effect you want to detect and you need <b>four times</b> as many units.</li>\n<li>Rare events are expensive to study: when p is small, the top is small too, but the gap is smaller still, so you need many units.</li>\n<li>More power or a stricter α pushes the top up.</li></ul>\n<div class=\"callout watch\"><b>Decide the MDE with the business, not the statistician.</b> A test big enough to detect a 1% improvement is much bigger than one for a 20% improvement. The question to ask is: “What is the smallest improvement that would change our decision?” Anything smaller is not worth the cost of finding it.</div>"
  },
  {
   "type": "try",
   "title": "How many orders to detect a change in cancellations?",
   "body": "<p>We turn the formula into a function and ask: how many orders, and how many <i>days</i> at TradeFlow's real volume, would we need to detect cancellations falling by 50%, 30%, 20% and 10% (relative)?</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>def sample_size_proportions(p_control, p_treatment, alpha=0.05, power=0.80):</code>: A reusable function. The inputs <code>alpha</code> and <code>power</code> have <b>default values</b>, used when we do not supply them.</li><li><code>z_alpha = stats.norm.ppf(1 - alpha / 2)</code>: The normal-curve value that leaves α/2 in each tail: about 1.96.</li><li><code>z_power = stats.norm.ppf(power)</code>: The normal-curve value for the power we want: about 0.84 for 80%.</li><li><code>variance_sum = p_control * (1 - p_control) + p_treatment * (1 - p_treatment)</code>: The combined noise of the two rates.</li><li><code>return (z_alpha + z_power) ** 2 * variance_sum / (p_control - p_treatment) ** 2</code>: The formula. <code>**</code> means “to the power of”. <code>return</code> hands back the answer.</li><li><code>baseline = orders[\"cancelled\"].mean()</code>: TradeFlow's real overall cancellation rate.</li><li><code>target = baseline * (1 - relative_cut)</code>: The rate we hope to reach. A 30% relative cut multiplies the baseline by 0.70.</li><li><code>days = 2 * per_arm / orders_per_day</code>: Both arms together need twice the per-arm number. Dividing by the real number of orders per day gives the days needed.</li><li><code>np.ceil(...)</code>: Round <i>up</i> to a whole number, because you cannot enrol part of an order.</li></ol>\n<p><b>Reading the table.</b> TradeFlow gets only about 7.9 orders a day. Detecting a <b>50%</b> cut needs about 851 orders per arm: <b>216 days</b> (about 7 months). A <b>30%</b> cut needs 2,673 per arm: 678 days (nearly 2 years). A <b>20%</b> cut needs 6,355 per arm: over 4 years. And a <b>10%</b> cut needs 26,771 per arm: about <b>19 years</b>. This is a sobering and very real result: with TradeFlow's volume, <b>tests on a rare outcome like cancellations can only detect big effects</b>. (This is also why the reminder pilot in Lesson 7.2, with 1,100 orders per arm, would have needed about 9 months.)</p>",
   "code": "def sample_size_proportions(p_control, p_treatment, alpha=0.05, power=0.80):\n    \"\"\"Customers needed in EACH arm to detect a change between two rates.\"\"\"\n    z_alpha = stats.norm.ppf(1 - alpha / 2)\n    z_power = stats.norm.ppf(power)\n    variance_sum = p_control * (1 - p_control) + p_treatment * (1 - p_treatment)\n    return (z_alpha + z_power) ** 2 * variance_sum / (p_control - p_treatment) ** 2\n\nbaseline = orders[\"cancelled\"].mean()\nprint(\"Baseline cancellation rate:\", round(baseline * 100, 2), \"%\")\nprint(\"Orders per day at TradeFlow (2025):\", round(orders_per_day, 1))\nprint()\n\nrows = []\nfor relative_cut in [0.50, 0.30, 0.20, 0.10]:\n    target = baseline * (1 - relative_cut)\n    per_arm = sample_size_proportions(baseline, target)\n    days = 2 * per_arm / orders_per_day\n    rows.append((f\"{relative_cut:.0%} fewer cancellations\", target * 100, np.ceil(per_arm), np.ceil(days), days / 365))\n\ntable = pd.DataFrame(rows, columns=[\"effect to detect\", \"target rate %\", \"orders per arm\", \"days needed\", \"years needed\"])\nprint(table.round(2).to_string(index=False))\n"
  },
  {
   "id": "st-7-3-c1",
   "type": "check",
   "title": "A colleague asks for a test that can detect a 10% relative reduction in cancellations, instead of 20%. How does the required sample change?",
   "body": "<p>Use the formula: the gap in rates is squared.</p>",
   "options": [
    "It roughly halves",
    "It stays about the same",
    "It roughly quadruples, because detecting half the effect takes about four times as many orders",
    "It doubles exactly"
   ],
   "answer": 2,
   "why": [
    "Smaller effects need more data, not less.",
    "The effect size is the biggest driver of sample size.",
    "Correct. The gap is squared in the denominator, so halving the effect multiplies the sample size by about 4. The table shows it: 6,355 per arm for 20% against 26,771 for 10%.",
    "The relationship is with the square of the effect, not a simple doubling."
   ]
  },
  {
   "type": "explain",
   "title": "What to do when the test is too small",
   "body": "<p>If the sums say a test would take years, you have several honest options. Pretending a tiny test is enough is not one of them.</p>\n<ol><li><b>Aim at a bigger effect.</b> Be bold. Test a change large enough that the business would care and that a small test can detect.</li>\n<li><b>Run for longer</b> if the time is acceptable, remembering that conditions change over a long test.</li>\n<li><b>Choose a more sensitive metric.</b> Delivery time (a number) is much more sensitive than a rare yes/no such as cancellation. Numeric metrics carry more information per unit.</li>\n<li><b>Reduce noise.</b> Comparing each customer with their own past behaviour (a “before and after” measure) removes much of the customer-to-customer variation. This is called variance reduction.</li>\n<li><b>Accept more risk.</b> For reversible, low-cost changes you might use α = 0.10, or decide on the estimate and interval rather than a strict p-value cut-off.</li>\n<li><b>Do not run the test.</b> If it cannot give a clear answer, the cost may not be worth it. Decide on judgement and say so.</li></ol>\n<p>It is also useful to turn the question around: <b>given the time we have, what is the smallest effect we could detect?</b> For a numeric metric, the smallest detectable difference between averages is:</p>\n<p style=\"text-align:center\"><b>MDE = (z<sub>α</sub> + z<sub>power</sub>) × σ × √(2 ÷ n per arm)</b></p>\n<p>where σ is the standard deviation of the metric. The more units per arm, the smaller the effect you can detect.</p>"
  },
  {
   "type": "try",
   "title": "What could a 4-week or 6-month test of the express lane detect?",
   "body": "<p>For the express lane (a numeric metric), we ask: if the test runs for 4, 8, 13 or 26 weeks, what is the smallest time saving it could reliably detect?</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>def minimum_detectable_difference(sd, n_per_arm, alpha=0.05, power=0.80):</code>: A function that implements the MDE formula for averages.</li><li><code>sd = real_transit.std(ddof=1)</code>: The real standard deviation of TradeFlow's delivery times.</li><li><code>for weeks in [4, 8, 13, 26]:</code>: A loop over four test durations.</li><li><code>deliveries_total = orders_per_day * 7 * weeks</code>: Deliveries during the test: orders per day times 7 days times the number of weeks. (We assume each order becomes one delivery.)</li><li><code>per_arm = deliveries_total / 2</code>: Half the deliveries go to each arm.</li><li><code>rows.append((weeks, ..., minimum_detectable_difference(sd, per_arm)))</code>: Store the results, then turn them into a table.</li></ol>\n<p><b>Reading the table.</b> In 4 weeks the test could only detect a saving of about <b>1.1 days</b>: bigger than the 0.5-day saving the business cares about, so the test would very likely miss it. In 13 weeks (a quarter) it could detect about <b>0.6 days</b>, and in 26 weeks about <b>0.4 days</b>. So a half-day saving needs roughly a quarter to half a year of data. That is a perfectly feasible plan, and a much better use of TradeFlow's volume than a cancellation test for a small effect.</p>",
   "code": "def minimum_detectable_difference(sd, n_per_arm, alpha=0.05, power=0.80):\n    \"\"\"Smallest difference in averages that a test can reliably detect.\"\"\"\n    z_alpha = stats.norm.ppf(1 - alpha / 2)\n    z_power = stats.norm.ppf(power)\n    return (z_alpha + z_power) * sd * np.sqrt(2 / n_per_arm)\n\nsd = real_transit.std(ddof=1)\nprint(\"Standard deviation of delivery time:\", round(sd, 2), \"days\")\n\nrows = []\nfor weeks in [4, 8, 13, 26]:\n    deliveries_total = orders_per_day * 7 * weeks\n    per_arm = deliveries_total / 2\n    rows.append((weeks, round(deliveries_total), round(per_arm), minimum_detectable_difference(sd, per_arm)))\n\ntable = pd.DataFrame(rows, columns=[\"weeks\", \"deliveries\", \"per arm\", \"smallest detectable saving (days)\"])\nprint(table.round(2).to_string(index=False))\n"
  },
  {
   "id": "st-7-3-ex1",
   "type": "exercise",
   "title": "Your turn: orders needed for a 30% cut in cancellations",
   "body": "<p>Use the sample-size formula to find how many orders are needed <b>in each arm</b> to detect cancellations falling by <b>30% (relative)</b> from TradeFlow's real baseline, with α = 0.05 (two-sided) and 80% power. Calculate the baseline with <code>orders[\"cancelled\"].mean()</code> and the target as <code>baseline * 0.70</code>. Print the number per arm, rounded <b>up</b> to a whole number.</p>\n<p>Your output should be <code>2673</code>.</p>\n<p><b>Think before you type:</b> z<sub>α</sub> = <code>stats.norm.ppf(0.975)</code>, z<sub>power</sub> = <code>stats.norm.ppf(0.80)</code>. The formula is (z<sub>α</sub> + z<sub>power</sub>)² × [p₁(1−p₁) + p₂(1−p₂)] ÷ (p₁ − p₂)².</p>\n<p><b>Python connection:</b> <code>np.ceil</code> rounds up. <code>int(...)</code> makes it a plain whole number.</p>",
   "starter": "# orders, np and stats are already loaded\n\n# Write your code below\n",
   "hints": [
    "baseline = orders[\"cancelled\"].mean(); target = baseline * 0.70; variance_sum = baseline * (1 - baseline) + target * (1 - target).",
    "baseline = orders[\"cancelled\"].mean()\ntarget = baseline * 0.70\nz_alpha = stats.norm.ppf(0.975)\nz_power = stats.norm.ppf(0.80)\nvariance_sum = baseline * (1 - baseline) + target * (1 - target)\nper_arm = (z_alpha + z_power) ** 2 * variance_sum / (baseline - target) ** 2\nprint(int(np.ceil(per_arm)))\n"
   ],
   "solution": "baseline = orders[\"cancelled\"].mean()\ntarget = baseline * 0.70\nz_alpha = stats.norm.ppf(0.975)\nz_power = stats.norm.ppf(0.80)\nvariance_sum = baseline * (1 - baseline) + target * (1 - target)\nper_arm = (z_alpha + z_power) ** 2 * variance_sum / (baseline - target) ** 2\nprint(int(np.ceil(per_arm)))\n",
   "ordered": true
  },
  {
   "id": "st-7-3-ex2",
   "type": "exercise",
   "title": "Your turn: how many days is that?",
   "body": "<p>Using the same sample size, work out how many <b>days</b> the test would take at TradeFlow's real order rate. The variable <code>orders_per_day</code> (orders in 2025 divided by 365) is already loaded. Both arms together need twice the per-arm number. Print the days, rounded <b>up</b> to a whole number.</p>\n<p>Your output should be <code>678</code>.</p>\n<p><b>Think before you type:</b> that is nearly two years for a single test. This is the point of planning before you start.</p>",
   "starter": "# orders, np, stats and orders_per_day are already loaded\n\n# Write your code below\n",
   "hints": [
    "Work out per_arm as before, then days = 2 * per_arm / orders_per_day and print int(np.ceil(days)).",
    "baseline = orders[\"cancelled\"].mean()\ntarget = baseline * 0.70\nz_alpha = stats.norm.ppf(0.975)\nz_power = stats.norm.ppf(0.80)\nvariance_sum = baseline * (1 - baseline) + target * (1 - target)\nper_arm = (z_alpha + z_power) ** 2 * variance_sum / (baseline - target) ** 2\ndays = 2 * per_arm / orders_per_day\nprint(int(np.ceil(days)))\n"
   ],
   "solution": "baseline = orders[\"cancelled\"].mean()\ntarget = baseline * 0.70\nz_alpha = stats.norm.ppf(0.975)\nz_power = stats.norm.ppf(0.80)\nvariance_sum = baseline * (1 - baseline) + target * (1 - target)\nper_arm = (z_alpha + z_power) ** 2 * variance_sum / (baseline - target) ** 2\ndays = 2 * per_arm / orders_per_day\nprint(int(np.ceil(days)))\n",
   "ordered": true
  },
  {
   "id": "st-7-3-ex3",
   "type": "exercise",
   "title": "Your turn: the smallest saving a 300-per-arm test can detect",
   "body": "<p>Suppose TradeFlow can only put <b>300 deliveries per arm</b> through an express-lane test. What is the smallest difference in average delivery time that the test could reliably detect (α = 0.05 two-sided, 80% power)? Use the standard deviation of <code>real_transit</code> (the real delivery times, sample version with <code>ddof=1</code>) and the formula (z<sub>α</sub> + z<sub>power</sub>) × σ × √(2 ÷ n). Print it in days, rounded to 3 decimals.</p>\n<p>Your output should be <code>0.654</code>.</p>\n<p><b>Think before you type:</b> this is bigger than the 0.5-day saving we hope for, so a 300-per-arm test would usually miss it. It matches the power of about 58% you found for 300 per arm in Lesson 5.4.</p>",
   "starter": "# real_transit, np and stats are already loaded\n\n# Write your code below\n",
   "hints": [
    "sd = real_transit.std(ddof=1); n_per_arm = 300; z_alpha = stats.norm.ppf(0.975); z_power = stats.norm.ppf(0.80).",
    "sd = real_transit.std(ddof=1)\nn_per_arm = 300\nz_alpha = stats.norm.ppf(0.975)\nz_power = stats.norm.ppf(0.80)\nprint(round((z_alpha + z_power) * sd * np.sqrt(2 / n_per_arm), 3))\n"
   ],
   "solution": "sd = real_transit.std(ddof=1)\nn_per_arm = 300\nz_alpha = stats.norm.ppf(0.975)\nz_power = stats.norm.ppf(0.80)\nprint(round((z_alpha + z_power) * sd * np.sqrt(2 / n_per_arm), 3))\n",
   "ordered": true
  },
  {
   "type": "explain",
   "title": "The peeking problem",
   "body": "<p>Here is a habit that quietly ruins experiments. The test is running. Every morning someone opens the dashboard, sees the current p-value, and plans to stop “as soon as it is significant”. It feels harmless. It is not.</p>\n<p>A p-value is built on a promise: <i>you will look once, at a sample size fixed in advance</i>. At that single look, if nothing is going on, there is a 5% chance of a false alarm. But p-values wander up and down as data arrives, and if you give yourself many chances to catch one below 0.05, you will catch it far more than 5% of the time.</p>\n<div class=\"callout analogy\"><b>Think of rolling a die until you get a six.</b> Roll once and the chance of a six is one in six. Allow yourself ten rolls and stop the moment you get one, and the chance is over 80%. Each peek at the test is another roll of the die.</div>\n<p>The honest remedies are:</p>\n<ul><li><b>Decide the sample size in advance and look once</b> (a “fixed-horizon” test). The simplest and best option.</li>\n<li><b>Look at the dashboard for health checks, not decisions.</b> Checking that data is flowing is fine. Deciding to stop because p &lt; 0.05 is not.</li>\n<li><b>If you must look repeatedly, use a method built for it.</b> Corrected thresholds (such as dividing α by the number of looks, as in Lesson 5.4) or <b>sequential testing</b> methods are designed so that the overall false alarm rate stays at 5%.</li></ul>"
  },
  {
   "type": "try",
   "title": "Watch peeking inflate false alarms",
   "body": "<p>We simulate 2,000 A/A experiments: both arms come from the same real delivery times, so <b>there is no real effect at all</b>. For each one we calculate the p-value at 10 looks (after 100, 200, … 1,000 deliveries per arm), then count how often a peeker would have stopped and declared victory.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>group_a = rng.choice(real_transit, size=(n_experiments, 1000))</code>: A grid of delivery times: 2,000 rows (experiments) by 1,000 columns (deliveries per experiment), drawn from the real transit times. <code>group_b</code> is another grid drawn the same way.</li><li><code>welch_p_values(group_a[:, :k], group_b[:, :k])</code>: <code>group_a[:, :k]</code> keeps all rows but only the first k columns, i.e. the first k deliveries of every experiment. The helper function runs Welch's t-test on every experiment at once, giving 2,000 p-values: what each experiment would show at that moment.</li><li><code>np.array([ ... for k in looks])</code>: A <i>list comprehension</i> repeats that for every look and the results are stacked into one table: one row per look, one column per experiment.</li><li><code>one_look = (p_by_look[-1] &lt; 0.05).mean()</code>: <code>p_by_look[-1]</code> is the last row: the p-values at the final look only. The share below 0.05 is the false alarm rate for someone who looks once.</li><li><code>any_look = (p_by_look &lt; 0.05).any(axis=0).mean()</code>: For each experiment (each column), <code>.any(axis=0)</code> asks: was the p-value below 0.05 at <i>any</i> of the looks? The mean of those True/False answers is the false alarm rate for a peeker who stops at the first success.</li><li><code>bonferroni = (p_by_look &lt; 0.05 / len(looks)).any(axis=0).mean()</code>: The same, but with the stricter threshold 0.05 divided by the number of looks (10).</li><li><code>plt.plot(looks, p_by_look[:, i], ...)</code>: Plot the running p-value of the first eight experiments.</li></ol>\n<p><b>Reading the result.</b> Looking once gives a false alarm rate of about <b>5.0%</b>, exactly as promised. Peeking at 10 points and stopping at the first p &lt; 0.05 gives <b>19.1%</b>, nearly <b>four times</b> as many false alarms, even though there is nothing to find. The chart shows why: the p-values of null experiments wander, and many of them cross the red 0.05 line on the way. A corrected threshold brings the rate back down to 2.2% (this simple correction is over-cautious, which is why more refined sequential methods exist).</p>",
   "code": "n_experiments = 2000\nlooks = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000]\n\n# Every experiment is an A/A test: both groups come from the same deliveries, so there is NO real effect.\ngroup_a = rng.choice(real_transit, size=(n_experiments, 1000))\ngroup_b = rng.choice(real_transit, size=(n_experiments, 1000))\n\n# The p-value each experiment would show at each look (using the first k customers per arm).\np_by_look = np.array([welch_p_values(group_a[:, :k], group_b[:, :k]) for k in looks])\n\none_look = (p_by_look[-1] < 0.05).mean()\nany_look = (p_by_look < 0.05).any(axis=0).mean()\nbonferroni = (p_by_look < 0.05 / len(looks)).any(axis=0).mean()\n\nprint(\"Looking once, at the end: false alarm rate\", round(one_look, 3))\nprint(\"Peeking at 10 points and stopping at the first p < 0.05:\", round(any_look, 3))\nprint(\"Peeking at 10 points with a corrected threshold (0.05 / 10):\", round(bonferroni, 3))\n\nfor i in range(8):\n    plt.plot(looks, p_by_look[:, i], marker=\"o\", markersize=3, alpha=0.8)\nplt.axhline(0.05, color=\"#ff7b7b\", linewidth=2, linestyle=\"--\", label=\"p = 0.05\")\nplt.title(\"Eight A/A tests with NO real effect: p-values at each look\")\nplt.xlabel(\"Deliveries per group so far\")\nplt.ylabel(\"p-value\")\nplt.legend()\nplt.show()\n"
  },
  {
   "id": "st-7-3-ex4",
   "type": "exercise",
   "title": "Your turn: peeking five times",
   "body": "<p>Run a smaller peeking simulation. Follow this order exactly: <code>looks = [100, 200, 300, 400, 500]</code>, then <code>group_a = rng.choice(real_transit, size=(1000, 500))</code>, then <code>group_b = rng.choice(real_transit, size=(1000, 500))</code>. Build <code>p_by_look = np.array([welch_p_values(group_a[:, :k], group_b[:, :k]) for k in looks])</code>. Print two lines: the false alarm rate of someone who looks only at the end (last row, share below 0.05), then the rate of someone who stops at the first look with p &lt; 0.05. Round each to 3 decimals.</p>\n<p>Your output should be <code>0.06</code> then <code>0.153</code>.</p>\n<p><b>Python connection:</b> <code>(p &lt; 0.05).any(axis=0)</code> asks, for each column, whether any row is below 0.05. <code>.mean()</code> turns the True/False answers into a share.</p>",
   "starter": "# real_transit, np, rng and welch_p_values are already loaded\n\n# Write your code below\n",
   "hints": [
    "rows are looks and columns are experiments. The final look is p_by_look[-1]. (p_by_look < 0.05).any(axis=0).mean() is the peeker's rate.",
    "looks = [100, 200, 300, 400, 500]\ngroup_a = rng.choice(real_transit, size=(1000, 500))\ngroup_b = rng.choice(real_transit, size=(1000, 500))\np_by_look = np.array([welch_p_values(group_a[:, :k], group_b[:, :k]) for k in looks])\nprint(round((p_by_look[-1] < 0.05).mean(), 3))\nprint(round((p_by_look < 0.05).any(axis=0).mean(), 3))\n"
   ],
   "solution": "looks = [100, 200, 300, 400, 500]\ngroup_a = rng.choice(real_transit, size=(1000, 500))\ngroup_b = rng.choice(real_transit, size=(1000, 500))\np_by_look = np.array([welch_p_values(group_a[:, :k], group_b[:, :k]) for k in looks])\nprint(round((p_by_look[-1] < 0.05).mean(), 3))\nprint(round((p_by_look < 0.05).any(axis=0).mean(), 3))\n",
   "ordered": true
  },
  {
   "id": "st-7-3-ex5",
   "type": "exercise",
   "title": "Your turn: a corrected threshold",
   "body": "<p>Repeat the same simulation (same order of random draws), but now suppose the analyst uses a corrected threshold: a result counts as significant only if its p-value is below <code>0.05 / len(looks)</code> at some look. Print the false alarm rate for this careful peeker, rounded to 3 decimals.</p>\n<p>Your output should be <code>0.018</code>.</p>\n<p><b>Think before you type:</b> the rate is now below 5%, so the correction is cautious. It protects against false alarms at the price of some power.</p>",
   "starter": "# real_transit, np, rng and welch_p_values are already loaded\n\n# Write your code below\n",
   "hints": [
    "Same simulation as before. Then (p_by_look < 0.05 / len(looks)).any(axis=0).mean().",
    "looks = [100, 200, 300, 400, 500]\ngroup_a = rng.choice(real_transit, size=(1000, 500))\ngroup_b = rng.choice(real_transit, size=(1000, 500))\np_by_look = np.array([welch_p_values(group_a[:, :k], group_b[:, :k]) for k in looks])\nprint(round((p_by_look < 0.05 / len(looks)).any(axis=0).mean(), 3))\n"
   ],
   "solution": "looks = [100, 200, 300, 400, 500]\ngroup_a = rng.choice(real_transit, size=(1000, 500))\ngroup_b = rng.choice(real_transit, size=(1000, 500))\np_by_look = np.array([welch_p_values(group_a[:, :k], group_b[:, :k]) for k in looks])\nprint(round((p_by_look < 0.05 / len(looks)).any(axis=0).mean(), 3))\n",
   "ordered": true
  },
  {
   "id": "st-7-3-c2",
   "type": "check",
   "title": "A manager checks an A/B test every day and stops as soon as p drops below 0.05, which happens on day 9 of a planned 30-day test. What is the problem?",
   "body": "<p>Think about how many chances the test had to look significant.</p>",
   "options": [
    "No problem: p < 0.05 is significant whenever it happens",
    "Checking repeatedly and stopping at the first p < 0.05 inflates the false alarm rate far above 5%, so the early result is much less trustworthy than the p-value suggests",
    "Tests must always run for exactly 30 days, never less",
    "The p-value should have been below 0.01"
   ],
   "answer": 1,
   "why": [
    "The 5% guarantee only holds if the stopping rule is fixed in advance.",
    "Correct. With repeated looks the chance of a false alarm in a null experiment climbed to about 19% in our simulation, and it grows with more looks.",
    "The length is not magic. What matters is that the stopping rule is fixed in advance, or that a method designed for repeated looks is used.",
    "Moving the threshold after the fact is another way of cheating. The fix is to fix the rule or use a sequential method."
   ]
  },
  {
   "id": "st-7-3-c3",
   "type": "check",
   "title": "TradeFlow wants to detect a 10% relative reduction in cancellations, which needs about 26,800 orders per arm, roughly 19 years at current volume. What is the most sensible response?",
   "body": "<p>Think about the six options for a test that is too small.</p>",
   "options": [
    "Run a 4-week test anyway and report whatever p-value comes out",
    "Do not test this effect on cancellations. Either target a bolder change that a feasible test can detect, use a more sensitive metric, or decide on judgement and explain that the evidence cannot be collected",
    "Lower the sample size in the formula until it looks feasible",
    "Increase α to 0.5"
   ],
   "answer": 1,
   "why": [
    "A test that cannot detect the effect will mostly return “no significant difference”, which proves nothing.",
    "Correct. Being honest that the data cannot answer the question is better than producing a meaningless p-value.",
    "Changing the formula's inputs does not change the real requirement. The power would simply be lost.",
    "α = 0.5 would make false alarms 50% likely. That is not a test."
   ]
  },
  {
   "type": "explain",
   "title": "What you should take away from Lesson 7.3",
   "body": "<ul><li><b>Size the test before starting</b>: fix α, power and the <b>minimum detectable effect</b>, then solve for n. Halving the effect needs about four times the data.</li>\n<li>For proportions: n per arm = (z<sub>α</sub> + z<sub>power</sub>)² × [p₁(1−p₁) + p₂(1−p₂)] ÷ (p₁ − p₂)². For averages, MDE = (z<sub>α</sub> + z<sub>power</sub>) × σ × √(2 ÷ n).</li>\n<li>Convert sample size into <b>days at the real traffic rate</b>. TradeFlow's 7.9 orders a day only supports large effects on rare outcomes.</li>\n<li>If the test is too small: aim bigger, run longer, use a more sensitive metric, reduce noise, accept more risk, or do not run it.</li>\n<li><b>Peeking</b> (stopping at the first p &lt; 0.05) raised the false alarm rate from 5% to about 19% in our simulation. Fix the stopping rule in advance, or use corrected or sequential methods.</li></ul>\n<p><b>Interview questions to practise</b></p>\n<ol><li><i>“How do you decide how long to run an A/B test?”</i> Model answer: “From a sample size calculation: the baseline rate, the smallest effect worth detecting, α and power give the number of units, and the traffic rate converts that into days. I round up to whole weeks to cover weekly cycles.”</li>\n<li><i>“What is wrong with stopping a test as soon as it is significant?”</i> Model answer: “Repeated looks give repeated chances for a false alarm, so the real false positive rate is much higher than 5%. The stopping rule must be fixed in advance, or a sequential method used.”</li>\n<li><i>“Our traffic is low. Can we still experiment?”</i> Model answer: “Yes, but target larger effects, use more sensitive metrics, reduce noise, and be honest about what the test can and cannot detect.”</li></ol>\n<p>In the final lesson of this module we look at what can go wrong even in a well-sized test: groups that are not the sizes they should be, effects that fade, many metrics and segments, and a simulation that checks whether our analysis methods actually do what they promise.</p>"
  }
 ]
}
);
