LESSONS.push(
{
 "id": "st-6-3",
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
 "setup": "import pandas as pd\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy import stats\n\norders = pd.read_csv(\"orders.csv\")\ncustomers = pd.read_csv(\"customers.csv\")\norder_items = pd.read_csv(\"order_items.csv\")\nproducts = pd.read_csv(\"products.csv\")\ndeliveries = pd.read_csv(\"deliveries.csv\")\n\n# Order lines with their value and whether the product is Electronics.\nlines = order_items.merge(\n    products[[\"product_id\", \"category\"]], on=\"product_id\", validate=\"many_to_one\"\n)\nlines[\"line_value\"] = lines[\"quantity\"] * lines[\"unit_price\"]\nlines[\"is_electronics\"] = (lines[\"category\"] == \"Electronics\").astype(int)\n\n# One row per order: the basket described by a few numbers.\nbasket = lines.groupby(\"order_id\").agg(\n    order_total=(\"line_value\", \"sum\"),\n    items=(\"order_item_id\", \"count\"),\n    units=(\"quantity\", \"sum\"),\n    max_price=(\"unit_price\", \"max\"),\n    has_electronics=(\"is_electronics\", \"max\"),\n).reset_index()\n\n# Days in transit (missing when the parcel has not been delivered yet).\ndeliveries[\"dispatch_date\"] = pd.to_datetime(deliveries[\"dispatch_date\"], errors=\"coerce\")\ndeliveries[\"delivery_date\"] = pd.to_datetime(deliveries[\"delivery_date\"], errors=\"coerce\")\ndeliveries[\"transit_days\"] = (\n    deliveries[\"delivery_date\"] - deliveries[\"dispatch_date\"]\n).dt.days\ndeliveries.loc[deliveries[\"transit_days\"] < 0, \"transit_days\"] = np.nan\n\n# order_table: one row per order, ready for analysis.\norder_table = (\n    orders[[\"order_id\", \"customer_id\", \"order_date\"]]\n    .merge(basket, on=\"order_id\", validate=\"one_to_one\")\n    .merge(customers[[\"customer_id\", \"country\"]], on=\"customer_id\", validate=\"many_to_one\")\n    .merge(deliveries[[\"order_id\", \"transit_days\"]], on=\"order_id\", how=\"left\", validate=\"one_to_one\")\n)\n\n# product_summary: one row per product with its price and total units sold.\nproduct_summary = (\n    lines.groupby(\"product_id\")[\"quantity\"].sum().rename(\"units_sold\").reset_index()\n    .merge(products[[\"product_id\", \"category\", \"unit_price\"]], on=\"product_id\", validate=\"one_to_one\")\n)\n\nrng = np.random.default_rng(6301)\n",
 "preloaded": [
  "order_table",
  "rng",
  "stats"
 ],
 "title": "6.3 Judging a model: R squared, residuals and honest testing",
 "tables": [],
 "intro": "In Lesson 6.2 you built a line that predicts order value from units. The Finance Director now asks the question every model must face: <b>“How good is it, and can I trust it?”</b> A line can always be drawn through any cloud of dots. The real skill is in <b>judging</b> it honestly.<br><br>You will also answer the Operations Director's earlier question properly: <b>can we predict delivery time from order size?</b> And you will meet the most dangerous trap in modelling: a model that looks brilliant on the data it learned from, and fails on new data.<br><br>In this lesson you will learn <b>R²</b> (how much of the variation the model explains), <b>RMSE and MAE</b> (the typical size of a miss, in real units), <b>residual plots</b> (where the model goes wrong), what a <b>model with no predictive power</b> looks like, <b>train/test splitting</b> (the honest way to test a model), <b>overfitting</b>, and the <b>log transformation</b> (a common fix for skewed money data). The tables are the same as in Lesson 6.2: <code>order_table</code> has <code>order_total</code>, <code>units</code>, <code>items</code>, <code>max_price</code> and <code>transit_days</code>.",
 "steps": [
  {
   "type": "explain",
   "title": "R squared: how much better than just guessing the average?",
   "body": "<p>Imagine you must predict the value of an order and you know nothing at all about it. Your best guess is the <b>average order value</b>. You will often be far off, and the total of the squared misses is the <b>total variation</b> in order values (called <b>SS<sub>total</sub></b>, “sum of squares total”).</p>\n<p>Now you use the regression line instead. Your misses shrink. The total of the squared misses that remain is the <b>residual variation</b> (<b>SS<sub>residual</sub></b>). <b>R²</b> measures how much of the total variation the line removed:</p>\n<p style=\"text-align:center\"><b>R² = 1 − SS<sub>residual</sub> ÷ SS<sub>total</sub></b></p>\n<ul><li>R² = 0: the line is no better than guessing the average.</li>\n<li>R² = 1: the line hits every dot exactly.</li>\n<li>In between: the share of the variation in the outcome that the model accounts for. R² = 0.32 means “the model explains about 32% of the ups and downs in order value”.</li></ul>\n<p>In simple regression, R² is exactly the square of the correlation r (it equals r² from Lesson 6.1).</p>\n<div class=\"callout watch\"><b>What R² does NOT tell you.</b> A high R² does not mean the model is correct, that the predictor causes the outcome, or that predictions are precise in real units. A low R² does not mean the model is useless: in noisy fields such as human behaviour, an R² of 0.1 can be valuable. R² must always be read together with the size of the typical miss in real units.</div>\n<p>That typical miss has two standard measures. <b>RMSE</b> (root mean squared error) is the square root of the average squared residual: a “typical” miss that punishes big misses more. <b>MAE</b> (mean absolute error) is the plain average size of a miss. Both are in the same units as the outcome, so they are easy to explain: “our predictions are typically off by about this much”.</p>"
  },
  {
   "type": "try",
   "title": "Calculate R squared, RMSE and MAE",
   "body": "<p>We build R² from its definition, then compare with SciPy.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>fit = stats.linregress(x, y)</code>: The line from Lesson 6.2.</li><li><code>predicted = fit.intercept + fit.slope * x</code>: The line's prediction for every order: intercept plus slope times units.</li><li><code>residuals = y - predicted</code>: The miss for every order: actual minus predicted.</li><li><code>ss_total = ((y - y.mean()) ** 2).sum()</code>: The total variation: how far each order value is from the average, squared, added up. This is the miss you would make if you just guessed the average.</li><li><code>ss_residual = (residuals ** 2).sum()</code>: The variation the line has left over: each residual squared and added up.</li><li><code>r_squared = 1 - ss_residual / ss_total</code>: The share of the variation the line removed.</li><li><code>rmse = np.sqrt((residuals ** 2).mean())</code>: Square each miss, average them, take the square root: the typical miss in currency units.</li><li><code>mae = residuals.abs().mean()</code>: <code>.abs()</code> drops minus signs, then <code>.mean()</code> averages: the plain average miss.</li><li><code>f\"{ss_total:,.0f}\"</code>: An f-string: puts a number into text. <code>:,.0f</code> means “with thousands commas and no decimals”.</li></ol>\n<p>R² ≈ 0.317, matching the earlier r². The typical miss (RMSE) is about <b>95,761</b> and the average miss (MAE) about <b>72,232</b>. For scale, the average order value is 158,198. So predictions from units alone are typically off by about 61% of the average order. That is a rough guide, not a precise quote.</p>",
   "code": "x = order_table[\"units\"]\ny = order_table[\"order_total\"]\n\nfit = stats.linregress(x, y)\npredicted = fit.intercept + fit.slope * x\nresiduals = y - predicted\n\nss_total = ((y - y.mean()) ** 2).sum()\nss_residual = (residuals ** 2).sum()\nr_squared = 1 - ss_residual / ss_total\n\nrmse = np.sqrt((residuals ** 2).mean())\nmae = residuals.abs().mean()\n\nprint(\"Total variation (SS total):\", f\"{ss_total:,.0f}\")\nprint(\"Variation left over (SS residual):\", f\"{ss_residual:,.0f}\")\nprint(\"R squared:\", round(r_squared, 4))\nprint(\"Check: r squared from linregress:\", round(fit.rvalue ** 2, 4))\nprint(\"Typical miss, RMSE:\", f\"{rmse:,.0f}\")\nprint(\"Average miss, MAE:\", f\"{mae:,.0f}\")\nprint(\"Average order value, for scale:\", f\"{y.mean():,.0f}\")\n"
  },
  {
   "type": "explain",
   "title": "Residuals: where does the model go wrong?",
   "body": "<p>R² is one number. <b>Residuals</b> show you the whole story. A residual is “actual minus predicted”, so a positive residual means the order was bigger than predicted. If a straight-line model is appropriate, the residuals should look like <b>random noise</b>: a shapeless cloud centred on zero with a steady spread. Two plots reveal trouble:</p>\n<ul><li><b>Residuals against fitted values.</b> You want a flat, even band around 0. A curve means the relationship is not a straight line. A <b>funnel</b> shape (narrow on one end, wide on the other) means the size of the misses changes with the size of the prediction. Statisticians call that <b>heteroscedasticity</b>, which simply means “unequal spread”.</li>\n<li><b>A histogram of residuals.</b> Roughly symmetric around 0 is good. A long tail on one side means some orders are far bigger than the model expects.</li></ul>\n<p>Unequal spread matters for two reasons. The model's predictions are much less precise for large baskets than for small ones, and the standard errors and confidence intervals from Lesson 6.2 become less reliable.</p>"
  },
  {
   "type": "try",
   "title": "Plot the residuals",
   "body": "<p>This box draws both diagnostic plots and measures the spread of the misses for different basket sizes.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>table = order_table.assign(fitted=...)</code>: <code>.assign(name=values)</code> returns a copy of the table with a new column added. Here the new column holds the line's prediction for each order.</li><li><code>table[\"residual\"] = table[\"order_total\"] - table[\"fitted\"]</code>: Actual minus predicted.</li><li><code>axes[0].axhline(0, ...)</code>: Draw a red horizontal line at zero. Perfect predictions would sit on it.</li><li><code>axes[1].hist(table[\"residual\"] / 1000, bins=50, ...)</code>: A histogram: how many orders have a residual in each slice of values.</li><li><code>groups = pd.cut(table[\"units\"], bins=[0, 4, 8, 12, 16, 30], labels=[...])</code>: <code>pd.cut</code> sorts numbers into labelled bins. Here: baskets of 2-4 units, 5-8, 9-12, 13-16 and 17-28.</li><li><code>table.groupby(groups, observed=True)[\"residual\"].std()</code>: For each bin, the standard deviation of the residuals: how spread out the misses are for baskets of that size. <code>observed=True</code> just tells pandas to ignore empty bins.</li></ol>\n<p><b>What you see.</b> In the left plot the dots fan out like a funnel: small predictions are accurate, big predictions are far less so. The numbers confirm it: the spread of the misses is about 46,530 for baskets of 2 to 4 units and about 190,665 for baskets of 17 to 28 units, <b>four times larger</b>. The histogram also has a long tail on the right. The straight line is a reasonable guide to the <i>average</i> order, but it is a poor tool for pricing a large one precisely.</p>",
   "code": "x = order_table[\"units\"]\ny = order_table[\"order_total\"]\nfit = stats.linregress(x, y)\n\ntable = order_table.assign(fitted=fit.intercept + fit.slope * x)\ntable[\"residual\"] = table[\"order_total\"] - table[\"fitted\"]\n\nsample = table.sample(2000, random_state=3)\n\nfig, axes = plt.subplots(1, 2, figsize=(11, 4))\naxes[0].scatter(sample[\"fitted\"] / 1000, sample[\"residual\"] / 1000, s=8, alpha=0.4, color=\"#4fc3f7\")\naxes[0].axhline(0, color=\"#ff7b7b\", linewidth=2)\naxes[0].set_title(\"Residuals against fitted values\")\naxes[0].set_xlabel(\"Predicted order value (thousands)\")\naxes[0].set_ylabel(\"Residual (thousands)\")\n\naxes[1].hist(table[\"residual\"] / 1000, bins=50, color=\"#4fc3f7\")\naxes[1].set_title(\"Distribution of residuals\")\naxes[1].set_xlabel(\"Residual (thousands)\")\naxes[1].set_ylabel(\"Number of orders\")\nplt.tight_layout()\nplt.show()\n\ngroups = pd.cut(table[\"units\"], bins=[0, 4, 8, 12, 16, 30],\n                labels=[\"2-4\", \"5-8\", \"9-12\", \"13-16\", \"17-28\"])\nspread = table.groupby(groups, observed=True)[\"residual\"].std().round(0)\nprint(\"Spread of the residuals by basket size:\")\nprint(spread)\n"
  },
  {
   "id": "st-6-3-c1",
   "type": "check",
   "title": "The units model has R² ≈ 0.32 and an RMSE of about 95,761. The average order is about 158,198. How should you describe it to the Finance Director?",
   "body": "<p>Read R² and the size of the typical miss together.</p>",
   "options": [
    "It explains about a third of the variation in order values, and a typical prediction is off by more than half of an average order, so it is a rough guide only",
    "It is 32% accurate, so 32% of predictions are exactly right",
    "It is a perfect model because the slope is significant",
    "R² of 0.32 proves that units cause 32% of order value"
   ],
   "answer": 0,
   "why": [
    "Correct. R² tells you the share of variation explained, and RMSE tells you what that means in real money.",
    "R² is not an accuracy rate. Almost no prediction is exactly right.",
    "A significant slope only says the relationship is real, not that predictions are close.",
    "R² describes explained variation, not causation."
   ]
  },
  {
   "id": "st-6-3-ex1",
   "type": "exercise",
   "title": "Your turn: R squared from its definition",
   "body": "<p>Fit the line of <code>order_total</code> on <code>units</code> with <code>stats.linregress</code>. Then compute R² <b>from its definition</b>: <code>1 - SS_residual / SS_total</code>. Print it rounded to 3 decimals.</p>\n<p>Your output should be <code>0.317</code>.</p>\n<p><b>Think before you type:</b> predicted = intercept + slope × units; residual = actual − predicted. SS_total uses the distance of each order value from the average order value.</p>\n<p><b>Python connection:</b> <code>((y - y.mean()) ** 2).sum()</code> squares each distance and adds them up.</p>",
   "starter": "# order_table, stats and np are already loaded\n\n# Write your code below\n",
   "hints": [
    "residuals = y - (fit.intercept + fit.slope * x); ss_total = ((y - y.mean()) ** 2).sum(); ss_residual = (residuals ** 2).sum().",
    "x = order_table[\"units\"]\ny = order_table[\"order_total\"]\nfit = stats.linregress(x, y)\nresiduals = y - (fit.intercept + fit.slope * x)\nss_total = ((y - y.mean()) ** 2).sum()\nss_residual = (residuals ** 2).sum()\nprint(round(1 - ss_residual / ss_total, 3))\n"
   ],
   "solution": "x = order_table[\"units\"]\ny = order_table[\"order_total\"]\nfit = stats.linregress(x, y)\nresiduals = y - (fit.intercept + fit.slope * x)\nss_total = ((y - y.mean()) ** 2).sum()\nss_residual = (residuals ** 2).sum()\nprint(round(1 - ss_residual / ss_total, 3))\n",
   "ordered": true
  },
  {
   "id": "st-6-3-ex2",
   "type": "exercise",
   "title": "Your turn: the typical miss (RMSE)",
   "body": "<p>Using the same line, calculate the <b>RMSE</b>: the square root of the average squared residual. Print it rounded to a whole number.</p>\n<p>Your output should be <code>95761</code>.</p>\n<p><b>Python connection:</b> <code>np.sqrt((residuals ** 2).mean())</code>. Square each residual, take the average, then the square root.</p>",
   "starter": "# order_table, stats and np are already loaded\n\n# Write your code below\n",
   "hints": [
    "fit = stats.linregress(units, order_total); residuals = order_total - (fit.intercept + fit.slope * units); rmse = np.sqrt((residuals ** 2).mean()).",
    "x = order_table[\"units\"]\ny = order_table[\"order_total\"]\nfit = stats.linregress(x, y)\nresiduals = y - (fit.intercept + fit.slope * x)\nprint(round(np.sqrt((residuals ** 2).mean())))\n"
   ],
   "solution": "x = order_table[\"units\"]\ny = order_table[\"order_total\"]\nfit = stats.linregress(x, y)\nresiduals = y - (fit.intercept + fit.slope * x)\nprint(round(np.sqrt((residuals ** 2).mean())))\n",
   "ordered": true
  },
  {
   "type": "explain",
   "title": "A model with no predictive power",
   "body": "<p>Let's give the Operations Director her answer properly. Can order value predict <b>delivery time</b>? In Lesson 6.1 the correlation was r = 0.007. In regression terms that means R² ≈ 0: the line is <b>no better than guessing the average delivery time</b> for every order.</p>\n<p>This is a perfectly valid, valuable result. It tells the business that delivery time depends on something other than order value. It also shows the baseline every model must beat: <b>always compare your model with the simplest possible guess</b> (the average). If a model cannot beat that, it has learned nothing.</p>\n<p>Keep two ideas apart:</p>\n<ul><li><b>Statistical significance</b> (a small p-value for the slope) says the relationship is probably real.</li>\n<li><b>Predictive usefulness</b> (a decent R² and a small RMSE) says the model's predictions are good enough to act on.</li></ul>\n<p>With enough data a relationship can be significant and still useless for prediction, and with little data a useful relationship may not be significant. You need both pieces of information.</p>"
  },
  {
   "type": "try",
   "title": "Order value and delivery time: the null model",
   "body": "<p>We fit the line, then compare its typical miss with that of simply guessing the average transit time.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>delivered = order_table.dropna(subset=[\"transit_days\"])</code>: Only delivered orders have a transit time.</li><li><code>fit = stats.linregress(x, y)</code>: The line predicting transit days from order value.</li><li><code>rmse_model = np.sqrt(((y - predicted) ** 2).mean())</code>: The typical miss when using the line.</li><li><code>rmse_mean_only = np.sqrt(((y - y.mean()) ** 2).mean())</code>: The typical miss when ignoring order value and always guessing the average transit time.</li><li><code>plt.plot(line_x / 1000, fit.intercept + fit.slope * line_x, ...)</code>: Draw the fitted line across the plot.</li></ol>\n<p>R² is about 0.0056% of the variation: essentially zero. The typical miss with the model (2.8596 days) is the same as the typical miss when just guessing the average (2.8597 days), and the slope's p-value is 0.50. The fitted line on the chart is flat. <b>Order value tells you nothing about how long a delivery will take.</b> Any improvement in delivery time must come from other things, such as the courier, the route or the dispatch process.</p>",
   "code": "delivered = order_table.dropna(subset=[\"transit_days\"])\nx = delivered[\"order_total\"]\ny = delivered[\"transit_days\"]\n\nfit = stats.linregress(x, y)\npredicted = fit.intercept + fit.slope * x\n\nr_squared = fit.rvalue ** 2\nrmse_model = np.sqrt(((y - predicted) ** 2).mean())\nrmse_mean_only = np.sqrt(((y - y.mean()) ** 2).mean())\n\nprint(\"R squared:\", round(r_squared, 6), \"(that is\", round(r_squared * 100, 4), \"% of the variation)\")\nprint(\"Typical miss using the model:\", round(rmse_model, 3), \"days\")\nprint(\"Typical miss just guessing the average:\", round(rmse_mean_only, 3), \"days\")\nprint(\"p-value of the slope:\", round(fit.pvalue, 3))\n\nsample = delivered.sample(2000, random_state=3)\nplt.scatter(sample[\"order_total\"] / 1000, sample[\"transit_days\"] + rng.uniform(-0.2, 0.2, 2000),\n            s=8, alpha=0.35, color=\"#f5b301\")\nline_x = np.array([x.min(), x.max()])\nplt.plot(line_x / 1000, fit.intercept + fit.slope * line_x, color=\"#ff7b7b\", linewidth=2.5, label=\"Fitted line\")\nplt.title(\"Can order value predict delivery time? (No)\")\nplt.xlabel(\"Order value (thousands)\")\nplt.ylabel(\"Days in transit\")\nplt.legend()\nplt.show()\n"
  },
  {
   "id": "st-6-3-ex3",
   "type": "exercise",
   "title": "Your turn: how much delivery-time variation does order value explain?",
   "body": "<p>Among delivered orders, fit a line predicting <code>transit_days</code> from <code>order_total</code>. Print R² <b>as a percentage</b> (R² × 100), rounded to 4 decimals.</p>\n<p>Your output should be <code>0.0056</code>.</p>\n<p><b>Think before you type:</b> this is less than one hundredth of one percent. In plain words, none.</p>\n<p><b>Python connection:</b> <code>fit.rvalue</code> is r, so <code>fit.rvalue ** 2</code> is R². Remember to remove rows without a transit time first with <code>.dropna(subset=[\"transit_days\"])</code>.</p>",
   "starter": "# order_table and stats are already loaded\n\n# Write your code below\n",
   "hints": [
    "delivered = order_table.dropna(subset=[\"transit_days\"]); fit = stats.linregress(delivered[\"order_total\"], delivered[\"transit_days\"]); R squared is fit.rvalue ** 2.",
    "delivered = order_table.dropna(subset=[\"transit_days\"])\nfit = stats.linregress(delivered[\"order_total\"], delivered[\"transit_days\"])\nprint(round(fit.rvalue ** 2 * 100, 4))\n"
   ],
   "solution": "delivered = order_table.dropna(subset=[\"transit_days\"])\nfit = stats.linregress(delivered[\"order_total\"], delivered[\"transit_days\"])\nprint(round(fit.rvalue ** 2 * 100, 4))\n",
   "ordered": true
  },
  {
   "id": "st-6-3-c2",
   "type": "check",
   "title": "A residual plot shows a funnel: tiny misses for small predictions and huge misses for large ones. What does this mean?",
   "body": "<p>The model is the units line from Lesson 6.2.</p>",
   "options": [
    "The model is perfect",
    "The size of the prediction errors depends on the size of the prediction, so large-basket predictions are much less reliable, and standard errors from a simple fit may be unreliable too",
    "The data must contain a typing error",
    "The slope must be negative"
   ],
   "answer": 1,
   "why": [
    "A funnel is a warning sign, not a sign of perfection.",
    "Correct. This is unequal spread (heteroscedasticity). A transformation such as the log, or a different model, often helps.",
    "A funnel is a pattern across thousands of orders, not a typing error.",
    "The slope's sign is unrelated to the funnel shape."
   ]
  },
  {
   "type": "explain",
   "title": "The honest test: train and test data",
   "body": "<p>Here is a trap that catches beginners and experts. A model's R² on the very data used to build it is <b>always flattering</b>, because the model was tuned to fit those exact dots. A flexible model can even memorise them. That is called <b>overfitting</b>: the model learns the noise as well as the pattern, and then fails on new orders.</p>\n<div class=\"callout analogy\"><b>Think of a student who memorises the old exam paper.</b> They score 100% on the old paper, and fail the new one. A good student has understood the subject. To tell the difference, you must test on <i>questions they have not seen</i>.</div>\n<p>The standard fix is a <b>train/test split</b>:</p>\n<ol><li>Shuffle the rows and set aside a random share (say 30%) as the <b>test set</b>. Do not touch it while building the model.</li>\n<li>Fit the model on the other 70%, the <b>training set</b>.</li>\n<li>Judge the model by its R² or RMSE on the <b>test set</b>: new orders the model has never seen.</li></ol>\n<p>If the training R² is much higher than the test R², the model is overfitted. A simple model like a straight line, built from thousands of orders, usually generalises well. A very flexible model built from only a few orders does not, as the next box shows.</p>"
  },
  {
   "type": "try",
   "title": "Train, test, and an overfitted curve",
   "body": "<p>First we test the straight line properly. Then, to see overfitting, we fit two models to just 40 orders and compare them on unseen data.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>def r_squared(actual, predicted):</code>: We define our own reusable function that returns R². <code>def</code> starts a function and <code>return</code> hands back the answer.</li><li><code>shuffled = rng.permutation(n)</code>: A random reordering of the numbers 0 to n−1. These are the row positions in random order.</li><li><code>cut = int(0.7 * n)</code>: 70% of the rows go to training. <code>int(...)</code> makes the cut a whole number.</li><li><code>train = order_table.iloc[shuffled[:cut]]</code>: <code>.iloc[...]</code> picks rows by position. The first 70% of the shuffled positions form the training set.</li><li><code>test = order_table.iloc[shuffled[cut:]]</code>: The remaining 30% form the test set.</li><li><code>fit = stats.linregress(train[\"units\"], train[\"order_total\"])</code>: The line learns from the training orders only.</li><li><code>small = train.sample(40, random_state=3)</code>: For the overfitting demonstration we keep just 40 training orders.</li><li><code>np.polyfit((small[\"units\"] - mu) / sd, small[\"order_total\"], 4)</code>: Fit a curve of degree 4 (a very flexible wiggly curve) to the 40 orders. We first rescale units to z-scores (<code>mu</code> is the average, <code>sd</code> the standard deviation) so the numbers stay manageable.</li><li><code>np.polyval(wiggly, ...)</code>: Use the fitted curve to predict.</li></ol>\n<p><b>Reading the output.</b> The straight line fitted on 7,000 orders scores 0.318 on training data and 0.313 on unseen test data: almost the same, which is what an honest model looks like. With only 40 training orders, the wiggly curve looks <i>better</i> than the straight line on its training orders (0.335 against 0.239), but on unseen orders it falls to 0.118, far below the straight line's 0.296. The extra flexibility only memorised the noise in 40 orders. The simple line wins where it counts.</p>",
   "code": "def r_squared(actual, predicted):\n    ss_residual = ((actual - predicted) ** 2).sum()\n    ss_total = ((actual - actual.mean()) ** 2).sum()\n    return 1 - ss_residual / ss_total\n\nn = len(order_table)\nshuffled = rng.permutation(n)\ncut = int(0.7 * n)\ntrain = order_table.iloc[shuffled[:cut]]\ntest = order_table.iloc[shuffled[cut:]]\n\n# Model 1: the straight line, learned from the training orders only.\nfit = stats.linregress(train[\"units\"], train[\"order_total\"])\nprint(\"Training orders:\", len(train), \"| Test orders:\", len(test))\nprint(\"Straight line, R squared on training data:\", round(r_squared(train[\"order_total\"], fit.intercept + fit.slope * train[\"units\"]), 3))\nprint(\"Straight line, R squared on UNSEEN test data:\", round(r_squared(test[\"order_total\"], fit.intercept + fit.slope * test[\"units\"]), 3))\n\n# Model 2 and 3: only 40 training orders, a straight line against a wiggly curve.\nsmall = train.sample(40, random_state=3)\nline_small = stats.linregress(small[\"units\"], small[\"order_total\"])\nmu, sd = small[\"units\"].mean(), small[\"units\"].std()\nwiggly = np.polyfit((small[\"units\"] - mu) / sd, small[\"order_total\"], 4)\n\ndef wiggly_predict(units):\n    return np.polyval(wiggly, (units - mu) / sd)\n\nprint()\nprint(\"With only 40 training orders:\")\nprint(\"Straight line: R squared on training\", round(r_squared(small[\"order_total\"], line_small.intercept + line_small.slope * small[\"units\"]), 3),\n      \"| on unseen test\", round(r_squared(test[\"order_total\"], line_small.intercept + line_small.slope * test[\"units\"]), 3))\nprint(\"Wiggly curve:  R squared on training\", round(r_squared(small[\"order_total\"], wiggly_predict(small[\"units\"])), 3),\n      \"| on unseen test\", round(r_squared(test[\"order_total\"], wiggly_predict(test[\"units\"])), 3))\n"
  },
  {
   "id": "st-6-3-ex4",
   "type": "exercise",
   "title": "Your turn: R squared on unseen orders",
   "body": "<p>Evaluate the straight-line model honestly. Follow these steps exactly so your shuffle matches the checker's:</p>\n<ol><li><code>n = len(order_table)</code>, then <code>shuffled = rng.permutation(n)</code> (do this first, before any other random call).</li>\n<li><code>cut = int(0.7 * n)</code>. Training = <code>order_table.iloc[shuffled[:cut]]</code>, test = <code>order_table.iloc[shuffled[cut:]]</code>.</li>\n<li>Fit <code>stats.linregress</code> of <code>order_total</code> on <code>units</code> using the <b>training</b> rows only.</li>\n<li>Predict the <b>test</b> order values and compute R² on the test rows with <code>1 - SS_residual / SS_total</code>, using the <b>test</b> average in SS_total.</li></ol>\n<p>Print the test R² rounded to 3 decimals. Your output should be <code>0.313</code>.</p>\n<p><b>Python connection:</b> a model learned on one set of rows and judged on another is the foundation of all of machine learning.</p>",
   "starter": "# order_table, stats, np and rng are already loaded\n\n# Write your code below\n",
   "hints": [
    "After the split: fit = stats.linregress(train[\"units\"], train[\"order_total\"]); predicted = fit.intercept + fit.slope * test[\"units\"]; actual = test[\"order_total\"].",
    "n = len(order_table)\nshuffled = rng.permutation(n)\ncut = int(0.7 * n)\ntrain = order_table.iloc[shuffled[:cut]]\ntest = order_table.iloc[shuffled[cut:]]\n\nfit = stats.linregress(train[\"units\"], train[\"order_total\"])\npredicted = fit.intercept + fit.slope * test[\"units\"]\nactual = test[\"order_total\"]\nss_residual = ((actual - predicted) ** 2).sum()\nss_total = ((actual - actual.mean()) ** 2).sum()\nprint(round(1 - ss_residual / ss_total, 3))\n"
   ],
   "solution": "n = len(order_table)\nshuffled = rng.permutation(n)\ncut = int(0.7 * n)\ntrain = order_table.iloc[shuffled[:cut]]\ntest = order_table.iloc[shuffled[cut:]]\n\nfit = stats.linregress(train[\"units\"], train[\"order_total\"])\npredicted = fit.intercept + fit.slope * test[\"units\"]\nactual = test[\"order_total\"]\nss_residual = ((actual - predicted) ** 2).sum()\nss_total = ((actual - actual.mean()) ** 2).sum()\nprint(round(1 - ss_residual / ss_total, 3))\n",
   "ordered": true
  },
  {
   "id": "st-6-3-c3",
   "type": "check",
   "title": "A model scores R² = 0.95 on its training data but 0.20 on the test data. What has happened?",
   "body": "<p>Think about the student who memorised last year's exam.</p>",
   "options": [
    "The model is excellent: 0.95 is what matters",
    "The model is overfitted: it has learned the training data, including its noise, and does not generalise to new data. The test score is the honest one",
    "The test data must be wrong",
    "Nothing: training and test scores are always very different"
   ],
   "answer": 1,
   "why": [
    "Training scores flatter a model. Only unseen data shows real performance.",
    "Correct. A large gap between training and test performance is the classic sign of overfitting.",
    "The test set is exactly what you should trust, because it mimics future data.",
    "For a healthy model the two scores should be close."
   ]
  },
  {
   "type": "explain",
   "title": "Taming skewed money data: the log transformation",
   "body": "<p>Money data is usually <b>right-skewed</b>: many modest values and a few very large ones. That is why our residuals fan out. A powerful, widely used fix is to model the <b>logarithm</b> of the outcome instead.</p>\n<ul><li>The <b>natural logarithm</b> (<code>np.log</code>) turns multiplication into addition. “Each extra unit multiplies the order value by about 1.16” becomes “each extra unit adds a fixed amount on the log scale”.</li>\n<li>Large values are compressed, so they stop dominating, and the funnel in the residuals usually shrinks.</li>\n<li><b>Reading the slope:</b> in a model of log(order value) on units, the slope b means each extra unit changes the order value by about (e<sup>b</sup> − 1) × 100 percent. (<code>np.exp</code> is the opposite of <code>np.log</code>.) It is a <b>percentage effect</b>, which suits quantities like prices, incomes and sales.</li></ul>\n<div class=\"callout watch\"><b>R² is on a different scale now.</b> The R² of the log model describes variation in the <i>logarithm</i> of order value, not in order value itself. It is not directly comparable with the R² of the original model. Compare models by the quality of their predictions on the same scale, ideally on test data.</div>"
  },
  {
   "type": "try",
   "title": "A log model of order value",
   "body": "<p>We fit the line to the log of the order value and read the slope as a percentage.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>log_total = np.log(order_table[\"order_total\"])</code>: The natural logarithm of every order value.</li><li><code>fit = stats.linregress(x, log_total)</code>: The usual line, but now predicting the log of the order value.</li><li><code>percent_per_unit = (np.exp(fit.slope) - 1) * 100</code>: Convert the slope into a percentage change per extra unit: undo the log with <code>np.exp</code>, subtract 1 to get the change, multiply by 100.</li><li><code>residual = log_total - (fit.intercept + fit.slope * x)</code>: The misses, now on the log scale.</li><li><code>residual.groupby(groups, observed=True).std()</code>: The spread of the misses for each basket-size group, as before.</li></ol>\n<p>The slope is 0.146, which means each extra unit raises the order value by about <b>15.7%</b>. The spread of the residuals (0.75, 0.69, 0.61, 0.52, 0.57) now stays roughly steady between about 0.5 and 0.75, instead of growing fourfold. The funnel is mostly gone, so the model's percentage predictions are about equally reliable for small and large baskets. Its R² (0.307) is similar to before, but remember that it is on the log scale.</p>",
   "code": "x = order_table[\"units\"]\nlog_total = np.log(order_table[\"order_total\"])\n\nfit = stats.linregress(x, log_total)\npercent_per_unit = (np.exp(fit.slope) - 1) * 100\n\nresidual = log_total - (fit.intercept + fit.slope * x)\ngroups = pd.cut(order_table[\"units\"], bins=[0, 4, 8, 12, 16, 30],\n                labels=[\"2-4\", \"5-8\", \"9-12\", \"13-16\", \"17-28\"])\nspread = residual.groupby(groups, observed=True).std().round(3)\n\nprint(\"Slope on the log scale:\", round(fit.slope, 4))\nprint(\"Each extra unit changes order value by about\", round(percent_per_unit, 1), \"%\")\nprint(\"R squared (log model):\", round(fit.rvalue ** 2, 3))\nprint()\nprint(\"Spread of the log-model residuals by basket size:\")\nprint(spread)\n"
  },
  {
   "id": "st-6-3-ex5",
   "type": "exercise",
   "title": "Your turn: the log model",
   "body": "<p>Fit a line of <code>np.log(order_total)</code> on <code>units</code>. Print two lines: R² rounded to 3 decimals, then the percentage change in order value per extra unit, <code>(np.exp(slope) - 1) * 100</code>, rounded to 1 decimal.</p>\n<p>Your output should be <code>0.307</code> then <code>15.7</code>.</p>\n<p><b>Python connection:</b> <code>np.log(column)</code> takes the natural logarithm of every value. <code>np.exp(x)</code> undoes it.</p>",
   "starter": "# order_table, stats and np are already loaded\n\n# Write your code below\n",
   "hints": [
    "fit = stats.linregress(order_table[\"units\"], np.log(order_table[\"order_total\"])); R squared is fit.rvalue ** 2.",
    "fit = stats.linregress(order_table[\"units\"], np.log(order_table[\"order_total\"]))\nprint(round(fit.rvalue ** 2, 3))\nprint(round((np.exp(fit.slope) - 1) * 100, 1))\n"
   ],
   "solution": "fit = stats.linregress(order_table[\"units\"], np.log(order_table[\"order_total\"]))\nprint(round(fit.rvalue ** 2, 3))\nprint(round((np.exp(fit.slope) - 1) * 100, 1))\n",
   "ordered": true
  },
  {
   "type": "explain",
   "title": "What you should take away from Lesson 6.3",
   "body": "<ul><li><b>R² = 1 − SS<sub>residual</sub> ÷ SS<sub>total</sub></b>: the share of variation the model explains compared with guessing the average. It does not show correctness or cause.</li>\n<li><b>RMSE</b> and <b>MAE</b> give the typical miss in real units. Always report one alongside R².</li>\n<li><b>Residual plots</b> expose curves and funnels. Always draw them.</li>\n<li>Compare every model with the <b>simple baseline</b> of guessing the average. Order value cannot predict delivery time: R² ≈ 0.</li>\n<li>Judge a model on <b>unseen test data</b>. A big gap between training and test performance means <b>overfitting</b>.</li>\n<li>For skewed money data, <b>model the log</b>: the slope becomes a percentage change per unit.</li></ul>\n<div class=\"callout work\"><b>What to tell the Finance Director.</b> “Basket size explains about a third of the variation in order value (R² = 0.32). A typical prediction is off by about 95,761, so it is a rough guide, and it is much less precise for large baskets. A log model says each extra unit raises the order value by about 16%. On held-out orders the model performs as well as on the data it learned from (0.313 against 0.318), so it is not overfitted.”</div>\n<p><b>Interview questions to practise</b></p>\n<ol><li><i>“What does an R² of 0.3 mean?”</i> Model answer: “The model explains about 30% of the variation in the outcome compared with just predicting the average. Whether that is good depends on the field and on the size of the typical error in real units.”</li>\n<li><i>“Why do we split data into training and test sets?”</i> Model answer: “A model's performance on the data it learned from is optimistic. Testing on unseen data shows how it will perform on new cases and reveals overfitting.”</li>\n<li><i>“Your residuals fan out. What do you do?”</i> Model answer: “That is unequal spread. I would try transforming the outcome, for example with a log, or use a model that handles it, and check the residual plot again.”</li></ol>\n<p>So far, one predictor at a time. But order value clearly depends on units <i>and</i> on how expensive the items are, <i>and</i> on how many different products there are. In Lesson 6.4 we use <b>several predictors at once</b>: multiple regression. You will see why a predictor's effect can change when others join the model, and how to handle predictors that overlap.</p>"
  }
 ]
}
);
