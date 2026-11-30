LESSONS.push(
{
 "id": "st-7-1",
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
 "setup": "import pandas as pd\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy import stats\n\norders = pd.read_csv(\"orders.csv\")\ncustomers = pd.read_csv(\"customers.csv\")\npayments = pd.read_csv(\"payments.csv\")\ndeliveries = pd.read_csv(\"deliveries.csv\")\n\norders[\"order_date\"] = pd.to_datetime(orders[\"order_date\"], errors=\"coerce\")\norders[\"cancelled\"] = (orders[\"order_status\"] == \"Cancelled\").astype(int)\n\ndeliveries[\"dispatch_date\"] = pd.to_datetime(deliveries[\"dispatch_date\"], errors=\"coerce\")\ndeliveries[\"delivery_date\"] = pd.to_datetime(deliveries[\"delivery_date\"], errors=\"coerce\")\ndeliveries[\"transit_days\"] = (\n    deliveries[\"delivery_date\"] - deliveries[\"dispatch_date\"]\n).dt.days\nreal_transit = deliveries.loc[\n    deliveries[\"transit_days\"].notna() & (deliveries[\"transit_days\"] >= 0), \"transit_days\"\n].astype(float).to_numpy()\n\n# customer_history: what each real customer did BEFORE 2026 (known before any experiment starts).\nhistory = (\n    orders[orders[\"order_date\"] < \"2026-01-01\"]\n    .merge(payments[[\"order_id\", \"amount\"]], on=\"order_id\", validate=\"one_to_one\")\n    .groupby(\"customer_id\")\n    .agg(orders_before=(\"order_id\", \"count\"), spend_before=(\"amount\", \"sum\"))\n    .reset_index()\n)\ncustomer_history = customers[[\"customer_id\", \"country\"]].merge(\n    history, on=\"customer_id\", how=\"left\", validate=\"one_to_one\"\n)\ncustomer_history[[\"orders_before\", \"spend_before\"]] = customer_history[[\"orders_before\", \"spend_before\"]].fillna(0)\n\n# ---------------------------------------------------------------------------------------\n# SIMULATED pilots. TradeFlow has no experiment logs, so these two pilots are simulated from\n# TradeFlow's REAL baselines (transit times, cancellation rate, order values). Because we\n# built them, we know the true effect, which lets us check our analysis against the truth.\n# ---------------------------------------------------------------------------------------\nsim = np.random.default_rng(7000)\nbase_cancel_rate = orders[\"cancelled\"].mean()\norder_values = payments[\"amount\"].to_numpy()\n\nn_express = 600\nexpress_pilot = pd.DataFrame({\n    \"arm\": [\"standard\"] * n_express + [\"express\"] * n_express,\n    \"transit_days\": np.concatenate([\n        sim.choice(real_transit, n_express),\n        sim.choice(real_transit, n_express) - 0.5,\n    ]),\n    \"order_value\": sim.choice(order_values, 2 * n_express),\n})\n\nn_reminder = 1100\nreminder_pilot = pd.DataFrame({\n    \"arm\": [\"control\"] * n_reminder + [\"reminder\"] * n_reminder,\n    \"cancelled\": np.concatenate([\n        (sim.random(n_reminder) < base_cancel_rate).astype(int),\n        (sim.random(n_reminder) < 0.028).astype(int),\n    ]),\n    \"order_value\": sim.choice(order_values, 2 * n_reminder),\n})\n\nrng = np.random.default_rng(7101)\n",
 "preloaded": [
  "customer_history",
  "rng",
  "stats"
 ],
 "title": "7.1 Why experiments? Randomisation and designing a test",
 "tables": [],
 "intro": "TradeFlow's Sales Director has launched a <b>loyalty discount</b> that customers can choose to switch on. A month later she brings you a chart: <b>“Customers who use the discount spend far more than customers who do not. The discount works. Let's roll it out to everyone!”</b><br><br>You remember Module 6. A correlation, even a strong one, does not tell you what <i>caused</i> it. Perhaps the discount made customers spend more. Or perhaps the customers who were already big spenders were the ones keen enough to switch it on. The honest way to find out is an <b>experiment</b>: you decide who gets the discount by a coin flip, and then compare. That is an <b>A/B test</b>.<br><br>This lesson teaches the foundation of experimentation: why randomisation is the only reliable way to separate cause from correlation, what the parts of a well-designed experiment are, how to actually assign customers randomly in Python, and how to check that your two groups really are comparable <i>before</i> you run anything. You will use TradeFlow's real customer history (before 2026) for the assignment, and a small <b>simulation</b> to see the trap clearly, because in a simulation we know the true answer.",
 "steps": [
  {
   "type": "explain",
   "title": "The question experiments answer: what would have happened otherwise?",
   "body": "<p>Every “does X work?” question is really a comparison between two worlds for the same customer: the world where she got the discount, and the world where she did not. We can only ever observe <i>one</i> of them. A customer either received the discount or she did not. The world that did not happen is called the <b>counterfactual</b>, and it is exactly what we need.</p>\n<p>Since we cannot see the counterfactual for one customer, we try to find a group of <b>other</b> customers who are alike in every way that matters, and treat them as the stand-in. The whole difficulty is in the words “alike in every way that matters”.</p>\n<div class=\"callout analogy\"><b>Think of testing a new fertiliser.</b> A farmer puts the new fertiliser on the field that already gets the most sun and the best soil, then compares yields with a poor field. The yield is higher. Was it the fertiliser, or the soil? She cannot tell. A fair test would split <i>each</i> field into plots and decide by coin flip which plots get fertiliser.</div>\n<p>That is the idea behind an A/B test. <b>A</b> and <b>B</b> are the two versions: usually A is the <b>control</b> (the current way, or no change) and B is the <b>treatment</b> (the new thing). The people (or orders, or deliveries) are the <b>units</b>. We assign units to A or B <b>at random</b>.</p>"
  },
  {
   "type": "explain",
   "title": "Why self-selection misleads, and why a coin flip fixes it",
   "body": "<p>When customers choose the discount themselves, the group that chose it is different from the group that did not: it is full of keener customers. Anything that influences <i>both</i> who ends up in the group <i>and</i> the outcome is a <b>confounder</b> (Lesson 6.1). Here the confounder is how engaged the customer already is.</p>\n<p>Random assignment breaks the link. Because the coin flip does not know anything about the customer, it cannot favour keen customers. On average, both groups get the same mix of keen and lukewarm customers, the same mix of countries, big and small buyers, and so on. This is true for things you measured <i>and for things you never thought of</i>. That is why randomisation is so powerful: it balances the unknown confounders too.</p>\n<ul><li><b>With self-selection:</b> any gap = (effect of the discount) + (pre-existing differences between the groups).</li>\n<li><b>With random assignment:</b> the pre-existing differences are zero on average, so any gap = (effect of the discount) + (a little random noise). And noise is exactly what the tools of Module 5 can measure.</li></ul>"
  },
  {
   "type": "try",
   "title": "See the trap in a simulation where we know the truth",
   "body": "<p>In real life we never know the true effect. So here we use a <b>simulation</b>: a made-up (but realistic) world where we decide the truth. We set the discount's real effect to exactly <b>2,000</b> per customer, and give every customer a hidden “engagement” level. Then we compare two ways of finding out.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>engagement = rng.normal(0, 1, n)</code>: A hidden number for each of 6,000 customers: how keen they are. <code>rng.normal(0, 1, n)</code> draws n values from a bell curve centred on 0. Most customers are near 0, a few are very keen (positive) or very cool (negative).</li><li><code>baseline = 30000 + 12000 * engagement + rng.normal(0, 8000, n)</code>: What each customer would spend <i>without</i> the discount: a base of 30,000, plus 12,000 for each step of engagement, plus some random noise. Keen customers simply spend more.</li><li><code>opt_in = rng.random(n) &lt; 1 / (1 + np.exp(-1.5 * engagement))</code>: Who switches the discount on? <code>rng.random(n)</code> draws numbers between 0 and 1. The expression on the right is a curve that rises with engagement, so keen customers are far more likely to opt in. The comparison gives True/False for each customer.</li><li><code>spend_observed = baseline + true_effect * opt_in</code>: Opt-in customers get the true 2,000 added to their spend (True counts as 1, False as 0).</li><li><code>observational_gap = spend_observed[opt_in].mean() - spend_observed[~opt_in].mean()</code>: The comparison the Sales Director made: average spend of opt-in customers minus everyone else. The <code>~</code> means “not”.</li><li><code>assigned = rng.random(n) &lt; 0.5</code>: The experiment: a fair coin flip for each customer. It uses no information about the customer at all.</li><li><code>experimental_gap = ...</code>: Compare the two random groups in the same way.</li></ol>\n<p><b>Reading the output.</b> The true effect is 2,000. The Sales Director's comparison says <b>14,170</b>, about <b>7 times too big</b>, because opt-in customers are keener (average engagement 0.51 against -0.52 for the rest). The randomised groups have almost identical engagement (0.02 and -0.00) and the experiment says <b>2,264</b>, close to the truth. The same data, the same discount, a completely different conclusion. Only the way customers were assigned changed.</p>",
   "code": "# A SIMULATED world, so that we know the truth: the discount really adds 2,000 to a customer's spend.\nn = 6000\ntrue_effect = 2000\nengagement = rng.normal(0, 1, n)                       # hidden: how keen each customer is\nbaseline = 30000 + 12000 * engagement + rng.normal(0, 8000, n)\n\n# Observational: keen customers are more likely to opt in to the discount.\nopt_in = rng.random(n) < 1 / (1 + np.exp(-1.5 * engagement))\nspend_observed = baseline + true_effect * opt_in\nobservational_gap = spend_observed[opt_in].mean() - spend_observed[~opt_in].mean()\n\n# Experiment: a coin flip decides who gets the discount.\nassigned = rng.random(n) < 0.5\nspend_experiment = baseline + true_effect * assigned\nexperimental_gap = spend_experiment[assigned].mean() - spend_experiment[~assigned].mean()\n\nprint(\"True effect of the discount:\", true_effect)\nprint(\"Opt-in customers vs the rest (observational gap):\", round(observational_gap))\nprint(\"Randomised groups (experimental gap):\", round(experimental_gap))\nprint()\nprint(\"Average engagement of opt-in customers:\", round(engagement[opt_in].mean(), 2),\n      \"| of the rest:\", round(engagement[~opt_in].mean(), 2))\nprint(\"Average engagement of the two random groups:\", round(engagement[assigned].mean(), 2),\n      \"|\", round(engagement[~assigned].mean(), 2))\n"
  },
  {
   "id": "st-7-1-c1",
   "type": "check",
   "title": "Why does randomly assigning customers to the discount give a trustworthy answer when comparing opt-in customers does not?",
   "body": "<p>Think about confounders.</p>",
   "options": [
    "Random groups are larger",
    "A coin flip cannot be influenced by anything about the customer, so on average the two groups are alike in everything, including things we never measured, and only the discount differs",
    "Opt-in customers are always dishonest",
    "Random assignment makes the effect of the discount bigger"
   ],
   "answer": 1,
   "why": [
    "Size is not the point. A huge self-selected group is still biased.",
    "Correct. Randomisation balances measured and unmeasured confounders in expectation.",
    "Honesty has nothing to do with it. Keen customers simply behave differently.",
    "Randomisation does not change the effect. It lets us measure the real one without bias."
   ]
  },
  {
   "id": "st-7-1-ex1",
   "type": "exercise",
   "title": "Your turn: check that a coin flip balances a hidden trait",
   "body": "<p>Repeat the coin-flip part of the simulation. First draw the hidden engagement of 6,000 customers with <code>engagement = rng.normal(0, 1, 6000)</code>. Then flip a fair coin for each customer with <code>assigned = rng.random(6000) &lt; 0.5</code> (do these two draws in this order). Print two lines: the number of customers assigned to the discount, then the difference in <b>average engagement</b> between the assigned and unassigned groups, rounded to 3 decimals.</p>\n<p>Your output should be <code>2944</code> then <code>0.021</code>.</p>\n<p><b>Think before you type:</b> the difference should be tiny (compare with the 1.0 gap between opt-in and other customers). That is randomisation at work: it balances a trait nobody measured.</p>\n<p><b>Python connection:</b> <code>engagement[assigned]</code> keeps the values where <code>assigned</code> is True. <code>~assigned</code> flips every True to False. <code>assigned.sum()</code> counts the Trues.</p>",
   "starter": "# rng is already loaded\n\n# Write your code below\n",
   "hints": [
    "engagement = rng.normal(0, 1, 6000); assigned = rng.random(6000) < 0.5; then engagement[assigned].mean() - engagement[~assigned].mean().",
    "engagement = rng.normal(0, 1, 6000)\nassigned = rng.random(6000) < 0.5\nprint(int(assigned.sum()))\nprint(round(engagement[assigned].mean() - engagement[~assigned].mean(), 3))\n"
   ],
   "solution": "engagement = rng.normal(0, 1, 6000)\nassigned = rng.random(6000) < 0.5\nprint(int(assigned.sum()))\nprint(round(engagement[assigned].mean() - engagement[~assigned].mean(), 3))\n",
   "ordered": true
  },
  {
   "type": "explain",
   "title": "The anatomy of a well-designed experiment",
   "body": "<p>Before any customer is touched, a good experiment writes down answers to seven questions. If you cannot answer one, you are not ready to start.</p>\n<table class=\"mini\"><tr><th>Question</th><th>For TradeFlow's discount test</th></tr>\n<tr><td><b>1. Hypothesis</b></td><td>H₀: the discount does not change average spend per customer. H₁: it does.</td></tr>\n<tr><td><b>2. Unit of randomisation</b></td><td>The customer. (Not the order: the same customer must always see the same version, or the groups get mixed up.)</td></tr>\n<tr><td><b>3. Treatment and control</b></td><td>Treatment: discount switched on for them. Control: business as usual.</td></tr>\n<tr><td><b>4. Primary metric</b></td><td>One number decided in advance: average spend per customer in the 60 days after assignment.</td></tr>\n<tr><td><b>5. Guardrail metrics</b></td><td>Things that must not get worse: cancellation rate, margin per order, complaints. A discount could raise sales and still lose money.</td></tr>\n<tr><td><b>6. Minimum detectable effect (MDE)</b></td><td>The smallest improvement worth acting on (for example +5% spend). It decides how big the test must be (Lesson 7.3).</td></tr>\n<tr><td><b>7. Duration and sample size</b></td><td>How many customers, for how long, fixed in advance (Lesson 7.3).</td></tr></table>\n<div class=\"callout watch\"><b>Why decide the metric in advance?</b> If you look at ten metrics afterwards and report the one that moved, you are back in the multiple-testing trap of Lesson 5.4. One primary metric, chosen before the test, keeps the p-value honest.</div>\n<p>Pick the unit of randomisation carefully. If you randomise <i>orders</i> but one customer places several, she could receive the discount on one order and not another, and her behaviour would blend both versions. As a rule: <b>randomise at the level at which a person experiences the change</b>, usually the customer.</p>"
  },
  {
   "type": "try",
   "title": "Randomly assign TradeFlow's real customers to A and B",
   "body": "<p>Now a real assignment, using TradeFlow's 2,000 actual customers. The table <code>customer_history</code> has one row per customer with their country and what they did <b>before 2026</b>: number of orders (<code>orders_before</code>) and total spend (<code>spend_before</code>).</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>customer_ids = customer_history[\"customer_id\"].to_numpy()</code>: The list of customer ids as a NumPy array.</li><li><code>shuffled_ids = rng.permutation(customer_ids)</code>: Put the ids in a random order. Every customer is equally likely to land anywhere in the list.</li><li><code>half = len(shuffled_ids) // 2</code>: Half the number of customers. <code>//</code> is division that drops the remainder, so the answer is a whole number: 1,000.</li><li><code>group_a_ids = shuffled_ids[:half]</code>: The first half of the shuffled list: the customers who go into group A.</li><li><code>np.where(customer_history[\"customer_id\"].isin(group_a_ids), \"A\", \"B\")</code>: <code>.isin(...)</code> is True for customers whose id is in group A's list. <code>np.where(condition, x, y)</code> returns x where the condition is True and y where it is False. So every customer gets the label A or B.</li><li><code>customer_history[\"group\"].value_counts()</code>: Count how many customers are in each group.</li><li><code>pd.crosstab(customer_history[\"country\"], customer_history[\"group\"])</code>: A table of counts: countries down the side, groups across the top.</li></ol>\n<p>Group sizes: exactly 1,000 and 1,000. The groups look similar on past orders (about 4.32 against 4.28) and on country mix. But \"look similar\" is not a test. Let's check properly.</p>",
   "code": "customer_ids = customer_history[\"customer_id\"].to_numpy()\nshuffled_ids = rng.permutation(customer_ids)\nhalf = len(shuffled_ids) // 2\n\ngroup_a_ids = shuffled_ids[:half]\ncustomer_history[\"group\"] = np.where(customer_history[\"customer_id\"].isin(group_a_ids), \"A\", \"B\")\n\nprint(customer_history[\"group\"].value_counts())\nprint()\nprint(customer_history.groupby(\"group\")[[\"orders_before\", \"spend_before\"]].mean().round(2))\nprint()\nprint(pd.crosstab(customer_history[\"country\"], customer_history[\"group\"]))\n"
  },
  {
   "type": "explain",
   "title": "The balance check: did randomisation produce comparable groups?",
   "body": "<p>Randomisation guarantees balance <i>on average</i>, but in any one assignment chance can leave the groups a little different, especially with small groups. A <b>balance check</b> compares the groups on things measured <b>before</b> the experiment. It has three purposes: to catch mistakes in the assignment code, to catch an unlucky split, and to show stakeholders that the groups are comparable.</p>\n<p>Two tools:</p>\n<ul><li><b>Hypothesis tests</b> from Module 5: a chi-square test for categories (country mix) and a Welch t-test for numbers (past spend). Here, <b>we hope for large p-values</b>: no evidence of a difference.</li>\n<li><b>Standardised difference</b> (also called SMD): the gap between the group averages divided by the pooled standard deviation. It is the same idea as Cohen's d (Lesson 5.2). Practitioners like it because it does not depend on the sample size: a value below about 0.1 in size is considered well balanced.</li></ul>\n<div class=\"callout analogy\"><b>Think of dealing cards.</b> Shuffle a deck and deal two hands of 26. The hands will rarely have exactly the same number of red cards, but they should be close. A balance check asks, “is the difference we see the kind that shuffling produces?”</div>\n<p>A subtle point: if you check ten things at α = 0.05, you expect one to look “significant” by chance. One small p-value among many checks is not a disaster. But a <i>pattern</i> of imbalance, or a huge one, suggests a bug in the assignment.</p>"
  },
  {
   "type": "try",
   "title": "Run the balance check",
   "body": "<p>We assign customers again with the same method and test three things: country mix, past orders and past spend.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>customer_history[\"group\"] = np.where(..., \"A\", \"B\")</code>: The same random assignment as before, written compactly.</li><li><code>a = customer_history[customer_history[\"group\"] == \"A\"]</code>: The rows of group A, as their own table. Group B follows the same way.</li><li><code>stats.chi2_contingency(table)</code>: The chi-square test of Lesson 5.3 applied to the country-by-group table. It returns four values, and we keep the p-value.</li><li><code>for column in [\"orders_before\", \"spend_before\"]:</code>: A loop over the two numeric measures.</li><li><code>stats.ttest_ind(a[column], b[column], equal_var=False)</code>: Welch's t-test of Lesson 5.2 comparing the two groups' averages.</li><li><code>pooled_sd = np.sqrt((a[column].var(ddof=1) + b[column].var(ddof=1)) / 2)</code>: A combined standard deviation: the average of the two groups' variances, square-rooted.</li><li><code>std_diff = (a[column].mean() - b[column].mean()) / pooled_sd</code>: The standardised difference: the gap between the averages in units of typical spread.</li><li><code>pd.DataFrame(rows, columns=[...])</code>: Turn the stored results into a table.</li></ol>\n<p><b>Reading the result.</b> Past orders: standardised difference 0.018 and p = 0.69. Past spend: standardised difference -0.040 and p = 0.37. Both gaps are tiny. The country mix gives p = 0.073: a little low, but above 0.05, and when you check three things you expect one or two to wander a bit. Overall, the groups are well balanced and we can trust the assignment.</p>",
   "code": "shuffled_ids = rng.permutation(customer_history[\"customer_id\"].to_numpy())\ncustomer_history[\"group\"] = np.where(customer_history[\"customer_id\"].isin(shuffled_ids[:1000]), \"A\", \"B\")\na = customer_history[customer_history[\"group\"] == \"A\"]\nb = customer_history[customer_history[\"group\"] == \"B\"]\n\ntable = pd.crosstab(customer_history[\"country\"], customer_history[\"group\"])\nchi2, p_country, dof, expected = stats.chi2_contingency(table)\n\nrows = []\nfor column in [\"orders_before\", \"spend_before\"]:\n    result = stats.ttest_ind(a[column], b[column], equal_var=False)\n    pooled_sd = np.sqrt((a[column].var(ddof=1) + b[column].var(ddof=1)) / 2)\n    std_diff = (a[column].mean() - b[column].mean()) / pooled_sd\n    rows.append((column, a[column].mean(), b[column].mean(), std_diff, result.pvalue))\n\nbalance = pd.DataFrame(rows, columns=[\"measure\", \"mean_A\", \"mean_B\", \"std_diff\", \"p_value\"])\nprint(balance.round(4).to_string(index=False))\nprint()\nprint(\"Country mix, chi-square p-value:\", round(p_country, 4))\n"
  },
  {
   "id": "st-7-1-ex2",
   "type": "exercise",
   "title": "Your turn: the group means of past orders",
   "body": "<p>Assign the 2,000 customers using exactly this recipe: <code>shuffled_ids = rng.permutation(customer_history[\"customer_id\"].to_numpy())</code> (the first random call), then <code>is_a = customer_history[\"customer_id\"].isin(shuffled_ids[:1000])</code>. Print two lines: the average <code>orders_before</code> of group A, then of group B, each rounded to 3 decimals.</p>\n<p>Your output should be <code>4.315</code> then <code>4.279</code>.</p>\n<p><b>Python connection:</b> <code>customer_history.loc[is_a, \"orders_before\"]</code> keeps the rows where <code>is_a</code> is True, and one column. <code>~is_a</code> selects group B.</p>",
   "starter": "# customer_history, np and rng are already loaded\n\n# Write your code below\n",
   "hints": [
    "After the shuffle, group A is is_a and group B is ~is_a. Use .loc[is_a, \"orders_before\"].mean() and .loc[~is_a, \"orders_before\"].mean().",
    "shuffled_ids = rng.permutation(customer_history[\"customer_id\"].to_numpy())\nis_a = customer_history[\"customer_id\"].isin(shuffled_ids[:1000])\nprint(round(customer_history.loc[is_a, \"orders_before\"].mean(), 3))\nprint(round(customer_history.loc[~is_a, \"orders_before\"].mean(), 3))\n"
   ],
   "solution": "shuffled_ids = rng.permutation(customer_history[\"customer_id\"].to_numpy())\nis_a = customer_history[\"customer_id\"].isin(shuffled_ids[:1000])\nprint(round(customer_history.loc[is_a, \"orders_before\"].mean(), 3))\nprint(round(customer_history.loc[~is_a, \"orders_before\"].mean(), 3))\n",
   "ordered": true
  },
  {
   "id": "st-7-1-ex3",
   "type": "exercise",
   "title": "Your turn: is the country mix balanced?",
   "body": "<p>With the same assignment recipe (shuffle first, group A = the first 1,000 shuffled ids, other customers are B), add a column <code>group</code> holding \"A\" or \"B\" using <code>np.where</code>. Then build the cross-tab of <code>country</code> by <code>group</code> and run <code>stats.chi2_contingency</code>. Print the p-value rounded to 4 decimals.</p>\n<p>Your output should be <code>0.0729</code>.</p>\n<p><b>Think before you type:</b> this p-value is above 0.05, so there is no evidence the country mix differs. It is a bit smallish, which is what you would expect to see sometimes by chance.</p>",
   "starter": "# customer_history, np, pd, stats and rng are already loaded\n\n# Write your code below\n",
   "hints": [
    "customer_history[\"group\"] = np.where(customer_history[\"customer_id\"].isin(shuffled_ids[:1000]), \"A\", \"B\"); table = pd.crosstab(customer_history[\"country\"], customer_history[\"group\"]).",
    "shuffled_ids = rng.permutation(customer_history[\"customer_id\"].to_numpy())\ncustomer_history[\"group\"] = np.where(customer_history[\"customer_id\"].isin(shuffled_ids[:1000]), \"A\", \"B\")\ntable = pd.crosstab(customer_history[\"country\"], customer_history[\"group\"])\nchi2, p_value, dof, expected = stats.chi2_contingency(table)\nprint(round(p_value, 4))\n"
   ],
   "solution": "shuffled_ids = rng.permutation(customer_history[\"customer_id\"].to_numpy())\ncustomer_history[\"group\"] = np.where(customer_history[\"customer_id\"].isin(shuffled_ids[:1000]), \"A\", \"B\")\ntable = pd.crosstab(customer_history[\"country\"], customer_history[\"group\"])\nchi2, p_value, dof, expected = stats.chi2_contingency(table)\nprint(round(p_value, 4))\n",
   "ordered": true
  },
  {
   "id": "st-7-1-ex4",
   "type": "exercise",
   "title": "Your turn: balance on past spend",
   "body": "<p>With the same assignment, run Welch's t-test on <code>spend_before</code> between group A and group B (<code>stats.ttest_ind(a, b, equal_var=False)</code>). Print the p-value rounded to 4 decimals.</p>\n<p>Your output should be <code>0.3746</code>.</p>\n<p><b>Python connection:</b> <code>result.pvalue</code> holds the p-value. A p-value this large says: no evidence the two groups differ in past spend, which is what we want to see before an experiment.</p>",
   "starter": "# customer_history, np, stats and rng are already loaded\n\n# Write your code below\n",
   "hints": [
    "is_a = customer_history[\"customer_id\"].isin(shuffled_ids[:1000]); a = customer_history.loc[is_a, \"spend_before\"]; b = customer_history.loc[~is_a, \"spend_before\"].",
    "shuffled_ids = rng.permutation(customer_history[\"customer_id\"].to_numpy())\nis_a = customer_history[\"customer_id\"].isin(shuffled_ids[:1000])\na = customer_history.loc[is_a, \"spend_before\"]\nb = customer_history.loc[~is_a, \"spend_before\"]\nresult = stats.ttest_ind(a, b, equal_var=False)\nprint(round(result.pvalue, 4))\n"
   ],
   "solution": "shuffled_ids = rng.permutation(customer_history[\"customer_id\"].to_numpy())\nis_a = customer_history[\"customer_id\"].isin(shuffled_ids[:1000])\na = customer_history.loc[is_a, \"spend_before\"]\nb = customer_history.loc[~is_a, \"spend_before\"]\nresult = stats.ttest_ind(a, b, equal_var=False)\nprint(round(result.pvalue, 4))\n",
   "ordered": true
  },
  {
   "id": "st-7-1-ex5",
   "type": "exercise",
   "title": "Your turn: the standardised difference",
   "body": "<p>Calculate the <b>standardised difference</b> in <code>orders_before</code> between group A and group B: (mean A − mean B) ÷ pooled standard deviation, where the pooled standard deviation is <code>np.sqrt((a.var(ddof=1) + b.var(ddof=1)) / 2)</code>. Use the same assignment. Print it rounded to 3 decimals.</p>\n<p>Your output should be <code>0.018</code>.</p>\n<p><b>Think before you type:</b> a value this close to zero is far below the 0.1 rule of thumb: the groups are very well balanced on past orders.</p>",
   "starter": "# customer_history, np and rng are already loaded\n\n# Write your code below\n",
   "hints": [
    "a and b are the orders_before columns of the two groups. pooled_sd = np.sqrt((a.var(ddof=1) + b.var(ddof=1)) / 2); then (a.mean() - b.mean()) / pooled_sd.",
    "shuffled_ids = rng.permutation(customer_history[\"customer_id\"].to_numpy())\nis_a = customer_history[\"customer_id\"].isin(shuffled_ids[:1000])\na = customer_history.loc[is_a, \"orders_before\"]\nb = customer_history.loc[~is_a, \"orders_before\"]\npooled_sd = np.sqrt((a.var(ddof=1) + b.var(ddof=1)) / 2)\nprint(round((a.mean() - b.mean()) / pooled_sd, 3))\n"
   ],
   "solution": "shuffled_ids = rng.permutation(customer_history[\"customer_id\"].to_numpy())\nis_a = customer_history[\"customer_id\"].isin(shuffled_ids[:1000])\na = customer_history.loc[is_a, \"orders_before\"]\nb = customer_history.loc[~is_a, \"orders_before\"]\npooled_sd = np.sqrt((a.var(ddof=1) + b.var(ddof=1)) / 2)\nprint(round((a.mean() - b.mean()) / pooled_sd, 3))\n",
   "ordered": true
  },
  {
   "id": "st-7-1-c2",
   "type": "check",
   "title": "TradeFlow wants to test free express delivery. Customers often place several orders. What should be the unit of randomisation?",
   "body": "<p>Think about what a customer experiences.</p>",
   "options": [
    "The order: flip a coin for every order",
    "The customer: every customer is assigned once and sees the same version on all their orders",
    "The country",
    "The day of the week"
   ],
   "answer": 1,
   "why": [
    "A customer could get express delivery on one order and standard on the next. Her behaviour would mix both versions and the groups would be contaminated.",
    "Correct. Randomise at the level at which a person experiences the change, here the customer.",
    "Randomising whole countries leaves only five units, so chance could easily make the countries differ for other reasons.",
    "Randomising by day means time effects (holidays, paydays) get tangled up with the treatment."
   ]
  },
  {
   "id": "st-7-1-c3",
   "type": "check",
   "title": "In a balance check of 10 pre-experiment measures, one comes out with p = 0.04 and the other nine are above 0.2. What do you conclude?",
   "body": "<p>Remember the multiple-testing lesson.</p>",
   "options": [
    "The randomisation has failed and the test must be abandoned",
    "This is about what chance alone produces across 10 checks. Note it, confirm the standardised difference is small, and carry on, unless a pattern of imbalance appears",
    "The control group is better than the treatment group",
    "The other nine checks are meaningless"
   ],
   "answer": 1,
   "why": [
    "With ten checks at α = 0.05, about one false alarm is expected. One borderline p-value is not evidence of failure.",
    "Correct. Look at the size of the difference as well as the p-value, and watch for patterns across many checks.",
    "A single imbalance on a pre-experiment measure does not tell you which group is better.",
    "Each check is valid. The point is how to read one small p-value among many."
   ]
  },
  {
   "type": "explain",
   "title": "What you should take away from Lesson 7.1",
   "body": "<ul><li>An experiment answers “what would have happened otherwise?” by creating a comparison group through <b>random assignment</b>.</li>\n<li>Self-selection hides <b>confounders</b>. In our simulation the observational comparison overstated the effect about 7-fold, while the randomised experiment came close to the truth.</li>\n<li>Randomisation balances <b>measured and unmeasured</b> differences, on average.</li>\n<li>Write down in advance: hypothesis, <b>unit of randomisation</b>, treatment and control, one <b>primary metric</b>, <b>guardrail metrics</b>, <b>minimum detectable effect</b>, sample size and duration.</li>\n<li>Assign with <code>rng.permutation</code> and <code>np.where</code>, then run a <b>balance check</b> on pre-experiment measures (chi-square, Welch's t-test and the standardised difference).</li></ul>\n<p><b>Interview questions to practise</b></p>\n<ol><li><i>“Why can't we just compare customers who used a feature with those who did not?”</i> Model answer: “Because customers choose whether to use it, and the kind of customer who chooses it differs in ways that also affect the outcome. That confounding biases the comparison. Random assignment removes it.”</li>\n<li><i>“What is a guardrail metric?”</i> Model answer: “A metric that must not get worse, such as cancellations or margin, which protects against winning on the primary metric while hurting the business elsewhere.”</li>\n<li><i>“What would you check before trusting the results of an A/B test?”</i> Model answer: “That randomisation worked, by checking balance on pre-experiment data, and that the groups have the expected sizes. I would also confirm that the primary metric and sample size were fixed in advance.”</li></ol>\n<p>In Lesson 7.2 we run the analysis of a finished experiment. TradeFlow piloted a <b>reminder message</b> to cut cancellations, and an <b>express lane</b> to cut delivery time. You will estimate the effect, put a confidence interval around it, check the guardrail, and turn the result into a recommendation.</p>"
  }
 ]
}
);
