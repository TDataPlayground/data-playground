LESSONS.push({
  id: 'st-8-4',
  track: 'statistics',
  lang: 'python',
  packages: ["pandas", "numpy", "scipy", "matplotlib"],
  loopGuard: true,
  files: ["customers", "orders", "payments", "deliveries", "employees"],
  setup: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from scipy import stats

customers = pd.read_csv("customers.csv")
orders = pd.read_csv("orders.csv")
payments = pd.read_csv("payments.csv")
deliveries = pd.read_csv("deliveries.csv")
employees = pd.read_csv("employees.csv")

orders["order_date"] = pd.to_datetime(orders["order_date"], errors="coerce")
deliveries["dispatch_date"] = pd.to_datetime(deliveries["dispatch_date"], errors="coerce")
deliveries["delivery_date"] = pd.to_datetime(deliveries["delivery_date"], errors="coerce")

# Yes/no columns, written as 1 and 0.
orders["cancelled"] = (orders["order_status"] == "Cancelled").astype(int)
orders["returned"] = (orders["order_status"] == "Returned").astype(int)
orders["in_2026"] = orders["order_date"].dt.year == 2026

# order_book: one row per order, with country, payment method and amount, and the employee's role.
order_book = (
    orders
    .merge(customers[["customer_id", "country"]], on="customer_id", validate="many_to_one")
    .merge(payments[["order_id", "payment_method", "amount"]], on="order_id", validate="one_to_one")
    .merge(employees[["employee_id", "role"]], on="employee_id", validate="many_to_one")
)

# trips: finished deliveries with their transit days, and whether they were dispatched in October to December.
trips = deliveries.assign(
    transit_days=(deliveries["delivery_date"] - deliveries["dispatch_date"]).dt.days
)
trips = trips[trips["transit_days"].notna() & (trips["transit_days"] >= 0)].reset_index(drop=True)
trips["year_end_rush"] = trips["dispatch_date"].dt.month >= 10

def trust_report(table, id_column=None, date_columns=()):
    print("Rows:", len(table), "| Columns:", table.shape[1])
    gaps = table.isna().sum()
    gaps = gaps[gaps > 0]
    print("Columns with gaps:", {column: int(count) for column, count in gaps.items()} or "none")
    if id_column is not None:
        print("Repeated values in", id_column + ":", int(table[id_column].duplicated().sum()))
    for column in date_columns:
        print(column, "runs from", table[column].min().date(), "to", table[column].max().date())
    for column in table.select_dtypes("number").columns:
        if not column.endswith("_id"):
            print(column, "ranges from", round(table[column].min(), 2), "to", round(table[column].max(), 2))

def pick_method(values):
    if set(values.dropna().unique()) <= {0, 1}:
        return "chi-square"
    return "welch"

def compare_groups(table, outcome, group_column, group_a, group_b, looks=1, show=True):
    a = table.loc[table[group_column] == group_a, outcome].dropna()
    b = table.loc[table[group_column] == group_b, outcome].dropna()
    method = pick_method(table[outcome])

    if method == "chi-square":
        counts = [[a.sum(), len(a) - a.sum()], [b.sum(), len(b) - b.sum()]]
        p_value = stats.chi2_contingency(counts, correction=False)[1]
        se = np.sqrt(a.mean() * (1 - a.mean()) / len(a) + b.mean() * (1 - b.mean()) / len(b))
    else:
        p_value = stats.ttest_ind(a, b, equal_var=False).pvalue
        se = np.sqrt(a.var() / len(a) + b.var() / len(b))

    difference = a.mean() - b.mean()
    threshold = 0.05 / looks
    verdict = "evidence of a difference" if p_value < threshold else "no evidence of a difference"

    if show:
        print("Outcome:", outcome, "|", group_a, "vs", group_b)
        print("Method:", method)
        print("Averages:", round(a.mean(), 4), "vs", round(b.mean(), 4), "| rows:", len(a), "vs", len(b))
        print("Difference:", round(difference, 4), "| 95% interval:", round(difference - 1.96 * se, 4), "to", round(difference + 1.96 * se, 4))
        print("p-value:", round(p_value, 4), "| threshold:", round(threshold, 4))
        print("Verdict:", verdict)
        if min(len(a), len(b)) < 30:
            print("Warning: a group has fewer than 30 rows. Confirm with a shuffling test.")
        if method == "welch" and abs(stats.skew(table[outcome].dropna())) > 2:
            print("Warning: the outcome is very skewed. Confirm with a shuffling test.")
    return {"p_value": p_value, "difference": difference, "low": difference - 1.96 * se, "high": difference + 1.96 * se, "verdict": verdict}
`,
  preloaded: ["order_book", "trips", "customers", "orders", "payments", "deliveries", "employees", "trust_report", "pick_method", "compare_groups", "stats", "np", "pd", "plt"],
  title: `8.4 Capstone: build your own analysis tool, then write the report`,
  tables: [],
  intro: `This is the finale of the Statistics track. In the three lessons before, you did the same moves again and again: check the data, choose a method, run the test, measure the size, write it down in plain words. Good analysts do not repeat themselves forever. They turn the repeated moves into a <b>tool</b>.<br><br>In this lesson you will understand, test and use a small analysis tool, and then you will use it to answer a question of your own and write the report. Three things are ready for you:<br><br>1. <code>order_book</code> and <code>trips</code>, the two tables from earlier lessons (orders with country, payment method, amount, role, and the yes/no columns <code>cancelled</code> and <code>returned</code>; finished deliveries with <code>transit_days</code> and a True/False column <code>year_end_rush</code> for dispatch from October to December).<br>2. The tool itself, already loaded: <code>trust_report</code>, <code>pick_method</code> and <code>compare_groups</code>. You will read each one line by line, so nothing in it is a mystery.<br>3. The raw tables <code>customers</code>, <code>orders</code>, <code>payments</code>, <code>deliveries</code> and <code>employees</code>.`,
  steps: [
  {
    type: `explain`,
    title: `Why build a tool at all?`,
    body: `<p>The Managing Director of TradeFlow calls you in. “Every week somebody brings me a claim,” she says. “Cancellations are up. Mobile money customers spend less. Deliveries slow down at year end. Each time I get a different style of answer. Can you give me one repeatable way of checking a claim, so that I trust the answer more and wait less?”</p>
<p>That is a request for a <b>tool</b>. And you already know every step it needs. Look at what you did in Lessons 8.1 to 8.3:</p>
<ol><li><b>Gate 1:</b> check the data (gaps, repeated ids, dates, ranges).</li>
<li><b>Gate 2:</b> choose the method from the kind of outcome (a yes/no category, or a measurement).</li>
<li><b>Test it</b> and measure the <b>size</b> with a confidence interval.</li>
<li><b>Count your looks</b> and correct the threshold when you test more than one thing.</li>
<li><b>Say it in plain words</b>, with the honest wording “evidence of a difference” or “no evidence of a difference”.</li></ol>
<p>A <b>function</b> in Python is a named recipe. You write the steps once, give them a name, and then run them with one line, as many times as you like and on any data. A tool is simply a few well-tested functions that work together.</p>
<div class="callout analogy"><b>Think of a torque wrench.</b> A good mechanic could tighten a bolt by feel every time. But a torque wrench gives the same answer for the same bolt, whoever holds it. You are building a wrench for claims about data.</div>
<p>The plan for this lesson: <b>read the tool, test the tool, use the tool, then write the report.</b> The order matters. Nobody should trust a tool that has not been tested.</p>`
  },
  {
    type: `try`,
    title: `Part 1 of the tool: the trust report`,
    body: `<p>The first function does Gate 1 in one line. You give it a table, the name of its id column, and the names of its date columns. It prints what a careful analyst would check first.</p>
<p><b>Reading the code, line by line</b></p><ol>
<li><code>def trust_report(table, id_column=None, date_columns=()):</code> Defines the function. <code>table</code> is required. <code>id_column=None</code> means “optional: if you do not give one, skip the repeated-id check”. <code>date_columns=()</code> is an empty list of date columns by default.</li>
<li><code>print("Rows:", len(table), "| Columns:", table.shape[1])</code> The size of the table. <code>shape</code> holds (rows, columns), so <code>[1]</code> is the number of columns.</li>
<li><code>gaps = table.isna().sum()</code> and the next line keep only the columns that have gaps, as in Lesson 8.1.</li>
<li><code>{column: int(count) for column, count in gaps.items()} or "none"</code> Builds a dictionary of gaps. If the dictionary is empty, Python treats it as “false”, so <code>or "none"</code> prints the word none instead.</li>
<li><code>if id_column is not None:</code> Only when you gave an id column, count its repeated values with <code>duplicated().sum()</code>.</li>
<li><code>for column in date_columns:</code> For each date column, print the earliest and latest date.</li>
<li><code>table.select_dtypes("number").columns</code> Picks out the number columns. <code>if not column.endswith("_id"):</code> skips id columns, because the range of an id means nothing. For the others it prints the lowest and highest value.</li></ol>
<p><b>Reading the result.</b> One call on <code>customers</code> tells you: 2,000 rows, a gap of 58 in <code>email</code>, no repeated customer ids. One call on <code>orders</code> adds that the dates run from 1 January 2023 to 30 June 2026 and that the yes/no columns go from 0 to 1. Six checks in two lines of code.</p>`,
    code: `def trust_report(table, id_column=None, date_columns=()):
    print("Rows:", len(table), "| Columns:", table.shape[1])
    gaps = table.isna().sum()
    gaps = gaps[gaps > 0]
    print("Columns with gaps:", {column: int(count) for column, count in gaps.items()} or "none")
    if id_column is not None:
        print("Repeated values in", id_column + ":", int(table[id_column].duplicated().sum()))
    for column in date_columns:
        print(column, "runs from", table[column].min().date(), "to", table[column].max().date())
    for column in table.select_dtypes("number").columns:
        if not column.endswith("_id"):
            print(column, "ranges from", round(table[column].min(), 2), "to", round(table[column].max(), 2))

trust_report(customers, id_column="customer_id")
print()
trust_report(orders, id_column="order_id", date_columns=["order_date"])
`
  },
  {
    id: `st-8-4-ex1`,
    type: `exercise`,
    title: `Your turn: write a small helper of your own`,
    body: `<p>Before reading bigger tools, write a tiny one. Define a function <code>missing_cells(table)</code> that <b>returns the total number of empty cells in the whole table</b> (all columns added together). Then print the answer for <code>customers</code> and for <code>deliveries</code>, separated by a space.</p>
<p>Your output should be <code>58 1239</code>.</p>
<p><b>Think before you type:</b> these are the two gaps you found in Lesson 8.1: 58 emails and 1,239 deliveries without a delivery date. A helper like this is the first thing that goes into any trust report.</p>
<p><b>Python connection:</b> <code>table.isna()</code> marks empty cells, and <code>.sum()</code> adds them up per column. Calling <code>.sum()</code> a second time adds the column totals into one number. A function hands back its answer with the word <code>return</code>.</p>`,
    starter: `# customers and deliveries are already loaded

# Write your code below
`,
    hints: [`Define def missing_cells(table): and inside it return table.isna().sum().sum(). Then print(missing_cells(customers), missing_cells(deliveries)).`, `def missing_cells(table):
    return table.isna().sum().sum()

print(missing_cells(customers), missing_cells(deliveries))
`],
    solution: `def missing_cells(table):
    return table.isna().sum().sum()

print(missing_cells(customers), missing_cells(deliveries))
`,
    ordered: true
  },
  {
    type: `explain`,
    title: `Part 2 of the tool: choosing the method and running the test`,
    body: `<p>Gate 2 turns into rules a computer can follow. The tool uses the two most common situations from Lessons 8.1 to 8.3:</p>
<table class="mini"><tr><th>If the outcome is…</th><th>The tool uses…</th><th>Interval for the difference</th></tr>
<tr><td>only 0s and 1s (cancelled or not, returned or not)</td><td>Chi-square test (Lesson 5.3)</td><td>difference of two rates ± 1.96 standard errors</td></tr>
<tr><td>a measurement (an amount, a number of days)</td><td>Welch t-test (Lesson 5.2)</td><td>difference of two averages ± 1.96 standard errors</td></tr></table>
<p>Three design decisions make it safe, and each one comes from a mistake you met earlier:</p>
<ul><li><b>The verdict uses a threshold, and <code>looks</code> corrects it.</b> If you test three things, pass <code>looks=3</code> and the tool divides 0.05 by 3 (Lesson 8.2).</li>
<li><b>It always shows the size</b>, not only the p-value (Lesson 8.1).</li>
<li><b>It warns you</b> when a group has fewer than 30 rows or the outcome is very lopsided, because then a shuffling test is safer.</li></ul>`
  },
  {
    type: `try`,
    title: `Part 2 of the tool, line by line: two functions`,
    body: `<p>Run it first and see it work on a case whose answer you already know: the Delivery Coordinators' cancellation rate in 2026 against earlier years, which you found by hand in Lesson 8.2 (p = 0.0006).</p>
<p><b>Reading the code, line by line</b></p><ol>
<li><code>def pick_method(values):</code> Looks at one column and returns the name of the method.</li>
<li><code>set(values.dropna().unique()) &lt;= {0, 1}</code> <code>unique()</code> lists the distinct values in the column. <code>set(...)</code> turns them into a set. <code>&lt;= {0, 1}</code> asks: “is every value either 0 or 1?” If yes, it is a yes/no outcome.</li>
<li><code>def compare_groups(table, outcome, group_column, group_a, group_b, looks=1, show=True):</code> The main function. You say which table, which outcome column, which column splits the groups, and the two group values to compare. <code>looks=1</code> and <code>show=True</code> are options with default values.</li>
<li><code>a = table.loc[table[group_column] == group_a, outcome].dropna()</code> The outcome values of group A, with any empty values dropped. <code>b</code> is the same for group B.</li>
<li><code>method = pick_method(table[outcome])</code> Asks the first function which method fits.</li>
<li><code>counts = [[a.sum(), len(a) - a.sum()], [b.sum(), len(b) - b.sum()]]</code> For a yes/no outcome: the table of counts. Each row is a group, with the number of yeses first and the number of noes second.</li>
<li><code>stats.chi2_contingency(counts, correction=False)[1]</code> The chi-square p-value, as in Lesson 8.2. For a measurement, <code>stats.ttest_ind(a, b, equal_var=False).pvalue</code> gives the Welch p-value.</li>
<li><code>se = np.sqrt(...)</code> The standard error of the difference: for rates, from <code>mean × (1 − mean) ÷ rows</code> in each group, and for measurements, from <code>variance ÷ rows</code>.</li>
<li><code>threshold = 0.05 / looks</code> The corrected line. <code>verdict = "..." if p_value &lt; threshold else "..."</code> picks one of two sentences.</li>
<li><code>if show:</code> Only when <code>show</code> is True does the function print its report. Otherwise it stays quiet, which is useful inside loops.</li>
<li><code>return {...}</code> Hands back the key numbers in a dictionary, so other code can use them.</li></ol>
<p><b>Reading the result.</b> The tool says: chi-square, 10.0% against 4.92%, difference 5.08 points, interval 1.42 to 8.73 points, p = 0.0006, evidence of a difference. That is exactly what you found by hand in 8.2, in one call.</p>`,
    code: `def pick_method(values):
    if set(values.dropna().unique()) <= {0, 1}:
        return "chi-square"
    return "welch"

def compare_groups(table, outcome, group_column, group_a, group_b, looks=1, show=True):
    a = table.loc[table[group_column] == group_a, outcome].dropna()
    b = table.loc[table[group_column] == group_b, outcome].dropna()
    method = pick_method(table[outcome])

    if method == "chi-square":
        counts = [[a.sum(), len(a) - a.sum()], [b.sum(), len(b) - b.sum()]]
        p_value = stats.chi2_contingency(counts, correction=False)[1]
        se = np.sqrt(a.mean() * (1 - a.mean()) / len(a) + b.mean() * (1 - b.mean()) / len(b))
    else:
        p_value = stats.ttest_ind(a, b, equal_var=False).pvalue
        se = np.sqrt(a.var() / len(a) + b.var() / len(b))

    difference = a.mean() - b.mean()
    threshold = 0.05 / looks
    verdict = "evidence of a difference" if p_value < threshold else "no evidence of a difference"

    if show:
        print("Outcome:", outcome, "|", group_a, "vs", group_b)
        print("Method:", method)
        print("Averages:", round(a.mean(), 4), "vs", round(b.mean(), 4), "| rows:", len(a), "vs", len(b))
        print("Difference:", round(difference, 4), "| 95% interval:", round(difference - 1.96 * se, 4), "to", round(difference + 1.96 * se, 4))
        print("p-value:", round(p_value, 4), "| threshold:", round(threshold, 4))
        print("Verdict:", verdict)
        if min(len(a), len(b)) < 30:
            print("Warning: a group has fewer than 30 rows. Confirm with a shuffling test.")
        if method == "welch" and abs(stats.skew(table[outcome].dropna())) > 2:
            print("Warning: the outcome is very skewed. Confirm with a shuffling test.")
    return {"p_value": p_value, "difference": difference, "low": difference - 1.96 * se, "high": difference + 1.96 * se, "verdict": verdict}

only_coordinators = order_book[order_book["role"] == "Delivery Coordinator"]
compare_groups(only_coordinators, "cancelled", "in_2026", True, False)
`
  },
  {
    id: `st-8-4-ex2`,
    type: `exercise`,
    title: `Your turn: write your own method chooser`,
    body: `<p>Write a function <code>my_method(values)</code> that <b>returns</b> <code>"chi-square"</code> if the column holds only 0s and 1s, and <code>"welch"</code> otherwise. Then print the answer for <code>order_book["cancelled"]</code>, <code>order_book["amount"]</code> and <code>trips["transit_days"]</code>, separated by spaces.</p>
<p>Your output should be <code>chi-square welch welch</code>.</p>
<p><b>Think before you type:</b> this is Gate 2 written as a rule. It is small, but every other decision in the tool depends on it.</p>
<p><b>Python connection:</b> <code>set(values.dropna().unique()) &lt;= {0, 1}</code> is True when every value is 0 or 1. Write the function with an <code>if</code> and two <code>return</code> lines.</p>`,
    starter: `# order_book and trips are already loaded

# Write your code below
`,
    hints: [`Inside the function: if set(values.dropna().unique()) <= {0, 1}: return "chi-square", and after that if, return "welch".`, `def my_method(values):
    if set(values.dropna().unique()) <= {0, 1}:
        return "chi-square"
    return "welch"

print(my_method(order_book["cancelled"]), my_method(order_book["amount"]), my_method(trips["transit_days"]))
`],
    solution: `def my_method(values):
    if set(values.dropna().unique()) <= {0, 1}:
        return "chi-square"
    return "welch"

print(my_method(order_book["cancelled"]), my_method(order_book["amount"]), my_method(trips["transit_days"]))
`,
    ordered: true
  },
  {
    type: `explain`,
    title: `A tool you have not tested is only a guess`,
    body: `<p>You would not trust a thermometer that nobody has checked in ice water and boiling water. The same goes for code. Three tests, each of a different kind:</p>
<ol><li><b>Known answers.</b> Run the tool on questions you already solved by hand. It must give the same numbers. You solved three: card against mobile money (p = 0.7724), Delayed against Delivered (p = 0.9596) and Delivery Coordinators (p = 0.0006).</li>
<li><b>A planted effect.</b> Make fake data where you <i>know</i> there is a difference. The tool must find it.</li>
<li><b>A false-alarm check.</b> Make many fake datasets where you <i>know</i> there is no difference. A test at the 5% level should raise a false alarm in about 5 of 100. If it raises 40 of 100, there is a bug.</li></ol>`
  },
  {
    type: `try`,
    title: `Three tests of the tool`,
    body: `<p><b>Reading the code, line by line</b></p><ol>
<li><code>compare_groups(..., show=False)</code> Runs the tool quietly and returns the dictionary. <code>["p_value"]</code> picks one number out of it.</li>
<li><b>Known answers:</b> three calls, each printing a p-value rounded to 4 decimals. They should read 0.7724, 0.9596 and 0.0006.</li>
<li><code>rng = np.random.default_rng(84)</code> A random number generator with a fixed seed, so the fake data is the same every time.</li>
<li><code>rng.normal(100, 20, 300)</code> 300 fake values from a bell curve centred on 100 with a spread of 20. The second group is centred on 112: a planted gap of 12.</li>
<li><code>pd.DataFrame({"group": [...], "value": np.concatenate([...])})</code> Builds a small table with a group column and a value column. <code>np.concatenate</code> joins the two sets of values end to end.</li>
<li><b>False alarms:</b> the loop makes 100 fake datasets where both groups come from the <i>same</i> bell curve, runs the tool on each, and counts how often the p-value is below 0.05. <code>alarms += ...</code> adds 1 each time (True counts as 1).</li></ol>
<p><b>Reading the result.</b> The three known answers match what you found by hand. The planted gap is found, with a p-value so small it prints as 0.0 (that means below 0.00005). And the tool raised a false alarm in 3 of 100 fake datasets. A 5% test should give about 5 in 100, and with only 100 tries anything from about 1 to 10 is normal. The tool passes all three tests.</p>`,
    code: `card = compare_groups(order_book, "amount", "payment_method", "Card", "Mobile Money", show=False)
delayed = compare_groups(trips, "transit_days", "delivery_status", "Delayed", "Delivered", show=False)
only_coordinators = order_book[order_book["role"] == "Delivery Coordinator"]
coordinators = compare_groups(only_coordinators, "cancelled", "in_2026", True, False, show=False)
print("Known answers:", round(card["p_value"], 4), round(delayed["p_value"], 4), round(coordinators["p_value"], 4))

rng = np.random.default_rng(84)
planted = pd.DataFrame({
    "group": ["A"] * 300 + ["B"] * 300,
    "value": np.concatenate([rng.normal(100, 20, 300), rng.normal(112, 20, 300)]),
})
found = compare_groups(planted, "value", "group", "A", "B", show=False)
print("Planted effect: p-value", round(found["p_value"], 4), "->", found["verdict"])

alarms = 0
for i in range(100):
    nothing = pd.DataFrame({"group": ["A"] * 300 + ["B"] * 300, "value": rng.normal(100, 20, 600)})
    result = compare_groups(nothing, "value", "group", "A", "B", show=False)
    alarms += result["p_value"] < 0.05
print("False alarms in 100 datasets with no real difference:", int(alarms))
`
  },
  {
    id: `st-8-4-c1`,
    type: `check`,
    title: `Your tool raised a false alarm in 3 of 100 datasets where nothing was going on. What does that tell you?`,
    body: `<p>Remember what “a test at the 5% level” promises.</p>`,
    options: [`The tool is broken, because it should never raise a false alarm.`, `The tool behaves as designed: a 5% test should give about 5 false alarms in 100, and 3 is well within the normal wobble of a count that small.`, `The tool is too cautious.`, `The planted-effect test was wasted.`],
    answer: 1,
    why: [`A test at the 5% level will raise a false alarm about 1 time in 20 even when nothing is going on. That is what 5% means. Zero false alarms would suggest the tool is too timid to detect real effects.`, `Correct. The false-alarm rate is a health check. About 5% is healthy. Many more would signal a bug (for example a wrong standard error), and far fewer would suggest the tool is hiding real effects.`, `A false-alarm rate near 5% is exactly the target. Being too cautious would show as far fewer alarms, and as missed effects in the planted test.`, `The planted-effect test checks something different: that the tool <i>finds</i> a real difference. Both tests are needed.`]
  },
  {
    type: `explain`,
    title: `Part 3: the Managing Director’s three questions`,
    body: `<p>Now use the tool for real. The Managing Director sends three questions. As in Lesson 8.2, the key rule is to <b>fix the questions before you look at any result</b>:</p>
<ol><li>“Are <b>returned</b> orders more common for card payments than for mobile money?” (a yes/no outcome, two groups)</li>
<li>“Do <b>cancelled</b> orders have a different order value from other orders?” (a measurement, two groups)</li>
<li>“Do deliveries dispatched from October to December take <b>longer</b> than the rest of the year?” (a measurement, two groups)</li></ol>
<p>That is <b>three looks</b>, so the tool gets <code>looks=3</code> and the line to cross is 0.05 ÷ 3 = <b>0.0167</b>. Run the trust report once for each table first. The tables passed these checks in earlier lessons, so you can go straight to the questions.</p>`
  },
  {
    type: `try`,
    title: `Run the three questions with the tool`,
    body: `<p><b>Reading the code, line by line</b></p><ol>
<li><code>compare_groups(order_book, "returned", "payment_method", "Card", "Mobile Money", looks=3)</code> Question 1. The outcome is <code>returned</code>, the groups are defined by <code>payment_method</code>, and we compare <code>"Card"</code> with <code>"Mobile Money"</code>.</li>
<li><code>compare_groups(order_book, "amount", "cancelled", 1, 0, looks=3)</code> Question 2. The groups are defined by the <code>cancelled</code> column: <code>1</code> (cancelled) against <code>0</code> (not).</li>
<li><code>compare_groups(trips, "transit_days", "year_end_rush", True, False, looks=3)</code> Question 3, on the <code>trips</code> table. The groups are True (dispatched October to December) and False (the rest of the year).</li>
<li><code>print()</code> on its own prints a blank line, to separate the three reports.</li></ol>
<p><b>Reading the result.</b></p>
<ul><li><b>Returns:</b> 5.15% for card against 4.40% for mobile money. The gap of 0.76 points has an interval from −0.42 to +1.93 points, and p = 0.2072. No evidence of a difference.</li>
<li><b>Order value:</b> cancelled orders average 157,353 and the rest 158,245. The gap of −892 has an interval from −10,750 to +8,965, and p = 0.8593. No evidence of a difference.</li>
<li><b>Year-end deliveries:</b> 5.50 days against 5.52 days. The gap of −0.02 days has an interval from −0.17 to +0.13 days, and p = 0.7768. No evidence of a difference.</li></ul>
<p>Three quiet answers. That is a perfectly good result: now the Managing Director knows these are not worth chasing.</p>`,
    code: `compare_groups(order_book, "returned", "payment_method", "Card", "Mobile Money", looks=3)
print()
compare_groups(order_book, "amount", "cancelled", 1, 0, looks=3)
print()
compare_groups(trips, "transit_days", "year_end_rush", True, False, looks=3)
`
  },
  {
    id: `st-8-4-ex3`,
    type: `exercise`,
    title: `Your turn: question 2 with the tool`,
    body: `<p>Run the tool, <b>quietly</b>, on question 2: the <code>amount</code> of orders in <code>order_book</code>, with groups from the <code>cancelled</code> column (<code>1</code> against <code>0</code>), <code>looks=3</code>. Print the p-value rounded to 4 decimals, then the verdict, on one line.</p>
<p>Your output should be <code>0.8593 no evidence of a difference</code>.</p>
<p><b>Think before you type:</b> the tool does the whole job (method choice, test, verdict) in one call. Your job is to ask it the right question and read the answer.</p>
<p><b>Python connection:</b> the tool returns a dictionary. <code>result["p_value"]</code> and <code>result["verdict"]</code> pick items out of it. <code>show=False</code> keeps the tool from printing its own report.</p>`,
    starter: `# order_book and compare_groups are already loaded

# Write your code below
`,
    hints: [`Call result = compare_groups(order_book, "amount", "cancelled", 1, 0, looks=3, show=False). Then print(round(result["p_value"], 4), result["verdict"]).`, `result = compare_groups(order_book, "amount", "cancelled", 1, 0, looks=3, show=False)
print(round(result["p_value"], 4), result["verdict"])
`],
    solution: `result = compare_groups(order_book, "amount", "cancelled", 1, 0, looks=3, show=False)
print(round(result["p_value"], 4), result["verdict"])
`,
    ordered: true
  },
  {
    id: `st-8-4-ex4`,
    type: `exercise`,
    title: `Your turn: count the looks, count the survivors`,
    body: `<p>A loop can run the tool on many questions. The three questions are already in a list called <code>questions</code> (see the starter). Run each one <b>quietly</b> with <code>looks=3</code>. Collect the p-values, rounded to 4 decimals, in a list, and count how many questions got the verdict <code>"evidence of a difference"</code>. Print the list and the count, separated by a space.</p>
<p>Your output should be <code>[0.2072, 0.8593, 0.7768] 0</code>.</p>
<p><b>Think before you type:</b> zero of three questions survive the corrected line of 0.0167. Not one comes close, so the correction did not even need to act.</p>
<p><b>Python connection:</b> <code>for table, outcome, group_column, a, b in questions:</code> unpacks each 5-part item into five names. <code>p_values.append(...)</code> adds to a list, and <code>count += 1</code> adds 1 to a counter.</p>`,
    starter: `# order_book, trips and compare_groups are already loaded
questions = [
    (order_book, "returned", "payment_method", "Card", "Mobile Money"),
    (order_book, "amount", "cancelled", 1, 0),
    (trips, "transit_days", "year_end_rush", True, False),
]

# Write your code below
`,
    hints: [`Start with p_values = [] and count = 0. In the loop call compare_groups(table, outcome, group_column, a, b, looks=3, show=False), append round(result["p_value"], 4), and add 1 to count when result["verdict"] == "evidence of a difference".`, `p_values = []
count = 0
for table, outcome, group_column, a, b in questions:
    result = compare_groups(table, outcome, group_column, a, b, looks=3, show=False)
    p_values.append(round(result["p_value"], 4))
    if result["verdict"] == "evidence of a difference":
        count += 1
print(p_values, count)
`],
  solution: `questions = [
    (order_book, "returned", "payment_method", "Card", "Mobile Money"),
    (order_book, "amount", "cancelled", 1, 0),
    (trips, "transit_days", "year_end_rush", True, False),
]

p_values = []
count = 0
for table, outcome, group_column, a, b in questions:
    result = compare_groups(table, outcome, group_column, a, b, looks=3, show=False)
    p_values.append(round(result["p_value"], 4))
    if result["verdict"] == "evidence of a difference":
        count += 1
print(p_values, count)
`,
    ordered: true
  },
  {
    id: `st-8-4-c2`,
    type: `check`,
    title: `For the returned-orders question the tool says: card 5.15%, mobile money 4.40%, p = 0.2072, interval −0.42 to +1.93 points. Which sentence belongs in the report?`,
    body: `<p>Use the honest wording from Lesson 8.1, and show the size.</p>`,
    options: [`Card payments cause more returns.`, `Card and mobile money returns are the same: 5% each.`, `We found no evidence that return rates differ between card and mobile money. The gap we saw (0.76 points) is within what chance produces, and the data allows a true gap from about 0.4 points lower to 1.9 points higher for card.`, `Mobile money is better, because its return rate is lower.`],
    answer: 2,
    why: [`A p-value of 0.21 gives no support for any claim of a difference, let alone a cause.`, `The rates are 5.15% and 4.40%, which are not the same. The honest claim is that the gap is not clearly different from zero.`, `Correct. It says what was found, gives the size, and leaves room for a small real difference in either direction.`, `A lower rate in one group is exactly the sort of gap luck produces. Declaring a winner would overstate it.`]
  },
  {
    type: `explain`,
    title: `Part 4: the report that writes its first line itself`,
    body: `<p>The last step of the tool is words. Managers read sentences, not dictionaries. A function can turn the returned dictionary into one clear line that uses the honest wording every time, so nobody on your team ever writes “proved” or “no effect” by accident.</p>
<p>The line should hold four things: the <b>question</b>, the <b>verdict</b>, the <b>size of the gap</b>, and the <b>interval</b>. Build it yourself.</p>`
  },
  {
    id: `st-8-4-ex5`,
    type: `exercise`,
    title: `Your turn: a one-line summary function`,
    body: `<p>Write a function <code>summary_line(result, name)</code> that returns a string in exactly this shape:</p>
<p><code>NAME: VERDICT (gap DIFFERENCE, 95% interval LOW to HIGH)</code></p>
<p>with the three numbers rounded to 4 decimals. Then run the tool, quietly, on the returned-orders question (card against mobile money) and print <code>summary_line(result, "Returned orders, card vs mobile money")</code>.</p>
<p>Your output should be <code>Returned orders, card vs mobile money: no evidence of a difference (gap 0.0076, 95% interval -0.0042 to 0.0193)</code>.</p>
<p><b>Think before you type:</b> the result dictionary has the keys <code>"verdict"</code>, <code>"difference"</code>, <code>"low"</code> and <code>"high"</code>. Join pieces of text with <code>+</code>, and turn numbers into text with <code>str()</code>.</p>
<p><b>Python connection:</b> <code>str(round(x, 4))</code> turns a rounded number into text so it can be glued to other text with <code>+</code>.</p>`,
    starter: `# order_book and compare_groups are already loaded

# Write your code below
`,
    hints: [`Build the string as name + ": " + result["verdict"] + " (gap " + str(round(result["difference"], 4)) + ", 95% interval " + str(round(result["low"], 4)) + " to " + str(round(result["high"], 4)) + ")" and return it.`, `def summary_line(result, name):
    return (name + ": " + result["verdict"]
            + " (gap " + str(round(result["difference"], 4))
            + ", 95% interval " + str(round(result["low"], 4))
            + " to " + str(round(result["high"], 4)) + ")")

result = compare_groups(order_book, "returned", "payment_method", "Card", "Mobile Money", show=False)
print(summary_line(result, "Returned orders, card vs mobile money"))
`],
    solution: `def summary_line(result, name):
    return (name + ": " + result["verdict"]
            + " (gap " + str(round(result["difference"], 4))
            + ", 95% interval " + str(round(result["low"], 4))
            + " to " + str(round(result["high"], 4)) + ")")

result = compare_groups(order_book, "returned", "payment_method", "Card", "Mobile Money", show=False)
print(summary_line(result, "Returned orders, card vs mobile money"))
`,
    ordered: true
  },
  {
    type: `try`,
    title: `The note to the Managing Director, assembled by code`,
    body: `<p>Now everything connects. One loop runs the three questions, and the code prints a short note, with the right header and footer.</p>
<p><b>Reading the code, line by line</b></p><ol>
<li><code>def summary_line(result, name):</code> The function you just wrote. The parentheses around the long expression let it span several lines.</li>
<li><code>questions = [(name, table, outcome, ...), ...]</code> Each question now has a name, so the report can say it in words.</li>
<li><code>print("ANALYSIS NOTE ...")</code> and <code>print("Looks counted:", len(questions), ...)</code> The header, and a footer that states how many tests were run and where the corrected line sits. The footer is the honesty part: the reader sees how many looks there were.</li>
<li><code>for name, table, outcome, group_column, a, b in questions:</code> Unpacks each six-part item into six names, then runs the tool quietly and prints one summary line.</li>
<li><code>round(0.05 / len(questions), 4)</code> The corrected threshold, calculated from the real number of questions rather than typed by hand.</li></ol>
<p><b>Reading the result.</b> The note is short, every line follows the same honest pattern, and the reader knows how many looks were counted (3) and the threshold used (0.0167). In real work you would add a final sentence with your recommendation.</p>`,
    code: `def summary_line(result, name):
    return (name + ": " + result["verdict"]
            + " (gap " + str(round(result["difference"], 4))
            + ", 95% interval " + str(round(result["low"], 4))
            + " to " + str(round(result["high"], 4)) + ")")

questions = [
    ("Returned orders, card vs mobile money", order_book, "returned", "payment_method", "Card", "Mobile Money"),
    ("Order value, cancelled vs other orders", order_book, "amount", "cancelled", 1, 0),
    ("Transit days, October-December vs rest of year", trips, "transit_days", "year_end_rush", True, False),
]

print("ANALYSIS NOTE FOR THE MANAGING DIRECTOR")
print("Looks counted:", len(questions), "| corrected threshold:", round(0.05 / len(questions), 4))
print()
for name, table, outcome, group_column, a, b in questions:
    result = compare_groups(table, outcome, group_column, a, b, looks=len(questions), show=False)
    print(summary_line(result, name))
`
  },
  {
    id: `st-8-4-c3`,
    type: `check`,
    title: `You test three questions and none shows a difference. Which summary for the Managing Director is the most honest?`,
    body: `<p>Think about what the reader needs: what you asked, what you found, and what you cannot say.</p>`,
    options: [`“Nothing matters in this data.”`, `“We ran three questions fixed in advance. None showed evidence of a difference, so we should not spend effort on these three. The intervals show the gaps are small compared with the averages.”`, `“We kept looking at other slices until one showed a difference, and we reported that.”`, `“The tests failed.”`],
    answer: 1,
    why: [`“Nothing matters” is far too broad. You tested three specific questions, not everything.`, `Correct. It states the questions, the finding, a consequence for action and why it is safe to say so. It does not claim more than the tests can show.`, `Looking at slice after slice until something appears is the trap from Lesson 8.2. The result would probably be a false alarm.`, `A test that finds no difference has not failed. It has given a useful answer.`]
  },
  {
    type: `explain`,
    title: `Part 5: your own capstone`,
    body: `<p>Now the real finish. You choose a question, run the tool, and write the report. Follow the same discipline you practised, in this order:</p>
<ol><li><b>Write the question down before you look.</b> One outcome, two groups, a reason. If you plan several, count them and set <code>looks</code>.</li>
<li><b>Gate 1:</b> run <code>trust_report</code> on the table. Write one line about anything odd and whether it touches your question.</li>
<li><b>Gate 2:</b> let the tool pick the method, and check that it picked sensibly.</li>
<li><b>Run the tool.</b> Read the p-value, the size and the interval together.</li>
<li><b>Attack your own result.</b> Does it hold in another year or another slice that you chose in advance? Is a warning printed? Would a shuffling test agree?</li>
<li><b>Write the report</b> in five lines: the question, the data checks, the method and why, the result in plain words with its interval, and the recommendation.</li></ol>
<p><b>Questions to choose from</b> (or invent your own on the same tables). The outcome is the second item, and the four words that change are the group column and the two groups:</p>
<ul><li>Is the <b>cancelled</b> rate different between <code>"Kenya"</code> and <code>"Ghana"</code>? (group column <code>country</code>)</li>
<li>Is the <b>returned</b> rate different between <code>"Sales Associate"</code> and <code>"Support Agent"</code>? (group column <code>role</code>)</li>
<li>Is the order <b>amount</b> different between <code>"Nigeria"</code> and <code>"South Africa"</code>? (group column <code>country</code>)</li>
<li>Do <b>transit_days</b> differ between <code>"Delayed"</code> and <code>"Delivered"</code> (a known answer you can use to check your set-up)?</li></ul>
<div class="callout watch"><b>Do not go fishing.</b> Choosing the one question that looks most interesting after trying ten is the baseline trap from Lesson 8.2 in disguise. If you try ten, report ten and set <code>looks=10</code>.</div>`
  },
  {
    type: `try`,
    title: `Your capstone workspace`,
    body: `<p>This box is yours to edit. It runs the trust report and then the tool for one example question. <b>Change the words</b> and press run again. Write your question as a comment first, before you look at the answer.</p>
<p><b>Reading the code, line by line</b></p><ol>
<li>The lines that start with <code>#</code> are comments. Python ignores them, and people read them. The first comment is where your written question goes.</li>
<li><code>trust_report(order_book, id_column="order_id", date_columns=["order_date"])</code> Gate 1 on the table you will use.</li>
<li><code>result = compare_groups(order_book, "returned", "country", "Kenya", "Ghana")</code> Gate 2 and the test in one line. To ask your own question, change <code>"returned"</code> (the outcome), <code>"country"</code> (the column that splits the groups), and the two group names. Add <code>looks=...</code> if you ask several.</li>
<li><code>print(result["verdict"])</code> The tool returns a dictionary, so you can pick out any number you want to quote, such as <code>result["low"]</code> and <code>result["high"]</code>.</li></ol>
<p>Run the example once to see it work. Then write your own question in the comment, change the call, and run it again. When you have your result, write the five-line report on paper or in a document of your own.</p>`,
    code: `# MY QUESTION (write it before you look at the answer):
# Is the returned-order rate different between Kenya and Ghana?

# Gate 1: can I trust the table?
trust_report(order_book, id_column="order_id", date_columns=["order_date"])
print()

# Gate 2 and the test: change the four words after order_book to ask your own question.
result = compare_groups(order_book, "returned", "country", "Kenya", "Ghana")

# What I would quote in my report:
print()
print(result["verdict"], "| interval from", round(result["low"], 4), "to", round(result["high"], 4))
`
  },
  {
    id: `st-8-4-c4`,
    type: `check`,
    title: `Which of these is a well-formed question to hand to the tool?`,
    body: `<p>Think about what you must fix before looking: one outcome, two groups, and a count of your looks.</p>`,
    options: [`“Find anything interesting about customers.”`, `“Is the cancelled rate different between Kenya and Ghana?”`, `“Look at every column and report whichever differences are significant.”`, `“Why did sales change?”`],
    answer: 1,
    why: [`This is not a question the tool can answer. It names no outcome and no groups, and it invites fishing.`, `Correct. One outcome (cancelled), two groups (Kenya and Ghana), decided before looking. It maps straight to <code>compare_groups(order_book, "cancelled", "country", "Kenya", "Ghana")</code>.`, `This is a fishing trip. With many columns, some will look significant by luck. The tool cannot save you from asking too many questions.`, `This asks for a cause, which the tool does not answer. You could first turn it into a measurable question, such as sales in one period compared with another.`]
  },
  {
    type: `explain`,
    title: `You have finished the Statistics track`,
    body: `<p>Take a moment to see what you built over eight modules. You started by describing data. You learned probability and sampling, how to estimate with intervals, how to test claims with shuffling and formulas, how to read relationships and build a simple regression, how to design and judge experiments, and in this module how to use all of it on real questions: trusting the data, choosing the method, resisting the traps, and writing it honestly.</p>
<p>The five traps worth carrying out of this module:</p>
<ul><li><b>Bad data in, confident nonsense out.</b> Check the data first, and ask whether each flaw touches your question.</li>
<li><b>Baseline shopping.</b> Fix the comparison before you test (Lesson 8.2).</li>
<li><b>Looking everywhere.</b> Count your looks and correct for them. Half of all luck-only scans find a “significant” slice.</li>
<li><b>Regression to the mean.</b> Groups chosen for being extreme drift back. Use a control group (Lesson 8.3).</li>
<li><b>Overstating a quiet result.</b> “No evidence of a difference”, with the interval, is a real answer.</li></ul>
<p><b>Interview questions to practise</b></p>
<ol><li><i>“Walk me through how you would analyse a claim someone brings you.”</i> Model answer: “I write the question down first with one outcome and two groups. I check the data for gaps, repeats, impossible dates and values, and whether tables agree. I pick the method from the kind of outcome and the amount of data, run the test, and report the size with a confidence interval. If I tested more than one thing, I correct for the number of looks. Then I write it in plain words and say what I cannot conclude.”</li>
<li><i>“How would you check that your analysis code is correct?”</i> Model answer: “I run it on questions where I already know the answer, on fake data with a planted effect to see if it finds it, and on fake data with no effect to see that false alarms stay near 5%.”</li>
<li><i>“Tell me about a result that surprised you.”</i> Model answer: “Customer spend barely carried over from one year to the next, so our top customers of the year before fell back by about two thirds. It looked like a collapse, but it was regression to the mean, and the right response was to compare with a control group before crediting or blaming anyone.”</li></ol>
<p>Where to go next: take the same two gates and the same tool to a table of your <b>own</b>, such as readings from machines, production logs or survey results. The columns will be different, but the questions, the traps and the honesty will be the same.</p>`
  }
  ]
});
