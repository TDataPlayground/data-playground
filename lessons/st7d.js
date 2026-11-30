LESSONS.push(
{
 "id": "st-7-4",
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
 "setup": "import pandas as pd\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy import stats\n\norders = pd.read_csv(\"orders.csv\")\ncustomers = pd.read_csv(\"customers.csv\")\npayments = pd.read_csv(\"payments.csv\")\ndeliveries = pd.read_csv(\"deliveries.csv\")\n\norders[\"order_date\"] = pd.to_datetime(orders[\"order_date\"], errors=\"coerce\")\norders[\"cancelled\"] = (orders[\"order_status\"] == \"Cancelled\").astype(int)\n\ndeliveries[\"dispatch_date\"] = pd.to_datetime(deliveries[\"dispatch_date\"], errors=\"coerce\")\ndeliveries[\"delivery_date\"] = pd.to_datetime(deliveries[\"delivery_date\"], errors=\"coerce\")\ndeliveries[\"transit_days\"] = (\n    deliveries[\"delivery_date\"] - deliveries[\"dispatch_date\"]\n).dt.days\nreal_transit = deliveries.loc[\n    deliveries[\"transit_days\"].notna() & (deliveries[\"transit_days\"] >= 0), \"transit_days\"\n].astype(float).to_numpy()\n\n# customer_history: what each real customer did BEFORE 2026 (known before any experiment starts).\nhistory = (\n    orders[orders[\"order_date\"] < \"2026-01-01\"]\n    .merge(payments[[\"order_id\", \"amount\"]], on=\"order_id\", validate=\"one_to_one\")\n    .groupby(\"customer_id\")\n    .agg(orders_before=(\"order_id\", \"count\"), spend_before=(\"amount\", \"sum\"))\n    .reset_index()\n)\ncustomer_history = customers[[\"customer_id\", \"country\"]].merge(\n    history, on=\"customer_id\", how=\"left\", validate=\"one_to_one\"\n)\ncustomer_history[[\"orders_before\", \"spend_before\"]] = customer_history[[\"orders_before\", \"spend_before\"]].fillna(0)\n\n# ---------------------------------------------------------------------------------------\n# SIMULATED pilots. TradeFlow has no experiment logs, so these two pilots are simulated from\n# TradeFlow's REAL baselines (transit times, cancellation rate, order values). Because we\n# built them, we know the true effect, which lets us check our analysis against the truth.\n# ---------------------------------------------------------------------------------------\nsim = np.random.default_rng(7000)\nbase_cancel_rate = orders[\"cancelled\"].mean()\norder_values = payments[\"amount\"].to_numpy()\n\nn_express = 600\nexpress_pilot = pd.DataFrame({\n    \"arm\": [\"standard\"] * n_express + [\"express\"] * n_express,\n    \"transit_days\": np.concatenate([\n        sim.choice(real_transit, n_express),\n        sim.choice(real_transit, n_express) - 0.5,\n    ]),\n    \"order_value\": sim.choice(order_values, 2 * n_express),\n})\n\nn_reminder = 1100\nreminder_pilot = pd.DataFrame({\n    \"arm\": [\"control\"] * n_reminder + [\"reminder\"] * n_reminder,\n    \"cancelled\": np.concatenate([\n        (sim.random(n_reminder) < base_cancel_rate).astype(int),\n        (sim.random(n_reminder) < 0.028).astype(int),\n    ]),\n    \"order_value\": sim.choice(order_values, 2 * n_reminder),\n})\n\n# For this lesson the reminder pilot also records the customer's country (assigned at random,\n# so in truth the reminder works equally well everywhere).\nsim2 = np.random.default_rng(7400)\nreminder_pilot[\"country\"] = sim2.choice(customers[\"country\"].to_numpy(), size=len(reminder_pilot))\n\n# novelty_pilot: a 12-week express-lane test, 100 deliveries per arm per week (a larger future\n# volume than today's, to keep the illustration clear).\n# SIMULATED: the express lane saves a lot at first (it is new and exciting), but the saving fades.\nweeks = np.repeat(np.arange(1, 13), 100)\ntrue_saving = 0.2 + 1.5 * np.exp(-(np.arange(1, 13) - 1) / 2.5)        # days saved each week\nnovelty_pilot = pd.DataFrame({\n    \"week\": np.concatenate([weeks, weeks]),\n    \"arm\": [\"standard\"] * len(weeks) + [\"express\"] * len(weeks),\n    \"transit_days\": np.concatenate([\n        sim2.choice(real_transit, len(weeks)),\n        sim2.choice(real_transit, len(weeks)) - np.repeat(true_saving, 100),\n    ]),\n})\n\nrng = np.random.default_rng(7401)\n",
 "preloaded": [
  "reminder_pilot",
  "novelty_pilot",
  "base_cancel_rate",
  "real_transit",
  "rng",
  "stats"
 ],
 "title": "7.4 When experiments go wrong: traps and honest checks",
 "tables": [],
 "intro": "You have designed the test (Lesson 7.1), analysed it (7.2) and sized it (7.3). The numbers look good. But experienced experimenters know that <b>a clean-looking result can still be wrong</b>. In this last lesson of the module you will learn the four traps that catch people who skip the checks, and how to spot each one with code:<br><br>1. <b>The experiment itself was broken.</b> The groups are not the size they should be, which signals a bug (a <b>sample ratio mismatch</b>).<br>2. <b>The effect is not stable.</b> It looked great in the first weeks and faded (a <b>novelty effect</b>).<br>3. <b>Too many slices.</b> Cutting the results by country, device or customer type until something is significant (the multiple-testing trap of Lesson 5.4 again).<br>4. <b>Over-trusting a single result.</b> A single experiment is one draw from a spread of possible outcomes, and the “significant” ones tend to exaggerate.<br><br>You will end by checking, with a simulation where we know the truth, that the analysis methods of this module really keep their promises: confidence intervals that contain the truth 95% of the time, and the power you planned for. The tables are <code>reminder_pilot</code> (now with a <code>country</code> column), <code>novelty_pilot</code> (a 12-week express-lane test with a <code>week</code> column) and the baseline objects from earlier lessons. As before, all experiment data here is <b>simulated</b> from TradeFlow's real baselines.",
 "steps": [
  {
   "type": "explain",
   "title": "Trap 1: the experiment was not what you think it was",
   "body": "<p>Before you read any result, check that the experiment ran as designed. The simplest and most powerful check is the <b>sample ratio mismatch (SRM)</b> test. If you assigned customers 50/50, you expect roughly 50/50 in the data. Chance can make the split slightly uneven (1,085 against 1,115, say), but a large imbalance cannot be chance, and means <b>something other than the coin flip decided who ended up in each arm</b>.</p>\n<p>Real causes are mundane and common: the treatment page crashes for some users so their events are never logged, a redirect drops people, bots hit one version, a data pipeline loses rows. In each case the people who disappear are not random, which quietly breaks the randomisation.</p>\n<p>The test is a <b>chi-square goodness-of-fit test</b> (a cousin of the chi-square test in Lesson 5.3): compare the observed arm sizes with the expected sizes. H₀ says the assignment really was 50/50. A tiny p-value is a red flag.</p>\n<div class=\"callout watch\"><b>Treat an SRM as a stop sign.</b> Most teams use a strict cut-off such as p &lt; 0.001 for this check, because a false alarm costs little and a missed one invalidates the whole experiment. If the check fails, do not analyse the effect: find and fix the cause first.</div>"
  },
  {
   "type": "try",
   "title": "Check three arm splits",
   "body": "<p>We test three scenarios, all with about 2,200 orders: a perfect split, a slightly uneven one, and a suspicious one.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>scenarios = [(\"Healthy split\", [1100, 1100]), ...]</code>: A list of tuples. Each holds a label and the two arm counts [control, treatment].</li><li><code>expected = [sum(counts) / 2, sum(counts) / 2]</code>: What we would expect under a perfect 50/50 split: half of the total in each arm.</li><li><code>result = stats.chisquare(counts, expected)</code>: <code>stats.chisquare(observed, expected)</code> is the chi-square goodness-of-fit test. It measures how far the observed counts are from the expected ones, in the same spirit as Lesson 5.3's formula Σ (observed − expected)² ÷ expected.</li><li><code>result.pvalue</code>: The probability of an imbalance this large if the assignment really was 50/50.</li></ol>\n<p><b>Reading the result.</b> The healthy split has p = 1.0 (as even as it could be). The slightly uneven split (1,085 vs 1,115) has p = 0.5224: perfectly normal. The suspicious split (1,010 vs 1,190) has p = 0.0001: far below 0.001. Chance essentially never produces that imbalance, so <b>something is wrong with the experiment</b> and no conclusion about the effect should be drawn until it is found.</p>",
   "code": "scenarios = [\n    (\"Healthy split\", [1100, 1100]),\n    (\"Slightly uneven\", [1085, 1115]),\n    (\"Suspicious split\", [1010, 1190]),\n]\n\nfor label, counts in scenarios:\n    expected = [sum(counts) / 2, sum(counts) / 2]\n    result = stats.chisquare(counts, expected)\n    print(label + \":\", counts, \"-> chi-square p-value\", round(result.pvalue, 4))\n"
  },
  {
   "id": "st-7-4-ex1",
   "type": "exercise",
   "title": "Your turn: is a 1,010 against 1,190 split a problem?",
   "body": "<p>A test was designed as a 50/50 split of 2,200 orders but the data shows <b>1,010 in the control arm and 1,190 in the treatment arm</b>. Run <code>stats.chisquare(counts, expected)</code> with <code>counts = [1010, 1190]</code> and the expected counts being half of the total in each arm. Print the p-value rounded to 4 decimals.</p>\n<p>Your output should be <code>0.0001</code>.</p>\n<p><b>Think before you type:</b> a p-value this tiny means the imbalance is not chance. What would you do next? You would not analyse the effect. You would look for the bug.</p>\n<p><b>Python connection:</b> <code>sum(counts) / 2</code> is half the total. <code>result.pvalue</code> holds the p-value.</p>",
   "starter": "# stats is already loaded\n\n# Write your code below\n",
   "hints": [
    "counts = [1010, 1190]; expected = [sum(counts) / 2, sum(counts) / 2]; result = stats.chisquare(counts, expected).",
    "counts = [1010, 1190]\nexpected = [sum(counts) / 2, sum(counts) / 2]\nresult = stats.chisquare(counts, expected)\nprint(round(result.pvalue, 4))\n"
   ],
   "solution": "counts = [1010, 1190]\nexpected = [sum(counts) / 2, sum(counts) / 2]\nresult = stats.chisquare(counts, expected)\nprint(round(result.pvalue, 4))\n",
   "ordered": true
  },
  {
   "id": "st-7-4-c1",
   "type": "check",
   "title": "An A/B test shows a striking improvement, but the arms contain 48,200 and 51,800 users instead of 50,000 each. What should you do?",
   "body": "<p>Think about what a sample ratio mismatch means.</p>",
   "options": [
    "Celebrate: the result is clearly significant",
    "Run a sample ratio mismatch test. A split this uneven is very unlikely by chance, so investigate the cause and do not trust the effect estimate until the experiment is fixed",
    "Randomly delete users from the larger arm until the arms match, then analyse",
    "Ignore it, because a 3.6% difference is small"
   ],
   "answer": 1,
   "why": [
    "A striking result from a broken experiment is just a striking error.",
    "Correct. With 100,000 users, a 48,200 to 51,800 split is wildly unlikely by chance (p is astronomically small). Something removed users non-randomly.",
    "Deleting users does not repair the problem: the users who vanished were not random, so the remaining groups are still different.",
    "A small-looking percentage can be hugely significant with 100,000 users. What matters is the p-value from the SRM test."
   ]
  },
  {
   "type": "explain",
   "title": "Trap 2: the effect that fades",
   "body": "<p>New things are exciting. Customers click a new feature because it is new, and drivers push a new lane harder because they are being watched. This is a <b>novelty effect</b>: the early benefit is larger than the lasting one. (The opposite exists too: a <b>primacy effect</b>, where users need time to adapt before they benefit.)</p>\n<p>If you average over the whole test, the early excitement inflates the overall estimate, and if you launch on that number you will be disappointed later. The defence is to <b>look at the effect over time</b>:</p>\n<ul><li>Plot the measured difference <b>by week</b> (or day) and look for a trend.</li>\n<li>Run the test for <b>whole weekly cycles</b>, and long enough for the early effect to settle, especially for changes that customers see repeatedly.</li>\n<li>Base the decision on the <b>later weeks</b>, or report both the early and the late estimate.</li></ul>\n<p>Weekly estimates from a modest sample are noisy, so look at the overall <b>pattern</b> and at blocks of weeks rather than at any single week.</p>"
  },
  {
   "type": "try",
   "title": "A 12-week test where the benefit fades",
   "body": "<p>In the simulated 12-week express-lane test, the true saving starts high and settles. We measure the difference week by week.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>for week in range(1, 13):</code>: A loop over weeks 1 to 12. <code>range(1, 13)</code> counts from 1 to 12 (the end number is not included).</li><li><code>this_week = novelty_pilot[novelty_pilot[\"week\"] == week]</code>: The rows belonging to the current week.</li><li><code>standard = this_week.loc[this_week[\"arm\"] == \"standard\", \"transit_days\"]</code>: That week's transit times for the standard arm. The express arm follows the same way.</li><li><code>rows.append((week, express.mean() - standard.mean()))</code>: Store the measured saving for that week (express minus standard, so negative means days saved).</li><li><code>weekly[\"saving\"].iloc[:4].mean()</code>: <code>.iloc[:4]</code> picks the first four rows (weeks 1 to 4) and <code>.iloc[-4:]</code> the last four (weeks 9 to 12). Averaging blocks of weeks smooths out week-to-week noise.</li><li><code>plt.axhline(overall, ...)</code>: A horizontal dashed line at the overall average, for comparison with the weekly points.</li></ol>\n<p><b>Reading the result.</b> The overall average over 12 weeks is a saving of <b>0.63 days</b>. But the first four weeks show about <b>1.07 days</b> saved, and the last four only about <b>0.38 days</b>. The week-1 estimate (1.15 days) is more than four times the week-12 estimate (0.25 days). A decision-maker who trusted the overall average would expect a saving of about 0.6 days. The later weeks suggest the lasting benefit is closer to 0.4 days, which may not cover the lane's cost.</p>",
   "code": "rows = []\nfor week in range(1, 13):\n    this_week = novelty_pilot[novelty_pilot[\"week\"] == week]\n    standard = this_week.loc[this_week[\"arm\"] == \"standard\", \"transit_days\"]\n    express = this_week.loc[this_week[\"arm\"] == \"express\", \"transit_days\"]\n    rows.append((week, express.mean() - standard.mean()))\n\nweekly = pd.DataFrame(rows, columns=[\"week\", \"saving\"])\noverall = (novelty_pilot.loc[novelty_pilot[\"arm\"] == \"express\", \"transit_days\"].mean()\n           - novelty_pilot.loc[novelty_pilot[\"arm\"] == \"standard\", \"transit_days\"].mean())\n\nprint(\"Average difference over all 12 weeks:\", round(overall, 3), \"days\")\nprint(\"First 4 weeks:\", round(weekly[\"saving\"].iloc[:4].mean(), 3), \"days\")\nprint(\"Last 4 weeks:\", round(weekly[\"saving\"].iloc[-4:].mean(), 3), \"days\")\n\nplt.plot(weekly[\"week\"], weekly[\"saving\"], marker=\"o\", color=\"#4fc3f7\", label=\"Measured difference each week\")\nplt.axhline(overall, color=\"#f5b301\", linestyle=\"--\", label=\"Overall average\")\nplt.axhline(0, color=\"#ff7b7b\", linewidth=1)\nplt.title(\"The express-lane effect fades over 12 weeks\")\nplt.xlabel(\"Week of the test\")\nplt.ylabel(\"Express minus standard (days)\")\nplt.legend()\nplt.show()\n"
  },
  {
   "id": "st-7-4-ex2",
   "type": "exercise",
   "title": "Your turn: first week against last week",
   "body": "<p>In <code>novelty_pilot</code>, calculate the measured difference in average <code>transit_days</code> (express minus standard) for <b>week 1</b> and for <b>week 12</b>. Print two lines: week 1 first, then week 12, each rounded to 3 decimals.</p>\n<p>Your output should be <code>-1.15</code> then <code>-0.248</code>.</p>\n<p><b>Think before you type:</b> a negative number means the express lane saved time. Compare the two weeks: the early benefit is much larger than the late one.</p>\n<p><b>Python connection:</b> <code>novelty_pilot[novelty_pilot[\"week\"] == 1]</code> keeps one week's rows. Then pick each arm with <code>.loc[condition, \"transit_days\"]</code>.</p>",
   "starter": "# novelty_pilot is already loaded\n\n# Write your code below\n",
   "hints": [
    "For each week: this_week = novelty_pilot[novelty_pilot[\"week\"] == week]; standard and express are the transit_days of each arm; take express.mean() - standard.mean().",
    "savings = []\nfor week in [1, 12]:\n    this_week = novelty_pilot[novelty_pilot[\"week\"] == week]\n    standard = this_week.loc[this_week[\"arm\"] == \"standard\", \"transit_days\"]\n    express = this_week.loc[this_week[\"arm\"] == \"express\", \"transit_days\"]\n    savings.append(express.mean() - standard.mean())\nprint(round(savings[0], 3))\nprint(round(savings[1], 3))\n"
   ],
   "solution": "savings = []\nfor week in [1, 12]:\n    this_week = novelty_pilot[novelty_pilot[\"week\"] == week]\n    standard = this_week.loc[this_week[\"arm\"] == \"standard\", \"transit_days\"]\n    express = this_week.loc[this_week[\"arm\"] == \"express\", \"transit_days\"]\n    savings.append(express.mean() - standard.mean())\nprint(round(savings[0], 3))\nprint(round(savings[1], 3))\n",
   "ordered": true
  },
  {
   "id": "st-7-4-c2",
   "type": "check",
   "title": "A test of a new feature averaged over 8 weeks shows a +6% improvement, but the weekly numbers fall steadily from +14% in week 1 to +1% in week 8. What should you report?",
   "body": "<p>Think about novelty effects.</p>",
   "options": [
    "+6%: it is the average, so it is the most accurate figure",
    "+14%: the best result shows the potential",
    "The effect is fading. The latest weeks suggest a small lasting benefit, so I would not forecast +6%. Either run longer to see where it settles or base the forecast on the later weeks",
    "Delete the first weeks because they are unusual"
   ],
   "answer": 2,
   "why": [
    "The average hides the trend. Launching on +6% would likely disappoint.",
    "The early peak is probably a novelty effect and is the least representative of the long-run effect.",
    "Correct. When the effect trends down, the long-run effect is better estimated by the later weeks, and the trend itself is part of the finding.",
    "Dropping inconvenient data after seeing it is not acceptable. Report the whole pattern and be transparent."
   ]
  },
  {
   "type": "explain",
   "title": "Trap 3: too many slices",
   "body": "<p>The headline result is in. Someone asks: “Does it work in every country? For new customers? For card payers?” Each slice is a new hypothesis test, and the multiple-testing trap of Lesson 5.4 applies: if you cut the data twenty ways, you will find something “significant” by luck.</p>\n<p>Slicing is valuable for <i>understanding</i> an effect, but it needs discipline:</p>\n<ul><li><b>Decide the slices in advance</b> and keep the number small.</li>\n<li><b>Correct for the number of slices</b> (for example Bonferroni: α divided by the number of slices).</li>\n<li><b>Treat unplanned slices as leads</b> to confirm in a new test.</li>\n<li><b>Remember that slices are smaller</b> and therefore have far less power. A subgroup that is “not significant” may simply be too small to tell.</li></ul>\n<div class=\"callout watch\"><b>The difference between “significant” and “not significant” is not itself significant.</b> If the reminder is significant in Kenya (p = 0.04) and not in Nigeria (p = 0.45), it does <b>not</b> follow that the reminder works in Kenya and not in Nigeria. The two results may be perfectly consistent with the <i>same</i> effect in both, with Nigeria simply having fewer cancellations to learn from. To claim the effect differs between groups, you must test the <i>difference</i> directly, with a pre-planned interaction test.</div>"
  },
  {
   "type": "try",
   "title": "The reminder effect by country",
   "body": "<p>In the simulated pilot, the reminder works equally well in every country (we built it that way). We now slice the results by country and see what happens.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>for country in sorted(reminder_pilot[\"country\"].unique()):</code>: A loop over the five countries in alphabetical order. <code>.unique()</code> lists each distinct value once and <code>sorted(...)</code> orders them.</li><li><code>part = reminder_pilot[reminder_pilot[\"country\"] == country]</code>: The pilot rows for one country.</li><li><code>control = part.loc[part[\"arm\"] == \"control\", \"cancelled\"]</code>: That country's control-arm outcomes (0 or 1 per order). The reminder arm follows the same way.</li><li><code>z = (p_t - p_c) / np.sqrt(pooled * (1 - pooled) * (1 / n_c + 1 / n_t))</code>: The two-proportion z statistic of Lesson 5.3, computed inside each country.</li><li><code>2 * stats.norm.sf(abs(z))</code>: The two-sided p-value.</li><li><code>0.05 / len(by_country)</code>: The Bonferroni threshold: 0.05 divided by the number of countries tested (5).</li></ol>\n<p><b>Reading the result.</b> The reminder reduced cancellations in <i>every</i> country, but by different amounts: by about 3.3, 3.7 and 4.8 points in Ghana, Kenya and South Africa, but only 0.8 and 1.2 points in Nigeria and Rwanda. Two countries (Kenya and South Africa) show p &lt; 0.05 on their own. Nobody should conclude “the reminder works only in Kenya and South Africa”. With about 400 to 470 orders per country, each slice has little power, and the differences between countries are what chance does to small samples. After the Bonferroni correction (threshold 0.01), <b>no country</b> is individually significant. The honest message: the overall effect is clear, and the data cannot tell us whether it differs by country.</p>",
   "code": "rows = []\nfor country in sorted(reminder_pilot[\"country\"].unique()):\n    part = reminder_pilot[reminder_pilot[\"country\"] == country]\n    control = part.loc[part[\"arm\"] == \"control\", \"cancelled\"]\n    treatment = part.loc[part[\"arm\"] == \"reminder\", \"cancelled\"]\n    n_c, n_t = len(control), len(treatment)\n    p_c, p_t = control.mean(), treatment.mean()\n    pooled = (control.sum() + treatment.sum()) / (n_c + n_t)\n    z = (p_t - p_c) / np.sqrt(pooled * (1 - pooled) * (1 / n_c + 1 / n_t))\n    rows.append((country, n_c + n_t, p_c * 100, p_t * 100, (p_t - p_c) * 100, 2 * stats.norm.sf(abs(z))))\n\nby_country = pd.DataFrame(rows, columns=[\"country\", \"orders\", \"control_%\", \"reminder_%\", \"difference_points\", \"p_value\"])\nprint(by_country.round(3).to_string(index=False))\nprint()\nprint(\"Countries with p < 0.05:\", int((by_country[\"p_value\"] < 0.05).sum()))\nprint(\"Bonferroni threshold for\", len(by_country), \"countries:\", round(0.05 / len(by_country), 3))\nprint(\"Countries passing Bonferroni:\", int((by_country[\"p_value\"] < 0.05 / len(by_country)).sum()))\n"
  },
  {
   "id": "st-7-4-ex3",
   "type": "exercise",
   "title": "Your turn: the reminder in Kenya",
   "body": "<p>Use only the pilot rows where <code>country</code> is <b>Kenya</b>. Run the two-proportion z-test comparing the reminder arm with the control arm (pooled standard error). Print the two-sided p-value rounded to 4 decimals.</p>\n<p>Your output should be <code>0.0426</code>.</p>\n<p><b>Think before you type:</b> this p-value is just below 0.05, which looks like a win. But it is one of five slices and the Bonferroni threshold is 0.01, so it does not survive correction.</p>\n<p><b>Python connection:</b> <code>part = reminder_pilot[reminder_pilot[\"country\"] == \"Kenya\"]</code> keeps the Kenyan rows. The rest is the z-test you know.</p>",
   "starter": "# reminder_pilot, np and stats are already loaded\n\n# Write your code below\n",
   "hints": [
    "control = part.loc[part[\"arm\"] == \"control\", \"cancelled\"]; treatment likewise with \"reminder\"; pooled = (control.sum() + treatment.sum()) / (len(control) + len(treatment)).",
    "part = reminder_pilot[reminder_pilot[\"country\"] == \"Kenya\"]\ncontrol = part.loc[part[\"arm\"] == \"control\", \"cancelled\"]\ntreatment = part.loc[part[\"arm\"] == \"reminder\", \"cancelled\"]\nn_c, n_t = len(control), len(treatment)\npooled = (control.sum() + treatment.sum()) / (n_c + n_t)\nz = (treatment.mean() - control.mean()) / np.sqrt(pooled * (1 - pooled) * (1 / n_c + 1 / n_t))\nprint(round(2 * stats.norm.sf(abs(z)), 4))\n"
   ],
   "solution": "part = reminder_pilot[reminder_pilot[\"country\"] == \"Kenya\"]\ncontrol = part.loc[part[\"arm\"] == \"control\", \"cancelled\"]\ntreatment = part.loc[part[\"arm\"] == \"reminder\", \"cancelled\"]\nn_c, n_t = len(control), len(treatment)\npooled = (control.sum() + treatment.sum()) / (n_c + n_t)\nz = (treatment.mean() - control.mean()) / np.sqrt(pooled * (1 - pooled) * (1 / n_c + 1 / n_t))\nprint(round(2 * stats.norm.sf(abs(z)), 4))\n",
   "ordered": true
  },
  {
   "id": "st-7-4-ex4",
   "type": "exercise",
   "title": "Your turn: how many countries survive the correction?",
   "body": "<p>Run the same z-test for every country (in alphabetical order, as in the lesson) and collect the five p-values in a NumPy array. Print two whole numbers on separate lines: how many countries have p below 0.05, then how many have p below the Bonferroni threshold <code>0.05 / len(p_values)</code>.</p>\n<p>Your output should be <code>2</code> then <code>0</code>.</p>\n<p><b>Python connection:</b> <code>p_values.append(...)</code> adds to a list inside the loop. <code>np.array(p_values)</code> turns it into an array. <code>(p_values &lt; 0.05).sum()</code> counts the True values.</p>",
   "starter": "# reminder_pilot, np and stats are already loaded\n\n# Write your code below\n",
   "hints": [
    "Loop over sorted(reminder_pilot[\"country\"].unique()), compute z and p for each, append p to a list, then count.",
    "p_values = []\nfor country in sorted(reminder_pilot[\"country\"].unique()):\n    part = reminder_pilot[reminder_pilot[\"country\"] == country]\n    control = part.loc[part[\"arm\"] == \"control\", \"cancelled\"]\n    treatment = part.loc[part[\"arm\"] == \"reminder\", \"cancelled\"]\n    n_c, n_t = len(control), len(treatment)\n    pooled = (control.sum() + treatment.sum()) / (n_c + n_t)\n    z = (treatment.mean() - control.mean()) / np.sqrt(pooled * (1 - pooled) * (1 / n_c + 1 / n_t))\n    p_values.append(2 * stats.norm.sf(abs(z)))\np_values = np.array(p_values)\nprint(int((p_values < 0.05).sum()))\nprint(int((p_values < 0.05 / len(p_values)).sum()))\n"
   ],
   "solution": "p_values = []\nfor country in sorted(reminder_pilot[\"country\"].unique()):\n    part = reminder_pilot[reminder_pilot[\"country\"] == country]\n    control = part.loc[part[\"arm\"] == \"control\", \"cancelled\"]\n    treatment = part.loc[part[\"arm\"] == \"reminder\", \"cancelled\"]\n    n_c, n_t = len(control), len(treatment)\n    pooled = (control.sum() + treatment.sum()) / (n_c + n_t)\n    z = (treatment.mean() - control.mean()) / np.sqrt(pooled * (1 - pooled) * (1 / n_c + 1 / n_t))\n    p_values.append(2 * stats.norm.sf(abs(z)))\np_values = np.array(p_values)\nprint(int((p_values < 0.05).sum()))\nprint(int((p_values < 0.05 / len(p_values)).sum()))\n",
   "ordered": true
  },
  {
   "id": "st-7-4-c3",
   "type": "check",
   "title": "After a test with no overall effect, an analyst reports “the new design wins among customers aged 25–34 in Nigeria on mobile (p = 0.03)”, after examining 30 segments. What is the best assessment?",
   "body": "<p>Remember the lottery of false alarms.</p>",
   "options": [
    "A real discovery: p < 0.05",
    "Very likely a false alarm. With 30 segments, one or two p-values below 0.05 are expected by chance, so it is at most a lead to test in a new, pre-planned experiment",
    "Proof that the overall result is wrong",
    "Proof that the design works for every customer"
   ],
   "answer": 1,
   "why": [
    "The probability of at least one p &lt; 0.05 among 30 null tests is about 78%.",
    "Correct. This is the multiple-testing trap. A Bonferroni threshold would be 0.05 / 30, about 0.0017. Treat the finding as a hypothesis for a new test.",
    "One segment cannot overturn the overall result. It is more likely to be noise.",
    "A single segment says nothing about every customer."
   ]
  },
  {
   "type": "explain",
   "title": "Do our methods keep their promises? Checking against a known truth",
   "body": "<p>Throughout this track, you have used confidence intervals and p-values. Here is how to <i>check</i> that they do what they claim, which is only possible when you know the truth, as in our simulated reminder pilot. The idea is to <b>run the whole experiment thousands of times</b> and see how the analysis behaves:</p>\n<ul><li><b>Coverage:</b> a 95% confidence interval should contain the true effect in about 95% of repeated experiments.</li>\n<li><b>Power:</b> if the effect is real, the share of experiments that detect it should match the power you planned (about 80%).</li>\n<li><b>Bias among the winners:</b> experiments that reach significance tend to have <b>exaggerated</b> estimates. Small experiments only reach significance when luck pushes the estimate far from the truth. This is called the <b>winner's curse</b>, and it is why the effect measured in a significant test often shrinks after launch.</li></ul>\n<p>We set the true reminder effect in the simulation: a cancellation rate of 2.8% with the reminder against the real baseline of 5.29%, a true drop of 2.49 percentage points. Now we repeat the 1,100-per-arm pilot 5,000 times.</p>"
  },
  {
   "type": "try",
   "title": "Repeat the pilot 5,000 times",
   "body": "<p>Each of the 5,000 simulated pilots has 1,100 orders per arm. We run the exact analysis of Lesson 7.2 on every one.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>cancelled_control = rng.binomial(n, true_control, n_experiments)</code>: <code>rng.binomial(n, p, size)</code> simulates counts of successes. Here: for each of 5,000 experiments, how many of 1,100 control orders are cancelled if each has probability <code>true_control</code> of cancelling. The result is an array of 5,000 counts.</li><li><code>p_c = cancelled_control / n</code>: Turn counts into rates, for all 5,000 experiments at once.</li><li><code>gap = p_t - p_c</code>: The estimated difference in every experiment.</li><li><code>se_gap = np.sqrt(p_c * (1 - p_c) / n + p_t * (1 - p_t) / n)</code>: The unpooled standard error in every experiment.</li><li><code>covered = (low &lt;= true_gap) &amp; (true_gap &lt;= high)</code>: True when the true gap lies inside the experiment's interval. The <code>&amp;</code> means “and”.</li><li><code>z = gap / np.sqrt(pooled * (1 - pooled) * 2 / n)</code>: The pooled z statistic. With equal arm sizes the noise formula simplifies to this.</li><li><code>significant = 2 * stats.norm.sf(np.abs(z)) &lt; 0.05</code>: True for the experiments that would have been declared significant.</li><li><code>gap[significant].mean()</code>: The average estimate among only the significant experiments.</li></ol>\n<p><b>Reading the result.</b> The 95% interval contained the true effect in <b>95.2%</b> of the experiments, as promised. The test detected the effect in <b>85.1%</b> of them, in line with the power we planned. On average the estimates are right (-2.50 points against a truth of -2.49), but <b>among the significant experiments the average estimate is a bit bigger</b> (-2.72 points): the winner's curse. The exaggeration is mild here because the test is well powered. It gets much worse for small, underpowered tests. The pilot from Lesson 7.2 estimated a drop of 2.64 points, comfortably inside the range of the repeated experiments around the true 2.49.</p>",
   "code": "n = 1100\nn_experiments = 5000\ntrue_control = base_cancel_rate\ntrue_treatment = 0.028\ntrue_gap = true_treatment - true_control\n\ncancelled_control = rng.binomial(n, true_control, n_experiments)\ncancelled_treatment = rng.binomial(n, true_treatment, n_experiments)\n\np_c = cancelled_control / n\np_t = cancelled_treatment / n\ngap = p_t - p_c\n\nse_gap = np.sqrt(p_c * (1 - p_c) / n + p_t * (1 - p_t) / n)\nlow = gap - 1.96 * se_gap\nhigh = gap + 1.96 * se_gap\ncovered = (low <= true_gap) & (true_gap <= high)\n\npooled = (cancelled_control + cancelled_treatment) / (2 * n)\nz = gap / np.sqrt(pooled * (1 - pooled) * 2 / n)\nsignificant = 2 * stats.norm.sf(np.abs(z)) < 0.05\n\nprint(\"True effect:\", round(true_gap * 100, 2), \"percentage points\")\nprint(\"Share of experiments whose 95% interval contained the truth:\", round(covered.mean(), 3))\nprint(\"Share of experiments that detected the effect (power):\", round(significant.mean(), 3))\nprint(\"Average estimate over all experiments:\", round(gap.mean() * 100, 2), \"points\")\nprint(\"Average estimate among the significant ones:\", round(gap[significant].mean() * 100, 2), \"points\")\n"
  },
  {
   "id": "st-7-4-ex5",
   "type": "exercise",
   "title": "Your turn: measure the coverage of a confidence interval",
   "body": "<p>Repeat the simulation yourself. Follow this order exactly: <code>n = 1100</code>; <code>cancelled_control = rng.binomial(n, true_control, 5000)</code> then <code>cancelled_treatment = rng.binomial(n, true_treatment, 5000)</code>, where <code>true_control = base_cancel_rate</code> (already loaded) and <code>true_treatment = 0.028</code>. Compute each experiment's gap and the unpooled standard error, build the 95% interval (gap ± 1.96 × standard error), and print the share of experiments whose interval contains the true gap (<code>true_treatment - true_control</code>), rounded to 3 decimals.</p>\n<p>Your output should be <code>0.952</code>.</p>\n<p><b>Think before you type:</b> a result very close to 0.95 shows the method keeps its promise.</p>",
   "starter": "# np, stats, rng and base_cancel_rate are already loaded\n\n# Write your code below\n",
   "hints": [
    "p_c = cancelled_control / n; p_t = cancelled_treatment / n; gap = p_t - p_c; se_gap = np.sqrt(p_c * (1 - p_c) / n + p_t * (1 - p_t) / n); covered = (gap - 1.96 * se_gap <= true_gap) & (true_gap <= gap + 1.96 * se_gap).",
    "n = 1100\ntrue_control = base_cancel_rate\ntrue_treatment = 0.028\ncancelled_control = rng.binomial(n, true_control, 5000)\ncancelled_treatment = rng.binomial(n, true_treatment, 5000)\np_c = cancelled_control / n\np_t = cancelled_treatment / n\ngap = p_t - p_c\nse_gap = np.sqrt(p_c * (1 - p_c) / n + p_t * (1 - p_t) / n)\ncovered = (gap - 1.96 * se_gap <= true_treatment - true_control) & (true_treatment - true_control <= gap + 1.96 * se_gap)\nprint(round(covered.mean(), 3))\n"
   ],
   "solution": "n = 1100\ntrue_control = base_cancel_rate\ntrue_treatment = 0.028\ncancelled_control = rng.binomial(n, true_control, 5000)\ncancelled_treatment = rng.binomial(n, true_treatment, 5000)\np_c = cancelled_control / n\np_t = cancelled_treatment / n\ngap = p_t - p_c\nse_gap = np.sqrt(p_c * (1 - p_c) / n + p_t * (1 - p_t) / n)\ncovered = (gap - 1.96 * se_gap <= true_treatment - true_control) & (true_treatment - true_control <= gap + 1.96 * se_gap)\nprint(round(covered.mean(), 3))\n",
   "ordered": true
  },
  {
   "type": "explain",
   "title": "Writing up an experiment, and what you should take away",
   "body": "<p>A good experiment report fits on one page and follows the same structure every time. Here is a template, filled in for the reminder pilot:</p>\n<table class=\"mini\"><tr><th>Section</th><th>Content</th></tr>\n<tr><td><b>Question and hypothesis</b></td><td>Does an order-confirmation reminder reduce cancellations?</td></tr>\n<tr><td><b>Design</b></td><td>Randomised by order, 1,100 per arm, 50/50, primary metric cancellation rate, guardrail average order value (harm limit −5%).</td></tr>\n<tr><td><b>Validity checks</b></td><td>Sample ratio check passed (1,100 / 1,100). Groups balanced.</td></tr>\n<tr><td><b>Result</b></td><td>Cancellations fell from 4.9% to 2.3% (−2.6 points, 95% interval −4.2 to −1.1, p &lt; 0.001).</td></tr>\n<tr><td><b>Guardrail</b></td><td>Order value −1.6% (interval −7.8% to +4.5%): inconclusive against the −5% limit.</td></tr>\n<tr><td><b>Caveats</b></td><td>Simulated pilot length of about 9 months at current volume. No evidence of differences by country (underpowered). Possible fading of the effect should be monitored.</td></tr>\n<tr><td><b>Recommendation</b></td><td>Roll out with a small holdback group and monitor order value; revisit after a quarter.</td></tr></table>\n<ul><li>Check the experiment was valid before reading any result: <b>sample ratio mismatch</b> test.</li>\n<li>Watch the effect <b>over time</b>: novelty effects inflate early results.</li>\n<li>Pre-specify a few slices and <b>correct for multiple testing</b>. “Significant here, not there” is not a difference.</li>\n<li>Intervals cover as promised, but <b>significant results tend to exaggerate</b> (winner's curse), especially in small tests.</li></ul>\n<p><b>Interview questions to practise</b></p>\n<ol><li><i>“What is a sample ratio mismatch and what do you do about it?”</i> Model answer: “The arm sizes differ from the designed split by more than chance allows, tested with a chi-square test. It signals a problem in assignment or logging, so I stop and investigate before analysing the effect.”</li>\n<li><i>“What is a novelty effect and how do you detect it?”</i> Model answer: “An early boost that fades as the change stops being new. I plot the effect over time, run the test for enough weeks, and base the forecast on the later period.”</li>\n<li><i>“Your A/B test is not significant overall, but one segment is. What do you say?”</i> Model answer: “That it is a lead rather than a finding, because I looked at many segments, and I would confirm it in a new pre-registered test.”</li></ol>\n<h4>Module 7 recap</h4>\n<ul><li><b>7.1</b> Randomisation, experiment design, balance checks.</li>\n<li><b>7.2</b> Analysing a test: effect, interval, guardrails, business impact.</li>\n<li><b>7.3</b> Sample size, duration at real volume, the peeking problem.</li>\n<li><b>7.4</b> Sample ratio mismatch, novelty effects, slicing, and checking methods against a known truth.</li></ul>\n<p>The final module, <b>Module 8: Statistics in Practice</b>, brings everything together. You will work through full TradeFlow case studies from a business question to a recommendation, choosing the right method, checking assumptions, and communicating results to non-technical decision makers.</p>"
  }
 ]
}
);
