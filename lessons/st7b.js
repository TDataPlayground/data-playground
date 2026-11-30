LESSONS.push(
{
 "id": "st-7-2",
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
 "setup": "import pandas as pd\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy import stats\n\norders = pd.read_csv(\"orders.csv\")\ncustomers = pd.read_csv(\"customers.csv\")\npayments = pd.read_csv(\"payments.csv\")\ndeliveries = pd.read_csv(\"deliveries.csv\")\n\norders[\"order_date\"] = pd.to_datetime(orders[\"order_date\"], errors=\"coerce\")\norders[\"cancelled\"] = (orders[\"order_status\"] == \"Cancelled\").astype(int)\n\ndeliveries[\"dispatch_date\"] = pd.to_datetime(deliveries[\"dispatch_date\"], errors=\"coerce\")\ndeliveries[\"delivery_date\"] = pd.to_datetime(deliveries[\"delivery_date\"], errors=\"coerce\")\ndeliveries[\"transit_days\"] = (\n    deliveries[\"delivery_date\"] - deliveries[\"dispatch_date\"]\n).dt.days\nreal_transit = deliveries.loc[\n    deliveries[\"transit_days\"].notna() & (deliveries[\"transit_days\"] >= 0), \"transit_days\"\n].astype(float).to_numpy()\n\n# customer_history: what each real customer did BEFORE 2026 (known before any experiment starts).\nhistory = (\n    orders[orders[\"order_date\"] < \"2026-01-01\"]\n    .merge(payments[[\"order_id\", \"amount\"]], on=\"order_id\", validate=\"one_to_one\")\n    .groupby(\"customer_id\")\n    .agg(orders_before=(\"order_id\", \"count\"), spend_before=(\"amount\", \"sum\"))\n    .reset_index()\n)\ncustomer_history = customers[[\"customer_id\", \"country\"]].merge(\n    history, on=\"customer_id\", how=\"left\", validate=\"one_to_one\"\n)\ncustomer_history[[\"orders_before\", \"spend_before\"]] = customer_history[[\"orders_before\", \"spend_before\"]].fillna(0)\n\n# ---------------------------------------------------------------------------------------\n# SIMULATED pilots. TradeFlow has no experiment logs, so these two pilots are simulated from\n# TradeFlow's REAL baselines (transit times, cancellation rate, order values). Because we\n# built them, we know the true effect, which lets us check our analysis against the truth.\n# ---------------------------------------------------------------------------------------\nsim = np.random.default_rng(7000)\nbase_cancel_rate = orders[\"cancelled\"].mean()\norder_values = payments[\"amount\"].to_numpy()\n\nn_express = 600\nexpress_pilot = pd.DataFrame({\n    \"arm\": [\"standard\"] * n_express + [\"express\"] * n_express,\n    \"transit_days\": np.concatenate([\n        sim.choice(real_transit, n_express),\n        sim.choice(real_transit, n_express) - 0.5,\n    ]),\n    \"order_value\": sim.choice(order_values, 2 * n_express),\n})\n\nn_reminder = 1100\nreminder_pilot = pd.DataFrame({\n    \"arm\": [\"control\"] * n_reminder + [\"reminder\"] * n_reminder,\n    \"cancelled\": np.concatenate([\n        (sim.random(n_reminder) < base_cancel_rate).astype(int),\n        (sim.random(n_reminder) < 0.028).astype(int),\n    ]),\n    \"order_value\": sim.choice(order_values, 2 * n_reminder),\n})\n\nrng = np.random.default_rng(7201)\n",
 "preloaded": [
  "reminder_pilot",
  "express_pilot",
  "rng",
  "stats"
 ],
 "title": "7.2 Analysing an A/B test: from data to a decision",
 "tables": [],
 "intro": "TradeFlow has finished two pilots, and the Operations Director has put the results in front of you.<br><br><b>Pilot 1: a reminder message.</b> Customers in the treatment arm received an order-confirmation reminder, in the hope of reducing cancellations. 1,100 orders were randomly assigned to the reminder and 1,100 to business as usual.<br><br><b>Pilot 2: an express lane.</b> 600 deliveries went through a new express lane and 600 through the standard lane, to see whether express saves delivery time.<br><br>Both pilots were properly randomised (Lesson 7.1). Now comes the other half of the skill: <b>analysing the result honestly and turning it into a decision</b>. You will measure the effect with its uncertainty, check that nothing important got worse (the <b>guardrail</b>), and translate the answer into business terms.<br><br>A note on the data: TradeFlow has no real experiment logs, so these two pilots are <b>simulated</b>, built from TradeFlow's real baselines (the real cancellation rate, real transit times and real order values). Because we built them, we know the truth, and in Lesson 7.4 we will use that to check how well the analysis did. The tables are <code>reminder_pilot</code> (columns <code>arm</code>, <code>cancelled</code>, <code>order_value</code>) and <code>express_pilot</code> (columns <code>arm</code>, <code>transit_days</code>, <code>order_value</code>).",
 "steps": [
  {
   "type": "explain",
   "title": "The analysis recipe",
   "body": "<p>Every A/B test analysis follows the same six steps. Learn the order and you will never be lost:</p>\n<ol><li><b>Check the experiment was valid</b> (groups the expected sizes, no obvious bugs). Lesson 7.4 expands on this.</li>\n<li><b>Estimate the effect</b>: the difference in the primary metric between treatment and control.</li>\n<li><b>Measure the uncertainty</b>: a confidence interval and a p-value.</li>\n<li><b>Ask whether the effect is big enough to matter</b> (practical significance), not only whether it is real.</li>\n<li><b>Check the guardrail metrics</b>: did anything important get worse?</li>\n<li><b>Make a recommendation</b> in plain words with the numbers behind it.</li></ol>\n<p>One rule governs the whole analysis: <b>analyse people as they were assigned</b>, whatever they then did. If some customers in the reminder arm never opened the message, they stay in the reminder arm. Moving them out would let the choice of who to drop sneak self-selection back in, and break the protection that randomisation gave you. (This is called <b>intention-to-treat</b>.)</p>"
  },
  {
   "type": "explain",
   "title": "Two kinds of metric, and two ways to state a difference",
   "body": "<p>Metrics come in two main shapes, and each has its tool from Module 5:</p>\n<table class=\"mini\"><tr><th>Metric</th><th>Example</th><th>Tool</th></tr>\n<tr><td>A <b>proportion</b> (yes/no per unit)</td><td>Was the order cancelled?</td><td>Two-proportion z-test (Lesson 5.3)</td></tr>\n<tr><td>A <b>number</b> per unit</td><td>Days in transit, order value</td><td>Welch's t-test (Lesson 5.2)</td></tr></table>\n<p>You can state a difference in two ways, and a professional reports <b>both</b>:</p>\n<ul><li><b>Absolute difference</b>: treatment rate minus control rate, in <b>percentage points</b>. “Cancellations fell from 4.9% to 2.3%: a drop of 2.6 percentage points.”</li>\n<li><b>Relative difference</b> (relative lift): the absolute difference divided by the control rate, as a percentage. “Cancellations fell by more than half.”</li></ul>\n<div class=\"callout watch\"><b>Do not confuse percentage points with percent.</b> A fall from 4.9% to 2.3% is 2.6 <b>percentage points</b> but 54 <b>percent</b>. Quoting only the relative figure can make small absolute changes sound dramatic, and quoting only the absolute one can hide a meaningful relative change. Always give the starting rate too.</div>"
  },
  {
   "type": "try",
   "title": "Analyse the reminder pilot",
   "body": "<p>This box does the whole proportion analysis: the two rates, both kinds of difference, the z-test and a confidence interval.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>control = reminder_pilot[reminder_pilot[\"arm\"] == \"control\"][\"cancelled\"]</code>: Keep only the control-arm rows, then take the <code>cancelled</code> column: a list of 0s (not cancelled) and 1s (cancelled).</li><li><code>p_c, p_t = control.mean(), treatment.mean()</code>: The mean of a 0/1 column is the share of 1s, which is the cancellation rate in each arm.</li><li><code>absolute_lift = p_t - p_c</code>: Treatment rate minus control rate. A negative number means cancellations fell.</li><li><code>relative_lift = absolute_lift / p_c</code>: The same difference as a share of the control rate.</li><li><code>pooled = (control.sum() + treatment.sum()) / (n_c + n_t)</code>: The shared rate that the null hypothesis talks about: all cancelled orders over all orders.</li><li><code>se_test = np.sqrt(pooled * (1 - pooled) * (1 / n_c + 1 / n_t))</code>: The noise for the test, exactly as in Lesson 5.3.</li><li><code>z = absolute_lift / se_test</code>: Signal over noise.</li><li><code>p_value = 2 * stats.norm.sf(abs(z))</code>: The two-sided p-value from the normal curve.</li><li><code>se_gap = np.sqrt(p_c * (1 - p_c) / n_c + p_t * (1 - p_t) / n_t)</code>: The unpooled noise, used only for the confidence interval.</li><li><code>low = absolute_lift - 1.96 * se_gap</code>: The lower end of the 95% interval. The upper end adds 1.96 standard errors instead.</li></ol>\n<p><b>Reading the result.</b> The control arm had 54 cancellations out of 1,100 (4.91%). The reminder arm had 25 out of 1,100 (2.27%). That is a drop of <b>2.64 percentage points</b>, or <b>54% fewer cancellations</b> in relative terms. The z statistic is -3.32 and the p-value is 0.0009, far below 0.05, so luck is a very poor explanation. The 95% interval for the drop runs from <b>1.09</b> to <b>4.19</b> percentage points: even the cautious end is a real improvement.</p>",
   "code": "control = reminder_pilot[reminder_pilot[\"arm\"] == \"control\"][\"cancelled\"]\ntreatment = reminder_pilot[reminder_pilot[\"arm\"] == \"reminder\"][\"cancelled\"]\n\nn_c, n_t = len(control), len(treatment)\np_c, p_t = control.mean(), treatment.mean()\n\nabsolute_lift = p_t - p_c\nrelative_lift = absolute_lift / p_c\n\npooled = (control.sum() + treatment.sum()) / (n_c + n_t)\nse_test = np.sqrt(pooled * (1 - pooled) * (1 / n_c + 1 / n_t))\nz = absolute_lift / se_test\np_value = 2 * stats.norm.sf(abs(z))\n\nse_gap = np.sqrt(p_c * (1 - p_c) / n_c + p_t * (1 - p_t) / n_t)\nlow = absolute_lift - 1.96 * se_gap\nhigh = absolute_lift + 1.96 * se_gap\n\nprint(\"Control:\", control.sum(), \"of\", n_c, \"cancelled =\", round(p_c * 100, 2), \"%\")\nprint(\"Reminder:\", treatment.sum(), \"of\", n_t, \"cancelled =\", round(p_t * 100, 2), \"%\")\nprint(\"Absolute difference:\", round(absolute_lift * 100, 2), \"percentage points\")\nprint(\"Relative difference:\", round(relative_lift * 100, 1), \"%\")\nprint(\"z statistic:\", round(z, 3), \"| p-value:\", round(p_value, 4))\nprint(\"95% interval for the difference:\", (round(low * 100, 2), round(high * 100, 2)), \"percentage points\")\n"
  },
  {
   "id": "st-7-2-c1",
   "type": "check",
   "title": "The reminder pilot shows a drop of 2.64 percentage points, with a 95% interval from 1.09 to 4.19 points and p = 0.0009. Which statement is best?",
   "body": "<p>Use the interval as well as the p-value.</p>",
   "options": [
    "The reminder cuts cancellations by exactly 2.64 points",
    "The data are consistent with the reminder cutting cancellations by anywhere from about 1.1 to 4.2 percentage points, and are not consistent with no effect",
    "There is a 0.09% chance that the reminder does nothing",
    "The reminder works, so it will cut cancellations by about half in every future month"
   ],
   "answer": 1,
   "why": [
    "The pilot estimate is the best single guess, but the true effect could be anywhere in the interval.",
    "Correct. The interval shows the plausible range, and because it excludes 0 the effect is unlikely to be luck.",
    "The p-value is not the probability that the hypothesis is true. It is how surprising this result would be if the reminder did nothing.",
    "A pilot estimates the effect under the pilot's conditions. Future months may differ, and the interval is wide enough to include much smaller effects."
   ]
  },
  {
   "id": "st-7-2-ex1",
   "type": "exercise",
   "title": "Your turn: absolute and relative difference",
   "body": "<p>From <code>reminder_pilot</code>, calculate the cancellation rate in the control arm and in the reminder arm. Print two lines: the <b>absolute difference</b> (reminder minus control) in <b>percentage points</b> rounded to 2 decimals, then the <b>relative difference</b> as a percentage of the control rate rounded to 1 decimal.</p>\n<p>Your output should be <code>-2.64</code> then <code>-53.7</code>.</p>\n<p><b>Think before you type:</b> multiply the difference in rates by 100 to get percentage points. For the relative difference divide the difference by the control rate before multiplying by 100. Both are negative because cancellations fell.</p>\n<p><b>Python connection:</b> <code>reminder_pilot.loc[condition, \"cancelled\"]</code> picks one column for the rows that meet a condition. <code>.mean()</code> of 0/1 values is the rate.</p>",
   "starter": "# reminder_pilot is already loaded\n\n# Write your code below\n",
   "hints": [
    "control = reminder_pilot.loc[reminder_pilot[\"arm\"] == \"control\", \"cancelled\"]; treatment likewise with \"reminder\". absolute = treatment.mean() - control.mean().",
    "control = reminder_pilot.loc[reminder_pilot[\"arm\"] == \"control\", \"cancelled\"]\ntreatment = reminder_pilot.loc[reminder_pilot[\"arm\"] == \"reminder\", \"cancelled\"]\nabsolute_lift = treatment.mean() - control.mean()\nrelative_lift = absolute_lift / control.mean()\nprint(round(absolute_lift * 100, 2))\nprint(round(relative_lift * 100, 1))\n"
   ],
   "solution": "control = reminder_pilot.loc[reminder_pilot[\"arm\"] == \"control\", \"cancelled\"]\ntreatment = reminder_pilot.loc[reminder_pilot[\"arm\"] == \"reminder\", \"cancelled\"]\nabsolute_lift = treatment.mean() - control.mean()\nrelative_lift = absolute_lift / control.mean()\nprint(round(absolute_lift * 100, 2))\nprint(round(relative_lift * 100, 1))\n",
   "ordered": true
  },
  {
   "id": "st-7-2-ex2",
   "type": "exercise",
   "title": "Your turn: the z-test",
   "body": "<p>Run the two-proportion z-test yourself. Use the pooled rate for the standard error. Print two lines: the z statistic (3 decimals) and the two-sided p-value (4 decimals).</p>\n<p>Your output should be <code>-3.323</code> then <code>0.0009</code>.</p>\n<p><b>Think before you type:</b> pooled = (control cancellations + reminder cancellations) ÷ (control orders + reminder orders). Standard error = √(pooled × (1 − pooled) × (1/n₁ + 1/n₂)). The z is the difference in rates (reminder minus control) divided by that.</p>\n<p><b>Python connection:</b> <code>2 * stats.norm.sf(abs(z))</code> turns z into a two-sided p-value.</p>",
   "starter": "# reminder_pilot, np and stats are already loaded\n\n# Write your code below\n",
   "hints": [
    "n_c, n_t = len(control), len(treatment); pooled = (control.sum() + treatment.sum()) / (n_c + n_t); se_test = np.sqrt(pooled * (1 - pooled) * (1 / n_c + 1 / n_t)).",
    "control = reminder_pilot.loc[reminder_pilot[\"arm\"] == \"control\", \"cancelled\"]\ntreatment = reminder_pilot.loc[reminder_pilot[\"arm\"] == \"reminder\", \"cancelled\"]\nn_c, n_t = len(control), len(treatment)\npooled = (control.sum() + treatment.sum()) / (n_c + n_t)\nse_test = np.sqrt(pooled * (1 - pooled) * (1 / n_c + 1 / n_t))\nz = (treatment.mean() - control.mean()) / se_test\nprint(round(z, 3))\nprint(round(2 * stats.norm.sf(abs(z)), 4))\n"
   ],
   "solution": "control = reminder_pilot.loc[reminder_pilot[\"arm\"] == \"control\", \"cancelled\"]\ntreatment = reminder_pilot.loc[reminder_pilot[\"arm\"] == \"reminder\", \"cancelled\"]\nn_c, n_t = len(control), len(treatment)\npooled = (control.sum() + treatment.sum()) / (n_c + n_t)\nse_test = np.sqrt(pooled * (1 - pooled) * (1 / n_c + 1 / n_t))\nz = (treatment.mean() - control.mean()) / se_test\nprint(round(z, 3))\nprint(round(2 * stats.norm.sf(abs(z)), 4))\n",
   "ordered": true
  },
  {
   "id": "st-7-2-ex3",
   "type": "exercise",
   "title": "Your turn: a confidence interval for the difference",
   "body": "<p>Build the 95% confidence interval for the difference in cancellation rates (reminder minus control), using the <b>unpooled</b> standard error √( p₁(1−p₁)/n₁ + p₂(1−p₂)/n₂ ) and ± 1.96. Print the low end and then the high end, in <b>percentage points</b>, each rounded to 2 decimals.</p>\n<p>Your output should be <code>-4.19</code> then <code>-1.09</code>.</p>\n<p><b>Think before you type:</b> both ends are negative, so the whole interval is on the “cancellations fell” side of zero.</p>",
   "starter": "# reminder_pilot and np are already loaded\n\n# Write your code below\n",
   "hints": [
    "gap = p_t - p_c; se_gap = np.sqrt(p_c * (1 - p_c) / len(control) + p_t * (1 - p_t) / len(treatment)); low = gap - 1.96 * se_gap; multiply by 100 for points.",
    "control = reminder_pilot.loc[reminder_pilot[\"arm\"] == \"control\", \"cancelled\"]\ntreatment = reminder_pilot.loc[reminder_pilot[\"arm\"] == \"reminder\", \"cancelled\"]\np_c, p_t = control.mean(), treatment.mean()\nse_gap = np.sqrt(p_c * (1 - p_c) / len(control) + p_t * (1 - p_t) / len(treatment))\ngap = p_t - p_c\nprint(round((gap - 1.96 * se_gap) * 100, 2))\nprint(round((gap + 1.96 * se_gap) * 100, 2))\n"
   ],
   "solution": "control = reminder_pilot.loc[reminder_pilot[\"arm\"] == \"control\", \"cancelled\"]\ntreatment = reminder_pilot.loc[reminder_pilot[\"arm\"] == \"reminder\", \"cancelled\"]\np_c, p_t = control.mean(), treatment.mean()\nse_gap = np.sqrt(p_c * (1 - p_c) / len(control) + p_t * (1 - p_t) / len(treatment))\ngap = p_t - p_c\nprint(round((gap - 1.96 * se_gap) * 100, 2))\nprint(round((gap + 1.96 * se_gap) * 100, 2))\n",
   "ordered": true
  },
  {
   "type": "explain",
   "title": "Analysing a numeric metric: the express lane",
   "body": "<p>For delivery time we use Welch's t-test and report four things. Notice how each answers a different question:</p>\n<ul><li><b>The difference in averages</b> (express minus standard): how much time does the express lane save?</li>\n<li><b>The 95% confidence interval</b>: how sure are we about that number?</li>\n<li><b>The p-value</b>: could luck have produced a gap this big?</li>\n<li><b>The effect size</b> (Cohen's d, Lesson 5.2): is the gap large compared with how much delivery times vary from parcel to parcel?</li></ul>\n<p>And as always, <b>look at the distributions</b>, not only the averages. A histogram of the two arms shows whether the shift is a whole-curve movement or caused by a few extreme values.</p>"
  },
  {
   "type": "try",
   "title": "Analyse the express-lane pilot",
   "body": "<p>The same four numbers, plus the picture.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>result = stats.ttest_ind(express, standard, equal_var=False)</code>: Welch's t-test. We put express first, so a negative difference means express is faster.</li><li><code>low, high = result.confidence_interval(confidence_level=0.95)</code>: The 95% interval for the difference in average days.</li><li><code>gap = express.mean() - standard.mean()</code>: The estimated time saved (negative means days saved).</li><li><code>pooled_sd = np.sqrt((express.var(ddof=1) + standard.var(ddof=1)) / 2)</code>: The typical spread of delivery times, combined across both arms.</li><li><code>gap / pooled_sd</code>: Cohen's d: the gap in units of typical spread.</li><li><code>plt.hist(standard, bins=np.arange(-0.5, 14.5, 1), alpha=0.6, ...)</code>: A histogram with one bin per whole day (<code>np.arange(-0.5, 14.5, 1)</code> makes bin edges at −0.5, 0.5, 1.5 and so on). <code>alpha=0.6</code> makes the bars see-through so the two arms can overlap on one chart.</li><li><code>plt.axvline(standard.mean(), ...)</code>: A vertical line at each arm's average.</li></ol>\n<p><b>Reading the result.</b> Standard lane: 5.543 days on average. Express lane: 5.038 days. The express lane saves about <b>0.50 days</b> (a 9% reduction) with a 95% interval from <b>0.18</b> to <b>0.83</b> days saved, t = -3.09, p = 0.002. The effect size is d = -0.18: small compared with the day-to-day variation in delivery times. So the improvement is real, but modest, and the interval is wide: the true saving could be as low as a fifth of a day or as high as four fifths of a day.</p>",
   "code": "standard = express_pilot[express_pilot[\"arm\"] == \"standard\"][\"transit_days\"]\nexpress = express_pilot[express_pilot[\"arm\"] == \"express\"][\"transit_days\"]\n\nresult = stats.ttest_ind(express, standard, equal_var=False)\nlow, high = result.confidence_interval(confidence_level=0.95)\ngap = express.mean() - standard.mean()\n\npooled_sd = np.sqrt((express.var(ddof=1) + standard.var(ddof=1)) / 2)\n\nprint(\"Standard lane: average\", round(standard.mean(), 3), \"days (n =\", len(standard), \")\")\nprint(\"Express lane: average\", round(express.mean(), 3), \"days (n =\", len(express), \")\")\nprint(\"Difference (express minus standard):\", round(gap, 3), \"days\")\nprint(\"Relative change:\", round(gap / standard.mean() * 100, 1), \"%\")\nprint(\"t statistic:\", round(result.statistic, 3), \"| p-value:\", round(result.pvalue, 4))\nprint(\"95% interval for the difference:\", (round(low, 3), round(high, 3)), \"days\")\nprint(\"Effect size (Cohen's d):\", round(gap / pooled_sd, 2))\n\nplt.hist(standard, bins=np.arange(-0.5, 14.5, 1), alpha=0.6, color=\"#f5b301\", label=\"Standard lane\")\nplt.hist(express, bins=np.arange(-0.5, 14.5, 1), alpha=0.6, color=\"#4fc3f7\", label=\"Express lane\")\nplt.axvline(standard.mean(), color=\"#f5b301\", linewidth=2)\nplt.axvline(express.mean(), color=\"#4fc3f7\", linewidth=2)\nplt.title(\"Delivery time in the two pilot arms\")\nplt.xlabel(\"Days in transit\")\nplt.ylabel(\"Number of deliveries\")\nplt.legend()\nplt.show()\n"
  },
  {
   "id": "st-7-2-ex4",
   "type": "exercise",
   "title": "Your turn: the express-lane effect",
   "body": "<p>Compare the average <code>transit_days</code> of the express arm with the standard arm. Use Welch's t-test with <b>express first</b>: <code>stats.ttest_ind(express, standard, equal_var=False)</code>. Print two lines: the difference in averages (express minus standard) rounded to 3 decimals, then the p-value rounded to 4 decimals.</p>\n<p>Your output should be <code>-0.505</code> then <code>0.0021</code>.</p>\n<p><b>Python connection:</b> <code>result.pvalue</code> is the two-sided p-value. A negative difference means the express lane delivers faster.</p>",
   "starter": "# express_pilot and stats are already loaded\n\n# Write your code below\n",
   "hints": [
    "standard = express_pilot.loc[express_pilot[\"arm\"] == \"standard\", \"transit_days\"]; express = express_pilot.loc[express_pilot[\"arm\"] == \"express\", \"transit_days\"].",
    "standard = express_pilot.loc[express_pilot[\"arm\"] == \"standard\", \"transit_days\"]\nexpress = express_pilot.loc[express_pilot[\"arm\"] == \"express\", \"transit_days\"]\nresult = stats.ttest_ind(express, standard, equal_var=False)\nprint(round(express.mean() - standard.mean(), 3))\nprint(round(result.pvalue, 4))\n"
   ],
   "solution": "standard = express_pilot.loc[express_pilot[\"arm\"] == \"standard\", \"transit_days\"]\nexpress = express_pilot.loc[express_pilot[\"arm\"] == \"express\", \"transit_days\"]\nresult = stats.ttest_ind(express, standard, equal_var=False)\nprint(round(express.mean() - standard.mean(), 3))\nprint(round(result.pvalue, 4))\n",
   "ordered": true
  },
  {
   "type": "explain",
   "title": "Guardrails: “no evidence of harm” is not “safe”",
   "body": "<p>A reminder message that cut cancellations but made customers spend less per order might not be a win. That is why we chose <b>guardrail metrics</b> in advance. Here the guardrail is <b>average order value</b>.</p>\n<p>The temptation is to run a t-test, see p &gt; 0.05, and declare “no harm”. That reasoning is flawed (Lesson 5.1: failing to reject is not proving). A better approach is to agree a <b>harm limit</b> before the test: the largest drop you would accept. Here: average order value must not fall by more than <b>5%</b>. Then compare the whole <b>confidence interval</b> with the limit:</p>\n<table class=\"mini\"><tr><th>Where the interval sits</th><th>Conclusion</th></tr>\n<tr><td>Entirely above the harm limit</td><td>Safe: any harm is within what we agreed to accept.</td></tr>\n<tr><td>Straddles the harm limit</td><td><b>Inconclusive</b>: the data cannot rule out harm bigger than we accept.</td></tr>\n<tr><td>Entirely below the harm limit</td><td>Harmful.</td></tr></table>\n<p>This approach is sometimes called a <b>non-inferiority</b> test: we are not trying to prove the reminder is better on order value, only that it is not meaningfully worse.</p>"
  },
  {
   "type": "try",
   "title": "Check the order-value guardrail",
   "body": "<p>We compare average order value between the two reminder arms and check the whole interval against the 5% harm limit.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>result = stats.ttest_ind(reminder, control, equal_var=False)</code>: Welch's test on order value, reminder arm first.</li><li><code>gap = reminder.mean() - control.mean()</code>: The difference in average order value.</li><li><code>harm_limit = -0.05 * control.mean()</code>: The agreed limit written as a negative amount: 5% of the control average, below zero.</li><li><code>low &gt; harm_limit</code>: A True/False test: is the <i>lower end</i> of the interval above the harm limit? If it is, the entire interval is safe.</li></ol>\n<p><b>Reading the result.</b> Average order value was 159,303 in control and 156,705 with the reminder: a difference of -2,598 (-1.6%), p = 0.60. That is not significant. But the 95% interval runs from -12,351 to 7,156, and the harm limit is -7,965. The lower end (-12,351) is <b>below</b> the harm limit, so the answer to “is the whole interval above the harm limit?” is <b>False</b>. The pilot is <b>inconclusive on the guardrail</b>: it does not show harm, but it cannot rule out a drop of more than 5%. With only 1,100 orders per arm and order values that vary a lot, the guardrail is simply measured too imprecisely.</p>",
   "code": "control = reminder_pilot[reminder_pilot[\"arm\"] == \"control\"][\"order_value\"]\nreminder = reminder_pilot[reminder_pilot[\"arm\"] == \"reminder\"][\"order_value\"]\n\nresult = stats.ttest_ind(reminder, control, equal_var=False)\nlow, high = result.confidence_interval(confidence_level=0.95)\ngap = reminder.mean() - control.mean()\n\n# Harm limit agreed in advance: average order value must not fall by more than 5%.\nharm_limit = -0.05 * control.mean()\n\nprint(\"Control average order value:\", round(control.mean()))\nprint(\"Reminder average order value:\", round(reminder.mean()))\nprint(\"Difference:\", round(gap), \"(\", round(gap / control.mean() * 100, 1), \"%)\")\nprint(\"p-value:\", round(result.pvalue, 3))\nprint(\"95% interval for the difference:\", (round(low), round(high)))\nprint(\"Agreed harm limit (-5%):\", round(harm_limit))\nprint(\"Is the whole interval above the harm limit?\", low > harm_limit)\n"
  },
  {
   "id": "st-7-2-ex5",
   "type": "exercise",
   "title": "Your turn: the guardrail interval in percent",
   "body": "<p>Get the 95% confidence interval for the difference in average <code>order_value</code> between the reminder arm and the control arm (<code>stats.ttest_ind(reminder, control, equal_var=False)</code> and its <code>confidence_interval</code>). Express both ends as a <b>percentage of the control average</b>. Print the low end then the high end, each rounded to 1 decimal.</p>\n<p>Your output should be <code>-7.8</code> then <code>4.5</code>.</p>\n<p><b>Think before you type:</b> the lower end is below −5%, the harm limit we agreed. That is why the guardrail is inconclusive.</p>",
   "starter": "# reminder_pilot and stats are already loaded\n\n# Write your code below\n",
   "hints": [
    "low, high = result.confidence_interval(confidence_level=0.95); then low / control.mean() * 100 and high / control.mean() * 100.",
    "control = reminder_pilot.loc[reminder_pilot[\"arm\"] == \"control\", \"order_value\"]\nreminder = reminder_pilot.loc[reminder_pilot[\"arm\"] == \"reminder\", \"order_value\"]\nresult = stats.ttest_ind(reminder, control, equal_var=False)\nlow, high = result.confidence_interval(confidence_level=0.95)\nprint(round(low / control.mean() * 100, 1))\nprint(round(high / control.mean() * 100, 1))\n"
   ],
   "solution": "control = reminder_pilot.loc[reminder_pilot[\"arm\"] == \"control\", \"order_value\"]\nreminder = reminder_pilot.loc[reminder_pilot[\"arm\"] == \"reminder\", \"order_value\"]\nresult = stats.ttest_ind(reminder, control, equal_var=False)\nlow, high = result.confidence_interval(confidence_level=0.95)\nprint(round(low / control.mean() * 100, 1))\nprint(round(high / control.mean() * 100, 1))\n",
   "ordered": true
  },
  {
   "id": "st-7-2-c2",
   "type": "check",
   "title": "The order-value guardrail gives p = 0.60, but the 95% interval runs from −7.8% to +4.5% and the harm limit is −5%. What should you tell the Operations Director?",
   "body": "<p>Compare the interval with the limit.</p>",
   "options": [
    "The guardrail passed: p is above 0.05, so there is no harm",
    "The guardrail is inconclusive: the data cannot rule out a fall in order value bigger than the 5% we agreed to accept. Either collect more data on this metric or roll out carefully with monitoring",
    "The guardrail failed: order value definitely fell",
    "The guardrail is irrelevant because cancellations improved"
   ],
   "answer": 1,
   "why": [
    "A large p-value does not prove safety. It only says there is no clear evidence either way.",
    "Correct. The interval straddles the harm limit, so a drop larger than 5% remains plausible.",
    "The estimate is a small fall but the interval includes increases too, so harm is not demonstrated.",
    "Guardrails exist precisely so that a win on the primary metric cannot hide a loss elsewhere."
   ]
  },
  {
   "type": "explain",
   "title": "From statistics to a decision",
   "body": "<p>A p-value answers “is it real?”. A business decision needs “is it big enough, and what is it worth?”. A practical way to decide is to place the <b>confidence interval</b> against two reference points: <b>zero</b> and the <b>minimum detectable effect (MDE)</b>, the smallest effect worth acting on (Lesson 7.1).</p>\n<table class=\"mini\"><tr><th>Interval for the improvement</th><th>Typical decision</th></tr>\n<tr><td>Entirely beyond the MDE</td><td>Clear win: ship it.</td></tr>\n<tr><td>Above zero but straddling the MDE</td><td>Real but its size is uncertain: ship if cheap to do and reverse, or extend the test.</td></tr>\n<tr><td>Straddling zero</td><td>Inconclusive: no evidence it works. Do not ship on this evidence.</td></tr>\n<tr><td>Entirely below zero</td><td>It hurts: do not ship.</td></tr></table>\n<p>Then translate the effect into money using <b>real volumes</b>. TradeFlow received 2,879 orders in 2025, and the average order is worth about 158,198. If the reminder prevents cancellations at the rate seen in the pilot, how many orders does that save a year?</p>"
  },
  {
   "type": "try",
   "title": "What is the reminder worth in a year?",
   "body": "<p>We apply the best estimate, and both ends of the interval, to TradeFlow's real 2025 order volume.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>orders_2025 = (orders[\"order_date\"].dt.year == 2025).sum()</code>: <code>.dt.year</code> extracts the year from each order date. Comparing with 2025 gives True/False, and <code>.sum()</code> counts the orders placed in 2025.</li><li><code>average_order_value = payments[\"amount\"].mean()</code>: The average payment amount across all orders.</li><li><code>for label, effect in [(...), (...), (...)]:</code>: A loop over three scenarios: the best estimate, the cautious end of the interval and the optimistic end. Each scenario is a pair: a label and an effect size.</li><li><code>saved_orders = -effect * orders_2025</code>: The effect is negative (a fall in the cancellation rate). Putting a minus sign in front turns it into a positive number of cancellations prevented, and multiplying by the yearly orders gives a count.</li><li><code>f\"{saved_orders * average_order_value:,.0f}\"</code>: The money value: cancellations prevented times the average order. The <code>:,.0f</code> shows thousands separators and no decimals.</li></ol>\n<p><b>Reading the result.</b> The best estimate is about <b>76 fewer cancellations a year</b>, worth around 12 million. Even the cautious end of the interval gives about 31 fewer cancellations (worth about 5 million), and the optimistic end about 121. That range is what you tell the decision maker: not one number, but “somewhere between 31 and 121, most likely around 76”.</p>",
   "code": "orders_2025 = (orders[\"order_date\"].dt.year == 2025).sum()\naverage_order_value = payments[\"amount\"].mean()\n\nn_c, n_t = 1100, 1100\ncontrol_cancelled = reminder_pilot.loc[reminder_pilot[\"arm\"] == \"control\", \"cancelled\"]\ntreatment_cancelled = reminder_pilot.loc[reminder_pilot[\"arm\"] == \"reminder\", \"cancelled\"]\np_c, p_t = control_cancelled.mean(), treatment_cancelled.mean()\nlift = p_t - p_c\nse_gap = np.sqrt(p_c * (1 - p_c) / n_c + p_t * (1 - p_t) / n_t)\n\nfor label, effect in [(\"Best estimate\", lift), (\"Cautious end of the interval\", lift + 1.96 * se_gap),\n                      (\"Optimistic end of the interval\", lift - 1.96 * se_gap)]:\n    saved_orders = -effect * orders_2025\n    print(label + \":\", round(effect * 100, 2), \"points ->\", round(saved_orders), \"fewer cancellations a year, worth about\",\n          f\"{saved_orders * average_order_value:,.0f}\")\nprint(\"Orders per year (2025):\", orders_2025)\n"
  },
  {
   "id": "st-7-2-c3",
   "type": "check",
   "title": "Pulling it together: what is the most defensible recommendation on the reminder?",
   "body": "<p>Cancellations fell clearly. The order-value guardrail is inconclusive. The reminder is cheap to send and easy to switch off.</p>",
   "options": [
    "Ship the reminder to everyone and stop measuring",
    "Do not ship, because the guardrail did not pass",
    "Ship it, but keep monitoring average order value (for example with a small holdback group that gets no reminder) so a harmful drop would be detected, and be ready to switch it off",
    "Run the pilot again until the guardrail interval is exactly zero"
   ],
   "answer": 2,
   "why": [
    "Stopping measurement ignores the unresolved guardrail question.",
    "The guardrail is inconclusive, not failed. The cancellation benefit is clear and the action is reversible.",
    "Correct. A reversible, cheap change with a clear benefit and an unresolved guardrail can ship with monitoring. State the uncertainty openly.",
    "Repeating until you get a convenient answer is a form of p-hacking, and the interval will never be exactly zero."
   ]
  },
  {
   "type": "explain",
   "title": "What you should take away from Lesson 7.2",
   "body": "<ul><li>Analysis follows a recipe: <b>validity check, estimate, uncertainty, practical size, guardrails, recommendation</b>.</li>\n<li>Analyse people <b>as assigned</b> (intention-to-treat).</li>\n<li>For a proportion use the <b>two-proportion z-test</b>, for a number use <b>Welch's t-test</b>. Report the difference <b>in absolute and in relative terms</b>, with a <b>confidence interval</b>.</li>\n<li>Check <b>guardrails</b> against a <b>harm limit</b> using the whole interval, not just a p-value.</li>\n<li>Judge <b>practical significance</b> against the MDE and translate the effect into <b>real business volumes</b>, giving a range, not a single number.</li></ul>\n<div class=\"callout work\"><b>A recommendation the Operations Director can use.</b> “Pilot 1 (reminder, 1,100 orders per arm): cancellations fell from 4.9% to 2.3%, a drop of 2.6 points (95% interval 1.1 to 4.2, p = 0.0009), worth roughly 31 to 121 fewer cancellations a year. The order-value guardrail is inconclusive (interval −7.8% to +4.5% against a −5% limit). I recommend rolling out with a small holdback group and monitoring order value. Pilot 2 (express lane): about 0.5 days saved (interval 0.2 to 0.8), a real but modest gain. Whether it pays for itself depends on the express lane's cost.”</div>\n<p><b>Interview questions to practise</b></p>\n<ol><li><i>“Your A/B test is significant. What else do you check before recommending a launch?”</i> Model answer: “The size of the effect and its confidence interval against the minimum worth acting on, the guardrail metrics, whether the test ran as designed, and what the effect is worth in real volumes.”</li>\n<li><i>“What is the difference between percentage points and percent?”</i> Model answer: “Percentage points are the absolute difference between two rates. Percent is the relative change. Going from 5% to 3% is 2 points but a 40% reduction.”</li>\n<li><i>“A guardrail is not significant. Is it safe?”</i> Model answer: “Not necessarily. I compare the whole confidence interval with the harm limit agreed in advance. If the interval includes harm beyond the limit the result is inconclusive.”</li></ol>\n<p>So far both pilots were big enough to give a clear answer on the primary metric. In Lesson 7.3 we ask how big a test <i>needs</i> to be, how long it takes at TradeFlow's real order volume (spoiler: longer than you hope), and why peeking at results early and stopping the moment p &lt; 0.05 can quietly wreck your test.</p>"
  }
 ]
}
);
