LESSONS.push(
{
 "id": "st-6-4",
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
 "setup": "import pandas as pd\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy import stats\n\norders = pd.read_csv(\"orders.csv\")\ncustomers = pd.read_csv(\"customers.csv\")\norder_items = pd.read_csv(\"order_items.csv\")\nproducts = pd.read_csv(\"products.csv\")\ndeliveries = pd.read_csv(\"deliveries.csv\")\n\n# Order lines with their value and whether the product is Electronics.\nlines = order_items.merge(\n    products[[\"product_id\", \"category\"]], on=\"product_id\", validate=\"many_to_one\"\n)\nlines[\"line_value\"] = lines[\"quantity\"] * lines[\"unit_price\"]\nlines[\"is_electronics\"] = (lines[\"category\"] == \"Electronics\").astype(int)\n\n# One row per order: the basket described by a few numbers.\nbasket = lines.groupby(\"order_id\").agg(\n    order_total=(\"line_value\", \"sum\"),\n    items=(\"order_item_id\", \"count\"),\n    units=(\"quantity\", \"sum\"),\n    max_price=(\"unit_price\", \"max\"),\n    has_electronics=(\"is_electronics\", \"max\"),\n).reset_index()\n\n# Days in transit (missing when the parcel has not been delivered yet).\ndeliveries[\"dispatch_date\"] = pd.to_datetime(deliveries[\"dispatch_date\"], errors=\"coerce\")\ndeliveries[\"delivery_date\"] = pd.to_datetime(deliveries[\"delivery_date\"], errors=\"coerce\")\ndeliveries[\"transit_days\"] = (\n    deliveries[\"delivery_date\"] - deliveries[\"dispatch_date\"]\n).dt.days\ndeliveries.loc[deliveries[\"transit_days\"] < 0, \"transit_days\"] = np.nan\n\n# order_table: one row per order, ready for analysis.\norder_table = (\n    orders[[\"order_id\", \"customer_id\", \"order_date\"]]\n    .merge(basket, on=\"order_id\", validate=\"one_to_one\")\n    .merge(customers[[\"customer_id\", \"country\"]], on=\"customer_id\", validate=\"many_to_one\")\n    .merge(deliveries[[\"order_id\", \"transit_days\"]], on=\"order_id\", how=\"left\", validate=\"one_to_one\")\n)\n\n# product_summary: one row per product with its price and total units sold.\nproduct_summary = (\n    lines.groupby(\"product_id\")[\"quantity\"].sum().rename(\"units_sold\").reset_index()\n    .merge(products[[\"product_id\", \"category\", \"unit_price\"]], on=\"product_id\", validate=\"one_to_one\")\n)\n\ndef ols(predictors, outcome=\"order_total\", data=None):\n    \"\"\"Least-squares fit with several predictors.\n    Returns (coefficient table, R squared, adjusted R squared).\"\"\"\n    data = order_table if data is None else data\n    X = np.column_stack([np.ones(len(data))] + [data[p].astype(float).to_numpy() for p in predictors])\n    y = data[outcome].to_numpy(dtype=float)\n    n, k = X.shape\n    beta = np.linalg.lstsq(X, y, rcond=None)[0]\n    residuals = y - X @ beta\n    s_squared = (residuals ** 2).sum() / (n - k)\n    std_error = np.sqrt(np.diag(s_squared * np.linalg.inv(X.T @ X)))\n    t_values = beta / std_error\n    p_values = 2 * stats.t.sf(np.abs(t_values), n - k)\n    r_squared = 1 - (residuals ** 2).sum() / ((y - y.mean()) ** 2).sum()\n    adjusted = 1 - (1 - r_squared) * (n - 1) / (n - k)\n    table = pd.DataFrame(\n        {\"coefficient\": beta, \"std_error\": std_error, \"t\": t_values, \"p_value\": p_values},\n        index=[\"intercept\"] + list(predictors),\n    )\n    return table, r_squared, adjusted\n\nrng = np.random.default_rng(6401)\n",
 "preloaded": [
  "order_table",
  "ols",
  "rng",
  "stats"
 ],
 "title": "6.4 Multiple regression: using several predictors at once",
 "tables": [],
 "intro": "In Lesson 6.2 you predicted order value from <b>one</b> number, units. In Lesson 6.1 you saw that the price of the priciest item in the basket (<code>max_price</code>) is an even stronger clue (r = 0.74). Obviously, an order's value depends on both, and on how many different products it contains. The Sales Director's next question is natural: <b>“can we use all the clues together?”</b><br><br>That is <b>multiple regression</b>: one outcome, several predictors. It gives better predictions, and it answers a more subtle question: <b>“what is the effect of one predictor <i>while the others are held fixed</i>?”</b> You will see that a predictor's effect can change, and even flip its sign, when other predictors join the model. You will also learn how to read the standard errors of each coefficient, how to spot predictors that overlap (collinearity), how to include categories such as country, and how to compare models fairly with <b>adjusted R²</b>.<br><br>Tables ready for you: <code>order_table</code> (columns <code>order_total</code>, <code>units</code>, <code>items</code>, <code>max_price</code>, <code>has_electronics</code>, <code>country</code>), and a helper function <code>ols(predictors)</code> that you will meet in a moment.",
 "steps": [
  {
   "type": "explain",
   "title": "From one predictor to many",
   "body": "<p>Simple regression drew a line: <b>predicted value = intercept + slope × x</b>. Multiple regression adds more terms:</p>\n<p style=\"text-align:center\"><b>predicted order value = intercept + b₁ × units + b₂ × max_price + b₃ × items + …</b></p>\n<p>Each predictor gets its own <b>coefficient</b> (b₁, b₂, …), found by the same least-squares idea as before: choose the coefficients that make the total of the squared residuals as small as possible. The crucial difference is in how you read a coefficient:</p>\n<div class=\"callout tip\"><b>“Holding the other predictors fixed.”</b> The coefficient b₁ is the average change in the outcome for <b>one extra unit of that predictor, when all the other predictors stay the same</b>. It is the effect of units <i>among baskets with the same priciest item and the same number of products</i>. That is very different from the simple slope, which mixes the effect of units with everything that happens to travel with units.</div>\n<div class=\"callout analogy\"><b>Think of comparing two employees fairly.</b> To judge whether experience affects salary, you would compare people with the <i>same</i> role and the same education. Multiple regression does that comparison statistically: it adjusts for the other predictors.</div>\n<p>Behind the scenes, the data is arranged in a table called the <b>design matrix</b> <b>X</b>. It has one column per predictor, plus a first column of 1s for the intercept. The prediction for every row is just “each column times its coefficient, added up”, which NumPy writes as <code>X @ coefficients</code> (the <code>@</code> symbol is matrix multiplication).</p>"
  },
  {
   "type": "try",
   "title": "Fit a model with two predictors by hand",
   "body": "<p>We build the design matrix ourselves and let NumPy find the least-squares coefficients.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>y = order_table[\"order_total\"].to_numpy()</code>: The outcome as a plain NumPy array.</li><li><code>X = np.column_stack([np.ones(len(order_table)), order_table[\"units\"], order_table[\"max_price\"]])</code>: <code>np.ones(n)</code> makes a column of n ones: the intercept column. <code>np.column_stack([...])</code> glues columns side by side into one table. So X has three columns: ones, units, max_price.</li><li><code>coefficients = np.linalg.lstsq(X, y, rcond=None)[0]</code>: <code>np.linalg.lstsq</code> (“linear least squares”) finds the coefficients that minimise the total squared miss. It returns several things. <code>[0]</code> picks the first one: the coefficients. <code>rcond=None</code> just silences a technical warning.</li><li><code>predicted = X @ coefficients</code>: Matrix multiplication: for every order, multiply each column's value by its coefficient and add them up.</li><li><code>r_squared = 1 - ((y - predicted) ** 2).sum() / ((y - y.mean()) ** 2).sum()</code>: R² exactly as in Lesson 6.3.</li><li><code>basket = np.array([1, 10, 40000])</code>: One new basket as a row: the 1 stands for the intercept column, then 10 units, then a priciest item of 40,000.</li><li><code>basket @ coefficients</code>: The model's prediction for that basket.</li></ol>\n<p>The coefficients: intercept about -107,088, about <b>17,662</b> per extra unit and about <b>3.97</b> per extra 1 in the price of the priciest item. R² jumps to <b>0.765</b>, far higher than 0.317 (units alone) or 0.548 (priciest price alone). The model predicts about 228,242 for a 10-unit basket whose priciest item costs 40,000.</p>",
   "code": "y = order_table[\"order_total\"].to_numpy()\nX = np.column_stack([np.ones(len(order_table)), order_table[\"units\"], order_table[\"max_price\"]])\n\ncoefficients = np.linalg.lstsq(X, y, rcond=None)[0]\npredicted = X @ coefficients\nr_squared = 1 - ((y - predicted) ** 2).sum() / ((y - y.mean()) ** 2).sum()\n\nprint(\"Intercept:\", round(coefficients[0]))\nprint(\"Per extra unit (price of priciest item held fixed):\", round(coefficients[1]))\nprint(\"Per extra 1 on the priciest item's price (units held fixed):\", round(coefficients[2], 3))\nprint(\"R squared:\", round(r_squared, 4))\n\nbasket = np.array([1, 10, 40000])\nprint(\"Predicted value of a 10-unit basket whose priciest item costs 40,000:\", round(basket @ coefficients))\n"
  },
  {
   "type": "explain",
   "title": "Reading the coefficients",
   "body": "<p>Compare the units coefficient in two models:</p>\n<table class=\"mini\"><tr><th>Model</th><th>Effect of one extra unit</th></tr>\n<tr><td>Units only</td><td>about 21,125</td></tr>\n<tr><td>Units + priciest price</td><td>about 17,662</td></tr></table>\n<p>The effect changed because the two predictors are <b>related to each other</b>: baskets with more units tend to contain pricier items. In the simple model, units got credit for some of the effect of price. In the multiple model, the coefficient of units is the effect of one extra unit <b>among baskets whose priciest item is the same</b>.</p>\n<p>The coefficient of <code>max_price</code> is about 3.97: holding units fixed, if the priciest item costs 1 more, the order value rises by about 4.0. Since a basket usually contains several items, a basket's value rises by roughly four times the price of its priciest item. In plain words, the priciest item accounts for about a quarter of what the basket costs.</p>\n<div class=\"callout watch\"><b>Coefficients belong to the whole model.</b> A predictor's coefficient depends on which other predictors are included. Never describe a coefficient on its own. Always say “holding the other predictors fixed” and name them. Coefficients also describe <b>association</b>, not cause.</div>"
  },
  {
   "id": "st-6-4-c1",
   "type": "check",
   "title": "In the model with units and max_price, the coefficient of units is about 17,662. What does it mean?",
   "body": "<p>Choose the most accurate reading.</p>",
   "options": [
    "Each extra unit adds 17,662 to the order value, whatever else is in the basket",
    "Comparing baskets with the same priciest item, each extra unit goes with an order value about 17,662 higher on average",
    "17,662 units are needed to reach an average order",
    "Units explain 17,662 of the variation"
   ],
   "answer": 1,
   "why": [
    "The coefficient is tied to the other predictors being held fixed. It is not a universal price per unit.",
    "Correct. This is the effect of units adjusted for the price of the priciest item.",
    "A coefficient is a rate of change, not a count of units.",
    "Variation explained is measured by R², not by a coefficient."
   ]
  },
  {
   "id": "st-6-4-ex1",
   "type": "exercise",
   "title": "Your turn: R squared of the two-predictor model",
   "body": "<p>Fit the model <code>order_total ~ units + max_price</code> yourself. Build <code>X</code> with a column of ones, <code>units</code> and <code>max_price</code>, solve with <code>np.linalg.lstsq</code>, compute the predictions with <code>X @ coefficients</code>, and print R² rounded to 3 decimals.</p>\n<p>Your output should be <code>0.765</code>.</p>\n<p><b>Think before you type:</b> R² = 1 − SS_residual ÷ SS_total. Predicted values come from the matrix product of X and the coefficients.</p>\n<p><b>Python connection:</b> <code>np.column_stack([...])</code> joins columns. <code>.to_numpy()</code> converts a column to an array.</p>",
   "starter": "# order_table and np are already loaded\ny = order_table[\"order_total\"].to_numpy()\n\n# Write your code below\n",
   "hints": [
    "X = np.column_stack([np.ones(len(order_table)), order_table[\"units\"], order_table[\"max_price\"]]); coefficients = np.linalg.lstsq(X, y, rcond=None)[0].",
    "y = order_table[\"order_total\"].to_numpy()\nX = np.column_stack([np.ones(len(order_table)), order_table[\"units\"], order_table[\"max_price\"]])\ncoefficients = np.linalg.lstsq(X, y, rcond=None)[0]\npredicted = X @ coefficients\nr_squared = 1 - ((y - predicted) ** 2).sum() / ((y - y.mean()) ** 2).sum()\nprint(round(r_squared, 3))\n"
   ],
   "solution": "y = order_table[\"order_total\"].to_numpy()\nX = np.column_stack([np.ones(len(order_table)), order_table[\"units\"], order_table[\"max_price\"]])\ncoefficients = np.linalg.lstsq(X, y, rcond=None)[0]\npredicted = X @ coefficients\nr_squared = 1 - ((y - predicted) ** 2).sum() / ((y - y.mean()) ** 2).sum()\nprint(round(r_squared, 3))\n",
   "ordered": true
  },
  {
   "type": "explain",
   "title": "Which model is better? R² always creeps up",
   "body": "<p>Here is a trap: <b>adding a predictor can never make R² go down</b>, even if the predictor is pure nonsense (such as a random number). Extra columns give the line extra freedom to fit the dots a little better. So raw R² would always reward the biggest model.</p>\n<p><b>Adjusted R²</b> fixes this. It subtracts a penalty for every extra predictor:</p>\n<p style=\"text-align:center\"><b>adjusted R² = 1 − (1 − R²) × (n − 1) ÷ (n − k − 1)</b></p>\n<p>where n is the number of rows and k is the number of predictors. A new predictor must improve the fit by more than chance would to push adjusted R² up; a useless one pulls it down.</p>\n<p>To save you retyping all the matrix code, the lesson provides a helper function, <code>ols(predictors)</code>. It does exactly what you just did by hand, and it also calculates standard errors, t-statistics, p-values and adjusted R². It returns three things: a table of coefficients, R², and adjusted R². Here is its code, so nothing is hidden:</p>\n<pre style=\"white-space:pre-wrap;font-size:0.85rem\"><code>def ols(predictors, outcome=\"order_total\", data=None):\n    \"\"\"Least-squares fit with several predictors.\n    Returns (coefficient table, R squared, adjusted R squared).\"\"\"\n    data = order_table if data is None else data\n    X = np.column_stack([np.ones(len(data))] + [data[p].astype(float).to_numpy() for p in predictors])\n    y = data[outcome].to_numpy(dtype=float)\n    n, k = X.shape\n    beta = np.linalg.lstsq(X, y, rcond=None)[0]\n    residuals = y - X @ beta\n    s_squared = (residuals ** 2).sum() / (n - k)\n    std_error = np.sqrt(np.diag(s_squared * np.linalg.inv(X.T @ X)))\n    t_values = beta / std_error\n    p_values = 2 * stats.t.sf(np.abs(t_values), n - k)\n    r_squared = 1 - (residuals ** 2).sum() / ((y - y.mean()) ** 2).sum()\n    adjusted = 1 - (1 - r_squared) * (n - 1) / (n - k)\n    table = pd.DataFrame(\n        {\"coefficient\": beta, \"std_error\": std_error, \"t\": t_values, \"p_value\": p_values},\n        index=[\"intercept\"] + list(predictors),\n    )\n    return table, r_squared, adjusted</code></pre>\n<p>You will not need to memorise it. Notice <code>std_error = np.sqrt(np.diag(s_squared * np.linalg.inv(X.T @ X)))</code>: the standard errors come from the leftover noise (<code>s_squared</code>) and from how spread out and independent the predictors are. We will use them in a minute.</p>"
  },
  {
   "type": "try",
   "title": "Compare five models",
   "body": "<p>We fit five models, from the simplest to the biggest, and compare R² and adjusted R².</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>models = [[\"units\"], [\"max_price\"], ...]</code>: A list of lists. Each inner list names the predictors for one model.</li><li><code>for predictors in models:</code>: Loop over the models, one at a time.</li><li><code>table, r_squared, adjusted = ols(predictors)</code>: Fit the model with our helper. It returns three things, stored in three names.</li><li><code>\" + \".join(predictors)</code>: Glue the predictor names into one label such as <code>units + max_price</code>.</li><li><code>rows.append((label, r_squared, adjusted))</code>: Store the results for this model.</li><li><code>pd.DataFrame(rows, columns=[...])</code>: Turn the stored results into a neat table.</li></ol>\n<p><b>Reading the table.</b> Units alone: R² = 0.317. Priciest price alone: 0.548. Both together: <b>0.765</b>, a large improvement. Adding the number of products (<code>items</code>) gives 0.774, a small but real gain. Finally, <code>has_electronics</code> adds essentially nothing: R² moves from 0.77350 to 0.77352, and adjusted R² actually <i>drops</i> (0.773432 to 0.773426).</p>\n<p>That last result is a lovely lesson. On its own, baskets with Electronics are worth far more (an average of 212,803 against 116,972). But Electronics products are simply the expensive ones. Once the price of the priciest item is in the model, “contains Electronics” has nothing left to add. The category was a <b>stand-in for price</b>.</p>",
   "code": "models = [\n    [\"units\"],\n    [\"max_price\"],\n    [\"units\", \"max_price\"],\n    [\"units\", \"items\", \"max_price\"],\n    [\"units\", \"items\", \"max_price\", \"has_electronics\"],\n]\n\nrows = []\nfor predictors in models:\n    table, r_squared, adjusted = ols(predictors)\n    rows.append((\" + \".join(predictors), r_squared, adjusted))\n\ncomparison = pd.DataFrame(rows, columns=[\"predictors\", \"r_squared\", \"adjusted_r_squared\"])\nprint(comparison.round(4).to_string(index=False))\n"
  },
  {
   "id": "st-6-4-ex2",
   "type": "exercise",
   "title": "Your turn: the units coefficient in the three-predictor model",
   "body": "<p>Use the helper <code>ols</code> to fit <code>order_total</code> on <code>units</code>, <code>items</code> and <code>max_price</code>. Print the coefficient of <code>units</code>, rounded to a whole number.</p>\n<p>Your output should be <code>20891</code>.</p>\n<p><b>Think before you type:</b> compare with 17,662 (two predictors) and 21,125 (units alone). The effect of units shifts a little each time another predictor joins.</p>\n<p><b>Python connection:</b> <code>table, r_squared, adjusted = ols([...])</code>, then <code>table.loc[\"units\", \"coefficient\"]</code> reads the row named units and the column named coefficient.</p>",
   "starter": "# order_table and ols are already loaded\n\n# Write your code below\n",
   "hints": [
    "table, r_squared, adjusted = ols([\"units\", \"items\", \"max_price\"]); print(round(table.loc[\"units\", \"coefficient\"])).",
    "table, r_squared, adjusted = ols([\"units\", \"items\", \"max_price\"])\nprint(round(table.loc[\"units\", \"coefficient\"]))\n"
   ],
   "solution": "table, r_squared, adjusted = ols([\"units\", \"items\", \"max_price\"])\nprint(round(table.loc[\"units\", \"coefficient\"]))\n",
   "ordered": true
  },
  {
   "type": "explain",
   "title": "Which predictors really matter? Standard errors and tests",
   "body": "<p>Each coefficient is an estimate from a sample, so each has a <b>standard error</b>, a <b>t statistic</b> (coefficient ÷ standard error) and a <b>p-value</b> for H₀: “this predictor's true coefficient is 0, holding the others fixed”. This is exactly the slope test from Lesson 6.2, repeated for every predictor. A 95% confidence interval for each coefficient is estimate ± t<sub>critical</sub> × standard error.</p>\n<p>How to read the table:</p>\n<ul><li>A <b>large |t|</b> (above about 2) and a small p-value mean the predictor adds reliable information.</li>\n<li>An interval that includes 0 means the data cannot say whether the predictor helps.</li>\n<li>Do not choose predictors purely by p-value. With many candidates you will meet the multiple-testing trap of Lesson 5.4. Choose predictors for a reason, then check them.</li></ul>\n<p>Look out for a <b>sign flip</b>. We saw earlier that baskets with more distinct products tend to cost more (r = 0.40). In a multiple regression with units in the model, the coefficient of <code>items</code> can be negative. Does that mean more products make a basket cheaper? Not exactly: it says that, <i>among baskets with the same number of units and the same priciest item</i>, spreading those units over more different products goes with a lower total (more cheap products and fewer of the expensive one). The raw correlation and the adjusted coefficient answer different questions.</p>"
  },
  {
   "type": "try",
   "title": "A coefficient table with confidence intervals",
   "body": "<p>We fit the three-predictor model and add 95% confidence intervals.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>table, r_squared, adjusted = ols([\"units\", \"items\", \"max_price\"])</code>: Fit the model. The table has one row per coefficient with its standard error, t statistic and p-value.</li><li><code>t_critical = stats.t.ppf(0.975, n - len(table))</code>: The multiplier for a 95% interval. The degrees of freedom are n minus the number of coefficients, and <code>len(table)</code> counts the rows of the table, which is that number (intercept included).</li><li><code>table[\"ci_low\"] = table[\"coefficient\"] - t_critical * table[\"std_error\"]</code>: Add a new column holding the lower end of each interval. Arithmetic on columns works row by row.</li><li><code>table[\"ci_high\"] = ...</code>: The upper end.</li></ol>\n<p><b>Reading the table.</b> Every predictor is highly significant (p effectively 0). Units: about 20,891 (95% interval 20,409 to 21,374). Priciest price: 4.06 (interval 4.00 to 4.11). And <code>items</code> has a <b>negative</b> coefficient of about -20,831, the sign flip described above. R² is 0.774 and adjusted R² 0.773.</p>",
   "code": "table, r_squared, adjusted = ols([\"units\", \"items\", \"max_price\"])\n\nn = len(order_table)\nt_critical = stats.t.ppf(0.975, n - len(table))\ntable[\"ci_low\"] = table[\"coefficient\"] - t_critical * table[\"std_error\"]\ntable[\"ci_high\"] = table[\"coefficient\"] + t_critical * table[\"std_error\"]\n\nprint(table.round(3).to_string())\nprint()\nprint(\"R squared:\", round(r_squared, 4), \"| adjusted:\", round(adjusted, 4))\n"
  },
  {
   "id": "st-6-4-c2",
   "type": "check",
   "title": "An analyst adds a column of random numbers to a regression. What happens to R² and to adjusted R²?",
   "body": "<p>Think about why adjusted R² exists.</p>",
   "options": [
    "R² can never go down, and adjusted R² will usually drop a little, because the useless predictor earns no reward but costs a penalty",
    "Both R² and adjusted R² go up, because more data is better",
    "R² goes down because random numbers add noise",
    "Neither changes"
   ],
   "answer": 0,
   "why": [
    "Correct. R² creeps up even for nonsense predictors. Adjusted R² penalises the extra predictor, so it usually falls.",
    "Adjusted R² is designed so that useless predictors do not raise it.",
    "Adding a predictor can only keep R² the same or raise it. It cannot lower it.",
    "R² changes slightly with any added column, and adjusted R² typically falls."
   ]
  },
  {
   "type": "explain",
   "title": "When predictors overlap: collinearity",
   "body": "<p>Units and items move together (r = 0.69 from Lesson 6.1). When predictors carry overlapping information, the regression struggles to decide which one deserves the credit. This is called <b>multicollinearity</b>. The overall predictions stay fine, but individual coefficients become <b>unstable</b>: their standard errors grow, and they can swing wildly if a few rows change.</p>\n<p>The standard check is the <b>variance inflation factor (VIF)</b>. For each predictor, try to predict <i>it</i> from all the other predictors and record that R². Then:</p>\n<p style=\"text-align:center\"><b>VIF = 1 ÷ (1 − R²)</b></p>\n<ul><li>VIF = 1: the predictor is completely independent of the others.</li>\n<li>VIF around 2: moderate overlap. Usually fine.</li>\n<li>VIF above 5 (some say 10): serious overlap. Consider dropping or combining predictors, for example replacing “units” and “items” with “average units per item”.</li></ul>\n<p>The name says it all: a VIF of 4 means that the variance (the square of the standard error) of that coefficient is 4 times larger than it would be if the predictor stood alone.</p>"
  },
  {
   "type": "try",
   "title": "Calculate the VIF for each predictor",
   "body": "<p>We loop over the three predictors. For each one we ask: how well can the others predict it?</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>for name in predictors:</code>: Take each predictor in turn.</li><li><code>others = [p for p in predictors if p != name]</code>: A <i>list comprehension</i>: build a new list of all predictors except the current one. Read it as “every p in predictors, as long as p is not name”.</li><li><code>ols(others, outcome=name)</code>: Fit a regression in which the current predictor is the <i>outcome</i> and the others are the predictors. Our helper accepts an <code>outcome</code> argument for exactly this.</li><li><code>vif = 1 / (1 - r_squared)</code>: The variance inflation factor.</li></ol>\n<p><b>Reading the output.</b> Units: VIF 1.90. Items: VIF 1.94. Priciest price: VIF 1.05. These are all well below 5, so overlap between the predictors is moderate for units and items and negligible for the price. The coefficients can be trusted to be reasonably stable.</p>",
   "code": "predictors = [\"units\", \"items\", \"max_price\"]\n\nfor name in predictors:\n    others = [p for p in predictors if p != name]\n    table, r_squared, adjusted = ols(others, outcome=name)\n    vif = 1 / (1 - r_squared)\n    print(name, \"explained by the others: R squared\", round(r_squared, 3), \"-> VIF\", round(vif, 2))\n"
  },
  {
   "id": "st-6-4-ex3",
   "type": "exercise",
   "title": "Your turn: the VIF of units",
   "body": "<p>Calculate the variance inflation factor for <code>units</code> in a model that also contains <code>items</code> and <code>max_price</code>. Regress <code>units</code> on <code>items</code> and <code>max_price</code> using <code>ols([\"items\", \"max_price\"], outcome=\"units\")</code>, take its R², and compute <code>1 / (1 - R²)</code>. Print it rounded to 2 decimals.</p>\n<p>Your output should be <code>1.9</code>.</p>\n<p><b>Think before you type:</b> a VIF near 2 means moderate overlap: the other predictors account for about half of the variation in units.</p>",
   "starter": "# order_table and ols are already loaded\n\n# Write your code below\n",
   "hints": [
    "table, r_squared, adjusted = ols([\"items\", \"max_price\"], outcome=\"units\"); then 1 / (1 - r_squared).",
    "others = [\"items\", \"max_price\"]\ntable, r_squared, adjusted = ols(others, outcome=\"units\")\nprint(round(1 / (1 - r_squared), 2))\n"
   ],
   "solution": "others = [\"items\", \"max_price\"]\ntable, r_squared, adjusted = ols(others, outcome=\"units\")\nprint(round(1 / (1 - r_squared), 2))\n",
   "ordered": true
  },
  {
   "type": "explain",
   "title": "Categories as predictors: dummy variables",
   "body": "<p>Predictors do not have to be numbers. <b>Country</b> is a category. To put it in a regression we create <b>dummy variables</b>: for each country except one, a column that is 1 if the order is from that country and 0 otherwise. The country left out, the <b>reference group</b>, is the baseline (here Ghana, the first alphabetically).</p>\n<p>The coefficient of a dummy, such as <code>Kenya</code>, is read as: <b>“the average difference in order value between Kenya and the reference country (Ghana), holding the other predictors fixed.”</b> We need one fewer dummy than there are categories because the last one is implied: if an order is from none of the other countries, it must be from Ghana. (Including all of them would make the columns perfectly collinear.)</p>\n<p>This gives you a regression version of the t-tests and chi-square tests from Module 5: “do countries differ?” becomes “are the country coefficients different from 0?”. And because other predictors are in the model, it answers “do countries differ <i>after</i> accounting for basket size and price?”.</p>"
  },
  {
   "type": "try",
   "title": "Does country matter, once basket size and price are known?",
   "body": "<p>We add country dummies to the model with units and the priciest price.</p>\n<p><b>Reading the code, line by line</b></p><ol><li><code>pd.get_dummies(order_table[\"country\"], drop_first=True, dtype=float)</code>: <code>pd.get_dummies</code> turns a category column into 0/1 columns, one per category. <code>drop_first=True</code> drops the first category so it becomes the reference group. <code>dtype=float</code> makes the columns numbers.</li><li><code>data = pd.concat([order_table, dummies], axis=1)</code>: Glue the new columns onto the table. <code>axis=1</code> means “side by side” (columns) rather than stacked on top of each other.</li><li><code>predictors = [\"units\", \"max_price\"] + list(dummies.columns)</code>: Join two lists: the two basket predictors and the names of the four country columns.</li><li><code>ols(predictors, data=data)</code>: Fit the model on the extended table. The helper's <code>data</code> argument lets us pass any table.</li></ol>\n<p><b>Reading the table.</b> The four country coefficients are small (between about 159 and 2,027, against an average order of about 158,000) and their p-values (0.26, 0.41, 0.93, 0.38) are all well above 0.05. R² stays at 0.765. So <b>customer country has no detectable effect on order value</b> once units and the priciest item are known, in line with the earlier finding (Lesson 5.3) that delivery status is not linked to country.</p>",
   "code": "dummies = pd.get_dummies(order_table[\"country\"], drop_first=True, dtype=float)\ndata = pd.concat([order_table, dummies], axis=1)\n\npredictors = [\"units\", \"max_price\"] + list(dummies.columns)\ntable, r_squared, adjusted = ols(predictors, data=data)\n\nprint(\"Columns created from country:\", list(dummies.columns))\nprint(table.round(3).to_string())\nprint()\nprint(\"R squared:\", round(r_squared, 4), \"| adjusted:\", round(adjusted, 4))\n"
  },
  {
   "id": "st-6-4-ex4",
   "type": "exercise",
   "title": "Your turn: price a basket with the full model",
   "body": "<p>Use <code>ols([\"units\", \"items\", \"max_price\"])</code> and the coefficients in its table to predict the order value of a basket with <b>8 units</b>, <b>3 different items</b> and a priciest item costing <b>40,000</b>. The prediction is the intercept plus each coefficient times its value. Print it rounded to a whole number.</p>\n<p>Your output should be <code>184643</code>.</p>\n<p><b>Python connection:</b> <code>c = table[\"coefficient\"]</code> gives a column you can index by name, such as <code>c[\"intercept\"]</code> and <code>c[\"units\"]</code>.</p>",
   "starter": "# order_table and ols are already loaded\n\n# Write your code below\n",
   "hints": [
    "table, r_squared, adjusted = ols([\"units\", \"items\", \"max_price\"]); c = table[\"coefficient\"]; then c[\"intercept\"] + c[\"units\"] * 8 + c[\"items\"] * 3 + c[\"max_price\"] * 40000.",
    "table, r_squared, adjusted = ols([\"units\", \"items\", \"max_price\"])\nc = table[\"coefficient\"]\nprediction = c[\"intercept\"] + c[\"units\"] * 8 + c[\"items\"] * 3 + c[\"max_price\"] * 40000\nprint(round(prediction))\n"
   ],
   "solution": "table, r_squared, adjusted = ols([\"units\", \"items\", \"max_price\"])\nc = table[\"coefficient\"]\nprediction = c[\"intercept\"] + c[\"units\"] * 8 + c[\"items\"] * 3 + c[\"max_price\"] * 40000\nprint(round(prediction))\n",
   "ordered": true
  },
  {
   "id": "st-6-4-ex5",
   "type": "exercise",
   "title": "Your turn: adjusted R squared by hand",
   "body": "<p>Fit the four-predictor model <code>ols([\"units\", \"items\", \"max_price\", \"has_electronics\"])</code>. The helper also returns an adjusted R², but calculate it yourself from the plain R²: <b>1 − (1 − R²) × (n − 1) ÷ (n − k − 1)</b>, where n is the number of orders and k = 4 predictors. Print it rounded to 4 decimals.</p>\n<p>Your output should be <code>0.7734</code>.</p>\n<p><b>Python connection:</b> <code>len(order_table)</code> gives n. Notice how little the penalty changes the number when n is large and k is small. It matters most for small samples with many predictors.</p>",
   "starter": "# order_table and ols are already loaded\n\n# Write your code below\n",
   "hints": [
    "table, r_squared, adjusted_by_function = ols([...]); n = len(order_table); k = 4; adjusted = 1 - (1 - r_squared) * (n - 1) / (n - k - 1).",
    "table, r_squared, adjusted_by_function = ols([\"units\", \"items\", \"max_price\", \"has_electronics\"])\nn = len(order_table)\nk = 4\nadjusted = 1 - (1 - r_squared) * (n - 1) / (n - k - 1)\nprint(round(adjusted, 4))\n"
   ],
   "solution": "table, r_squared, adjusted_by_function = ols([\"units\", \"items\", \"max_price\", \"has_electronics\"])\nn = len(order_table)\nk = 4\nadjusted = 1 - (1 - r_squared) * (n - 1) / (n - k - 1)\nprint(round(adjusted, 4))\n",
   "ordered": true
  },
  {
   "id": "st-6-4-c3",
   "type": "check",
   "title": "In a model that already has units and max_price, the country dummies all have p-values above 0.3. What is the best conclusion?",
   "body": "<p>Remember what “fail to reject” means.</p>",
   "options": [
    "Customers in every country behave identically",
    "There is no detectable difference in order value between countries once basket size and the priciest item are accounted for. This does not prove the countries are identical",
    "The model is broken",
    "Country should be removed from the whole dataset"
   ],
   "answer": 1,
   "why": [
    "Equality cannot be proven by a non-significant test, and only order value was examined.",
    "Correct. This is the regression version of “fail to reject H₀”.",
    "Non-significant coefficients are a normal finding, not a malfunction.",
    "Country may matter for other questions. We only found no effect on order value after adjusting."
   ]
  },
  {
   "type": "explain",
   "title": "What you should take away from Lesson 6.4",
   "body": "<ul><li><b>Multiple regression</b> predicts an outcome from several predictors. Each coefficient is the effect of that predictor <b>holding the others fixed</b>, and it depends on which other predictors are in the model.</li>\n<li>R² never falls when you add a predictor. Use <b>adjusted R²</b> to compare models, and test them on unseen data (Lesson 6.3).</li>\n<li>Every coefficient has a <b>standard error, t statistic, p-value and confidence interval</b>. A coefficient's sign can flip when predictors overlap.</li>\n<li><b>Collinearity</b> makes coefficients unstable. Check the <b>VIF</b> (above 5 is a warning).</li>\n<li>Categories enter as <b>dummy variables</b>, read against a reference group.</li>\n<li>A predictor that looks strong on its own (Electronics) may just be a stand-in for another (price).</li></ul>\n<div class=\"callout work\"><b>What to tell the Sales Director.</b> “Using units, the number of different products and the price of the priciest item, we can explain about 77% of the variation in order value (R² = 0.77), a big improvement on units alone (32%). The priciest item is the dominant driver: a basket costs roughly four times its priciest item. Customer country and the Electronics label add nothing once price is known. These are associations in past orders, so they predict but do not prove cause.”</div>\n<p><b>Interview questions to practise</b></p>\n<ol><li><i>“What does a coefficient mean in multiple regression?”</i> Model answer: “The average change in the outcome for a one-unit increase in that predictor, holding all other predictors fixed.”</li>\n<li><i>“Why might adding a variable change another variable's coefficient?”</i> Model answer: “Because the predictors are correlated. The simple model credits the first variable with effects that really belong to the second. Including both separates them.”</li>\n<li><i>“How do you detect multicollinearity and what do you do about it?”</i> Model answer: “Compute variance inflation factors. If one is high, I drop or combine predictors, or accept unstable individual coefficients if I only care about prediction.”</li></ol>\n<h4>Module 6 recap</h4>\n<ul><li><b>6.1</b> Correlation: scatter plots, r, Spearman, testing r, correlation is not causation.</li>\n<li><b>6.2</b> Simple regression: the least-squares line, slope, intercept, confidence interval, extrapolation.</li>\n<li><b>6.3</b> Judging a model: R², RMSE, residual plots, null model, train/test, the log transform.</li>\n<li><b>6.4</b> Multiple regression: several predictors, adjusted R², collinearity, dummy variables.</li></ul>\n<p>Everything in Module 6 describes relationships in data that already exists. In <b>Module 7</b> we go a step further and ask the question every business cares about: <b>“does this change actually cause an improvement?”</b> That is the world of <b>A/B testing</b>, where you design an experiment so that cause can finally be separated from correlation.</p>"
  }
 ]
}
);
