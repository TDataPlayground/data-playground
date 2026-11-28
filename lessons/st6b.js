LESSONS.push(
{
 "id": "st-6-2",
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
  "order_items",
  "products",
  "deliveries"
 ],
 "setup": "import pandas as pd\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy import stats\n\norders = pd.read_csv(\"orders.csv\")\ncustomers = pd.read_csv(\"customers.csv\")\norder_items = pd.read_csv(\"order_items.csv\")\nproducts = pd.read_csv(\"products.csv\")\ndeliveries = pd.read_csv(\"deliveries.csv\")\n\n# Order lines with their value and whether the product is Electronics.\nlines = order_items.merge(\n    products[[\"product_id\", \"category\"]], on=\"product_id\", validate=\"many_to_one\"\n)\nlines[\"line_value\"] = lines[\"quantity\"] * lines[\"unit_price\"]\nlines[\"is_electronics\"] = (lines[\"category\"] == \"Electronics\").astype(int)\n\n# One row per order: the basket described by a few numbers.\nbasket = lines.groupby(\"order_id\").agg(\n    order_total=(\"line_value\", \"sum\"),\n    items=(\"order_item_id\", \"count\"),\n    units=(\"quantity\", \"sum\"),\n    max_price=(\"unit_price\", \"max\"),\n    has_electronics=(\"is_electronics\", \"max\"),\n).reset_index()\n\n# Days in transit (missing when the parcel has not been delivered yet).\ndeliveries[\"dispatch_date\"] = pd.to_datetime(deliveries[\"dispatch_date\"], errors=\"coerce\")\ndeliveries[\"delivery_date\"] = pd.to_datetime(deliveries[\"delivery_date\"], errors=\"coerce\")\ndeliveries[\"transit_days\"] = (\n    deliveries[\"delivery_date\"] - deliveries[\"dispatch_date\"]\n).dt.days\ndeliveries.loc[deliveries[\"transit_days\"] < 0, \"transit_days\"] = np.nan\n\n# order_table: one row per order, ready for analysis.\norder_table = (\n    orders[[\"order_id\", \"customer_id\", \"order_date\"]]\n    .merge(basket, on=\"order_id\", validate=\"one_to_one\")\n    .merge(customers[[\"customer_id\", \"country\"]], on=\"customer_id\", validate=\"many_to_one\")\n    .merge(deliveries[[\"order_id\", \"transit_days\"]], on=\"order_id\", how=\"left\", validate=\"one_to_one\")\n)\n\n# product_summary: one row per product with its price and total units sold.\nproduct_summary = (\n    lines.groupby(\"product_id\")[\"quantity\"].sum().rename(\"units_sold\").reset_index()\n    .merge(products[[\"product_id\", \"category\", \"unit_price\"]], on=\"product_id\", validate=\"one_to_one\")\n)\n\nrng = np.random.default_rng(6201)\n",
 "preloaded": [
  "order_table",
  "rng",
  "stats"
 ],
 "title": "6.2 Simple linear regression: the best straight line",
 "tables": [],
 "intro": "A customer phones TradeFlow's sales desk with a basket of <b>10 units</b> and asks, “roughly what will my invoice be?” The Sales Director also wants a rule of thumb for her team: <b>“each extra unit in a basket adds about how much to the order value?”</b>\n\nIn Lesson 6.1 you learned that units and order value move together (r ≈ 0.56), but r cannot answer either question. To go from “they move together” to “here is the number”, we draw the <b>best straight line</b> through the dots. This method is called <b>simple linear regression</b>, and it is the most used model in all of data analysis. In this lesson you will learn what the line means, how to find it from first principles (and with SciPy), how sure we can be about its slope, and when predictions from the line cannot be trusted.\n\nYou will use the same prepared tables as before: <code>order_table</code> has one row per order with <code>order_total</code>, <code>units</code>, <code>items</code> and <code>max_price</code> (the price of the priciest product in the basket).",
 "steps": [
  {
   "type": "explain",
   "title": "A straight line in plain words",
   "body": "<p>You may remember the equation of a straight line from school: <b>y = a + b × x</b>. For TradeFlow:</p>\n<p style=\"text-align:center\"><b>predicted order value = intercept + slope × units</b></p>\n<ul><li>The <b>slope</b> (<b>b</b>) is how much the prediction changes for <i>one extra unit</i>. It is the answer to “each extra unit adds about how much?”.</li>\n<li>The <b>intercept</b> (<b>a</b>) is the prediction when units = 0: where the line crosses the vertical axis.</li>\n<li><b>x</b> is the number we know (units) and <b>y</b> is the number we want to predict (order value). We call x the <b>predictor</b> (or explanatory variable) and y the <b>outcome</b> (or response).</li></ul>\n<div class=\"callout analogy\"><b>Think of a taxi fare.</b> Fare = starting charge + rate per kilometre × distance. The starting charge is the intercept and the rate per kilometre is the slope. Regression works backwards: given many past rides, it discovers the starting charge and the rate.</div>\n<p>The line will not pass through every dot. For each order, the gap between the real order value and the line's prediction is called a <b>residual</b> (the part the line misses). Some are positive (the order was bigger than predicted) and some negative.</p>"
  },
  {
   "type": "explain",
   "title": "Which line is “best”? The least-squares idea",
   "body": "<p>Many lines can be drawn through a cloud of dots. Which one is best? The standard answer is the <b>least-squares line</b>: the line that makes the <b>sum of the squared residuals</b> as small as possible.</p>\n<div class=\"callout analogy\"><b>Think of a stretched elastic band.</b> Imagine a rigid ruler laid over the dots, with a thin elastic band connecting every dot to the ruler. Each band pulls harder the farther the dot is from the ruler (the pull grows with the <i>square</i> of the distance, so far-away dots pull very hard). The ruler settles where all the pulls balance. That resting position is the least-squares line.</div>\n<p>Why squares? Squaring makes every miss positive, so misses above and below the line cannot cancel each other out, and it punishes big misses much more than small ones. There is a lovely shortcut for the answer. If r is the correlation, and s<sub>x</sub> and s<sub>y</sub> are the standard deviations of x and y:</p>\n<p style=\"text-align:center\"><b>slope = r × (s<sub>y</sub> ÷ s<sub>x</sub>)</b> and <b>intercept = average of y − slope × average of x</b></p>\n<ul><li>The slope is the correlation, <b>rescaled</b> into real units. r has no units. Multiplying by s<sub>y</sub> ÷ s<sub>x</sub> turns it into “currency units per unit”.</li>\n<li>The second formula says the line always passes through the <b>point of averages</b>: (average units, average order value). Any best line must pass through the “centre” of the cloud.</li></ul>"
  },
  {
   "type": "try",
   "title": "Build the line by hand",
   "body": "<p>Let's find the slope and intercept using exactly the two formulas, then use them to answer the phone call.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>x = order_table[\"units\"]</code>: The predictor: units in the basket.</li><li><code>y = order_table[\"order_total\"]</code>: The outcome we want to predict: the order value.</li><li><code>r = np.corrcoef(x, y)[0, 1]</code>: The correlation from Lesson 6.1.</li><li><code>slope = r * y.std() / x.std()</code>: The first formula. <code>y.std()</code> and <code>x.std()</code> are the two standard deviations. Dividing them rescales r into currency units per unit.</li><li><code>intercept = y.mean() - slope * x.mean()</code>: The second formula: start from the average order value and walk back along the line by (slope × average units).</li><li><code>intercept + slope * 10</code>: The prediction for the phone call. Put 10 in place of x in the line equation.</li></ol>\n<p><b>Reading the output.</b> The slope is about <b>21,125</b>: each extra unit in a basket adds about 21,125 to the order value. The intercept is about <b>-568</b>, almost zero. That makes sense: an empty basket should cost nothing. For the 10-unit phone call, the line predicts about <b>210,681</b>.</p>",
   "code": "x = order_table[\"units\"]\ny = order_table[\"order_total\"]\n\nr = np.corrcoef(x, y)[0, 1]\nslope = r * y.std() / x.std()\nintercept = y.mean() - slope * x.mean()\n\nprint(\"Correlation r:\", round(r, 4))\nprint(\"Slope (value added per extra unit):\", round(slope))\nprint(\"Intercept:\", round(intercept))\nprint(\"Predicted order value for a 10-unit basket:\", round(intercept + slope * 10))\n"
  },
  {
   "type": "try",
   "title": "The same line with SciPy, and a picture",
   "body": "<p>Real analysts let a library find the line, and always draw it. This box does both.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>fit = stats.linregress(x, y)</code>: <code>linregress</code> (“linear regression”) takes the predictor first and then the outcome. It returns an object <code>fit</code> holding the slope, the intercept, r, a p-value and the slope's standard error.</li><li><code>fit.slope, fit.intercept, fit.rvalue</code>: Read each part with a dot. <code>fit.rvalue</code> is the correlation r.</li><li><code>np.polyfit(x, y, 1)</code>: A second way to fit the same line. The last number, 1, is the <i>degree</i> of the polynomial: 1 means a straight line. It returns the slope first and the intercept second.</li><li><code>np.round(coefficients).astype(int)</code>: Round the two numbers and turn them into whole numbers for neat printing.</li><li><code>plt.scatter(...)</code>: Draw 2,000 sampled orders as dots (with a little jitter on units, as in Lesson 6.1).</li><li><code>line_x = np.array([2, 28])</code>: The two ends of the line: the smallest and largest unit counts in the data.</li><li><code>plt.plot(line_x, (fit.intercept + fit.slope * line_x) / 1000, ...)</code>: Compute the line's value at both ends and join them with a straight red line.</li></ol>\n<p>Both methods give the same slope and intercept as the hand calculation, and r² ≈ 0.317. Look at the plot: the line runs through the middle of the cloud, but the dots spread wider as units grow. We will study that spread in the next lesson.</p>",
   "code": "fit = stats.linregress(order_table[\"units\"], order_table[\"order_total\"])\nprint(\"Slope:\", round(fit.slope))\nprint(\"Intercept:\", round(fit.intercept))\nprint(\"r:\", round(fit.rvalue, 4))\nprint(\"r squared:\", round(fit.rvalue ** 2, 4))\n\n# np.polyfit gives the same line: degree 1 means a straight line.\ncoefficients = np.polyfit(order_table[\"units\"], order_table[\"order_total\"], 1)\nprint(\"np.polyfit slope and intercept:\", np.round(coefficients).astype(int))\n\nsample = order_table.sample(2000, random_state=2)\nplt.scatter(sample[\"units\"] + rng.uniform(-0.2, 0.2, 2000), sample[\"order_total\"] / 1000,\n            s=8, alpha=0.35, color=\"#4fc3f7\", label=\"Orders (sample of 2,000)\")\nline_x = np.array([2, 28])\nplt.plot(line_x, (fit.intercept + fit.slope * line_x) / 1000, color=\"#ff7b7b\", linewidth=2.5, label=\"Best straight line\")\nplt.title(\"Order value against units, with the fitted line\")\nplt.xlabel(\"Units in the basket\")\nplt.ylabel(\"Order value (thousands)\")\nplt.legend()\nplt.show()\n"
  },
  {
   "id": "st-6-2-c1",
   "type": "check",
   "title": "The fitted slope is about 21,125. What does it mean?",
   "body": "<p>Choose the most accurate reading.</p>",
   "options": [
    "Every order contains 21,125 units",
    "On average, each extra unit in a basket goes with an order value that is about 21,125 higher",
    "21,125 is the correlation between units and order value",
    "A basket with 0 units costs 21,125"
   ],
   "answer": 1,
   "why": [
    "Slope is a rate of change. It says nothing about how many units orders contain.",
    "Correct. The slope is the average change in the outcome per one-unit change in the predictor.",
    "The correlation was 0.56. The slope is the correlation rescaled into real units.",
    "That is the intercept's job. And here the intercept is close to zero."
   ]
  },
  {
   "id": "st-6-2-ex1",
   "type": "exercise",
   "title": "Your turn: the slope by hand",
   "body": "<p>Using the formula <b>slope = r × s<sub>y</sub> ÷ s<sub>x</sub></b>, calculate the slope of order value (<code>order_total</code>) against units (<code>units</code>). Print it rounded to a whole number.</p>\n<p>Your output should be <code>21125</code>.</p>\n<p><b>Think before you type:</b> the correlation is 0.563. Multiply it by the ratio of the two standard deviations (order value over units) to turn it into currency per unit.</p>\n<p><b>Python connection:</b> <code>y.std()</code> gives the standard deviation of a column. <code>np.corrcoef(x, y)[0, 1]</code> gives r. <code>round(v)</code> with no second argument rounds to a whole number.</p>",
   "starter": "# order_table and np are already loaded\n\n# Write your code below\n",
   "hints": [
    "r = np.corrcoef(x, y)[0, 1] where x is the units column and y is order_total; then slope = r * y.std() / x.std().",
    "x = order_table[\"units\"]\ny = order_table[\"order_total\"]\nr = np.corrcoef(x, y)[0, 1]\nslope = r * y.std() / x.std()\nprint(round(slope))\n"
   ],
   "solution": "x = order_table[\"units\"]\ny = order_table[\"order_total\"]\nr = np.corrcoef(x, y)[0, 1]\nslope = r * y.std() / x.std()\nprint(round(slope))\n",
   "ordered": true
  },
  {
   "id": "st-6-2-ex2",
   "type": "exercise",
   "title": "Your turn: price the 12-unit basket",
   "body": "<p>Fit the line with <code>stats.linregress</code> (units as predictor, order value as outcome) and predict the order value of a basket with <b>12 units</b>: intercept + slope × 12. Print it rounded to a whole number.</p>\n<p>Your output should be <code>252931</code>.</p>\n<p><b>Python connection:</b> <code>fit = stats.linregress(x, y)</code> and then <code>fit.intercept + fit.slope * 12</code>.</p>",
   "starter": "# order_table and stats are already loaded\n\n# Write your code below\n",
   "hints": [
    "fit = stats.linregress(order_table[\"units\"], order_table[\"order_total\"]); prediction = fit.intercept + fit.slope * 12.",
    "fit = stats.linregress(order_table[\"units\"], order_table[\"order_total\"])\nprediction = fit.intercept + fit.slope * 12\nprint(round(prediction))\n"
   ],
   "solution": "fit = stats.linregress(order_table[\"units\"], order_table[\"order_total\"])\nprediction = fit.intercept + fit.slope * 12\nprint(round(prediction))\n",
   "ordered": true
  },
  {
   "type": "explain",
   "title": "How sure are we about the slope?",
   "body": "<p>The slope came from a <i>sample</i> of orders, so like every estimate it carries uncertainty. A different set of orders would give a slightly different slope. We measure that uncertainty with the <b>standard error of the slope</b> and a <b>confidence interval</b>, exactly as in Modules 4 and 5.</p>\n<ul><li><b>Standard error (SE):</b> the typical wobble of the slope from sample to sample. SciPy gives it as <code>fit.stderr</code>.</li>\n<li><b>95% confidence interval:</b> slope ± t<sub>critical</sub> × SE, where t<sub>critical</sub> comes from the t distribution with n − 2 degrees of freedom. (We lose two degrees of freedom because the line has two estimated numbers: slope and intercept.) With thousands of rows this is about ±1.96 × SE.</li>\n<li><b>Hypothesis test:</b> H₀ says the true slope is 0 (the predictor does not help at all), and the test statistic is t = slope ÷ SE. This is signal over noise again! The p-value in <code>fit.pvalue</code> is exactly the p-value of the correlation test from Lesson 6.1.</li></ul>\n<p>So everything from Module 5 applies. A slope with an interval that includes 0 means “no reliable evidence that the predictor matters”.</p>"
  },
  {
   "type": "try",
   "title": "A confidence interval for the slope",
   "body": "<p>This box builds the t statistic and the interval from the pieces SciPy gives us.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>n = len(order_table)</code>: The number of orders.</li><li><code>t_critical = stats.t.ppf(0.975, n - 2)</code>: <code>stats.t.ppf(q, df)</code> finds the t value that leaves 2.5% in the upper tail, for a 95% two-sided interval. Degrees of freedom are n − 2. With this many orders it is almost exactly 1.96.</li><li><code>low = fit.slope - t_critical * fit.stderr</code>: The lower end: slope minus the critical value times the standard error.</li><li><code>high = fit.slope + t_critical * fit.stderr</code>: The upper end.</li><li><code>t_stat = fit.slope / fit.stderr</code>: Signal over noise: how many standard errors the slope is away from 0.</li></ol>\n<p>The slope is 21,125 with a standard error of about 310. The t statistic is about 68: the slope sits roughly 68 standard errors away from zero, so the p-value is effectively 0. The 95% interval runs from <b>20,517</b> to <b>21,733</b>. In words: each extra unit adds between about 20,517 and 21,733 to the order value, and a slope of 0 is utterly implausible.</p>",
   "code": "fit = stats.linregress(order_table[\"units\"], order_table[\"order_total\"])\nn = len(order_table)\n\nt_critical = stats.t.ppf(0.975, n - 2)\nlow = fit.slope - t_critical * fit.stderr\nhigh = fit.slope + t_critical * fit.stderr\nt_stat = fit.slope / fit.stderr\n\nprint(\"Slope:\", round(fit.slope))\nprint(\"Standard error of the slope:\", round(fit.stderr, 1))\nprint(\"t statistic:\", round(t_stat, 1))\nprint(\"p-value:\", fit.pvalue)\nprint(\"95% confidence interval for the slope:\", (round(low), round(high)))\n"
  },
  {
   "id": "st-6-2-ex3",
   "type": "exercise",
   "title": "Your turn: the interval for the slope",
   "body": "<p>Build the 95% confidence interval for the slope of order value on units. Use <code>stats.linregress</code>, the critical value from <code>stats.t.ppf(0.975, n - 2)</code>, and the standard error <code>fit.stderr</code>. Print the low end and the high end, each rounded to a whole number, on separate lines.</p>\n<p>Your output should be <code>20517</code> then <code>21733</code>.</p>\n<p><b>Python connection:</b> <code>len(order_table)</code> is n. The interval is <code>fit.slope - t_critical * fit.stderr</code> and <code>fit.slope + t_critical * fit.stderr</code>.</p>",
   "starter": "# order_table and stats are already loaded\n\n# Write your code below\n",
   "hints": [
    "fit = stats.linregress(units, order_total); t_critical = stats.t.ppf(0.975, len(order_table) - 2); low = fit.slope - t_critical * fit.stderr.",
    "fit = stats.linregress(order_table[\"units\"], order_table[\"order_total\"])\nt_critical = stats.t.ppf(0.975, len(order_table) - 2)\nlow = fit.slope - t_critical * fit.stderr\nhigh = fit.slope + t_critical * fit.stderr\nprint(round(low))\nprint(round(high))\n"
   ],
   "solution": "fit = stats.linregress(order_table[\"units\"], order_table[\"order_total\"])\nt_critical = stats.t.ppf(0.975, len(order_table) - 2)\nlow = fit.slope - t_critical * fit.stderr\nhigh = fit.slope + t_critical * fit.stderr\nprint(round(low))\nprint(round(high))\n",
   "ordered": true
  },
  {
   "type": "explain",
   "title": "The intercept, and the danger of predicting outside the data",
   "body": "<p>The intercept is the prediction when the predictor is 0. Sometimes that is meaningful (an empty basket costs nothing, and the fitted intercept is almost exactly 0). Often it is not: you cannot have a delivery that took 0 days, or a person who is 0 centimetres tall. In those cases treat the intercept as just the number that anchors the line.</p>\n<p>A far more important warning concerns <b>extrapolation</b>: using the line to predict <i>outside the range of the data it was built from</i>. Our orders have between 2 and 28 units. Inside that range the line has been tested against thousands of real orders. Outside it, we are guessing that the straight-line pattern continues, and the data cannot confirm it.</p>\n<div class=\"callout watch\"><b>Think of a road you have never driven.</b> You know the road from home to the market well. Predicting what the road looks like 50 kilometres past the market, from your knowledge of the first 5, is a guess. The line is only trustworthy where you have actually driven.</div>\n<p>Be especially careful when someone asks “what if we have a customer who buys 60 units?”. The model has never seen such a basket. It will still happily give a number, but the number is a guess dressed up as a calculation.</p>"
  },
  {
   "type": "try",
   "title": "Predictions inside and outside the data range",
   "body": "<p>Here we use the line to predict order values for a range of basket sizes, and flag the ones outside the data range.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>scenarios = pd.DataFrame({\"units\": [2, 5, 10, 20, 28, 40, 60]})</code>: A small table of unit counts we want to price. A dictionary turns into a table: the key becomes the column name.</li><li><code>scenarios[\"predicted_value\"] = (fit.intercept + fit.slope * scenarios[\"units\"]).round().astype(int)</code>: Apply the line equation to every row at once, round, and make whole numbers.</li><li><code>scenarios[\"units\"].between(order_table[\"units\"].min(), order_table[\"units\"].max())</code>: <code>.between(low, high)</code> is True when a value lies between the smallest and largest units seen in the real data.</li><li><code>print(scenarios.to_string(index=False))</code>: Print the table without row numbers.</li></ol>\n<p>Rows with <code>inside_data_range</code> False (40 and 60 units) are extrapolations. The line says a 60-unit basket would cost about 1,266,926, but nothing in the data supports that: the biggest real order in the dataset is a little over a million.</p>",
   "code": "fit = stats.linregress(order_table[\"units\"], order_table[\"order_total\"])\n\nscenarios = pd.DataFrame({\"units\": [2, 5, 10, 20, 28, 40, 60]})\nscenarios[\"predicted_value\"] = (fit.intercept + fit.slope * scenarios[\"units\"]).round().astype(int)\nscenarios[\"inside_data_range\"] = scenarios[\"units\"].between(\n    order_table[\"units\"].min(), order_table[\"units\"].max()\n)\n\nprint(\"Units in the data range from\", order_table[\"units\"].min(), \"to\", order_table[\"units\"].max())\nprint(scenarios.to_string(index=False))\n"
  },
  {
   "id": "st-6-2-c2",
   "type": "check",
   "title": "A colleague uses the line to forecast the value of a 45-unit corporate order. Our data runs from 2 to 28 units. What is the best response?",
   "body": "<p>Think about the road you have never driven.</p>",
   "options": [
    "Fine: the line is accurate everywhere",
    "Treat it with caution: 45 units is outside the range of the data, so the straight-line pattern may not hold there. Use it only as a rough guide and check with any real large-order data",
    "Refuse to predict anything, because regression never works",
    "Double the prediction to be safe"
   ],
   "answer": 1,
   "why": [
    "A fitted line is only supported within the range of data it was fitted on.",
    "Correct. Extrapolation is a risk: bulk discounts, stock limits and special handling could all change the pattern.",
    "Regression is useful within its range. The problem is this specific prediction.",
    "Doubling is arbitrary. The honest answer is to flag the uncertainty."
   ]
  },
  {
   "id": "st-6-2-ex4",
   "type": "exercise",
   "title": "Your turn: order value against the number of items",
   "body": "<p>Fit a line predicting <code>order_total</code> from <code>items</code> (the number of different products in the order). Print two lines: the slope and then the intercept, each rounded to a whole number.</p>\n<p>Your output should be <code>64704</code> then <code>-3562</code>.</p>\n<p><b>Think before you type:</b> this time the intercept is negative and has no real meaning, because no order has 0 items (every order has at least 2). It simply anchors the line.</p>",
   "starter": "# order_table and stats are already loaded\n\n# Write your code below\n",
   "hints": [
    "fit = stats.linregress(order_table[\"items\"], order_table[\"order_total\"]); print the rounded slope and then the rounded intercept.",
    "fit = stats.linregress(order_table[\"items\"], order_table[\"order_total\"])\nprint(round(fit.slope))\nprint(round(fit.intercept))\n"
   ],
   "solution": "fit = stats.linregress(order_table[\"items\"], order_table[\"order_total\"])\nprint(round(fit.slope))\nprint(round(fit.intercept))\n",
   "ordered": true
  },
  {
   "id": "st-6-2-ex5",
   "type": "exercise",
   "title": "Your turn: predict from the priciest item",
   "body": "<p>The strongest single predictor from Lesson 6.1 was <code>max_price</code>, the price of the priciest product in the basket. Fit a line predicting <code>order_total</code> from <code>max_price</code>. Print two lines: the slope rounded to 2 decimals, then the predicted order value for a basket whose priciest item costs <b>50,000</b>, rounded to a whole number.</p>\n<p>Your output should be <code>4.34</code> then <code>230291</code>.</p>\n<p><b>Think before you type:</b> a slope of about 4.3 means: for each 1 currency unit increase in the price of the priciest item, the order value rises by about 4.3. In other words, the whole basket costs roughly four times its priciest item.</p>",
   "starter": "# order_table and stats are already loaded\n\n# Write your code below\n",
   "hints": [
    "fit = stats.linregress(order_table[\"max_price\"], order_table[\"order_total\"]); prediction = fit.intercept + fit.slope * 50000.",
    "fit = stats.linregress(order_table[\"max_price\"], order_table[\"order_total\"])\nprint(round(fit.slope, 2))\nprint(round(fit.intercept + fit.slope * 50000))\n"
   ],
   "solution": "fit = stats.linregress(order_table[\"max_price\"], order_table[\"order_total\"])\nprint(round(fit.slope, 2))\nprint(round(fit.intercept + fit.slope * 50000))\n",
   "ordered": true
  },
  {
   "id": "st-6-2-c3",
   "type": "check",
   "title": "A regression of delivery time on order value gives a slope of 0.019 extra days for every extra 100,000 of order value, with a 95% interval from −0.035 to +0.072 days. What should the Operations Director conclude?",
   "body": "<p>The interval includes zero.</p>",
   "options": [
    "Bigger orders are delivered slightly slower",
    "There is no reliable evidence that order value affects delivery time: the slope could plausibly be exactly 0",
    "Bigger orders are delivered faster",
    "The regression failed because the slope is small"
   ],
   "answer": 1,
   "why": [
    "The interval includes both positive and negative values, so the data cannot say which direction.",
    "Correct. An interval that includes 0 means a slope of 0 is plausible, so there is no reliable evidence of an effect.",
    "The interval includes negative values, but also positive ones. The data cannot tell them apart.",
    "The regression worked. It gave an honest answer: no detectable relationship."
   ]
  },
  {
   "type": "explain",
   "title": "What you should take away from Lesson 6.2",
   "body": "<p>You can now build, read and report a simple linear regression.</p>\n<ul><li>The line is <b>predicted y = intercept + slope × x</b>. The <b>slope</b> is the average change in y for one extra unit of x.</li>\n<li>The <b>least-squares line</b> minimises the sum of squared residuals. It has slope = r × s<sub>y</sub> ÷ s<sub>x</sub> and passes through the point of averages.</li>\n<li>Use <code>stats.linregress(x, y)</code> (or <code>np.polyfit</code>). Report the slope with its <b>standard error and confidence interval</b>. The slope's t-test is the same test as the correlation test.</li>\n<li><b>Do not extrapolate</b> beyond the range of the data.</li>\n<li>The intercept is meaningful only if x = 0 is meaningful.</li></ul>\n<div class=\"callout work\"><b>What to tell the Sales Director.</b> “Each extra unit in a basket adds about 21,125 to the order value (95% interval 20,517 to 21,733). A 10-unit basket should invoice around 210,681. Use the line for baskets of 2 to 28 units only. Beyond that we have no evidence.”</div>\n<p><b>Interview questions to practise</b></p>\n<ol><li><i>“Explain the slope of a regression line to a non-technical manager.”</i> Model answer: “On average, for every one-unit increase in the predictor, the outcome changes by this amount.”</li>\n<li><i>“What does ‘least squares’ mean?”</i> Model answer: “We choose the line that makes the total of the squared vertical gaps between the points and the line as small as possible.”</li>\n<li><i>“Why shouldn't you extrapolate?”</i> Model answer: “The model has only been checked against data in a certain range. Outside it, the relationship might change.”</li></ol>\n<p>But how <i>good</i> is our line? We saw that r² is only about 0.32 and that the dots spread out more as units grow. In Lesson 6.3 we learn to <b>judge a model</b>: R², residuals, and an honest test on data the model has never seen.</p>"
  }
 ]
}
);
