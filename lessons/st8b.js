LESSONS.push({
  id: 'st-8-2',
  track: 'statistics',
  lang: 'python',
  packages: ["pandas", "numpy", "scipy", "matplotlib"],
  loopGuard: true,
  files: ["customers", "orders", "payments", "employees"],
  setup: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from scipy import stats

customers = pd.read_csv("customers.csv")
orders = pd.read_csv("orders.csv")
payments = pd.read_csv("payments.csv")
employees = pd.read_csv("employees.csv")

orders["order_date"] = pd.to_datetime(orders["order_date"], errors="coerce")

# 1 for a cancelled order, 0 for every other order.
orders["cancelled"] = (orders["order_status"] == "Cancelled").astype(int)
# True for orders placed in 2026. The data ends on 30 June 2026, so these are the January to June orders.
orders["in_2026"] = orders["order_date"].dt.year == 2026

# order_book: one row per order, with the customer's country, the payment's method and amount,
# and the role of the employee who handled the order.
order_book = (
    orders
    .merge(customers[["customer_id", "country"]], on="customer_id", validate="many_to_one")
    .merge(payments[["order_id", "payment_method", "amount"]], on="order_id", validate="one_to_one")
    .merge(employees[["employee_id", "role"]], on="employee_id", validate="many_to_one")
)

# Half-year label such as "2025 H2", used to compare like with like.
order_book["half_year"] = (
    order_book["order_date"].dt.year.astype(str)
    + " H"
    + ((order_book["order_date"].dt.month - 1) // 6 + 1).astype(str)
)
`,
  preloaded: ["order_book", "orders", "customers", "payments", "employees", "stats", "np", "pd", "plt"],
  title: `8.2 Case study: why did cancellations rise in 2026?`,
  tables: [],
  intro: `This is the first full case study. No more small questions with one tool each. A real email arrives, and you take it all the way to a recommendation.<br><br>You will use the two gates from Lesson 8.1, then the tools from earlier modules: shuffling tests, chi-square, confidence intervals and the multiple-testing correction. The story has a twist that catches many professional analysts, so go slowly and read each result before moving on.<br><br>The table <code>order_book</code> is ready: one row per order, with the customer's <code>country</code>, the payment's <code>payment_method</code> and <code>amount</code>, the <code>role</code> of the employee who handled the order, a <code>cancelled</code> column (1 or 0), and an <code>in_2026</code> column (True for orders placed from January to June 2026, which is where the data ends).`,
  steps: [
  {
    type: `explain`,
    title: `The email`,
    body: `<p>The Operations Director of TradeFlow writes to you:</p>
<div class="callout analogy"><i>“My team says cancellations feel higher this year. Before I change anything in the business, tell me: (1) is it real or are we imagining it, (2) how big is it, (3) where is it coming from, and (4) what should I do?”</i></div>
<p>That is four questions in one email, and it is a good example of how work really arrives: nobody says “run a chi-square test”. Your first job is to turn the email into something you can measure.</p>
<ul><li><b>“Cancellation”</b> means an order whose <code>order_status</code> is Cancelled. We write it as 1 for cancelled and 0 for anything else.</li>
<li><b>“This year”</b> means January to June 2026, because the data ends on 30 June 2026. Be clear that it is a half year.</li>
<li><b>“Higher than what?”</b> You need a baseline. Everything from January 2023 to December 2025 is the natural choice: all the earlier orders. Choose the baseline <i>before</i> you see the results. You will see in a moment why that rule matters so much.</li></ul>
<p>Gate 1 from Lesson 8.1 is already done for this table: no gaps in the order data, every order id unique, payments that agree with the order lines, and a note about the 460 Cancelled orders that carry a Paid payment. Now we are ready for the real work.</p>`
  },
  {
    type: `try`,
    title: `Question 1 starts with a picture: cancellation rate by half-year`,
    body: `<p>Always look before you test. We group the orders by half-year and work out the cancellation rate in each.</p>
<p><b>Reading the code, line by line</b></p><ol>
<li><code>order_book["order_date"].dt.year.astype(str)</code> The year of each order, turned into text such as “2025”.</li>
<li><code>+ " H" + ((order_book["order_date"].dt.month - 1) // 6 + 1).astype(str)</code> Builds the half-year number. Months 1 to 6 give (month minus 1) divided by 6 with the remainder dropped, which is 0, then plus 1 gives 1. Months 7 to 12 give 2. So the label looks like “2025 H2”. (This line is in the lesson setup, so <code>half_year</code> already exists.)</li>
<li><code>.groupby("half_year")["cancelled"].agg(["sum", "count", "mean"])</code> For each half-year: how many cancelled orders, how many orders in total, and the average of the 1s and 0s, which is the cancellation rate.</li>
<li><code>by_half["rate_%"] = (by_half["mean"] * 100).round(2)</code> The rate as a percentage with two decimals.</li>
<li><code>colors = ["#0f2744"] * (len(by_half) - 1) + ["#f5b301"]</code> A list of bar colours: dark for every half-year except the last, gold for 2026.</li>
<li><code>ax.axhline(...)</code> Draws a dashed line at the average rate of all earlier orders, our baseline.</li></ol>
<p><b>Reading the result.</b> The rate moves around from one half-year to the next, between 4.18% and 5.96%. Then 2026 H1 comes in at 6.54%, the highest of all seven, and above the baseline of 5.08%. That is a hint, not an answer. Rates bounce around by luck, so we need a test.</p>`,
    code: `by_half = order_book.groupby("half_year")["cancelled"].agg(["sum", "count", "mean"])
by_half["rate_%"] = (by_half["mean"] * 100).round(2)
print(by_half[["sum", "count", "rate_%"]])

fig, ax = plt.subplots(figsize=(9, 4))
colors = ["#0f2744"] * (len(by_half) - 1) + ["#f5b301"]
ax.bar(by_half.index, by_half["rate_%"], color=colors)

earlier_average = order_book.loc[~order_book["in_2026"], "cancelled"].mean() * 100
ax.axhline(earlier_average, color="#d9534f", linestyle="--", label="Average of all earlier orders")
ax.legend()
ax.set_title("Cancellation rate by half-year")
ax.set_ylabel("Cancelled orders (%)")
plt.tight_layout()
`
  },
  {
    id: `st-8-2-ex1`,
    type: `exercise`,
    title: `Your turn: the two rates`,
    body: `<p>Work out the cancellation rate for orders in 2026 (<code>in_2026</code> is True) and for all earlier orders (<code>in_2026</code> is False). Print both as percentages rounded to 2 decimals, 2026 first, separated by a space.</p>
<p>Your output should be <code>6.54 5.08</code>.</p>
<p><b>Think before you type:</b> because <code>cancelled</code> is 1 or 0, its average is the cancellation rate. Multiply by 100 for a percentage.</p>
<p><b>Python connection:</b> <code>~</code> flips True and False. So <code>~order_book["in_2026"]</code> picks the earlier orders.</p>`,
    starter: `# order_book is already loaded

# Write your code below
`,
    hints: [`Use order_book.loc[condition, "cancelled"].mean() twice: once with order_book["in_2026"] and once with ~order_book["in_2026"].`, `rate_2026 = order_book.loc[order_book["in_2026"], "cancelled"].mean()
rate_before = order_book.loc[~order_book["in_2026"], "cancelled"].mean()
print(round(rate_2026 * 100, 2), round(rate_before * 100, 2))
`],
    solution: `rate_2026 = order_book.loc[order_book["in_2026"], "cancelled"].mean()
rate_before = order_book.loc[~order_book["in_2026"], "cancelled"].mean()
print(round(rate_2026 * 100, 2), round(rate_before * 100, 2))
`,
    ordered: true
  },
  {
    type: `explain`,
    title: `The baseline trap`,
    body: `<p>Here is a trap that catches careful people. You could say: “Compare like with like. Last year's first half against this year's first half.” That sounds sensible. But look at the picture again. The three earlier first halves were 4.78%, 5.83% and 4.18%. Which one is “the” comparison?</p>
<p>If you compare 2026 with the lowest one (H1 2025, at 4.18%), the rise looks dramatic. Compare it with the highest (H1 2024, at 5.83%), and it nearly vanishes. Same 2026 data, very different story. Whoever picks the baseline after seeing the answer can make the result say almost anything. That is called <b>cherry-picking</b>, and a sharp manager will spot it.</p>
<div class="callout watch"><b>The rule:</b> choose your baseline and your question <i>before</i> you run the test, and write the reason down. Here the half-years have no steady seasonal pattern (some H1s are high, some are low), so there is no reason to prefer one half over another. The honest baseline is <b>all earlier orders</b>.</div>
<p>Let us prove how much the choice matters.</p>`
  },
  {
    type: `try`,
    title: `Same 2026 rate, four different baselines`,
    body: `<p><b>Reading the code, line by line</b></p><ol>
<li><code>def gap_p(baseline_mask):</code> Defines a small tool. Give it a True/False mask that marks the baseline orders, and it returns the p-value of 2026 against those orders.</li>
<li><code>rows = order_book[order_book["in_2026"] | baseline_mask]</code> Keeps the 2026 orders and the baseline orders. The <code>|</code> means “or”.</li>
<li><code>pd.crosstab(rows["in_2026"], rows["cancelled"])</code> The table of counts: 2026 or not, down the side, cancelled or not, across the top.</li>
<li><code>stats.chi2_contingency(table, correction=False)[1]</code> Runs the chi-square test and keeps item number 1, the p-value. <code>correction=False</code> switches off a small adjustment SciPy adds by default to 2-by-2 tables. With thousands of orders it changes little, and switching it off gives the classic result you would also get from a z-test for two proportions.</li>
<li><code>baselines = [("All earlier orders", ...), ...]</code> A list of four (label, mask) pairs.</li>
<li><code>label.ljust(20)</code> Pads the label with spaces to 20 characters, so the printed columns line up.</li></ol>
<p><b>Reading the result.</b> Against all earlier orders: p = 0.0235. Against H1 2023: 0.0422. Against H1 2024: <b>0.4307</b> (nothing to see). Against H1 2025: <b>0.0048</b> (looks very strong). The 2026 data never changed. Only the baseline did. This is why you fix it in advance.</p>`,
    code: `def gap_p(baseline_mask):
    rows = order_book[order_book["in_2026"] | baseline_mask]
    table = pd.crosstab(rows["in_2026"], rows["cancelled"])
    return stats.chi2_contingency(table, correction=False)[1]

baselines = [
    ("All earlier orders", ~order_book["in_2026"]),
    ("H1 2023 only", order_book["half_year"] == "2023 H1"),
    ("H1 2024 only", order_book["half_year"] == "2024 H1"),
    ("H1 2025 only", order_book["half_year"] == "2025 H1"),
]

for label, mask in baselines:
    rate = order_book.loc[mask, "cancelled"].mean() * 100
    print(label.ljust(20), "rate", round(rate, 2), "%  p-value", round(gap_p(mask), 4))
`
  },
  {
    id: `st-8-2-c1`,
    type: `check`,
    title: `A colleague says: “Let us compare with H1 2025, the p-value there is 0.005, so the rise is clearly real.” What is the right response?`,
    body: `<p>Look at the four baselines you just printed.</p>`,
    options: [`Agree. The smallest p-value is the most reliable one.`, `Disagree. H1 2025 is the lowest first half of all, and picking it after seeing the data inflates the result. Use the baseline fixed in advance: all earlier orders.`, `Disagree. Never compare against a baseline at all.`, `Agree, because first half against first half is always the right comparison.`],
    answer: 1,
    why: [`The smallest p-value is simply the one that flatters the claim. Choosing it after looking is exactly the cherry-picking to avoid.`, `Correct. H1 2025 was the lowest of the three earlier first halves. A baseline chosen after the fact can make a rise look bigger than the honest comparison shows. All earlier orders is the fair baseline, and the rise still holds up there (p = 0.0235).`, `You always need a baseline. “Higher” only means something compared with something.`, `Like-for-like is a good idea only when there is a real seasonal pattern. Here the first halves differ a lot from year to year, so no single one is the natural comparison.`]
  },
  {
    type: `explain`,
    title: `Question 1: is the rise real? Shuffle first, then the formula`,
    body: `<p>The method choice comes from the three questions of Lesson 8.1: we want to know if a <i>rate</i> differs between <i>two periods</i>, the outcome is a yes/no category, and we have thousands of orders. That is a job for the <b>shuffling test</b> (Lesson 5.1) or the <b>chi-square test</b> (Lesson 5.3). They give the same answer, and it helps to see both.</p>
<p><b>The shuffling idea in plain words.</b> Imagine a deck of 10,000 cards, one for each order. A card shows 1 if the order was cancelled and 0 if not. The real 2026 orders are a pile of 1,406 cards, and 92 of them show a 1. Now suppose “2026” had nothing to do with cancelling. Then any 1,406 cards would be just as likely to form that pile. So we shuffle the whole deck, deal 1,406 cards onto a fake “2026” pile, and measure the gap in cancellation rate between the fake 2026 pile and the other cards. We do this 5,000 times. That gives us 5,000 gaps that luck alone produces. If our real gap sits far outside them, luck is a poor explanation.</p>`
  },
  {
    type: `try`,
    title: `Shuffle the 2026 tag 5,000 times`,
    body: `<p><b>Reading the code, line by line</b></p><ol>
<li><code>rng = np.random.default_rng(82)</code> A random number generator with a fixed starting point (the seed, 82), so the result repeats every time you run it.</li>
<li><code>cancelled = order_book["cancelled"].to_numpy()</code> The deck: one 1 or 0 per order, as a plain array, which makes shuffling fast. <code>in_2026</code> is the matching True/False array.</li>
<li><code>n_2026</code> is the size of the 2026 pile (1,406), <code>n_before</code> is the number of other cards, and <code>total_cancelled</code> is how many cards in the whole deck show a 1.</li>
<li><code>observed = cancelled[in_2026].mean() - cancelled[~in_2026].mean()</code> The real gap: the 2026 rate minus the earlier rate. Using a True/False array inside square brackets picks the matching cards.</li>
<li><code>gaps = np.empty(5000)</code> An empty array with room for 5,000 numbers.</li>
<li><code>for i in range(5000):</code> Repeat the next three lines 5,000 times.</li>
<li><code>deck = rng.permutation(cancelled)</code> Shuffles the whole deck into a random order.</li>
<li><code>in_pile = deck[:n_2026].sum()</code> Deals the first 1,406 cards onto the fake 2026 pile and counts how many show a 1.</li>
<li><code>gaps[i] = in_pile / n_2026 - (total_cancelled - in_pile) / n_before</code> The rate in the fake 2026 pile, minus the rate in the other cards (the cancelled cards that are left over, divided by the number of other cards). That is the gap luck produced, saved as number <code>i</code>.</li>
<li><code>(np.abs(gaps) &gt;= abs(observed)).sum()</code> Counts the shuffles whose gap, in either direction, is at least as big as the real one. <code>abs</code> ignores the sign, so we count both bigger rises and bigger falls. Dividing that count by 5000 gives the shuffle p-value.</li></ol>
<p><b>Reading the result.</b> The real gap is 1.46 percentage points. Only about 2 shuffles in 100 produce a gap that big by luck alone. The p-value is about 0.02, which is below 0.05. So the rise is unlikely to be pure luck. The histogram shows it: the gold line sits at the far edge of the crowd of lucky gaps.</p>`,
    code: `rng = np.random.default_rng(82)
cancelled = order_book["cancelled"].to_numpy()
in_2026 = order_book["in_2026"].to_numpy()

n_2026 = int(in_2026.sum())
n_before = len(cancelled) - n_2026
total_cancelled = cancelled.sum()

observed = cancelled[in_2026].mean() - cancelled[~in_2026].mean()

gaps = np.empty(5000)
for i in range(5000):
    deck = rng.permutation(cancelled)
    in_pile = deck[:n_2026].sum()
    gaps[i] = in_pile / n_2026 - (total_cancelled - in_pile) / n_before

as_big = int((np.abs(gaps) >= abs(observed)).sum())
print("Observed gap (percentage points):", round(observed * 100, 2))
print("Shuffles at least that far from zero:", as_big, "out of 5000")
print("Shuffle p-value:", round(as_big / 5000, 4))

fig, ax = plt.subplots(figsize=(9, 4))
ax.hist(gaps * 100, bins=50, edgecolor="#0f2744")
ax.axvline(observed * 100, color="#f5b301", linewidth=3, label="Real gap")
ax.axvline(-observed * 100, color="#f5b301", linewidth=3, linestyle="--")
ax.legend()
ax.set_title("Gaps produced by luck alone (5,000 shuffles)")
ax.set_xlabel("Gap in cancellation rate (percentage points)")
ax.set_ylabel("Number of shuffles")
plt.tight_layout()
`
  },
  {
    id: `st-8-2-ex2`,
    type: `exercise`,
    title: `Your turn: the chi-square version`,
    body: `<p>Build the table of counts with <code>pd.crosstab(order_book["in_2026"], order_book["cancelled"])</code>, run <code>stats.chi2_contingency</code> with <code>correction=False</code>, and print the p-value rounded to 4 decimals.</p>
<p>Your output should be <code>0.0235</code>.</p>
<p><b>Think before you type:</b> the formula route (0.0235) and the shuffle route (about 0.02) agree. That is not a coincidence. Chi-square is a clever shortcut for what 5,000 shuffles do by brute force. When two methods agree, you can trust the answer more.</p>
<p><b>Python connection:</b> <code>stats.chi2_contingency(table)</code> returns four things in a row. Putting <code>[1]</code> after it keeps only the second one, the p-value.</p>`,
    starter: `# order_book and stats are already loaded

# Write your code below
`,
    hints: [`First build table = pd.crosstab(order_book["in_2026"], order_book["cancelled"]). Then stats.chi2_contingency(table, correction=False)[1] is the p-value.`, `table = pd.crosstab(order_book["in_2026"], order_book["cancelled"])
p_value = stats.chi2_contingency(table, correction=False)[1]
print(round(p_value, 4))
`],
    solution: `table = pd.crosstab(order_book["in_2026"], order_book["cancelled"])
p_value = stats.chi2_contingency(table, correction=False)[1]
print(round(p_value, 4))
`,
    ordered: true
  },
  {
    type: `explain`,
    title: `Question 2: how big is the rise?`,
    body: `<p>A p-value says the rise is probably not luck. It does not say whether the rise <i>matters</i>. For that you need size, and the honest way to show size is a confidence interval (Lesson 4.3).</p>
<p>For a rate, the standard error of each period is <b>square root of (rate × (1 − rate) ÷ number of orders)</b>. The error of the <i>difference</i> combines both periods: add the two squared errors, then take the square root. Then the 95% interval is the difference, give or take 1.96 standard errors.</p>`
  },
  {
    id: `st-8-2-ex3`,
    type: `exercise`,
    title: `Your turn: the 95% interval for the rise`,
    body: `<p>Work out the difference between the 2026 cancellation rate and the earlier rate, then the 95% interval around it. Print the <b>lower and upper ends in percentage points</b>, rounded to 2 decimals, lower first, separated by a space.</p>
<p>Your output should be <code>0.08 2.83</code>.</p>
<p><b>Think before you type:</b> this interval is wide. The rise could be as small as 0.08 of a point (almost nothing) or as large as 2.83 points (a big jump). The test says “probably real”, and the interval says “but we are not sure how big”. Both belong in your report.</p>
<p><b>Python connection:</b> <code>len(x)</code> is the number of orders in a group. <code>np.sqrt</code> is the square root. Multiply by 100 at the end to turn a fraction into percentage points.</p>`,
    starter: `# order_book and np are already loaded

# Write your code below
`,
    hints: [`Start with rate_2026 and rate_before as in the first exercise, plus n_2026 = order_book["in_2026"].sum() and n_before = (~order_book["in_2026"]).sum(). Then se = np.sqrt(rate_2026 * (1 - rate_2026) / n_2026 + rate_before * (1 - rate_before) / n_before).`, `rate_2026 = order_book.loc[order_book["in_2026"], "cancelled"].mean()
rate_before = order_book.loc[~order_book["in_2026"], "cancelled"].mean()
n_2026 = order_book["in_2026"].sum()
n_before = (~order_book["in_2026"]).sum()
difference = rate_2026 - rate_before
se = np.sqrt(rate_2026 * (1 - rate_2026) / n_2026 + rate_before * (1 - rate_before) / n_before)
print(round((difference - 1.96 * se) * 100, 2), round((difference + 1.96 * se) * 100, 2))
`],
    solution: `rate_2026 = order_book.loc[order_book["in_2026"], "cancelled"].mean()
rate_before = order_book.loc[~order_book["in_2026"], "cancelled"].mean()
n_2026 = order_book["in_2026"].sum()
n_before = (~order_book["in_2026"]).sum()
difference = rate_2026 - rate_before
se = np.sqrt(rate_2026 * (1 - rate_2026) / n_2026 + rate_before * (1 - rate_before) / n_before)
print(round((difference - 1.96 * se) * 100, 2), round((difference + 1.96 * se) * 100, 2))
`,
    ordered: true
  },
  {
    type: `explain`,
    title: `What the rise means in orders and money`,
    body: `<p>Percentage points are hard to feel, so translate them into things the Operations Director can picture.</p>
<ul><li>At the earlier rate of 5.08%, TradeFlow would expect about <b>71.5</b> cancellations among its 1,406 orders. It actually had <b>92</b>. That is about <b>20 extra cancelled orders</b> in six months.</li>
<li>A cancelled order is worth about 157,000 on average. Twenty orders is roughly <b>3.2 million</b> in orders that fell through, about <b>1.4%</b> of the 226 million in payments recorded for the half year.</li>
<li>Using the ends of the interval instead: as few as about <b>1 extra order</b> (around 0.2 million) or as many as about <b>40</b> (around 6.3 million).</li></ul>
<p>So the honest summary is: <b>the rise is real, and modest.</b> It deserves a look, not an emergency.</p>`
  },
  {
    id: `st-8-2-c2`,
    type: `check`,
    title: `The interval for the rise is 0.08 to 2.83 percentage points. Which statement is correct?`,
    body: `<p>Remember what a confidence interval shows: the sizes the data cannot rule out.</p>`,
    options: [`The rise is exactly 1.46 points, no more and no less.`, `The rise is probably real, but its true size could be anywhere from almost nothing to nearly 3 points.`, `Because the interval is wide, the result is worthless.`, `There is a 95% chance that every month in 2026 is higher than before.`],
    answer: 1,
    why: [`1.46 is our best single estimate, but a sample never pins the truth down exactly. The interval shows how much room remains.`, `Correct. The interval does not include zero, which matches the small p-value, so we call the rise real. And it is wide, so we must not oversell its size.`, `A wide interval is honest, not worthless. It tells the reader how much they can lean on the number.`, `The interval is about the overall rate across the half year, not about every month. Individual months bounce around a lot.`]
  },
  {
    type: `explain`,
    title: `Question 3: where is it coming from? The danger of looking everywhere`,
    body: `<p>Now the exciting part, and the dangerous part. The Operations Director wants to know <i>where</i> the rise comes from. The natural move is to slice the data: by country, by payment method, by the role of the employee who handled the order. For each slice, compare 2026 with earlier.</p>
<p>That is 5 countries + 4 payment methods + 5 roles = <b>14 separate tests</b>. Remember Lesson 5.4: every test run at the 5% level has a 1-in-20 chance of a false alarm even when nothing is going on. Run 14 of them and you should expect about <b>0.7 false alarms</b> by luck alone. One slice crossing the 0.05 line is almost to be expected.</p>
<p>The fix is the <b>Bonferroni correction</b>: divide 0.05 by the number of tests. A slice only counts if its p-value is below that stricter line. With 14 tests, the line is 0.05 ÷ 14 = about <b>0.0036</b>.</p>
<p>Count your looks honestly, including the ones you ran and dropped. The number of slices <i>you looked at</i> is the number you correct for.</p>`
  },
  {
    type: `try`,
    title: `The scan: 14 slices, one table`,
    body: `<p><b>Reading the code, line by line</b></p><ol>
<li><code>def slice_p(rows):</code> A small tool that takes any group of orders and returns the p-value of “2026 against earlier” inside that group.</li>
<li><code>results = []</code> An empty list that will collect one line of results per slice.</li>
<li><code>for column in ["country", "payment_method", "role"]:</code> The outer loop goes through the three ways of slicing.</li>
<li><code>for value in sorted(order_book[column].unique()):</code> The inner loop goes through each distinct value, such as each country.</li>
<li><code>rows = order_book[order_book[column] == value]</code> Keeps only the orders in that slice.</li>
<li><code>results.append({...})</code> Adds one dictionary of facts to the list: the slice name, how many orders in 2026, the two rates, and the p-value.</li>
<li><code>pd.DataFrame(results).sort_values("p_value")</code> Turns the list into a table and sorts it so the smallest p-value comes first.</li>
<li><code>.to_string(index=False)</code> Prints every row of the table, without the row numbers.</li></ol>
<p><b>Reading the result.</b> Two slices cross 0.05: Delivery Coordinators (p = 0.0006, rate 10.0% against 4.9% before) and Bank Transfer (p = 0.0482). South Africa (0.0670) and Rwanda (0.0987) are close but not over. After the Bonferroni correction (threshold 0.0036), only <b>Delivery Coordinators</b> survives. Bank Transfer does not.</p>`,
    code: `def slice_p(rows):
    table = pd.crosstab(rows["in_2026"], rows["cancelled"])
    return stats.chi2_contingency(table, correction=False)[1]

results = []
for column in ["country", "payment_method", "role"]:
    for value in sorted(order_book[column].unique()):
        rows = order_book[order_book[column] == value]
        results.append({
            "slice": column + ": " + value,
            "orders_2026": int(rows["in_2026"].sum()),
            "rate_2026_%": round(rows.loc[rows["in_2026"], "cancelled"].mean() * 100, 1),
            "rate_before_%": round(rows.loc[~rows["in_2026"], "cancelled"].mean() * 100, 1),
            "p_value": round(slice_p(rows), 4),
        })

scan = pd.DataFrame(results).sort_values("p_value")
print(scan.to_string(index=False))
print()
print("Number of slices:", len(scan))
print("Corrected threshold:", round(0.05 / len(scan), 4))
`
  },
  {
    type: `explain`,
    title: `But how often does luck alone fool a scan like this?`,
    body: `<p>The Bonferroni rule is a recipe. It is more convincing to <i>watch</i> luck at work. Here is the experiment, and it uses the shuffling idea again:</p>
<ol><li>Shuffle the “2026” tags, so 2026 now means nothing.</li>
<li>Run the whole 14-slice scan on the shuffled data, and note the smallest p-value found.</li>
<li>Repeat 1,000 times.</li></ol>
<p>Now you know what a scan produces in a world where <b>nothing</b> really changed. If real 2026 gives a result more extreme than almost every one of those worlds, it is hard to blame luck.</p>`
  },
  {
    type: `try`,
    title: `1,000 scans in a world where nothing changed`,
    body: `<p><b>Reading the code, line by line</b></p><ol>
<li><code>rows</code> and the two loops build one True/False array for each of the 14 slices. <code>slices = np.array(rows, dtype=float)</code> stacks them into one grid of 14 rows (one per slice) and 10,000 columns (one per order), with 1 where the order belongs to the slice and 0 where it does not.</li>
<li><code>slice_orders = slices.sum(axis=1)</code> Adds along each row: the number of orders in each slice. <code>slice_cancelled = slices @ cancelled</code> The <code>@</code> sign multiplies the grid by the cancelled array and adds up, which gives the number of cancelled orders in each slice, all 14 at once.</li>
<li><code>def smallest_p(tags):</code> Takes one set of 2026 tags (1 or 0 per order) and returns the smallest p-value among the 14 slices.</li>
<li><code>n_new = slices @ tags</code> The number of 2026-tagged orders in each slice. <code>c_new = slices @ (tags * cancelled)</code> The number of 2026-tagged orders that were cancelled in each slice. <code>n_old</code> and <code>c_old</code> are what is left over for the earlier orders.</li>
<li><code>pooled = slice_cancelled / slice_orders</code> The cancellation rate of each slice with both periods mixed. This is the rate we would expect if there were no difference.</li>
<li><code>se = np.sqrt(pooled * (1 - pooled) * (1 / n_new + 1 / n_old))</code> How much the gap between the two rates would wobble by luck alone. <code>z = ...</code> is the real gap measured in units of that wobble.</li>
<li><code>special.erfc(np.abs(z) / np.sqrt(2))</code> Turns each z-score into a two-sided p-value. It matches the chi-square result. Then <code>.min()</code> keeps the smallest of the 14.</li>
<li><code>best[i] = smallest_p(rng.permutation(real_tags))</code> Shuffles the 2026 tags, so 2026 means nothing, runs the whole scan, and saves the best slice luck could find. The loop does this 1,000 times.</li></ol>
<p><b>Reading the result.</b> The first line prints 0.0006, the smallest p-value in the real data. In about half of the luck-only worlds (roughly 485 of 1,000), the scan still finds at least one slice with p below 0.05. A single “significant” slice in a scan of 14 means very little. But a slice as extreme as Delivery Coordinators (p = 0.0006) turns up in fewer than 1 world in 100. That is a different kind of evidence.</p>`,
    code: `from scipy import special

rng = np.random.default_rng(83)
cancelled = order_book["cancelled"].to_numpy()
in_2026 = order_book["in_2026"].to_numpy()

rows = []
for column in ["country", "payment_method", "role"]:
    for value in sorted(order_book[column].unique()):
        rows.append((order_book[column] == value).to_numpy())

slices = np.array(rows, dtype=float)
slice_orders = slices.sum(axis=1)
slice_cancelled = slices @ cancelled

def smallest_p(tags):
    n_new = slices @ tags
    c_new = slices @ (tags * cancelled)
    n_old = slice_orders - n_new
    c_old = slice_cancelled - c_new
    pooled = slice_cancelled / slice_orders
    se = np.sqrt(pooled * (1 - pooled) * (1 / n_new + 1 / n_old))
    z = (c_new / n_new - c_old / n_old) / se
    return special.erfc(np.abs(z) / np.sqrt(2)).min()

real_tags = in_2026.astype(float)
print("Smallest p-value with the real 2026 tags:", round(smallest_p(real_tags), 4))

best = np.empty(1000)
for i in range(1000):
    best[i] = smallest_p(rng.permutation(real_tags))

print("Luck-only worlds where some slice reached p below 0.05:", int((best < 0.05).sum()), "of 1000")
print("Luck-only worlds where some slice reached p of 0.0006 or lower:", int((best <= 0.0006).sum()), "of 1000")
`
  },
  {
    id: `st-8-2-c3`,
    type: `check`,
    title: `In the scan, Bank Transfer shows p = 0.0482, just under 0.05. What is the best way to treat it?`,
    body: `<p>Think about how many slices you looked at.</p>`,
    options: [`Report it as a finding: Bank Transfer customers cancel more in 2026.`, `Treat it as a possible lead at most. With 14 slices, one result just under 0.05 is what luck alone often produces, and it does not survive the correction.`, `Delete it from the report so nobody gets confused.`, `Run more slices until it becomes clearer.`],
    answer: 1,
    why: [`A p-value of 0.0482 among 14 looks is weak evidence. Reporting it as a finding invites a false alarm.`, `Correct. Mention it honestly as a lead, say it did not survive the correction, and do not build a decision on it. You can plan a fresh, single test on future data.`, `Hiding it would be dishonest, and a reader who spots it later would doubt everything else. Report what you looked at.`, `Running more slices raises the number of looks, which makes false alarms even more likely.`]
  },
  {
    type: `explain`,
    title: `Stress-testing the one slice that survived`,
    body: `<p>Delivery Coordinators passed the strict line. Before you report it, put it through three honest tests. A result that has been attacked and still stands is worth far more than one that has not.</p>
<ol><li><b>Is it consistent over time?</b> Split 2026 into January to March and April to June. If the rise appears in both halves, it is not one freak month.</li>
<li><b>Is it one person?</b> If a single coordinator caused all the cancellations, that is a personnel question, not a process question.</li>
<li><b>Does the rest of the business show a rise?</b> If the other four roles are flat, the coordinators explain the rise. If the rest rose too, the story is bigger.</li></ol>`
  },
  {
    type: `try`,
    title: `Three stress tests on Delivery Coordinators`,
    body: `<p><b>Reading the code, line by line</b></p><ol>
<li><code>coordinators = order_book[(order_book["role"] == "Delivery Coordinator") &amp; order_book["in_2026"]].copy()</code> Orders handled by coordinators in 2026 only. <code>.copy()</code> makes it an independent table, so adding a column does not trigger warnings.</li>
<li><code>np.where(coordinators["order_date"].dt.month &lt;= 3, "Jan-Mar", "Apr-Jun")</code> Labels each order by quarter: where the month is 3 or less, “Jan-Mar”, otherwise “Apr-Jun”.</li>
<li><code>.groupby("quarter")["cancelled"].agg(["sum", "count"])</code> Cancelled orders and total orders for each quarter. The rate is the first divided by the second.</li>
<li><code>per_person = coordinators.groupby("employee_id")["cancelled"].agg(["sum", "count"])</code> The same counts, but for each individual coordinator.</li>
<li><code>per_person["sum"].max()</code> The highest number of cancellations for any one person. <code>(per_person["sum"] &gt; 0).sum()</code> counts how many people had at least one.</li>
<li><code>rest = order_book[order_book["role"] != "Delivery Coordinator"]</code> Everyone else. <code>!=</code> means “is not equal to”. Then the same chi-square test as before.</li></ol>
<p><b>Reading the result.</b></p>
<ul><li><b>Time:</b> 9.6% in January to March (13 of 135) and 10.3% in April to June (15 of 145). Both quarters are double the earlier 4.9%. Not a one-month fluke.</li>
<li><b>People:</b> 22 of the 40 coordinators had at least one cancellation, and the most any one person had was 3. It is spread out, so this is not one person.</li>
<li><b>The rest:</b> everyone else went from 5.13% to 5.68%, with p = 0.4366. No evidence of a rise outside the coordinators.</li></ul>
<p>The coordinators handled 20% of the 2026 orders (280 of 1,406) but accounted for 30% of the cancellations (28 of 92). The overall rise is mostly a coordinator story.</p>`,
    code: `coordinators = order_book[(order_book["role"] == "Delivery Coordinator") & order_book["in_2026"]].copy()
coordinators["quarter"] = np.where(coordinators["order_date"].dt.month <= 3, "Jan-Mar", "Apr-Jun")

by_quarter = coordinators.groupby("quarter")["cancelled"].agg(["sum", "count"])
by_quarter["rate_%"] = (by_quarter["sum"] / by_quarter["count"] * 100).round(1)
print(by_quarter)
print()

per_person = coordinators.groupby("employee_id")["cancelled"].agg(["sum", "count"])
print("Coordinators handling orders:", len(per_person))
print("Most cancellations for one person:", per_person["sum"].max())
print("People with at least one cancellation:", int((per_person["sum"] > 0).sum()))
print()

rest = order_book[order_book["role"] != "Delivery Coordinator"]
print((rest.groupby("in_2026")["cancelled"].mean() * 100).round(2))
rest_table = pd.crosstab(rest["in_2026"], rest["cancelled"])
print("p-value for everyone else:", round(stats.chi2_contingency(rest_table, correction=False)[1], 4))
`
  },
  {
    id: `st-8-2-ex4`,
    type: `exercise`,
    title: `Your turn: the coordinator test`,
    body: `<p>Keep only the orders handled by <b>Delivery Coordinators</b> (all years). Compare 2026 with earlier orders using a chi-square test (<code>correction=False</code>), and print the p-value rounded to 4 decimals.</p>
<p>Your output should be <code>0.0006</code>.</p>
<p><b>Think before you type:</b> this one number is what the whole scan found. It is one of 14 looks, so compare it with the corrected line of 0.0036: 0.0006 is below it, so it stands.</p>
<p><b>Python connection:</b> <code>order_book[order_book["role"] == "Delivery Coordinator"]</code> keeps only the matching rows, and the crosstab then works on that smaller table.</p>`,
    starter: `# order_book, pd and stats are already loaded

# Write your code below
`,
    hints: [`First: coordinators = order_book[order_book["role"] == "Delivery Coordinator"]. Then crosstab in_2026 against cancelled and run stats.chi2_contingency(table, correction=False)[1].`, `coordinators = order_book[order_book["role"] == "Delivery Coordinator"]
table = pd.crosstab(coordinators["in_2026"], coordinators["cancelled"])
print(round(stats.chi2_contingency(table, correction=False)[1], 4))
`],
    solution: `coordinators = order_book[order_book["role"] == "Delivery Coordinator"]
table = pd.crosstab(coordinators["in_2026"], coordinators["cancelled"])
print(round(stats.chi2_contingency(table, correction=False)[1], 4))
`,
    ordered: true
  },
  {
    id: `st-8-2-ex5`,
    type: `exercise`,
    title: `Your turn: is there a rise outside the coordinators?`,
    body: `<p>Do the same test for everyone <b>except</b> Delivery Coordinators: keep rows where <code>role</code> is not "Delivery Coordinator", compare 2026 with earlier, and print the p-value rounded to 4 decimals.</p>
<p>Your output should be <code>0.4366</code>.</p>
<p><b>Think before you type:</b> a p-value of 0.44 means a gap like the one outside the coordinators (5.13% to 5.68%) is ordinary luck. Together with the last exercise, this is the heart of the report: a clear signal in one group, nothing in the rest.</p>
<p><b>Python connection:</b> <code>!=</code> means “is not equal to”.</p>`,
    starter: `# order_book, pd and stats are already loaded

# Write your code below
`,
    hints: [`Use order_book[order_book["role"] != "Delivery Coordinator"], then crosstab and chi2_contingency exactly as in the last exercise.`, `rest = order_book[order_book["role"] != "Delivery Coordinator"]
table = pd.crosstab(rest["in_2026"], rest["cancelled"])
print(round(stats.chi2_contingency(table, correction=False)[1], 4))
`],
    solution: `rest = order_book[order_book["role"] != "Delivery Coordinator"]
table = pd.crosstab(rest["in_2026"], rest["cancelled"])
print(round(stats.chi2_contingency(table, correction=False)[1], 4))
`,
    ordered: true
  },
  {
    id: `st-8-2-c4`,
    type: `check`,
    title: `Delivery Coordinators' cancellation rate doubled in 2026. Can you tell the Operations Director that the coordinators are causing the cancellations?`,
    body: `<p>Think back to Module 7 on cause and effect.</p>`,
    options: [`Yes. A p-value of 0.0006 proves they are the cause.`, `No. We have found a strong link, not a cause. Something else that changed for coordinators, such as a new procedure, workload, a recording change or a system problem, could explain it. The next step is to investigate, not to blame.`, `No, because the p-value is not small enough.`, `Yes, because it appeared in both quarters.`],
    answer: 1,
    why: [`A small p-value rules out luck as the explanation. It does not say <i>what</i> is behind the pattern.`, `Correct. This is observational data. You found where the rise lives. Why it lives there needs a human investigation: ask what changed for the coordinators in late 2025 or early 2026.`, `The p-value is small. The issue is not its size but what kind of claim it supports.`, `Appearing in both quarters shows the pattern is steady. It still says nothing about the reason.`]
  },
  {
    type: `explain`,
    title: `The recommendation, the report, and what to take away`,
    body: `<p>Now you can answer all four of the Operations Director's questions. Notice that the report is short, honest about what it does not know, and ends with an action.</p>
<table class="mini"><tr><th>Question</th><th>Answer</th></tr>
<tr><td>1. Is it real?</td><td>Yes, probably. Cancellations were 6.54% in January to June 2026 against 5.08% before (p = 0.0235 by chi-square and about 0.02 by shuffling).</td></tr>
<tr><td>2. How big?</td><td>About 20 extra cancelled orders in six months, worth roughly 3.2 million, about 1.4% of the half-year's payments. The true size could be anywhere from about 1 to 40 extra orders (interval 0.08 to 2.83 points).</td></tr>
<tr><td>3. Where?</td><td>Mostly Delivery Coordinators: 10.0% against 4.9% before, in both quarters, spread across 22 of 40 people. Everyone else shows no clear rise (5.13% to 5.68%, p = 0.44). Of 14 slices checked, only this one passes the corrected threshold (0.0036). Bank Transfer (p = 0.048) and South Africa (p = 0.067) are not findings.</td></tr>
<tr><td>4. What to do?</td><td>Investigate the delivery coordination process: what changed in late 2025 or early 2026 (procedures, staffing, workload, how cancellations are recorded)? Do not act on Bank Transfer or South Africa. Re-check in three months with one planned question: “did coordinator cancellations come down?”</td></tr></table>
<ul><li><b>Fix the baseline before you test.</b> Shopping for a baseline can turn p = 0.43 into p = 0.005.</li>
<li><b>Show size, not only significance.</b> The interval kept us honest: real, but modest and uncertain.</li>
<li><b>Count every slice you look at</b>, and correct for them. A scan of 14 slices finds a “significant” one about half the time even when nothing changed.</li>
<li><b>Attack your own finding.</b> Time, people and the rest of the business each gave a chance to break it. It held.</li>
<li><b>Link is not cause.</b> End with a question for the people who know the process, not with a verdict.</li></ul>
<p><b>Interview questions to practise</b></p>
<ol><li><i>“Cancellations went up this year. How do you find out whether it is real?”</i> Model answer: “I fix the baseline and the question first, look at the trend, then test the change with a shuffling test or chi-square, and report the size with a confidence interval, not only the p-value.”</li>
<li><i>“You sliced the data six ways and one slice looks significant. What do you do?”</i> Model answer: “I count how many slices I looked at and correct for them, for example by dividing 0.05 by the number of tests. A slice that survives the correction is a finding. One that does not is a lead to test on new data.”</li>
<li><i>“A subgroup shows a big rise. How do you check it is solid?”</i> Model answer: “I check it holds in different time periods, that it is not driven by one person, and whether the rest of the business shows the same pattern. Then I say plainly that it is an association and propose how to investigate the cause.”</li></ol>
<p>Next, in <b>Lesson 8.3</b>, a different kind of trap: <b>regression to the mean</b>. Your best customers last year look worse this year, and your worst look better. Is something broken, or is it just how numbers behave? You will find out with TradeFlow's customers.</p>`
  }
  ]
});
