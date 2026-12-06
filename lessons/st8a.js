LESSONS.push({
  id: 'st-8-1',
  track: 'statistics',
  lang: 'python',
  packages: ["pandas", "numpy", "scipy", "matplotlib"],
  loopGuard: true,
  files: ["customers", "orders", "order_items", "payments", "deliveries"],
  setup: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from scipy import stats

customers = pd.read_csv("customers.csv")
orders = pd.read_csv("orders.csv")
order_items = pd.read_csv("order_items.csv")
payments = pd.read_csv("payments.csv")
deliveries = pd.read_csv("deliveries.csv")

# Dates arrive as plain text, so turn them into real dates.
customers["signup_date"] = pd.to_datetime(customers["signup_date"], errors="coerce")
orders["order_date"] = pd.to_datetime(orders["order_date"], errors="coerce")
deliveries["dispatch_date"] = pd.to_datetime(deliveries["dispatch_date"], errors="coerce")
deliveries["delivery_date"] = pd.to_datetime(deliveries["delivery_date"], errors="coerce")

# 1 for a cancelled order, 0 for every other order.
orders["cancelled"] = (orders["order_status"] == "Cancelled").astype(int)

# order_book: one row per order, with the customer's country and signup date,
# and the payment's method and amount.
order_book = (
    orders
    .merge(customers[["customer_id", "country", "signup_date"]], on="customer_id", validate="many_to_one")
    .merge(payments[["order_id", "payment_method", "amount"]], on="order_id", validate="one_to_one")
)

# trips: every delivery that has both a dispatch date and a delivery date, with its transit days.
trips = deliveries.assign(
    transit_days=(deliveries["delivery_date"] - deliveries["dispatch_date"]).dt.days
)
trips = trips[trips["transit_days"].notna() & (trips["transit_days"] >= 0)].reset_index(drop=True)
`,
  preloaded: ["customers", "orders", "order_items", "payments", "deliveries", "order_book", "trips", "stats", "np", "pd", "plt"],
  title: `8.1 Before any test: can you trust the data, and which method fits?`,
  tables: [],
  intro: `Welcome to the final module. Until now each lesson handed you one tool. Real work does not arrive as a tool. It arrives as a question in an email, and you have to decide what to do with it. In Module 8 you will do that from start to finish, three times, and the last lesson ends with a complete analysis report.<br><br>Every one of those case studies starts with the same two pauses, and this lesson turns them into habits:<br><br>1. <b>Gate 1: can I trust this data for this question?</b><br>2. <b>Gate 2: which method fits this question and this data?</b><br><br>Two tables are ready for you: <code>order_book</code> (one row per order, with the customer's country and signup date, and the payment's method and amount) and <code>trips</code> (one row per finished delivery, with its transit days). The raw tables <code>customers</code>, <code>orders</code>, <code>order_items</code>, <code>payments</code> and <code>deliveries</code> are loaded too. Everything here is TradeFlow's real data.`,
  steps: [
  {
    type: `explain`,
    title: `Two gates before any number`,
    body: `<p>It is Monday, 8:40. TradeFlow's Finance Director sends you one email with three questions:</p>
<ol><li>“Do cancellations differ between our five countries?”</li>
<li>“Do customers who pay by card spend a different amount from customers who pay by mobile money?”</li>
<li>“When a delivery is marked Delayed, is it really slower than one marked Delivered?”</li></ol>
<p>The tempting move is to open Python and start running tests. A careful analyst waits two minutes and walks through two gates first.</p>
<p><b>Gate 1: can I trust this data for this question?</b> Wrong numbers going into a perfect test come out as a perfectly worded wrong answer.</p>
<p><b>Gate 2: which method fits this question and this data?</b> Good numbers in the wrong test give you an answer to a question nobody asked.</p>
<div class="callout analogy"><b>Think of a chef.</b> Before cooking, a chef checks that the ingredients are fresh (Gate 1), then picks a recipe that suits what is in the kitchen and what the guests asked for (Gate 2). Skip the first check and the dinner is spoiled. Skip the second and you serve soup to someone who ordered rice.</div>
<p>Modules 1 to 7 taught you the cooking. This lesson is about the two checks that come before it. They take a few minutes, and they are what separates an analysis people trust from one that gets taken apart in the meeting.</p>`
  },
  {
    type: `explain`,
    title: `Gate 1: six trust checks`,
    body: `<p>You do not need to be clever to check data. You need a routine. Here are the six questions to ask, with what each one looks like in TradeFlow's data:</p>
<table class="mini"><tr><th>Check</th><th>The question</th><th>TradeFlow example</th></tr>
<tr><td><b>1. Completeness</b></td><td>Are there gaps?</td><td>58 customers have no email. 1,239 deliveries have no delivery date.</td></tr>
<tr><td><b>2. Uniqueness</b></td><td>Is anything counted twice by mistake?</td><td>Is any order id or customer id repeated?</td></tr>
<tr><td><b>3. Timeline</b></td><td>Do the dates make sense in order?</td><td>An order dated before the customer signed up.</td></tr>
<tr><td><b>4. Agreement</b></td><td>Do different tables tell the same story?</td><td>Money on the order lines against money in payments.</td></tr>
<tr><td><b>5. Believable ranges</b></td><td>Is any value impossible?</td><td>A negative payment, a quantity of 0, a delivery that arrives before it left.</td></tr>
<tr><td><b>6. Labels</b></td><td>Does a label mean what its name says?</td><td>Are “Delayed” deliveries really slower? You will test this one at the end.</td></tr></table>
<div class="callout watch"><b>Repeated does not always mean wrong.</b> Some order and product pairs appear on more than one line of <code>order_items</code>. In Lesson 3.3 of the Python track you found these are real purchases, and the payments only add up when every line is kept. Always find out <i>why</i> something looks odd before you delete it.</div>
<div class="callout tip"><b>Trust belongs to the question, not to the table.</b> A flaw only matters if your question touches it. Three questions came in, so for each flaw you find, ask: “does this damage <i>this</i> answer?” Then write down what you found and what you decided. A flaw you saw and chose to live with is fine. A flaw you never looked for is a risk.</div>`
  },
  {
    type: `try`,
    title: `Checks 1, 2 and 5 in one go`,
    body: `<p>We ask all the basic questions at once: where are the gaps, are the ids repeated, and do the dates and day counts look sensible?</p>
<p><b>Reading the code, line by line</b></p><ol>
<li><code>for name, table in [("customers", customers), ...]:</code> A loop over four pairs, each a name and a table, so the same check runs on every table without copying code.</li>
<li><code>gaps = table.isna().sum()</code> <code>isna()</code> marks every empty cell True. <code>sum()</code> then counts the Trues in each column, because True counts as 1.</li>
<li><code>gaps = gaps[gaps &gt; 0]</code> Keep only the columns that have at least one gap, so the output is short.</li>
<li><code>{column: int(count) for column, count in gaps.items()}</code> Builds a small dictionary that pairs each column with its count. <code>int()</code> turns the count into a plain whole number for printing.</li>
<li><code>orders["order_id"].duplicated().sum()</code> <code>duplicated()</code> marks each value that already appeared earlier. Counting them gives 0 when every id is unique.</li>
<li><code>.min().date()</code> The earliest date. <code>.date()</code> drops the time of day, which we do not need.</li>
<li><code>trips["transit_days"].min()</code> The shortest and longest delivery, in days.</li></ol>
<p><b>Reading the result.</b> The data is in good shape for these checks. Only two gaps exist: 58 customers without an email and 1,239 deliveries without a delivery date (they are still on the road or failed, so no arrival day exists yet). Every order id and customer id is unique. Orders run from 1 January 2023 to 30 June 2026, and every delivery took between 1 and 10 days. Nothing negative, nothing absurd.</p>`,
    code: `for name, table in [("customers", customers), ("orders", orders), ("payments", payments), ("deliveries", deliveries)]:
    gaps = table.isna().sum()
    gaps = gaps[gaps > 0]
    print(name, "->", {column: int(count) for column, count in gaps.items()})

print()
print("Repeated ids:")
print("orders:", int(orders["order_id"].duplicated().sum()))
print("customers:", int(customers["customer_id"].duplicated().sum()))

print()
print("Date ranges:")
print("orders:", orders["order_date"].min().date(), "to", orders["order_date"].max().date())
print("transit days:", trips["transit_days"].min(), "to", trips["transit_days"].max())
`
  },
  {
    id: `st-8-1-ex1`,
    type: `exercise`,
    title: `Your turn: how many deliveries can tell us a transit time?`,
    body: `<p>Question 3 is about how long deliveries take. A delivery with no delivery date cannot tell us that. Count how many rows of <code>deliveries</code> <b>do</b> have a delivery date.</p>
<p>Your output should be <code>8261</code>.</p>
<p><b>Think before you type:</b> there are 9,500 deliveries and 1,239 have no delivery date. So the sample for Question 3 is smaller than the table. Remember this number, because it is the real sample size of the question.</p>
<p><b>Python connection:</b> <code>notna()</code> is the opposite of <code>isna()</code>. It marks cells that are <i>not</i> empty, and <code>sum()</code> counts them.</p>`,
    starter: `# deliveries is already loaded

# Write your code below
`,
    hints: [`Take the delivery_date column of deliveries, apply notna(), then sum().`, `print(deliveries["delivery_date"].notna().sum())
`],
    solution: `print(deliveries["delivery_date"].notna().sum())
`,
    ordered: true
  },
  {
    type: `explain`,
    title: `Check 3: the timeline, and the question “does it matter?”`,
    body: `<p>Now a check that finds something. Each order has an <code>order_date</code>, and each customer has a <code>signup_date</code>. A person cannot place an order before they exist as a customer. So how many orders are dated <b>earlier</b> than their customer's signup date?</p>
<p>The answer is not small. You are about to see that it is about half of all orders. What should you do with a flaw that big?</p>
<p>The answer is the habit from the last page: <b>ask which question it damages</b>.</p>
<ul><li>Cancellations by country: does it use signup dates? No.</li>
<li>Order value by payment method: signup dates? No.</li>
<li>Delayed against Delivered: signup dates? No.</li></ul>
<p>So for today's three questions the problem can be noted and set aside. But a different question, such as “how much do new customers spend in their first 90 days?”, would be badly damaged, because it would count orders from before the person was a customer. For that one you would stop and ask whoever owns the data what the signup date really records. Maybe it is the date an account was created in a newer system, not the date of the first purchase. We cannot know from the data alone, and saying so out loud is part of the job.</p>`
  },
  {
    type: `try`,
    title: `Count the orders dated before signup`,
    body: `<p><b>Reading the code, line by line</b></p><ol>
<li><code>order_book["before_signup"] = order_book["order_date"] &lt; order_book["signup_date"]</code> Compares two date columns row by row. The new column is True when the order date is earlier than the signup date.</li>
<li><code>order_book["before_signup"].sum()</code> Counts the Trues.</li>
<li><code>order_book["before_signup"].mean() * 100</code> The average of True and False values is the share of Trues. Times 100 makes it a percentage.</li>
<li><code>order_book.groupby("country")["before_signup"].mean()</code> The same share, worked out separately for each country, so we can see whether one country is to blame.</li></ol>
<p><b>Reading the result.</b> 5,037 orders, which is 50.4% of all orders. The share is close to half in every country (between 48.5% and 51.8%), so this is not one bad import from one market. It looks built into the whole system. Good to know, and good to report.</p>`,
    code: `order_book["before_signup"] = order_book["order_date"] < order_book["signup_date"]

print("Orders dated before the customer signed up:", order_book["before_signup"].sum())
print("Share of all orders:", round(order_book["before_signup"].mean() * 100, 1), "%")
print()
print("Share by country (%):")
print((order_book.groupby("country")["before_signup"].mean() * 100).round(1))
`
  },
  {
    id: `st-8-1-c1`,
    type: `check`,
    title: `Which of these questions would be damaged by orders dated before the customer signed up?`,
    body: `<p>Remember: a flaw only matters if the question touches it.</p>`,
    options: [`“Do cancellations differ between countries?”`, `“Do card and mobile money customers spend different amounts?”`, `“How many orders does a new customer place in their first 90 days?”`, `“Are Delayed deliveries slower than Delivered ones?”`],
    answer: 2,
    why: [`This question uses the order status and the customer’s country. It never looks at signup dates, so the flaw does not touch it.`, `This one compares payment amounts across two methods. Signup dates play no part.`, `Correct. “First 90 days after signup” depends completely on the signup date. With half the orders dated before it, the answer would be built on dates that cannot be right.`, `This one compares delivery days between two statuses. Signup dates are not involved.`]
  },
  {
    type: `explain`,
    title: `Checks 4 and 5: tables must agree, numbers must be believable`,
    body: `<p><b>Agreement.</b> Money lives in two places in TradeFlow's data: on the order lines (quantity times unit price) and in the payments table. If both are honest, adding up each one should give the same total. If they differ, one table is missing something and every revenue question is shaky.</p>
<p>A second agreement check compares an order's <i>status</i> with its payment's status. A Cancelled order with a payment marked Paid looks strange. It could be real (the customer paid, then cancelled, and the refund has not been processed) or it could be a recording mistake. Either way, you need to know how many there are.</p>
<p><b>Believable ranges.</b> Look at the smallest and the biggest value of every number column. A zero or negative payment, or a quantity of 500 for a phone, would stand out immediately.</p>`
  },
  {
    type: `try`,
    title: `Does the money add up?`,
    body: `<p><b>Reading the code, line by line</b></p><ol>
<li><code>(order_items["quantity"] * order_items["unit_price"]).sum()</code> Multiplies quantity by unit price on every line, then adds up all 25,000 results.</li>
<li><code>payments["amount"].sum()</code> Adds up all 10,000 payment amounts.</li>
<li><code>round(lines_total - paid_total, 2)</code> The gap between the two totals, rounded to cents. Rounding avoids showing tiny leftovers from decimal arithmetic.</li>
<li><code>.min()</code> and <code>.max()</code> on quantity and amount give the lowest and highest value of each, our range check.</li></ol>
<p><b>Reading the result.</b> Both totals are 1,581,981,450.50, and the difference is 0.0. To the cent, the two tables agree. Quantities run from 1 to 5, and payments from 1,295.04 to 1,071,796.61, with nothing at zero or below. These tables pass the agreement and range checks.</p>`,
    code: `lines_total = (order_items["quantity"] * order_items["unit_price"]).sum()
paid_total = payments["amount"].sum()

print("Order lines total:", round(lines_total, 2))
print("Payments total:   ", round(paid_total, 2))
print("Difference:       ", round(lines_total - paid_total, 2))

print()
print("Quantity range:", order_items["quantity"].min(), "to", order_items["quantity"].max())
print("Payment range:", round(payments["amount"].min(), 2), "to", round(payments["amount"].max(), 2))
`
  },
  {
    id: `st-8-1-ex2`,
    type: `exercise`,
    title: `Your turn: how many Cancelled orders have a payment marked Paid?`,
    body: `<p>Join <code>orders</code> to <code>payments</code> on <code>order_id</code>, then count the orders whose <code>order_status</code> is <code>"Cancelled"</code> <b>and</b> whose <code>payment_status</code> is <code>"Paid"</code>. Print the count.</p>
<p>Your output should be <code>460</code>.</p>
<p><b>Think before you type:</b> this is a table disagreeing with itself. Since the cancellations question uses order status, you would mention these 460 orders in your report as something you checked and could not resolve from the data alone.</p>
<p><b>Python connection:</b> <code>(a) &amp; (b)</code> keeps rows where both conditions are True. Each condition needs its own brackets. <code>validate="one_to_one"</code> makes pandas stop with an error if the join would repeat rows, which is a free safety check.</p>`,
    starter: `# orders and payments are already loaded

# Write your code below
`,
    hints: [`First: check = orders.merge(payments, on="order_id", validate="one_to_one"). Then build the two conditions joined by &, and sum() the result.`, `check = orders.merge(payments, on="order_id", validate="one_to_one")
print(((check["order_status"] == "Cancelled") & (check["payment_status"] == "Paid")).sum())
`],
    solution: `check = orders.merge(payments, on="order_id", validate="one_to_one")
print(((check["order_status"] == "Cancelled") & (check["payment_status"] == "Paid")).sum())
`,
    ordered: true
  },
  {
    type: `explain`,
    title: `Gate 2: pick the method by asking three questions`,
    body: `<p>The data passed its checks, with two notes written down (half the orders predate signup; 460 Cancelled orders carry a Paid payment). Now Gate 2. Ask yourself three plain questions:</p>
<ol><li><b>What do I want to know?</b> Is a group different from another? Are two numbers linked? Did something change over time? How big is it?</li>
<li><b>What kind of outcome am I looking at?</b> A <i>category</i> (cancelled or not, a country) or a <i>measurement</i> (a payment amount, a number of days)?</li>
<li><b>How many groups, how much data, and what shape?</b> Two groups or five? Thousands of rows or forty? A smooth bell or a long tail with a few huge values?</li></ol>
<p>The answers point to a method you already know:</p>
<table class="mini"><tr><th>The question</th><th>The outcome is</th><th>Method</th><th>Learned in</th></tr>
<tr><td>Is a rate different between groups?</td><td>yes/no counts per group</td><td>Chi-square test</td><td>5.3</td></tr>
<tr><td>Is an average different between two groups?</td><td>a measurement</td><td>Welch t-test</td><td>5.2</td></tr>
<tr><td>Same, but few rows or a very skewed outcome</td><td>a measurement</td><td>Shuffling (permutation) test</td><td>5.1</td></tr>
<tr><td>Are two measurements linked?</td><td>two measurements</td><td>Correlation, then regression</td><td>6.1, 6.2</td></tr>
<tr><td>How big is the difference, and how sure am I?</td><td>any</td><td>Confidence interval</td><td>4.3</td></tr>
<tr><td>Did a change <i>cause</i> the effect?</td><td>outcome in each arm</td><td>A randomised A/B test</td><td>Module 7</td></tr>
<tr><td>I am running many tests at once</td><td>any</td><td>Correct for multiple testing</td><td>5.4</td></tr></table>
<div class="callout tip"><b>Size changes the advice.</b> A t-test compares averages, and averages of large samples behave nicely even when the raw data is lopsided (the Central Limit Theorem, Lesson 4.2). With thousands of rows per group you can trust it. With forty rows and a long tail, a few huge values can drag the average, so a shuffling test is the safer choice.</div>`
  },
  {
    type: `try`,
    title: `Look at the shape before choosing`,
    body: `<p>Question 2 compares order values. Before picking a method, we look at how those values are spread.</p>
<p><b>Reading the code, line by line</b></p><ol>
<li><code>amounts = order_book["amount"]</code> A short name for the column we are studying.</li>
<li><code>amounts.mean()</code> and <code>amounts.median()</code> The average and the middle value. When the average sits well above the middle, a long tail of big values is pulling it up.</li>
<li><code>stats.skew(amounts)</code> One number for lopsidedness (Lesson 1.3). Zero means balanced; a positive number means a tail to the right.</li>
<li><code>value_counts()</code> How many orders each payment method has, which tells us how much data each group will bring.</li>
<li><code>fig, ax = plt.subplots(...)</code> and <code>ax.hist(...)</code> draw the histogram, a picture of how the values spread.</li></ol>
<p><b>Reading the result.</b> The mean order value is 158,198 and the median is 127,828, with a skew of 1.39: a long tail of big orders. That is a lopsided outcome. But each payment method has around 2,500 orders, which is plenty. By the Central Limit Theorem the <i>averages</i> of groups that big behave well, so a Welch t-test is a sound choice for Question 2.</p>`,
    code: `amounts = order_book["amount"]

print("Mean order value:", round(amounts.mean()))
print("Median order value:", round(amounts.median()))
print("Skew:", round(stats.skew(amounts), 2))
print()
print(order_book["payment_method"].value_counts())

fig, ax = plt.subplots(figsize=(9, 4))
ax.hist(amounts / 1000, bins=40, edgecolor="#0f2744")
ax.axvline(amounts.mean() / 1000, color="#f5b301", linestyle="--", label="Average")
ax.axvline(amounts.median() / 1000, color="#0f2744", linestyle="-", label="Middle value")
ax.legend()
ax.set_title("Order values: a long tail to the right")
ax.set_xlabel("Order value (thousands)")
ax.set_ylabel("Number of orders")
plt.tight_layout()
`
  },
  {
    id: `st-8-1-c2`,
    type: `check`,
    title: `Is the share of customers who pay by Mobile Money different in Kenya and in Ghana? Which method fits?`,
    body: `<p>Use the three questions: what do I want to know, what is the outcome, how much data?</p>`,
    options: [`A Welch t-test on the order amounts`, `A chi-square test on counts of Mobile Money against other methods in each country`, `A correlation between country and amount`, `No test: just compare the two percentages by eye`],
    answer: 1,
    why: [`The outcome here is not an amount. It is a category (Mobile Money or not), so comparing average amounts answers a different question.`, `Correct. The outcome is a category in two groups, so a table of counts and a chi-square test (Lesson 5.3) fit. It tells us whether the gap in shares is bigger than chance would produce.`, `Correlation links two measurements. Country is a category, and the question is about a share, not about amount.`, `Two percentages will almost always differ a little. The test tells you whether the gap is bigger than the luck of the draw.`]
  },
  {
    type: `explain`,
    title: `Question 1: do cancellations differ by country?`,
    body: `<p>The three questions give a clear route. We want to know whether a <i>rate</i> differs between groups. The outcome is a category (cancelled or not). There are five groups with about 380 to 440 customers each and thousands of orders. That points to the <b>chi-square test</b> from Lesson 5.3.</p>
<p>The chi-square test starts from a table of counts: countries down the side, cancelled or not across the top. It asks: “if country had nothing to do with cancelling, what counts would we expect in each box?” Then it measures how far the real counts are from those expectations. A big distance gives a small p-value.</p>`
  },
  {
    type: `try`,
    title: `Chi-square: cancelled or not, by country`,
    body: `<p><b>Reading the code, line by line</b></p><ol>
<li><code>pd.crosstab(order_book["country"], order_book["cancelled"])</code> Builds the table of counts. Rows are countries, columns are 0 (not cancelled) and 1 (cancelled).</li>
<li><code>stats.chi2_contingency(table)</code> Runs the chi-square test on that table. It hands back four things: the chi-square number, the p-value, the degrees of freedom, and the table of expected counts.</li>
<li><code>chi2, p, dof, expected = ...</code> Catches those four things in four names.</li>
<li><code>dof</code> The degrees of freedom: (5 countries minus 1) times (2 outcomes minus 1) = 4. Think of it as how many cells of the table are free to vary once the totals are fixed.</li></ol>
<p><b>Reading the result.</b> The cancellation rates run from 4.8% in Rwanda to 6.0% in South Africa. That looks like a gap, but the chi-square statistic is 2.87 and the p-value is <b>0.5804</b>. Gaps this size appear about 58 times out of 100 by chance alone, so there is no evidence that cancellations differ by country.</p>`,
    code: `table = pd.crosstab(order_book["country"], order_book["cancelled"])
print(table)
print()

chi2, p, dof, expected = stats.chi2_contingency(table)
print("chi-square:", round(chi2, 2), "| degrees of freedom:", dof, "| p-value:", round(p, 4))
`
  },
  {
    type: `explain`,
    title: `Question 2: card against mobile money`,
    body: `<p>The Finance Director's second question compares <b>average order value</b> between two payment methods. The outcome is a measurement, there are two groups, and each has about 2,500 orders. From the method table, that is a <b>Welch t-test</b> (Lesson 5.2). “Welch” means it does not assume the two groups are equally spread, which is the safe default.</p>
<p>Card orders average 158,192 and mobile money orders average 159,142, so card is lower by 951. Is that a real difference, or is it the kind of gap luck produces?</p>
<p><b>The code you need:</b> <code>stats.ttest_ind(group_a, group_b, equal_var=False)</code>. The <code>equal_var=False</code> is what makes it the Welch version. The result has a <code>.pvalue</code>.</p>`
  },
  {
    id: `st-8-1-ex3`,
    type: `exercise`,
    title: `Your turn: card against mobile money`,
    body: `<p>Pick out the amounts of <b>Card</b> orders and of <b>Mobile Money</b> orders from <code>order_book</code>. Run the Welch t-test and print the p-value rounded to 4 decimals.</p>
<p>Your output should be <code>0.7724</code>.</p>
<p><b>Think before you type:</b> a p-value of 0.77 means a gap like this is very ordinary when the two groups really spend the same. What does that let you say? It lets you say <i>“no evidence of a difference”</i>. It does not let you say <i>“proven identical”</i>. You will use that wording in a few minutes.</p>
<p><b>Python connection:</b> <code>order_book.loc[condition, "amount"]</code> picks the amounts of the rows where the condition is True.</p>`,
    starter: `# order_book and stats are already loaded

# Write your code below
`,
    hints: [`card = order_book.loc[order_book["payment_method"] == "Card", "amount"]. Make a second group for "Mobile Money", then use stats.ttest_ind(..., equal_var=False).`, `card = order_book.loc[order_book["payment_method"] == "Card", "amount"]
mobile = order_book.loc[order_book["payment_method"] == "Mobile Money", "amount"]
result = stats.ttest_ind(card, mobile, equal_var=False)
print(round(result.pvalue, 4))
`],
    solution: `card = order_book.loc[order_book["payment_method"] == "Card", "amount"]
mobile = order_book.loc[order_book["payment_method"] == "Mobile Money", "amount"]
result = stats.ttest_ind(card, mobile, equal_var=False)
print(round(result.pvalue, 4))
`,
    ordered: true
  },
  {
    type: `explain`,
    title: `Question 3: is “Delayed” really slower?`,
    body: `<p>This is check 6, the label check, and it is the most interesting question of the three. Everyone assumes “Delayed” means the delivery took longer. But a label is only somebody's decision to type a word. The data has the real arrival and dispatch dates, so we can test the label against reality.</p>
<p>The method follows the same route: a measurement (transit days), two groups (Delayed and Delivered), thousands of rows in one group and hundreds in the other. A Welch t-test fits again. Notice the sample size: these come from <code>trips</code>, the 8,261 deliveries with a delivery date. Failed and In Transit deliveries are not in it, because they have no arrival date.</p>`
  },
  {
    type: `try`,
    title: `Do Delayed deliveries take longer?`,
    body: `<p><b>Reading the code, line by line</b></p><ol>
<li><code>trips.groupby("delivery_status")["transit_days"].agg(["count", "mean", "std"])</code> For each status, how many deliveries, the average transit days, and the spread (standard deviation).</li>
<li><code>.round(2)</code> Two decimals, so the table is easy to read.</li>
<li><code>delayed = trips.loc[... == "Delayed", "transit_days"]</code> The transit days of the Delayed deliveries only. <code>delivered</code> is the same for Delivered.</li>
<li><code>stats.ttest_ind(delayed, delivered, equal_var=False)</code> The Welch t-test comparing the two averages.</li></ol>
<p><b>Reading the result.</b> 655 Delayed deliveries average 5.51 days and 7,606 Delivered ones also average 5.51 days. The p-value is <b>0.9596</b>: no difference at all. The label “Delayed” does <b>not</b> mean “slower”. It must mean something else, such as late against a promised date. For you as an analyst the lesson is sharp: never assume a label's meaning. Test it, or ask the person who owns the data.</p>`,
    code: `by_status = trips.groupby("delivery_status")["transit_days"].agg(["count", "mean", "std"]).round(2)
print(by_status)
print()

delayed = trips.loc[trips["delivery_status"] == "Delayed", "transit_days"]
delivered = trips.loc[trips["delivery_status"] == "Delivered", "transit_days"]

result = stats.ttest_ind(delayed, delivered, equal_var=False)
print("p-value:", round(result.pvalue, 4))
`
  },
  {
    id: `st-8-1-ex4`,
    type: `exercise`,
    title: `Your turn: Delayed, but not slow`,
    body: `<p>Count how many <b>Delayed</b> deliveries in <code>trips</code> took <b>5 days or fewer</b>. Print the count.</p>
<p>Your output should be <code>322</code>.</p>
<p><b>Think before you type:</b> that is roughly half of the Delayed deliveries (322 of 655). Half of the deliveries called “Delayed” were as quick as the average Delivered one. Seeing the count makes the t-test result concrete.</p>
<p><b>Python connection:</b> a comparison such as <code>trips["transit_days"] &lt;= 5</code> gives True or False for every row. Combine it with the status condition using <code>&amp;</code>, then <code>sum()</code> counts the Trues.</p>`,
    starter: `# trips is already loaded

# Write your code below
`,
    hints: [`You need two conditions joined with &: delivery_status equals "Delayed" and transit_days is at most 5. Wrap each in brackets, then sum().`, `print(((trips["delivery_status"] == "Delayed") & (trips["transit_days"] <= 5)).sum())
`],
    solution: `print(((trips["delivery_status"] == "Delayed") & (trips["transit_days"] <= 5)).sum())
`,
    ordered: true
  },
  {
    id: `st-8-1-c3`,
    type: `check`,
    title: `You report: “the p-value for card against mobile money is 0.77, so customers spend exactly the same either way.” What is the better wording?`,
    body: `<p>Think about what a high p-value does and does not prove.</p>`,
    options: [`“Customers spend exactly the same.” The p-value proves it.`, `“We found no evidence that average spend differs between card and mobile money, and the data cannot rule out a small difference.”`, `“The test failed, so the result is useless.”`, `“Card customers spend less, because the card average is lower.”`],
    answer: 1,
    why: [`A high p-value does not prove two things are identical. It only says the gap we saw is ordinary under “no real difference”. Small real differences could still hide in the data.`, `Correct. This wording says what the test found, and it leaves room for a small difference we cannot see. An interval around the gap makes it even better, which you do next.`, `A test that finds nothing has not failed. “No evidence of a difference” is a real, useful answer, and the Finance Director can act on it.`, `The card average is lower by 951, but the test says gaps like that are everyday luck. Reporting it as a real effect would be a mistake.`]
  },
  {
    type: `explain`,
    title: `Say how big it could be: the interval`,
    body: `<p>“No significant difference” is only half the story. The other half answers: <b>how big could a real difference still be?</b> A 95% confidence interval (Lesson 4.3) gives the range of gaps the data cannot rule out.</p>
<p>For the difference between two averages the recipe is:</p>
<ul><li><b>difference</b> = average of group A minus average of group B</li>
<li><b>standard error</b> = square root of (variance A ÷ size A + variance B ÷ size B). It measures how much that difference would wobble from sample to sample.</li>
<li><b>95% interval</b> = difference − 1.96 × standard error, up to difference + 1.96 × standard error</li></ul>
<p>For Question 2 this works out to a card-minus-mobile gap of −951, with a 95% interval from about −7,393 to +5,492. In plain words: even after seeing the data, card customers could be spending about 7,400 less, or about 5,500 more, per order. Those are small numbers next to an average order of 158,000, and the interval includes zero. That is a far better sentence for a decision maker than “p = 0.77”.</p>`
  },
  {
    id: `st-8-1-ex5`,
    type: `exercise`,
    title: `Your turn: how different could Delayed and Delivered be?`,
    body: `<p>Work out, for Delayed minus Delivered transit days: the <b>difference</b> in averages, and the <b>lower and upper end of the 95% interval</b>. Print the three numbers, each rounded to 2 decimals, separated by spaces, in this order: difference, lower, upper.</p>
<p>Your output should be <code>-0.01 -0.24 0.22</code>.</p>
<p><b>Think before you type:</b> the interval runs from about a quarter of a day faster to a quarter of a day slower. So not only is there no evidence of a gap, the data rules out any gap bigger than about 6 hours. That is a strong, useful finding: the Delayed label tells you nothing about transit time.</p>
<p><b>Python connection:</b> <code>.mean()</code> is the average, <code>.var()</code> the variance, <code>len()</code> the group size, and <code>np.sqrt()</code> the square root. In <code>print(a, b, c)</code> the three values are separated by a space automatically.</p>`,
    starter: `# trips, np and stats are already loaded

# Write your code below
`,
    hints: [`Start with delayed = trips.loc[...] and delivered = trips.loc[...]. Then difference = delayed.mean() - delivered.mean(), and se = np.sqrt(delayed.var() / len(delayed) + delivered.var() / len(delivered)).`, `delayed = trips.loc[trips["delivery_status"] == "Delayed", "transit_days"]
delivered = trips.loc[trips["delivery_status"] == "Delivered", "transit_days"]
difference = delayed.mean() - delivered.mean()
se = np.sqrt(delayed.var() / len(delayed) + delivered.var() / len(delivered))
print(round(difference, 2), round(difference - 1.96 * se, 2), round(difference + 1.96 * se, 2))
`],
    solution: `delayed = trips.loc[trips["delivery_status"] == "Delayed", "transit_days"]
delivered = trips.loc[trips["delivery_status"] == "Delivered", "transit_days"]
difference = delayed.mean() - delivered.mean()
se = np.sqrt(delayed.var() / len(delayed) + delivered.var() / len(delivered))
print(round(difference, 2), round(difference - 1.96 * se, 2), round(difference + 1.96 * se, 2))
`,
    ordered: true
  },
  {
    id: `st-8-1-c4`,
    type: `check`,
    title: `You must compare average spend between two groups of 40 orders each, and the amounts have a few enormous values. Which method is the safest?`,
    body: `<p>Think about the third question: how much data, and what shape?</p>`,
    options: [`A Welch t-test, because t-tests always work`, `A shuffling (permutation) test, because with so few rows a few huge values could drag the averages around`, `A chi-square test on the amounts`, `No method: 40 rows is too few to learn anything`],
    answer: 1,
    why: [`With 40 rows and a long tail, the Central Limit Theorem has not had room to smooth the averages. A t-test can be misled by the extreme values.`, `Correct. A shuffling test makes no assumption about the shape. It asks directly how often random relabelling produces a gap as big as the one you saw, so it stays honest with small, lopsided samples.`, `Chi-square works on counts of categories. Amounts are measurements, so it does not fit.`, `Small samples can still teach you something, but they give wide intervals. Choose a method that stays honest, then report that the interval is wide.`]
  },
  {
    type: `explain`,
    title: `Write it down, and what to take away`,
    body: `<p>A good analyst leaves a trail. After the two gates, the whole thing fits in a small log the Finance Director can read in one minute. Here is the one for today's email:</p>
<table class="mini"><tr><th>Question</th><th>Data checks</th><th>Method</th><th>Result in plain words</th></tr>
<tr><td>Do cancellations differ by country?</td><td>No gaps. Orders before signup do not affect it.</td><td>Chi-square, 5 countries</td><td>Rates run from 4.8% to 6.0%, p = 0.58. No evidence of a difference.</td></tr>
<tr><td>Card against mobile money spend?</td><td>Payments agree with order lines. 460 Cancelled orders carry a Paid payment, noted.</td><td>Welch t-test + interval</td><td>Gap of −951 per order, interval −7,393 to +5,492, p = 0.77. No evidence of a difference.</td></tr>
<tr><td>Is Delayed really slower?</td><td>Sample is the 8,261 deliveries with a delivery date.</td><td>Welch t-test + interval</td><td>Both average 5.51 days, interval −0.24 to +0.22 days. The label does not mean slower.</td></tr></table>
<ul><li><b>Gate 1</b>: run the six trust checks, and for every flaw ask “does it damage this question?”</li>
<li><b>Gate 2</b>: ask what you want to know, what kind of outcome you have, and how much data and what shape. Then pick from the method table.</li>
<li>Test the <b>labels</b> that everyone assumes. “Delayed” did not mean slower.</li>
<li>A non-significant result is an answer. Say “no evidence of a difference”, and show how big a difference could still hide, using the interval.</li></ul>
<p><b>Interview questions to practise</b></p>
<ol><li><i>“You are handed a dataset and a question. What do you do before running any test?”</i> Model answer: “I check the data for gaps, repeats, impossible dates and values, and whether tables agree, and I decide for each flaw whether it affects this question. Then I choose a method based on what I want to know, the type of outcome and the sample size.”</li>
<li><i>“Your result is not significant. How do you report it?”</i> Model answer: “I say there is no evidence of a difference, not that the groups are the same, and I give the confidence interval so the reader sees how large a difference the data still allows.”</li>
<li><i>“How do you choose between a t-test and a permutation test?”</i> Model answer: “With a large sample, the t-test is reliable even for skewed data. With a small or heavily skewed sample, I use a permutation test because it makes no assumption about shape.”</li></ol>
<p>Next, in <b>Lesson 8.2</b>, you take a full case study from the first email to the recommendation: <b>cancellations in 2026</b>. You will use everything from this lesson: the gates, the method choice, and the plain-language write-up.</p>`
  }
  ]
});
