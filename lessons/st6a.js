LESSONS.push(
{
 "id": "st-6-1",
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
 "setup": "import pandas as pd\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy import stats\n\norders = pd.read_csv(\"orders.csv\")\ncustomers = pd.read_csv(\"customers.csv\")\norder_items = pd.read_csv(\"order_items.csv\")\nproducts = pd.read_csv(\"products.csv\")\ndeliveries = pd.read_csv(\"deliveries.csv\")\n\n# Order lines with their value and whether the product is Electronics.\nlines = order_items.merge(\n    products[[\"product_id\", \"category\"]], on=\"product_id\", validate=\"many_to_one\"\n)\nlines[\"line_value\"] = lines[\"quantity\"] * lines[\"unit_price\"]\nlines[\"is_electronics\"] = (lines[\"category\"] == \"Electronics\").astype(int)\n\n# One row per order: the basket described by a few numbers.\nbasket = lines.groupby(\"order_id\").agg(\n    order_total=(\"line_value\", \"sum\"),\n    items=(\"order_item_id\", \"count\"),\n    units=(\"quantity\", \"sum\"),\n    max_price=(\"unit_price\", \"max\"),\n    has_electronics=(\"is_electronics\", \"max\"),\n).reset_index()\n\n# Days in transit (missing when the parcel has not been delivered yet).\ndeliveries[\"dispatch_date\"] = pd.to_datetime(deliveries[\"dispatch_date\"], errors=\"coerce\")\ndeliveries[\"delivery_date\"] = pd.to_datetime(deliveries[\"delivery_date\"], errors=\"coerce\")\ndeliveries[\"transit_days\"] = (\n    deliveries[\"delivery_date\"] - deliveries[\"dispatch_date\"]\n).dt.days\ndeliveries.loc[deliveries[\"transit_days\"] < 0, \"transit_days\"] = np.nan\n\n# order_table: one row per order, ready for analysis.\norder_table = (\n    orders[[\"order_id\", \"customer_id\", \"order_date\"]]\n    .merge(basket, on=\"order_id\", validate=\"one_to_one\")\n    .merge(customers[[\"customer_id\", \"country\"]], on=\"customer_id\", validate=\"many_to_one\")\n    .merge(deliveries[[\"order_id\", \"transit_days\"]], on=\"order_id\", how=\"left\", validate=\"one_to_one\")\n)\n\n# product_summary: one row per product with its price and total units sold.\nproduct_summary = (\n    lines.groupby(\"product_id\")[\"quantity\"].sum().rename(\"units_sold\").reset_index()\n    .merge(products[[\"product_id\", \"category\", \"unit_price\"]], on=\"product_id\", validate=\"one_to_one\")\n)\n\nrng = np.random.default_rng(6101)\n",
 "preloaded": [
  "order_table",
  "product_summary",
  "rng"
 ],
 "title": "6.1 Correlation: measuring how two numbers move together",
 "tables": [],
 "intro": "TradeFlow's Sales Director has three hunches and wants the data to speak.<br><br>1. “Bigger baskets mean bigger orders.” (Obvious, but how strongly?)<br>2. “Large orders are harder to handle, so they must take longer to deliver.”<br>3. “Our expensive products sell fewer units.”<br><br>All three are claims about how <b>two numbers move together</b>. That is the subject of <b>correlation</b>. In this lesson you will learn to <b>look</b> at a relationship (scatter plots), to <b>measure</b> it with one number (the correlation coefficient <b>r</b>), to <b>test</b> whether it is real (using what you learned in Module 5), and to know when r is misleading. You will also learn the most important warning in all of analytics: <b>correlation is not causation</b>.<br><br>Every table you need has been prepared for you. <code>order_table</code> has one row per order (10,000 rows) with <code>order_total</code> (the payment amount), <code>units</code> (total quantity of items in the basket), <code>items</code> (number of different products), <code>max_price</code> (the price of the priciest product in the basket), <code>has_electronics</code> (1 if the basket contains an Electronics product), <code>country</code> and <code>transit_days</code> (empty when the order has not been delivered). <code>product_summary</code> has one row per product with its <code>unit_price</code> and <code>units_sold</code>.",
 "steps": [
  {
   "type": "explain",
   "title": "What does “related” actually mean?",
   "body": "<p>When two numbers are <b>related</b>, knowing one helps you guess the other. If you know the number of units in a basket, you can make a better guess at the order value than if you knew nothing. A <b>correlation</b> measures how well such guessing works along a straight line.</p>\n<p>Always begin by <b>looking</b>. A <b>scatter plot</b> puts one number on the horizontal axis, the other on the vertical axis, and draws one dot per row. Look for three things:</p>\n<ul><li><b>Direction:</b> do the dots drift upward to the right (<i>positive</i> relationship: more of one goes with more of the other), downward (<i>negative</i>), or neither?</li>\n<li><b>Strength:</b> are the dots hugging a line tightly, or scattered in a cloud?</li>\n<li><b>Shape:</b> is the pattern a straight line, a curve, or something odder? Correlation measures only <i>straight-line</i> relationships.</li></ul>\n<div class=\"callout analogy\"><b>Think of two dancers.</b> If two dancers always step the same way at the same time, you can predict one from the other. If they dance independently, watching one tells you nothing about the other. Correlation grades how well-synchronised two numbers are.</div>"
  },
  {
   "type": "try",
   "title": "Look first: three relationships side by side",
   "body": "<p>Here are the Sales Director's three hunches as scatter plots. Run it and study each panel before reading any numbers.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>sample = order_table.sample(2000, random_state=1)</code>: Plotting all 10,000 orders would turn into a blob. <code>.sample(2000, random_state=1)</code> picks 2,000 random orders. <code>random_state=1</code> makes the pick the same every time you run it.</li><li><code>delivered = order_table.dropna(subset=[\"transit_days\"]).sample(...)</code>: <code>.dropna(subset=[...])</code> removes orders with no transit time (not delivered yet) before we sample, because we cannot plot a missing number.</li><li><code>fig, axes = plt.subplots(1, 3, figsize=(13, 4))</code>: Create one figure with three charts side by side (1 row, 3 columns). <code>axes[0]</code>, <code>axes[1]</code> and <code>axes[2]</code> are the three chart areas. <code>figsize</code> sets the width and height.</li><li><code>axes[0].scatter(x, y, s=8, alpha=0.4, ...)</code>: Draw one dot per row. <code>s</code> is the dot size and <code>alpha=0.4</code> makes dots see-through, so crowded areas look darker.</li><li><code>sample[\"units\"] + rng.uniform(-0.2, 0.2, 2000)</code>: Units are whole numbers, so many dots would sit exactly on top of each other. We add a tiny random wobble called <i>jitter</i> to spread them out. It is only for the picture: the real data is not changed.</li><li><code>sample[\"order_total\"] / 1000</code>: Divide by 1,000 so the axis shows thousands, which is easier to read.</li><li><code>plt.tight_layout()</code>: Automatically spaces the three charts so labels do not overlap.</li></ol>\n<p><b>What do you see?</b> Left: dots rise from lower left to upper right, a clear positive relationship with a lot of scatter. Middle: a flat, shapeless cloud; order value tells you nothing about delivery time. Right: another shapeless cloud; price tells you little about units sold.</p>",
   "code": "sample = order_table.sample(2000, random_state=1)\ndelivered = order_table.dropna(subset=[\"transit_days\"]).sample(2000, random_state=1)\n\nfig, axes = plt.subplots(1, 3, figsize=(13, 4))\n\naxes[0].scatter(sample[\"units\"] + rng.uniform(-0.2, 0.2, 2000), sample[\"order_total\"] / 1000,\n                s=8, alpha=0.4, color=\"#4fc3f7\")\naxes[0].set_title(\"Units in basket vs order value\")\naxes[0].set_xlabel(\"Units in the basket\")\naxes[0].set_ylabel(\"Order value (thousands)\")\n\naxes[1].scatter(delivered[\"order_total\"] / 1000, delivered[\"transit_days\"] + rng.uniform(-0.2, 0.2, 2000),\n                s=8, alpha=0.4, color=\"#f5b301\")\naxes[1].set_title(\"Order value vs delivery time\")\naxes[1].set_xlabel(\"Order value (thousands)\")\naxes[1].set_ylabel(\"Days in transit\")\n\naxes[2].scatter(product_summary[\"unit_price\"] / 1000, product_summary[\"units_sold\"],\n                s=18, alpha=0.7, color=\"#81c784\")\naxes[2].set_title(\"Product price vs units sold\")\naxes[2].set_xlabel(\"Product price (thousands)\")\naxes[2].set_ylabel(\"Units sold\")\n\nplt.tight_layout()\nplt.show()\n"
  },
  {
   "type": "explain",
   "title": "Measuring the relationship: the correlation coefficient r",
   "body": "<p>Pictures are great, but we also need <b>one number</b>. The <b>Pearson correlation coefficient</b>, written <b>r</b>, is that number. Here is how it works in plain steps:</p>\n<ol><li><b>Convert each number to a z-score</b>: “how many standard deviations above or below average is this value?” (You met z-scores in Module 3.) A basket with more units than average gets a positive z. A basket with fewer gets a negative z.</li>\n<li><b>Multiply the two z-scores for each order.</b> If an order is above average on <i>both</i> numbers (positive × positive) or below average on both (negative × negative), the product is positive. If it is above on one and below on the other, the product is negative.</li>\n<li><b>Average those products</b> (dividing by n − 1). That average is r.</li></ol>\n<p>So r answers: “when one number is above its average, is the other usually above its average too?” The result is always between <b>−1 and +1</b>:</p>\n<table class=\"mini\"><tr><th>r near…</th><th>Meaning</th></tr>\n<tr><td>+1</td><td>Perfect upward straight line</td></tr><tr><td>+0.5</td><td>Moderate positive relationship</td></tr><tr><td>0</td><td>No <i>straight-line</i> relationship</td></tr><tr><td>−0.5</td><td>Moderate negative relationship</td></tr><tr><td>−1</td><td>Perfect downward straight line</td></tr></table>\n<p>As a rough guide, |r| below 0.1 is negligible, around 0.3 is weak to moderate, 0.5 is moderate to strong, and above 0.7 is strong. Like all rules of thumb, the right interpretation depends on the field.</p>\n<p>A second useful number is <b>r²</b> (r squared): the share of the ups and downs of one number that is “linked” to the other along a straight line. If r = 0.5 then r² = 0.25, so a quarter of the variation. r² returns in the next two lessons.</p>"
  },
  {
   "type": "try",
   "title": "Build r by hand, then check it",
   "body": "<p>Let's calculate r for <b>units</b> against <b>order value</b> exactly as described, and then confirm with two libraries.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>x = order_table[\"units\"]</code>: The first number: units in each basket.</li><li><code>y = order_table[\"order_total\"]</code>: The second number: the order value.</li><li><code>n = len(x)</code>: How many orders: 10,000.</li><li><code>z_x = (x - x.mean()) / x.std()</code>: The z-score of every basket's units: subtract the average, then divide by the standard deviation. <code>x.std()</code> is the sample standard deviation.</li><li><code>z_y = (y - y.mean()) / y.std()</code>: The same for order values.</li><li><code>r_by_hand = (z_x * z_y).sum() / (n - 1)</code>: Multiply the two z-scores order by order (<code>z_x * z_y</code> does all 10,000 multiplications at once), add the products up with <code>.sum()</code>, and divide by n − 1. That is the average product, which is r.</li><li><code>np.corrcoef(x, y)[0, 1]</code>: NumPy's built-in. It returns a small table of correlations of every pair. <code>[0, 1]</code> picks the one we want.</li><li><code>stats.pearsonr(x, y).statistic</code>: SciPy's version. It also gives a p-value, as we will see shortly.</li></ol>\n<p>All three agree: r ≈ 0.563. That is a moderate-to-strong positive relationship. Since r² ≈ 0.317, about <b>32%</b> of the variation in order values is linked to the number of units along a straight line. The rest is driven by other things, such as how expensive the products are.</p>",
   "code": "x = order_table[\"units\"]\ny = order_table[\"order_total\"]\nn = len(x)\n\nz_x = (x - x.mean()) / x.std()\nz_y = (y - y.mean()) / y.std()\nr_by_hand = (z_x * z_y).sum() / (n - 1)\n\nr_numpy = np.corrcoef(x, y)[0, 1]\nr_scipy = stats.pearsonr(x, y).statistic\n\nprint(\"Orders:\", n)\nprint(\"r by hand:\", round(r_by_hand, 4))\nprint(\"r from NumPy:\", round(r_numpy, 4))\nprint(\"r from SciPy:\", round(r_scipy, 4))\nprint(\"Share of variation in order value linked to units (r squared):\", round(r_by_hand ** 2, 3))\n"
  },
  {
   "id": "st-6-1-c1",
   "type": "check",
   "title": "Units against order value gives r ≈ 0.56. Which statement is right?",
   "body": "<p>Think about direction, strength and what r² means.</p>",
   "options": [
    "Every extra unit adds exactly 0.56 to the order value",
    "Baskets with more units tend to have higher order values: a positive, moderate-to-strong straight-line relationship, with about a third of the variation in order value linked to units",
    "56% of orders have above-average units",
    "Units cause order value to rise, and nothing else matters"
   ],
   "answer": 1,
   "why": [
    "r is not a slope. It has no units. The actual increase per unit comes from regression in the next lesson.",
    "Correct. r gives direction and strength, and r² ≈ 0.32 gives the linked share of variation.",
    "r is not a percentage of orders. It is an average of products of z-scores.",
    "Correlation alone does not prove cause, and other things clearly matter too: two thirds of the variation is not linked to units."
   ]
  },
  {
   "id": "st-6-1-ex1",
   "type": "exercise",
   "title": "Your turn: r for items against order value",
   "body": "<p>Calculate Pearson's r <b>by hand</b> between <code>items</code> (the number of different products in an order) and <code>order_total</code>, following the z-score method. Print r rounded to 3 decimals.</p>\n<p>Your output should be <code>0.398</code>.</p>\n<p><b>Think before you type:</b> z-scores for both columns, multiply them, add up, divide by n − 1. Compare the result with units (0.563): is the number of different products as informative as the total quantity?</p>\n<p><b>Python connection:</b> <code>x.mean()</code> and <code>x.std()</code> give the average and standard deviation. Arithmetic on whole columns works row by row.</p>",
   "starter": "# order_table is already loaded\n\n# Write your code below\n",
   "hints": [
    "x = order_table[\"items\"], y = order_table[\"order_total\"]; z_x = (x - x.mean()) / x.std(); the same for y; r = (z_x * z_y).sum() / (len(x) - 1).",
    "x = order_table[\"items\"]\ny = order_table[\"order_total\"]\nz_x = (x - x.mean()) / x.std()\nz_y = (y - y.mean()) / y.std()\nr = (z_x * z_y).sum() / (len(x) - 1)\nprint(round(r, 3))\n"
   ],
   "solution": "x = order_table[\"items\"]\ny = order_table[\"order_total\"]\nz_x = (x - x.mean()) / x.std()\nz_y = (y - y.mean()) / y.std()\nr = (z_x * z_y).sum() / (len(x) - 1)\nprint(round(r, 3))\n",
   "ordered": true
  },
  {
   "type": "explain",
   "title": "Is the correlation real? Testing r",
   "body": "<p>In a sample of rows, r is never exactly zero, even when two numbers are completely unrelated. So just as in Module 5, we ask: <b>is this r bigger than luck would produce?</b></p>\n<p><b>H₀:</b> there is no relationship in the underlying process (the true correlation is 0). <b>H₁:</b> there is one. SciPy's <code>stats.pearsonr</code> returns a <b>p-value</b> for this test, and a <b>confidence interval</b> for the true correlation. Everything you learned about p-values and intervals applies:</p>\n<ul><li>Small p-value: r is unlikely to be luck. <b>But with lots of rows, even a tiny r becomes “significant”.</b> Always read r itself, not just p.</li>\n<li>Big p-value: no evidence of a relationship. If the confidence interval includes 0, the relationship could plausibly be zero.</li>\n<li>The size of the sample matters: with only 150 products, a correlation needs to be much larger than with 10,000 orders before it stands out from noise.</li></ul>"
  },
  {
   "type": "try",
   "title": "Four relationships, four verdicts",
   "body": "<p>This box tests all the relationships in one loop and builds a tidy summary table.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>delivered = order_table.dropna(subset=[\"transit_days\"])</code>: Keep only delivered orders for the delivery-time questions.</li><li><code>comparisons = [ (\"Units vs order value\", order_table, \"units\", \"order_total\"), ... ]</code>: A list of tuples (small bundles). Each bundle holds a label, the table to use, and the two columns to correlate.</li><li><code>for name, data, a, b in comparisons:</code>: A loop over the list. Each time round, the four parts of the bundle are unpacked into <code>name</code>, <code>data</code>, <code>a</code> and <code>b</code>.</li><li><code>result = stats.pearsonr(data[a], data[b])</code>: Correlate the two chosen columns. <code>data[a]</code> picks column <code>a</code> from the chosen table.</li><li><code>low, high = result.confidence_interval(confidence_level=0.95)</code>: A 95% confidence interval for the true correlation.</li><li><code>rows.append((name, len(data), result.statistic, low, high, result.pvalue))</code>: Store one row of results: label, number of rows, r, interval ends, p-value.</li><li><code>summary = pd.DataFrame(rows, columns=[...])</code>: Turn the list of rows into a table with named columns.</li><li><code>summary.round(4).to_string(index=False)</code>: Round everything to 4 decimals and print without the row numbers.</li></ol>\n<p><b>Reading the table.</b> Units versus order value: r = 0.563, interval 0.549 to 0.576, p effectively 0. Priciest item versus order value: r = 0.740, even stronger. Order value versus delivery time: r = 0.007, interval -0.014 to 0.029 which includes 0, p = 0.50: <b>no relationship</b>, so the Sales Director's second hunch fails. Product price versus units sold: r = 0.059 but with only 150 products the interval (-0.10 to 0.22) is wide and includes 0, p = 0.47: <b>no evidence</b> that pricier products sell fewer units.</p>",
   "code": "delivered = order_table.dropna(subset=[\"transit_days\"])\n\ncomparisons = [\n    (\"Units vs order value\", order_table, \"units\", \"order_total\"),\n    (\"Priciest item vs order value\", order_table, \"max_price\", \"order_total\"),\n    (\"Order value vs transit days\", delivered, \"order_total\", \"transit_days\"),\n    (\"Product price vs units sold\", product_summary, \"unit_price\", \"units_sold\"),\n]\n\nrows = []\nfor name, data, a, b in comparisons:\n    result = stats.pearsonr(data[a], data[b])\n    low, high = result.confidence_interval(confidence_level=0.95)\n    rows.append((name, len(data), result.statistic, low, high, result.pvalue))\n\nsummary = pd.DataFrame(rows, columns=[\"relationship\", \"n\", \"r\", \"ci_low\", \"ci_high\", \"p_value\"])\nprint(summary.round(4).to_string(index=False))\n"
  },
  {
   "id": "st-6-1-ex2",
   "type": "exercise",
   "title": "Your turn: does order size affect delivery time?",
   "body": "<p>Among <b>delivered orders</b> (rows where <code>transit_days</code> is not missing), test the relationship between <code>order_total</code> and <code>transit_days</code>. Print two lines: Pearson's r (3 decimals), then the p-value (3 decimals).</p>\n<p>Your output should be <code>0.007</code> then <code>0.496</code>.</p>\n<p><b>Think before you type:</b> an r this close to zero with a p-value this large means no evidence that larger orders take longer to deliver. That is a useful finding: it means the Operations Director need not slow down big orders.</p>\n<p><b>Python connection:</b> <code>.dropna(subset=[\"transit_days\"])</code> removes rows where that column is empty. <code>result.statistic</code> is r and <code>result.pvalue</code> is the p-value.</p>",
   "starter": "# order_table and stats are already loaded\n\n# Write your code below\n",
   "hints": [
    "delivered = order_table.dropna(subset=[\"transit_days\"]); result = stats.pearsonr(delivered[\"order_total\"], delivered[\"transit_days\"]).",
    "delivered = order_table.dropna(subset=[\"transit_days\"])\nresult = stats.pearsonr(delivered[\"order_total\"], delivered[\"transit_days\"])\nprint(round(result.statistic, 3))\nprint(round(result.pvalue, 3))\n"
   ],
   "solution": "delivered = order_table.dropna(subset=[\"transit_days\"])\nresult = stats.pearsonr(delivered[\"order_total\"], delivered[\"transit_days\"])\nprint(round(result.statistic, 3))\nprint(round(result.pvalue, 3))\n",
   "ordered": true
  },
  {
   "id": "st-6-1-ex3",
   "type": "exercise",
   "title": "Your turn: the confidence interval for units and order value",
   "body": "<p>Using all orders, get the 95% confidence interval for the correlation between <code>units</code> and <code>order_total</code>. Print the low end and then the high end, each rounded to 3 decimals, on separate lines.</p>\n<p>Your output should be <code>0.549</code> then <code>0.576</code>.</p>\n<p><b>Python connection:</b> <code>low, high = result.confidence_interval(confidence_level=0.95)</code> stores the two ends of the interval in two variables.</p>",
   "starter": "# order_table and stats are already loaded\n\n# Write your code below\n",
   "hints": [
    "result = stats.pearsonr(order_table[\"units\"], order_table[\"order_total\"]); low, high = result.confidence_interval(confidence_level=0.95).",
    "result = stats.pearsonr(order_table[\"units\"], order_table[\"order_total\"])\nlow, high = result.confidence_interval(confidence_level=0.95)\nprint(round(low, 3))\nprint(round(high, 3))\n"
   ],
   "solution": "result = stats.pearsonr(order_table[\"units\"], order_table[\"order_total\"])\nlow, high = result.confidence_interval(confidence_level=0.95)\nprint(round(low, 3))\nprint(round(high, 3))\n",
   "ordered": true
  },
  {
   "type": "explain",
   "title": "When r misleads: skew, outliers and curves",
   "body": "<p>Pearson's r is a good tool with three blind spots:</p>\n<ul><li><b>Curved relationships.</b> r only sees <i>straight-line</i> patterns. A pattern like a U-shape can be perfect and still give r ≈ 0. “r = 0” means “no straight-line relationship”, <b>not</b> “no relationship”. This is why you always plot first.</li>\n<li><b>Outliers.</b> A few extreme points can drag r up or down. Order values are heavily skewed to the right: a few orders reach over a million while most are far smaller.</li>\n<li><b>Skewed data in general.</b> Pearson's r is built on averages and standard deviations, which skewed data distorts.</li></ul>\n<p>A sturdy alternative is <b>Spearman's rank correlation</b> (ρ, the Greek letter rho). It first replaces every value by its <b>rank</b> (1st smallest, 2nd smallest, and so on) and then runs the same calculation on the ranks. Ranks ignore how extreme a value is; only the order matters. Spearman picks up any relationship that goes consistently up or down, curved or straight, and is much less bothered by outliers. When Pearson and Spearman agree, as with units and order value, the relationship is well-behaved. When they differ a lot, investigate.</p>"
  },
  {
   "type": "try",
   "title": "Pearson against Spearman, and a pattern r cannot see",
   "body": "<p>First we compare the two methods on TradeFlow data. Then we use a <b>made-up</b> illustration (not TradeFlow data, as the code says) to see a relationship that Pearson's r completely misses.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>stats.spearmanr(order_table[\"units\"], order_table[\"order_total\"]).statistic</code>: The Spearman rank correlation. SciPy ranks the values for us.</li><li><code>weight_gap = rng.uniform(-3, 3, 500)</code>: Make-believe data: how far each of 500 pallets is from the ideal weight, from −3 to +3 tonnes. <code>rng.uniform(a, b, n)</code> draws n random numbers evenly spread between a and b.</li><li><code>handling_minutes = weight_gap ** 2 + rng.normal(0, 0.5, 500)</code>: Handling time is smallest when the pallet is on target and grows on <i>both</i> sides: it is the square of the gap, plus a little random noise. <code>rng.normal(0, 0.5, 500)</code> draws noise around 0.</li><li><code>np.corrcoef(weight_gap, handling_minutes)[0, 1]</code>: Pearson's r for this pattern.</li></ol>\n<p>For units and order value, Pearson (0.563) and Spearman (0.566) agree. For the made-up U-shaped data, both come out near 0 even though the relationship is perfectly clear in the picture: handling time is almost completely determined by the weight gap. The lesson is simple: <b>always plot your data before trusting r.</b></p>",
   "code": "pearson = stats.pearsonr(order_table[\"units\"], order_table[\"order_total\"]).statistic\nspearman = stats.spearmanr(order_table[\"units\"], order_table[\"order_total\"]).statistic\nprint(\"Units vs order value: Pearson\", round(pearson, 3), \"| Spearman\", round(spearman, 3))\n\n# A MADE-UP example (not TradeFlow data) to show what Pearson can miss:\n# handling time is lowest when a pallet is close to the ideal weight and rises on both sides.\nweight_gap = rng.uniform(-3, 3, 500)\nhandling_minutes = weight_gap ** 2 + rng.normal(0, 0.5, 500)\n\nprint()\nprint(\"Made-up U-shaped example:\")\nprint(\"Pearson r:\", round(np.corrcoef(weight_gap, handling_minutes)[0, 1], 3))\nprint(\"Spearman:\", round(stats.spearmanr(weight_gap, handling_minutes).statistic, 3))\n\nplt.scatter(weight_gap, handling_minutes, s=10, alpha=0.6, color=\"#4fc3f7\")\nplt.title(\"A perfect pattern that r cannot see (made-up data)\")\nplt.xlabel(\"Pallet weight gap from ideal (tonnes)\")\nplt.ylabel(\"Handling time (minutes)\")\nplt.show()\n"
  },
  {
   "id": "st-6-1-ex4",
   "type": "exercise",
   "title": "Your turn: Spearman for units and order value",
   "body": "<p>Calculate Spearman's rank correlation between <code>units</code> and <code>order_total</code> and print it rounded to 3 decimals.</p>\n<p>Your output should be <code>0.566</code>.</p>\n<p><b>Python connection:</b> <code>stats.spearmanr(a, b)</code> returns an object with <code>.statistic</code> (the correlation) and <code>.pvalue</code>.</p>",
   "starter": "# order_table and stats are already loaded\n\n# Write your code below\n",
   "hints": [
    "rho = stats.spearmanr(order_table[\"units\"], order_table[\"order_total\"]).statistic.",
    "rho = stats.spearmanr(order_table[\"units\"], order_table[\"order_total\"]).statistic\nprint(round(rho, 3))\n"
   ],
   "solution": "rho = stats.spearmanr(order_table[\"units\"], order_table[\"order_total\"]).statistic\nprint(round(rho, 3))\n",
   "ordered": true
  },
  {
   "id": "st-6-1-ex5",
   "type": "exercise",
   "title": "Your turn: a correlation matrix",
   "body": "<p>A <b>correlation matrix</b> shows r for every pair of columns at once. Select the columns <code>order_total</code>, <code>units</code>, <code>items</code> and <code>max_price</code> from <code>order_table</code>, call <code>.corr()</code> on them, and print the correlation between <code>units</code> and <code>items</code> rounded to 3 decimals.</p>\n<p>Your output should be <code>0.687</code>.</p>\n<p><b>Think before you type:</b> this r is large. Baskets with many units tend to contain many different items, so units and items carry overlapping information. That will matter in Lesson 6.4.</p>\n<p><b>Python connection:</b> <code>order_table[[\"a\", \"b\"]]</code> (double brackets) selects several columns. <code>corr.loc[\"a\", \"b\"]</code> reads the cell in row a, column b.</p>",
   "starter": "# order_table is already loaded\ncolumns = [\"order_total\", \"units\", \"items\", \"max_price\"]\n\n# Write your code below\n",
   "hints": [
    "corr = order_table[columns].corr(); then print(round(corr.loc[\"units\", \"items\"], 3)).",
    "columns = [\"order_total\", \"units\", \"items\", \"max_price\"]\ncorr = order_table[columns].corr()\nprint(round(corr.loc[\"units\", \"items\"], 3))\n"
   ],
   "solution": "columns = [\"order_total\", \"units\", \"items\", \"max_price\"]\ncorr = order_table[columns].corr()\nprint(round(corr.loc[\"units\", \"items\"], 3))\n",
   "ordered": true
  },
  {
   "id": "st-6-1-c2",
   "type": "check",
   "title": "Months with more Electronics sales also have more customer complaints about late deliveries. A manager concludes “Electronics cause late deliveries”. What is the most important objection?",
   "body": "<p>Think about what else changes from month to month.</p>",
   "options": [
    "Correlation cannot be measured on monthly data",
    "A third factor may drive both, for example overall order volume or a holiday rush, so the correlation does not show that Electronics cause the complaints",
    "The correlation must be wrong because r is below 1",
    "Complaints cannot be counted"
   ],
   "answer": 1,
   "why": [
    "Monthly data is fine for correlation.",
    "Correct. This is a <b>confounder</b>: something that moves both numbers. When volume is high, both Electronics sales and complaints rise. Correlation alone cannot separate these stories.",
    "An r below 1 is normal. It does not make a correlation wrong.",
    "Counting complaints is easy. The issue is interpretation."
   ]
  },
  {
   "id": "st-6-1-c3",
   "type": "check",
   "title": "Order value against transit days gives r = 0.007 with a confidence interval of −0.014 to 0.029. What does this tell the Operations Director?",
   "body": "<p>Pick the most accurate statement.</p>",
   "options": [
    "Delivery time is perfectly predictable from order value",
    "There is no evidence of a straight-line relationship: big orders are not delivered slower or faster than small ones, at least not in a way this correlation can detect",
    "Order value causes delivery time to fall slightly",
    "The data is useless because r is small"
   ],
   "answer": 1,
   "why": [
    "r near 0 means the opposite: order value tells you almost nothing about delivery time.",
    "Correct. The interval is tiny and centred on 0, so any straight-line link must be extremely weak.",
    "A tiny r with an interval that includes 0 shows no evidence of any effect, let alone a causal one.",
    "A small r is a real finding: it tells you what does <i>not</i> drive delivery time."
   ]
  },
  {
   "type": "explain",
   "title": "Correlation is not causation: the three explanations",
   "body": "<p>When two numbers are correlated there are always at least three possible stories:</p>\n<ol><li><b>A causes B.</b> More units in a basket <i>do</i> cause a higher order value. That is arithmetic: value is quantity times price.</li>\n<li><b>B causes A</b> (reverse direction), for example: do discounts increase sales, or do slow sales lead to discounts?</li>\n<li><b>Something else causes both</b> (a <b>confounder</b>), or the pattern is a coincidence.</li></ol>\n<p>Only a carefully designed experiment (Module 7 on A/B testing) can separate these. Observational correlations are for <i>generating</i> ideas and <i>predicting</i>, not for proving cause.</p>\n<ul><li><b>Always plot</b> before trusting r.</li>\n<li><b>Report r with its interval and n</b>, not r alone.</li>\n<li><b>Do not over-read a small r from a big sample</b> and do not over-read a large r from a tiny one.</li>\n<li><b>Beware of restricted ranges.</b> If you only look at orders of 2 to 4 units you may miss the relationship in the whole range.</li>\n<li><b>Check many correlations carefully.</b> Looking at 50 pairs will produce false alarms (Lesson 5.4).</li></ul>\n<div class=\"callout work\"><b>What to tell the Sales Director.</b> “Order value rises with basket size (r = 0.56, 95% interval 0.55 to 0.58, n = 10,000) and rises even more with the price of the priciest item in the basket (r = 0.74). Order value has no detectable link with delivery time (r = 0.007), so large orders are not delivered slower. The apparent link between product price and units sold (r = 0.06) is within the range of chance for 150 products.”</div>"
  },
  {
   "type": "explain",
   "title": "What you should take away from Lesson 6.1",
   "body": "<ul><li>Start with a <b>scatter plot</b>: direction, strength, shape.</li>\n<li><b>Pearson's r</b> measures straight-line strength from −1 to +1. It is the average product of z-scores. <b>r²</b> is the share of variation linked along a line.</li>\n<li>Test r with <code>stats.pearsonr</code> and report the <b>confidence interval</b> and the sample size.</li>\n<li><b>Spearman's ρ</b> uses ranks and is sturdier with skewed data and outliers.</li>\n<li>r ≈ 0 means no <i>straight-line</i> relationship, not “no relationship”. Plot first.</li>\n<li><b>Correlation is not causation:</b> beware of confounders and reverse causation.</li></ul>\n<p><b>Interview questions to practise</b></p>\n<ol><li><i>“Two variables have r = 0.8. Does one cause the other?”</i> Model answer: “Not necessarily. Correlation shows they move together. Cause needs more: a mechanism, a time order, ruling out confounders, ideally an experiment.”</li>\n<li><i>“When would you use Spearman instead of Pearson?”</i> Model answer: “When the data is skewed, has outliers, or the relationship is consistently increasing or decreasing but not a straight line.”</li>\n<li><i>“Does r = 0 mean the variables are unrelated?”</i> Model answer: “Only that there is no linear relationship. A curved relationship can have r = 0, so I always plot the data.”</li></ol>\n<p>Correlation tells you that order value rises with units, but not <b>by how much</b>. In Lesson 6.2 we draw the best straight line through the dots, a method called <b>linear regression</b>. It will let us say “each extra unit adds about this much to the order value” and predict the value of a new basket.</p>"
  }
 ]
}
);
