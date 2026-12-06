LESSONS.push({
  id: 'st-8-3',
  track: 'statistics',
  lang: 'python',
  packages: ["pandas", "numpy", "scipy", "matplotlib"],
  loopGuard: true,
  files: ["customers", "orders", "payments"],
  setup: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from scipy import stats

customers = pd.read_csv("customers.csv")
orders = pd.read_csv("orders.csv")
payments = pd.read_csv("payments.csv")

orders["order_date"] = pd.to_datetime(orders["order_date"], errors="coerce")

# One row per order with the amount paid, and the year the order was placed.
sales = orders.merge(payments[["order_id", "amount"]], on="order_id", validate="one_to_one")
sales["year"] = sales["order_date"].dt.year

# spend: one row for EVERY customer (including those who bought nothing in a year),
# with the total amount of their orders in 2023, 2024 and 2025.
spend = (
    sales[sales["year"] <= 2025]
    .pivot_table(index="customer_id", columns="year", values="amount", aggfunc="sum")
    .reindex(customers["customer_id"])
    .fillna(0)
)
spend.columns = ["spend_2023", "spend_2024", "spend_2025"]

# Groups decided from 2024 only: the 400 biggest spenders, and everyone who spent nothing.
spend["group_2024"] = "Everyone else"
spend.loc[spend["spend_2024"] == 0, "group_2024"] = "Spent nothing"
spend.loc[spend["spend_2024"].nlargest(400).index, "group_2024"] = "Top 400"
`,
  preloaded: ["spend", "sales", "customers", "orders", "payments", "stats", "np", "pd", "plt"],
  title: `8.3 Case study: when your best customers “fall” and your worst “recover”`,
  tables: [],
  intro: `This is the second case study, and it is about one of the most misunderstood ideas in all of data work: <b>regression to the mean</b>. It has fooled managers, doctors, coaches and governments. Once you can see it, you will spot it everywhere.<br><br>The table <code>spend</code> is ready. It has <b>one row for every one of TradeFlow's 2,000 customers</b>, with the total amount their orders came to in 2023, 2024 and 2025 (<code>spend_2023</code>, <code>spend_2024</code>, <code>spend_2025</code>). A customer who bought nothing in a year has a 0, not a missing row. The column <code>group_2024</code> labels each customer using <b>2024 only</b>: <code>"Top 400"</code> (the 400 biggest spenders), <code>"Spent nothing"</code> (466 customers with zero) or <code>"Everyone else"</code>. The order-level table <code>sales</code> is loaded too.`,
  steps: [
  {
    type: `explain`,
    title: `The email that sounds like an emergency`,
    body: `<p>The Sales Director of TradeFlow writes to you, and she is worried:</p>
<div class="callout analogy"><i>“Our 400 best customers of 2024 spent an average of 588,602 each. In 2025 the same 400 spent only 213,406. That is a fall of 64%. Something is badly wrong with our best accounts. On the other side, 466 customers who spent nothing in 2024 came back and spent 232,111 each in 2025. Somebody must be doing something right with them. Tell me what is happening and where I should put my team.”</i></div>
<p>Two claims, two alarms. Before any test, pass the two gates from Lesson 8.1.</p>
<p><b>Gate 1, the data.</b> Two decisions matter here. First, <b>spend</b> means the total amount of the orders a customer placed in that year (taken from the payments table). Second, every one of the 2,000 customers is in the table, <b>including those who bought nothing in a year</b>. That is deliberate. If you only kept customers who ordered in both years, you would throw away exactly the customers who “came back”, and you could never see the second alarm at all.</p>
<p><b>Gate 2, the method.</b> The question is whether a change from one year to the next is real. And one rule from Lesson 8.2 applies again: the groups were chosen using <b>2024 only</b>. Nothing from 2025 was used to pick them. Remember this, because it is exactly what makes the next result so surprising.</p>`
  },
  {
    type: `try`,
    title: `The two alarms, in one table and one chart`,
    body: `<p><b>Reading the code, line by line</b></p><ol>
<li><code>spend.groupby("group_2024")[["spend_2024", "spend_2025"]].mean().round(0)</code> For each group: the average spend in 2024 and in 2025, rounded to whole numbers.</li>
<li><code>by_group["customers"] = spend.groupby("group_2024").size()</code> Adds a column with how many customers are in each group.</li>
<li><code>by_group.loc[["Top 400", "Everyone else", "Spent nothing"]]</code> Puts the rows in the order we want to read them.</li>
<li><code>change = (... / ... - 1) * 100</code> The percentage change of the top group from 2024 to 2025: the new average divided by the old, minus 1, times 100.</li>
<li><code>(top["spend_2025"] == 0).sum()</code> Counts how many of the top 400 spent exactly nothing in 2025.</li>
<li><code>x = np.arange(len(by_group))</code> and <code>ax.bar(x - 0.2, ...)</code> and <code>ax.bar(x + 0.2, ...)</code> Place two bars side by side for each group, one a little left (2024) and one a little right (2025).</li>
<li><code>ax.set_xticks(x)</code> and <code>ax.set_xticklabels(by_group.index)</code> Put the group names under the bars.</li></ol>
<p><b>Reading the result.</b> The picture shows the Sales Director's fear: the top group's gold bar is far below its dark bar. The “spent nothing” group has no dark bar at all, and a big gold one. But look at the third group, “Everyone else”: 186,839 in 2024 and 234,042 in 2025. Notice that <b>all three groups end up at about the same height in 2025</b>, around 213,000 to 234,000. And of the top 400, 99 spent nothing in 2025.</p>`,
    code: `by_group = spend.groupby("group_2024")[["spend_2024", "spend_2025"]].mean().round(0)
by_group["customers"] = spend.groupby("group_2024").size()
by_group = by_group.loc[["Top 400", "Everyone else", "Spent nothing"]]
print(by_group)

top = spend[spend["group_2024"] == "Top 400"]
change = (top["spend_2025"].mean() / top["spend_2024"].mean() - 1) * 100
print()
print("Top 400: change from 2024 to 2025 =", round(change, 1), "%")
print("Top 400 who spent nothing in 2025:", int((top["spend_2025"] == 0).sum()), "of", len(top))

fig, ax = plt.subplots(figsize=(9, 4))
x = np.arange(len(by_group))
ax.bar(x - 0.2, by_group["spend_2024"] / 1000, width=0.4, label="2024", color="#0f2744")
ax.bar(x + 0.2, by_group["spend_2025"] / 1000, width=0.4, label="2025", color="#f5b301")
ax.set_xticks(x)
ax.set_xticklabels(by_group.index)
ax.legend()
ax.set_title("Average spend per customer, by 2024 group")
ax.set_ylabel("Spend (thousands)")
plt.tight_layout()
`
  },
  {
    id: `st-8-3-ex1`,
    type: `exercise`,
    title: `Your turn: the top 400, before and after`,
    body: `<p>Select the customers in <code>spend</code> whose <code>group_2024</code> is <code>"Top 400"</code>. Print their <b>average 2024 spend and average 2025 spend</b>, each rounded to a whole number, 2024 first, separated by a space.</p>
<p>Your output should be <code>588602 213406</code>.</p>
<p><b>Think before you type:</b> these are the same 400 people in both numbers. Nobody joined or left the group between the two averages. The fall happened inside one fixed group.</p>
<p><b>Python connection:</b> <code>spend[spend["group_2024"] == "Top 400"]</code> keeps only the rows of that group. After that, <code>["spend_2024"].mean()</code> works on the smaller table.</p>`,
    starter: `# spend is already loaded

# Write your code below
`,
    hints: [`Make top = spend[spend["group_2024"] == "Top 400"], then take the mean of its spend_2024 and spend_2025 columns, rounded.`, `top = spend[spend["group_2024"] == "Top 400"]
print(round(top["spend_2024"].mean()), round(top["spend_2025"].mean()))
`],
    solution: `top = spend[spend["group_2024"] == "Top 400"]
print(round(top["spend_2024"].mean()), round(top["spend_2025"].mean()))
`,
    ordered: true
  },
  {
    type: `explain`,
    title: `Three suspects: broken, real, or just numbers being numbers?`,
    body: `<p>When a group falls, three explanations compete:</p>
<ol><li><b>Something broke.</b> Service got worse, a competitor arrived, a product vanished.</li>
<li><b>It is real behaviour.</b> These customers were always going to buy less this year.</li>
<li><b>Regression to the mean.</b> The group was <i>picked because it was extreme</i>, and extreme groups drift back towards normal on their own.</li></ol>
<p>The third one needs a plain explanation, because almost nobody has met it. Think of an exam.</p>
<div class="callout analogy"><b>The exam.</b> A class sits two tests. Take the 10 students with the highest marks in test 1. In test 2, those same 10 will, on average, score a bit lower. Nobody got lazy. A top mark in test 1 was a mix of real ability and a good day: the right questions came up, a lucky guess, a well-slept night. The ability stays, but the good day does not repeat. Pick the best by one test, and you have picked <i>ability plus luck</i>. Next time, the luck is a fresh draw.</div>
<p>Customer spend works the same way. What a customer spends in a year is a mix of a <b>lasting part</b> (their habit, their business size) and a <b>luck part</b> (did a big order happen to land this year or next?). Choosing the 400 biggest spenders of 2024 picks customers with a lot of both. In 2025 the lasting part comes along, but the luck part is reshuffled.</p>
<p>The more the lasting part matters, the less the group falls back. The way to measure how much of last year carries into this year is the <b>correlation</b> (Lesson 6.1) between the two years. If it is close to 1, customers keep their rank. If it is close to 0, last year tells you nothing about this year. Let us measure it.</p>`
  },
  {
    type: `try`,
    title: `How much of last year carries into this year?`,
    body: `<p><b>Reading the code, line by line</b></p><ol>
<li><code>spend["spend_2024"].corr(spend["spend_2025"])</code> The correlation between each customer's 2024 spend and 2025 spend. It runs from −1 to +1, where 0 means no straight-line link.</li>
<li><code>stats.pearsonr(x, y)</code> The same correlation, together with a p-value for the question “could a correlation this size appear by luck if there were no link?”. <code>.pvalue</code> picks out that p-value.</li>
<li><code>ax.scatter(..., s=8, alpha=0.4)</code> Draws one small, see-through dot per customer. <code>s=8</code> is the dot size, and <code>alpha=0.4</code> makes overlapping dots look darker, so crowded areas stand out.</li>
<li><code>np.polyfit(x, y, 1)</code> Fits the best straight line through the dots (Lesson 6.2) and returns its slope and intercept.</li>
<li><code>ax.plot(xs, intercept + slope * xs, ...)</code> Draws that line from the left edge to the right edge of the dots.</li></ol>
<p><b>Reading the result.</b> The correlation is <b>−0.041</b> with a p-value of 0.0677: no evidence of any link at all. The dots form a shapeless cloud and the line is almost flat. In plain words: <b>how much a TradeFlow customer spent in 2024 tells you almost nothing about how much they will spend in 2025.</b> That is a big claim about the business. It also means the “fall” of the top group is exactly what we should expect. When last year predicts nothing, any group picked for being extreme falls back all the way to the average.</p>`,
    code: `r = spend["spend_2024"].corr(spend["spend_2025"])
result = stats.pearsonr(spend["spend_2024"], spend["spend_2025"])
print("Correlation between 2024 spend and 2025 spend:", round(r, 3))
print("p-value:", round(result.pvalue, 4))

fig, ax = plt.subplots(figsize=(9, 5))
ax.scatter(spend["spend_2024"] / 1000, spend["spend_2025"] / 1000, s=8, alpha=0.4, color="#0f2744")

slope, intercept = np.polyfit(spend["spend_2024"] / 1000, spend["spend_2025"] / 1000, 1)
xs = np.array([0, spend["spend_2024"].max() / 1000])
ax.plot(xs, intercept + slope * xs, color="#f5b301", linewidth=3, label="Best straight line")

ax.legend()
ax.set_title("Each dot is one customer")
ax.set_xlabel("Spend in 2024 (thousands)")
ax.set_ylabel("Spend in 2025 (thousands)")
plt.tight_layout()
`
  },
  {
    id: `st-8-3-ex2`,
    type: `exercise`,
    title: `Your turn: the correlation`,
    body: `<p>Work out the correlation between <code>spend_2024</code> and <code>spend_2025</code> across all customers and print it rounded to 3 decimals.</p>
<p>Your output should be <code>-0.041</code>.</p>
<p><b>Think before you type:</b> a number this close to zero means a customer's rank barely carries over from one year to the next. It is the most important number in this case study.</p>
<p><b>Python connection:</b> <code>column_a.corr(column_b)</code> returns the correlation between two columns.</p>`,
    starter: `# spend is already loaded

# Write your code below
`,
    hints: [`Use spend["spend_2024"].corr(spend["spend_2025"]) and round the result to 3 decimals.`, `print(round(spend["spend_2024"].corr(spend["spend_2025"]), 3))
`],
    solution: `print(round(spend["spend_2024"].corr(spend["spend_2025"]), 3))
`,
    ordered: true
  },
  {
    type: `explain`,
    title: `Predicting the fall, without any story about “what went wrong”`,
    body: `<p>Here is where regression to the mean becomes powerful. We can <b>predict</b> how far the top group should fall, using only the correlation, with no story about customers at all. The recipe:</p>
<p><b>expected next-year spend = average next-year spend + slope × (this-year spend − average this-year spend)</b></p>
<p>where <b>slope = correlation × (spread of next year ÷ spread of this year)</b>, the “spread” being the standard deviation. In plain words: start at the typical next-year spend. Then move away from it in the direction of the customer's gap this year, but only by the fraction of that gap that this year actually predicts. With a correlation near zero, the fraction is close to zero, so the expected next-year spend is almost exactly the typical spend.</p>
<p>For the top 400, the 2024 average is 588,602 and the 2024 average of everyone is 223,658. That is a gap of 364,944. Multiply by a slope of about −0.042, and the expected 2025 spend lands within a whisker of the overall 2025 average. Let us check it against what really happened.</p>`
  },
  {
    id: `st-8-3-ex3`,
    type: `exercise`,
    title: `Your turn: predict the top group, without looking at 2025 for them`,
    body: `<p>Use the recipe to predict the <b>average 2025 spend of the Top 400</b>. Print the prediction rounded to a whole number.</p>
<p>Your output should be <code>214032</code>.</p>
<p><b>Think before you type:</b> the real average was 213,406. The prediction, which used nothing about how the top group behaved in 2025, is off by about 600. That tells you the “fall” is exactly what regression to the mean predicts, not a mystery.</p>
<p><b>Python connection:</b> <code>.std()</code> is the spread of a column, and <code>.mean()</code> its average. The steps: r (correlation), then slope, then the prediction.</p>`,
    starter: `# spend is already loaded

# Write your code below
`,
    hints: [`Steps: top = the Top 400 rows; r = the correlation of spend_2024 and spend_2025; slope = r * spend["spend_2025"].std() / spend["spend_2024"].std(); then predicted = spend["spend_2025"].mean() + slope * (top["spend_2024"].mean() - spend["spend_2024"].mean()).`, `top = spend[spend["group_2024"] == "Top 400"]
r = spend["spend_2024"].corr(spend["spend_2025"])
slope = r * spend["spend_2025"].std() / spend["spend_2024"].std()
predicted = spend["spend_2025"].mean() + slope * (top["spend_2024"].mean() - spend["spend_2024"].mean())
print(round(predicted))
`],
    solution: `top = spend[spend["group_2024"] == "Top 400"]
r = spend["spend_2024"].corr(spend["spend_2025"])
slope = r * spend["spend_2025"].std() / spend["spend_2024"].std()
predicted = spend["spend_2025"].mean() + slope * (top["spend_2024"].mean() - spend["spend_2024"].mean())
print(round(predicted))
`,
    ordered: true
  },
  {
    id: `st-8-3-c1`,
    type: `check`,
    title: `The Sales Director says: “The top 400 fell by 64%, so something is wrong with our service to big accounts.” What is the best response?`,
    body: `<p>Use what you found: the groups were picked on 2024 alone, and last year barely predicts this year.</p>`,
    options: [`She is right. A fall of 64% can only come from a real problem.`, `A fall like this is what regression to the mean predicts for any group picked for being extreme. The correlation between years is near zero, and the prediction from it matches the real 2025 average. Do not conclude that something broke without other evidence.`, `The data must be wrong, because customers never change.`, `Ignore it. Averages always go down.`],
    answer: 1,
    why: [`A big fall alone does not prove a problem. A group chosen because it was extreme will fall back even when nothing at all has changed.`, `Correct. You can say it with numbers: the correlation is −0.04, and the line predicts 214,032 for the top group against 213,406 observed. That is not proof that nothing broke. It means this fall gives no reason to think anything did.`, `The data is fine (it passed the Gate 1 checks). The behaviour of spend is the surprise, not the data.`, `Averages do not always go down. The bottom group went up by the same logic.`]
  },
  {
    type: `try`,
    title: `Do last year’s stars really differ from everyone else this year?`,
    body: `<p>So far we compared the top group with <i>itself</i> in 2024. The fair question for 2025 is different: are those customers any different from the others, <i>now</i>? That is a plain comparison of two groups, the Welch test and interval from Lesson 8.1.</p>
<p><b>Reading the code, line by line</b></p><ol>
<li><code>top_2025 = spend.loc[spend["group_2024"] == "Top 400", "spend_2025"]</code> The 2025 spend of the top group. <code>others_2025</code> uses <code>!=</code> (is not equal to) for everyone else.</li>
<li><code>stats.ttest_ind(top_2025, others_2025, equal_var=False)</code> The Welch t-test for the difference between the two averages.</li>
<li><code>difference = top_2025.mean() - others_2025.mean()</code> The gap: top group minus everyone else.</li>
<li><code>se = np.sqrt(top_2025.var() / len(top_2025) + others_2025.var() / len(others_2025))</code> The standard error of that gap, as in Lesson 8.1.</li>
<li><code>difference - 1.96 * se</code> and <code>difference + 1.96 * se</code> The two ends of the 95% interval.</li></ol>
<p><b>Reading the result.</b> In 2025 the old top group averaged 213,406 and everyone else 233,480. The gap is −20,074, with a 95% interval from −44,846 to +4,698, and p = 0.1127. There is no evidence the former stars spend any differently from anyone else. Last year's “best customers” are, in 2025, ordinary customers. Which is what a correlation near zero said all along.</p>`,
    code: `top_2025 = spend.loc[spend["group_2024"] == "Top 400", "spend_2025"]
others_2025 = spend.loc[spend["group_2024"] != "Top 400", "spend_2025"]

result = stats.ttest_ind(top_2025, others_2025, equal_var=False)
difference = top_2025.mean() - others_2025.mean()
se = np.sqrt(top_2025.var() / len(top_2025) + others_2025.var() / len(others_2025))

print("Top 400 average in 2025:", round(top_2025.mean()))
print("Everyone else, 2025:", round(others_2025.mean()))
print("Gap:", round(difference), "| 95% interval:", round(difference - 1.96 * se), "to", round(difference + 1.96 * se))
print("p-value:", round(result.pvalue, 4))
`
  },
  {
    type: `explain`,
    title: `The second alarm: the “recovery” nobody caused`,
    body: `<p>Now the second claim, which is more dangerous, because it ends in a bonus. The 466 customers who spent nothing in 2024 came back strongly: 232,111 each in 2025. A manager will say: “Our account managers' attention worked!”</p>
<p>It is the same effect, seen from the bottom. A customer with zero in 2024 was picked for being at the extreme low end. Part of that zero was luck (their order happened to land in a different year). In 2025 the luck reshuffles, and they land at the typical level. The same rule predicts it: expected 2025 spend for a customer with 0 in 2024 comes out at about 238,900 against the real 232,111.</p>
<p>The danger: <b>any programme aimed at the bottom group will look like a success</b>. To see this clearly, we run a pretend programme. <b>Nobody phoned anyone.</b> We simply say: suppose the account managers had phoned the customers with even-numbered ids among the 466 (241 of them) and left the odd-numbered ones (225) alone. Even and odd ids have nothing to do with behaviour, so this is a fair stand-in for any programme that touches half the group.</p>`
  },
  {
    type: `try`,
    title: `A pretend phone campaign: before and after, with and without a control group`,
    body: `<p><b>Reading the code, line by line</b></p><ol>
<li><code>quiet = spend[spend["group_2024"] == "Spent nothing"].copy()</code> The 466 customers who spent nothing in 2024. <code>.copy()</code> gives us our own table to add a column to.</li>
<li><code>quiet["phoned"] = quiet.index % 2 == 0</code> The customer id is the table's index. <code>% 2</code> is the remainder when dividing by 2, so it is 0 for even ids. The new column is True for the pretend-phoned half.</li>
<li><code>quiet.groupby("phoned")[["spend_2024", "spend_2025"]].mean().round(0)</code> The average spend in each year for the phoned and not-phoned halves.</li>
<li><code>summary["gain"] = summary["spend_2025"] - summary["spend_2024"]</code> The before-and-after gain of each half.</li>
<li>The last lines run the Welch test and the 95% interval, exactly as in the last box, but now <b>phoned against not phoned, in 2025</b>.</li></ol>
<p><b>Reading the result.</b> The phoned half gained <b>222,967</b> per customer. Impressive! A manager looking only at “before and after” would report a huge success. But the half that was <b>not</b> phoned gained <b>241,905</b>, even more. The fair comparison, phoned against not phoned in 2025, shows a gap of −18,938, with an interval from −62,309 to +24,432 and p = 0.3925: no evidence of any effect. The whole gain was regression to the mean. The control group is what exposed it.</p>`,
    code: `quiet = spend[spend["group_2024"] == "Spent nothing"].copy()
quiet["phoned"] = quiet.index % 2 == 0

summary = quiet.groupby("phoned")[["spend_2024", "spend_2025"]].mean().round(0)
summary["customers"] = quiet.groupby("phoned").size()
summary["gain"] = summary["spend_2025"] - summary["spend_2024"]
print(summary)

phoned = quiet.loc[quiet["phoned"], "spend_2025"]
not_phoned = quiet.loc[~quiet["phoned"], "spend_2025"]

result = stats.ttest_ind(phoned, not_phoned, equal_var=False)
difference = phoned.mean() - not_phoned.mean()
se = np.sqrt(phoned.var() / len(phoned) + not_phoned.var() / len(not_phoned))

print()
print("Phoned minus not phoned, 2025:", round(difference))
print("95% interval:", round(difference - 1.96 * se), "to", round(difference + 1.96 * se))
print("p-value:", round(result.pvalue, 4))
`
  },
  {
    id: `st-8-3-ex4`,
    type: `exercise`,
    title: `Your turn: the gains that fooled us`,
    body: `<p>For the 466 customers with <code>group_2024</code> equal to <code>"Spent nothing"</code>, split them into the <b>pretend-phoned</b> half (even customer ids) and the <b>not phoned</b> half (odd ids). Print each half's <b>gain</b>: its average 2025 spend minus its average 2024 spend, rounded to a whole number. Phoned first, separated by a space.</p>
<p>Your output should be <code>222967 241905</code>.</p>
<p><b>Think before you type:</b> both halves gained a lot, and the half that did nothing gained more. Anyone who reported only the first number would have claimed a success that did not exist.</p>
<p><b>Python connection:</b> <code>quiet.index % 2 == 0</code> is True for even ids. <code>~</code> flips True and False, so <code>~mask</code> picks the odd ones.</p>`,
    starter: `# spend is already loaded

# Write your code below
`,
    hints: [`Start with quiet = spend[spend["group_2024"] == "Spent nothing"] and mask = quiet.index % 2 == 0. The gain of a half is quiet.loc[mask, "spend_2025"].mean() - quiet.loc[mask, "spend_2024"].mean(). Use ~mask for the other half.`, `quiet = spend[spend["group_2024"] == "Spent nothing"]
mask = quiet.index % 2 == 0
gain_phoned = quiet.loc[mask, "spend_2025"].mean() - quiet.loc[mask, "spend_2024"].mean()
gain_not = quiet.loc[~mask, "spend_2025"].mean() - quiet.loc[~mask, "spend_2024"].mean()
print(round(gain_phoned), round(gain_not))
`],
    solution: `quiet = spend[spend["group_2024"] == "Spent nothing"]
mask = quiet.index % 2 == 0
gain_phoned = quiet.loc[mask, "spend_2025"].mean() - quiet.loc[mask, "spend_2024"].mean()
gain_not = quiet.loc[~mask, "spend_2025"].mean() - quiet.loc[~mask, "spend_2024"].mean()
print(round(gain_phoned), round(gain_not))
`,
    ordered: true
  },
  {
    id: `st-8-3-c2`,
    type: `check`,
    title: `A manager proposes: “Next year we phone the 400 lowest-spending customers. If their spend goes up, we will know the calls worked.” What is wrong with that plan?`,
    body: `<p>Remember the half that was not phoned.</p>`,
    options: [`Nothing. A rise after the calls proves the calls worked.`, `Customers at the bottom tend to rise on their own, so a before-and-after rise proves nothing. A fair test phones a random half of the group and compares them with the half that was not phoned.`, `Phone calls never work.`, `It is too small a group to study.`],
    answer: 1,
    why: [`A rise after the calls is what regression to the mean produces even with no calls. That is exactly what you just saw.`, `Correct. The control group, chosen by chance, faces the same luck and the same drift. Only a difference between the groups can be credited to the programme. This is the idea of Module 7 again: randomise, then compare.`, `We do not know whether calls work. The point is that this design cannot tell us.`, `The group size is fine. The design, not the size, is the problem.`]
  },
  {
    type: `explain`,
    title: `Does the same thing happen in other years?`,
    body: `<p>One year could be a fluke. A careful analyst repeats the check on another pair of years. If regression to the mean is the explanation, the pattern should appear again: the top group of 2023 should fall in 2024, even though 2024 and 2025 are different years. In the box below, the loop goes through two pairs of years.</p>`
  },
  {
    type: `try`,
    title: `The same check on 2023 to 2024, and on 2024 to 2025`,
    body: `<p><b>Reading the code, line by line</b></p><ol>
<li><code>for before, after in [("spend_2023", "spend_2024"), ("spend_2024", "spend_2025")]:</code> Loop over two pairs of columns. In each round <code>before</code> and <code>after</code> hold the two column names.</li>
<li><code>top_ids = spend[before].nlargest(400).index</code> The ids of the 400 customers with the highest <code>before</code> spend.</li>
<li><code>spend.loc[top_ids, before].mean()</code> The average <code>before</code> spend of those 400. The same with <code>after</code> gives their average spend in the next year.</li>
<li><code>spend[after].mean()</code> The average of <b>all</b> customers in the later year, the “typical” level to compare with.</li>
<li><code>spend[before].corr(spend[after])</code> The correlation between the two years.</li></ol>
<p><b>Reading the result.</b> Two different pairs of years, the same story. In 2023 the top 400 averaged 599,854 and in 2024 only 214,336, which is again close to the typical level of 223,658. The correlation between years is again close to zero (−0.035). It is not a one-year accident. It is how TradeFlow's customer spend behaves.</p>`,
    code: `for before, after in [("spend_2023", "spend_2024"), ("spend_2024", "spend_2025")]:
    top_ids = spend[before].nlargest(400).index
    print(before, "->", after)
    print("  Top 400 average, first year:", round(spend.loc[top_ids, before].mean()))
    print("  Top 400 average, next year: ", round(spend.loc[top_ids, after].mean()))
    print("  Everyone's average, next year:", round(spend[after].mean()))
    print("  Correlation between the two years:", round(spend[before].corr(spend[after]), 3))
`
  },
  {
    id: `st-8-3-ex5`,
    type: `exercise`,
    title: `Your turn: the 2023 group in 2023 and 2024`,
    body: `<p>Find the 400 customers with the highest <code>spend_2023</code>. Print their average 2023 spend and their average 2024 spend, each rounded to a whole number, 2023 first, separated by a space.</p>
<p>Your output should be <code>599854 214336</code>.</p>
<p><b>Think before you type:</b> you are repeating the case study on fresh years. A pattern that shows up again, with different customers and different years, is far harder to dismiss.</p>
<p><b>Python connection:</b> <code>spend["spend_2023"].nlargest(400).index</code> gives the ids of the 400 highest values. Then <code>spend.loc[ids, "column"]</code> reads a column for just those customers.</p>`,
    starter: `# spend is already loaded

# Write your code below
`,
    hints: [`Make top_ids = spend["spend_2023"].nlargest(400).index, then take the mean of spend.loc[top_ids, "spend_2023"] and spend.loc[top_ids, "spend_2024"].`, `top_ids = spend["spend_2023"].nlargest(400).index
print(round(spend.loc[top_ids, "spend_2023"].mean()), round(spend.loc[top_ids, "spend_2024"].mean()))
`],
    solution: `top_ids = spend["spend_2023"].nlargest(400).index
print(round(spend.loc[top_ids, "spend_2023"].mean()), round(spend.loc[top_ids, "spend_2024"].mean()))
`,
    ordered: true
  },
  {
    id: `st-8-3-c3`,
    type: `check`,
    title: `When would regression to the mean be small, so that a group of “top performers” stays on top the next year?`,
    body: `<p>Think about the correlation between the two periods.</p>`,
    options: [`When the correlation between the two periods is high, because most of what you measured is a lasting trait, not luck.`, `Never. Every top group always falls by the same amount.`, `Only when the group is small.`, `Only when the numbers are in money.`],
    answer: 0,
    why: [`Correct. With a correlation near 1, last year's rank predicts this year's, so the luck part is small and the group stays near the top. With a correlation near 0, as for TradeFlow customer spend, the group falls all the way back.`, `The size of the fall depends on the correlation. A stable measure, like a person's height, shows no regression at all.`, `Group size does not decide it. The size of the lasting part does.`, `The unit of measurement is irrelevant. The correlation is the same in money or in any other unit.`]
  },
  {
    id: `st-8-3-c4`,
    type: `check`,
    title: `The 2024 top 400 and the “spent nothing” group both moved towards the average in 2025. What do these two movements have in common?`,
    body: `<p>Think about how each group was chosen.</p>`,
    options: [`Both groups were chosen because they were extreme in 2024, so both drifted back towards the middle in 2025.`, `Both were hit by the same market event in 2025.`, `Both are proof that the sales team did good work.`, `Both are mistakes in the data.`],
    answer: 0,
    why: [`Correct. Selecting on an extreme and then re-measuring pulls both ends back towards the average. One fell, one rose, and the same rule explains both.`, `Nothing in the data points to a market event. The correlation alone predicts both moves.`, `A before-and-after change in a group chosen for being extreme cannot be credited to anyone without a control group.`, `The data passed its checks. The pattern is a feature of how numbers behave.`]
  },
  {
    type: `explain`,
    title: `The recommendation, the report, and what to take away`,
    body: `<p>Here is the report you would send the Sales Director. It is short, it names the surprise, and it gives her something to do.</p>
<table class="mini"><tr><th>Her question</th><th>Answer</th></tr>
<tr><td>Did our best customers fall?</td><td>The top 400 of 2024 averaged 588,602 in 2024 and 213,406 in 2025 (−64%). But this is what we expect for any group picked as the top. The correlation between a customer's 2024 and 2025 spend is −0.04, and from it we predict 214,032 for the group, against 213,406 observed. In 2025 the old top group is no different from other customers (gap −20,074, interval −44,846 to +4,698, p = 0.11).</td></tr>
<tr><td>Did something work with the bottom group?</td><td>The 466 customers who spent nothing in 2024 averaged 232,111 in 2025. That is the typical level, not a success story. In a pretend programme, the half that was “phoned” gained 222,967 and the half left alone gained 241,905. Without a control group we would have claimed a success that did not exist.</td></tr>
<tr><td>Is it a one-year fluke?</td><td>No. The 2023 top 400 went from 599,854 to 214,336 in 2024, with a year-to-year correlation of −0.035.</td></tr>
<tr><td>What should we do?</td><td>Do not treat last year's top spenders as safe or as at risk because of one year's rank. Do not credit any programme for a before-and-after rise in a group picked for being low. For any future programme, choose a random half of the target group to receive it, keep the other half as a control, and compare. If you want to find truly valuable customers, look for signals that last across years (for example number of years active, or product mix) rather than one year's spend.</td></tr></table>
<ul><li><b>Groups chosen for being extreme drift back towards the average.</b> No cause is needed.</li>
<li><b>The correlation between periods tells you how much.</b> Near 0, the group falls all the way back. Near 1, it hardly moves.</li>
<li><b>Before-and-after in a hand-picked group proves nothing.</b> You need a control group, chosen by chance, that faces the same drift.</li>
<li><b>Repeat the check on other years.</b> A pattern that returns is harder to dismiss.</li>
<li><b>This is a finding about the business too.</b> Last year's spend is a poor guide to next year's at TradeFlow.</li></ul>
<p><b>Interview questions to practise</b></p>
<ol><li><i>“Our top 10% of customers last year spent much less this year. Should we worry?”</i> Model answer: “Not necessarily. Groups picked for being extreme usually move back towards the average, which is called regression to the mean. I would check the correlation between the two years, predict the expected fall from it, and compare with what really happened before I suspect a real problem.”</li>
<li><i>“We ran a campaign on our lowest-spending customers and their spend rose 40%. Did it work?”</i> Model answer: “I cannot tell from a before-and-after number alone, because low groups tend to rise on their own. I would ask for a comparison with a control group of similar customers who did not get the campaign, ideally chosen at random.”</li>
<li><i>“How do you design a fair test of a customer programme?”</i> Model answer: “I define the target group using data from before the programme, split it at random into a treatment half and a control half, run the programme on the treatment half only, and compare the two halves on the same outcome with a test and a confidence interval.”</li></ol>
<p>Next, in <b>Lesson 8.4</b>, the finale. You bring everything together: you build a <b>reusable analysis tool</b> that runs the trust checks and the right test for you, and you write the <b>complete analysis report</b> on a question of your own.</p>`
  }
  ]
});
