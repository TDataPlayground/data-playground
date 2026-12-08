LESSONS.push({
  id: 'fd-1-1',
  track: 'foundations',
  title: '1.1 Your first morning: what a data analyst really does',
  tables: ['customers', 'orders'],
  intro: `It’s your first morning as <b>TradeFlow’s</b> data analyst. You’ve found your desk, the laptop works, and there is already an email from the CEO. It is one line long: <i>“Welcome! Quick one for you today: how big are we, really?”</i> No table attached. No instructions. Just a question. This lesson is about what you do next, and by the end you will have answered it with real numbers.`,
  steps: [
    {
      type: 'explain',
      title: 'The big idea: you are the navigator',
      body: `<div class="callout analogy"><b>The big idea:</b> a data analyst is a <i>navigator</i>. The business is the driver. The driver knows where they want to go, but they can’t read a whole map while driving. The navigator reads the map and says, “Turn left in two hundred metres.”</div>
<p>In a company, the <b>map is data</b>: customers, orders, payments, deliveries. The <b>driver</b> is the CEO, or a sales manager, or the head of operations. They have questions. Are we growing? Who are our best customers? Why did returns go up?</p>
<p>Your job is to take their question, read the map, and come back with an <b>answer they can act on</b>. Not a pile of numbers. An answer.</p>`
    },
    {
      type: 'explain',
      title: 'What you actually do all day: four moves',
      body: `<p>Almost every piece of analyst work, from a two-minute question to a three-month project, comes down to the same four moves:</p>
<ol>
<li><b>Listen.</b> Work out what the person really wants to know.</li>
<li><b>Fetch.</b> Find the data that can answer it, and pull it out.</li>
<li><b>Work it out.</b> Count, add up, compare.</li>
<li><b>Explain.</b> Say the answer in plain words, so they can decide something.</li>
</ol>
<p>Most beginners think the job is move 3, the calculating and the tools. In real life, moves 1 and 4 decide whether your work is useful. A correct number that nobody understands changes nothing.</p>
<p>You will study the full process properly in Module 4. Today you will do a small version of all four moves.</p>`
    },
    {
      id: 'fd-1-1-c1',
      type: 'check',
      title: 'The CEO writes: “How big are we, really?” What is the best first move?',
      body: `<p>Think about move 1 of the four.</p>`,
      options: [
        'Open the biggest table and start calculating',
        'Work out what “big” means, then choose the numbers that show it',
        'Send the CEO every table so they can look for themselves',
        'Reply that it is impossible to know'
      ],
      answer: 1,
      why: [
        'Tempting, but “big” could mean customers, orders, money or countries. Starting before you know the question is how analysts spend a day answering the wrong thing.',
        'Yes. Listening comes first. In real life you might ask the CEO. For today we will take a sensible reading of “big”: how many customers, and how many orders.',
        'That hands the work back. The CEO asked a question, and a table with 25,000 rows is not an answer.',
        'It isn’t impossible at all. TradeFlow keeps careful records, so “how big” can be measured in several ways. Your job is to choose sensible ones.'
      ]
    },
    {
      type: 'explain',
      title: 'Just enough SQL to fetch the numbers',
      body: `<p>Move 2 means getting data out of a database. The language for that is <b>SQL</b> (say the letters, S-Q-L, or say “sequel”). You will get a whole track on it later. Today you only need four small words, and you can read each one out loud:</p>
<table class="mini"><tr><th>SQL word</th><th>Read it as</th></tr><tr><td><code>SELECT</code></td><td>“show me”</td></tr><tr><td><code>COUNT(*)</code></td><td>“how many rows”</td></tr><tr><td><code>FROM</code></td><td>“out of this table”</td></tr><tr><td><code>WHERE</code></td><td>“but only the rows that match this rule”</td></tr></table>
<p>A <b>row</b> is one record: one customer, one order. A <b>table</b> is a list of rows about one kind of thing. So “how many customers do we have?” is really “how many rows are in the customers table?”</p>
<div class="callout tip"><b>Don’t memorise anything.</b> Every exercise today comes with most of the query already written. You only fill in the missing part.</div>`
    },
    {
      type: 'try',
      title: 'Your first count: how many customers?',
      body: `<p>Press <b>Run</b>. Then read the query out loud: <i>“Show me how many rows, out of the customers table.”</i></p>
<div class="callout tip"><b>Word by word:</b>
<ul>
<li><code>SELECT COUNT(*)</code>: show me how many rows</li>
<li><code>AS customers</code>: give the answer a label, so the result says what it is</li>
<li><code>FROM customers</code>: out of the customers table</li>
<li><code>;</code>: the full stop at the end of the sentence</li>
</ul></div>
<p>That is move 3 done for the first number: <b>TradeFlow has 2,000 customers.</b></p>`,
      code: `SELECT COUNT(*) AS customers
FROM customers;`
    },
    {
      id: 'fd-1-1-ex1',
      type: 'exercise',
      title: 'Your turn: how many orders?',
      body: `<p>The starter has a blank, <code>____</code>. Replace it with the name of the table that has one row for every order. You should see <b>10000</b>.</p>`,
      starter: `-- Fill in the blank
SELECT COUNT(*) AS orders
FROM ____;`,
      hints: [
        'Only the table name is missing. Which table holds one row per order?',
        `SELECT COUNT(*) AS orders FROM orders;`
      ],
      solution: `SELECT COUNT(*) AS orders FROM orders;`,
      ordered: true
    },
    {
      type: 'explain',
      title: 'Peek before you trust a count',
      body: `<p>A good analyst looks at a few real rows before relying on any total. It takes two seconds, and it shows you what the columns actually contain.</p>
<p>The next box shows five orders. <code>LIMIT 5</code> means “stop after five rows”. Look at the <code>order_status</code> column. It says what happened to each order. Across the whole table it only ever takes four values: <b>Completed</b>, <b>Processing</b>, <b>Cancelled</b> and <b>Returned</b>.</p>`
    },
    {
      type: 'try',
      title: 'Five orders, up close',
      body: `<p>Run it. Each row is one order: who placed it (<code>customer_id</code>), when, and what happened to it.</p>`,
      code: `SELECT order_id, customer_id, order_date, order_status
FROM orders
LIMIT 5;`
    },
    {
      type: 'try',
      title: 'Counting only some rows with WHERE',
      body: `<p>How many of the 10,000 orders were <b>Completed</b>? <code>WHERE</code> adds a rule, and only the rows that pass the rule get counted.</p>
<p>Two things to notice. Words (text) go inside <b>single quotes</b>. And the spelling must match <b>exactly</b>, capital letters included.</p>
<div class="callout work"><b>Try it:</b> change <code>'Completed'</code> to <code>'completed'</code> with a small c and run it again. You get <b>0</b>, and no error message. SQL did exactly what you asked: there are no orders with that spelling. This quiet kind of wrong answer is the one to watch for.</div>`,
      code: `SELECT COUNT(*) AS completed_orders
FROM orders
WHERE order_status = 'Completed';`
    },
    {
      id: 'fd-1-1-ex2',
      type: 'exercise',
      title: 'Your turn: customers in Kenya',
      body: `<p>How many customers live in <b>Kenya</b>? Fill in the blank, and remember that text goes in single quotes. You should see <b>393</b>.</p>`,
      starter: `-- Fill in the blank (text goes in single quotes)
SELECT COUNT(*) AS kenya_customers
FROM customers
WHERE country = ____;`,
      hints: [
        `The country name is text, so it needs single quotes and a capital K, like this: 'Kenya'.`,
        `SELECT COUNT(*) AS kenya_customers FROM customers WHERE country = 'Kenya';`
      ],
      solution: `SELECT COUNT(*) AS kenya_customers FROM customers WHERE country = 'Kenya';`,
      ordered: true
    },
    {
      id: 'fd-1-1-ex3',
      type: 'exercise',
      title: 'Your turn: cancelled orders',
      body: `<p>Operations asks how many orders were <b>Cancelled</b>. This time there is no blank to fill: write the whole query yourself, using the Completed example as your guide. You should see <b>529</b>.</p>`,
      starter: `-- Write your query below

`,
      hints: [
        `Copy the Completed query from the box above, then change the word inside the quotes. You can rename the answer column too, for example cancelled_orders.`,
        `SELECT COUNT(*) AS cancelled_orders FROM orders WHERE order_status = 'Cancelled';`
      ],
      solution: `SELECT COUNT(*) AS cancelled_orders FROM orders WHERE order_status = 'Cancelled';`,
      ordered: true
    },
    {
      id: 'fd-1-1-c2',
      type: 'check',
      title: 'Which query correctly counts the customers in Ghana?',
      body: `<p>Look at the quotes, the capital letters, and the table name.</p>`,
      options: [
        'SELECT COUNT(*) FROM Ghana;',
        'SELECT COUNT(*) FROM customers WHERE country = Ghana;',
        `SELECT COUNT(*) FROM customers WHERE country = 'Ghana';`,
        `SELECT COUNT(*) FROM customers WHERE country = 'ghana';`
      ],
      answer: 2,
      why: [
        'There is no table called Ghana. Ghana is a <i>value</i> inside the country column, so it belongs in a WHERE rule.',
        'Without quotes, SQL thinks <code>Ghana</code> is the name of a column, and it gives an error. Text always goes in single quotes.',
        'Correct. Text in single quotes, spelled exactly as it appears in the data, with a capital G.',
        'This runs without any error, but returns <b>0</b>, because no customer has the country written with a small g. Spelling and capitals must match.'
      ]
    },
    {
      type: 'explain',
      title: 'A trap: a row is not always a person',
      body: `<p>The orders table has 10,000 rows. Does that mean TradeFlow has 10,000 customers? No. One customer can place many orders, so the same customer shows up again and again in the orders table.</p>
<div class="callout analogy"><b>Think of a restaurant’s receipt book.</b> Ten thousand receipts do not mean ten thousand different diners. A regular who comes every Friday might fill twenty receipts all by themselves.</div>
<p>To count <i>different</i> things, you write <code>COUNT(DISTINCT ...)</code>. It counts each value once, however many times it repeats. A small example first.</p>`
    },
    {
      type: 'try',
      title: 'How many different countries?',
      body: `<p>The customers table has 2,000 rows, but many customers share a country. <code>DISTINCT</code> counts each country once. Run it and see how few different countries there really are.</p>`,
      code: `SELECT COUNT(DISTINCT country) AS countries
FROM customers;`
    },
    {
      id: 'fd-1-1-c3',
      type: 'check',
      title: 'A colleague says: “TradeFlow has 10,000 customers, because the orders table has 10,000 rows.” What is wrong?',
      body: `<p>Think about what one row in the orders table stands for.</p>`,
      options: [
        'Nothing is wrong: one row is one customer',
        'COUNT(*) is broken and gives the wrong number',
        'They should have used SUM instead of COUNT',
        'A row in orders is an order, not a customer. Customers repeat, so you must count different customer_id values'
      ],
      answer: 3,
      why: [
        'In the orders table, one row is one <b>order</b>. The same customer can appear in many rows.',
        '<code>COUNT(*)</code> works perfectly. It counts rows, exactly as asked. The mistake is in what the rows mean.',
        'SUM adds up the values in a column. It is the wrong tool for counting how many different customers there are.',
        'Yes. 10,000 is the number of orders. The number of customers comes from the customers table, or from <code>COUNT(DISTINCT customer_id)</code> in orders.'
      ]
    },
    {
      id: 'fd-1-1-ex4',
      type: 'exercise',
      title: 'Your turn: customers who have actually ordered',
      body: `<p>Some customers have signed up but never bought anything. Count how many <b>different customers</b> have placed at least one order, by counting the different values of <code>customer_id</code> in the <b>orders</b> table. You should see <b>1982</b>.</p>`,
      starter: `-- Fill in the blank
SELECT COUNT(DISTINCT ____) AS customers_who_ordered
FROM orders;`,
      hints: [
        'The column that says which customer placed each order is customer_id.',
        `SELECT COUNT(DISTINCT customer_id) AS customers_who_ordered FROM orders;`
      ],
      solution: `SELECT COUNT(DISTINCT customer_id) AS customers_who_ordered FROM orders;`,
      ordered: true
    },
    {
      type: 'explain',
      title: 'Move 4: from numbers to an answer',
      body: `<p>You now have the numbers: 2,000 customers, 1,982 of them with orders, 10,000 orders, 529 cancelled. The CEO asked <i>“how big are we, really?”</i> Compare two replies.</p>
<div class="callout watch"><b>Weak reply:</b> “2000, 10000, 1982, 529.”</div>
<div class="callout tip"><b>Good reply:</b> “We have 2,000 customers, and 1,982 of them have ordered at least once. In the 42 months of records we have taken 10,000 orders, about 238 a month. About 5 in every 100 of those orders (529) were cancelled.”</div>
<p>Same numbers. But the second reply says what each one <i>is</i>, and gives a sense of size. “529” is hard to feel. “5 in every 100” is easy.</p>
<p>That is a habit worth keeping for your whole career: <b>give the number, then give it a size or a comparison.</b></p>`
    },
    {
      type: 'try',
      title: 'Two rules at once: AND',
      body: `<p><code>AND</code> joins two rules, and a row must pass <b>both</b> to be counted. This counts orders that were Returned <i>and</i> placed on or after 1 January 2026.</p>
<p>TradeFlow stores dates as text in year-month-day order, so <code>'2026-01-01'</code> works for comparing dates. The symbol <code>&gt;=</code> reads as “on or after”.</p>`,
      code: `SELECT COUNT(*) AS returned_in_2026
FROM orders
WHERE order_status = 'Returned'
  AND order_date >= '2026-01-01';`
    },
    {
      id: 'fd-1-1-ex5',
      type: 'exercise',
      title: 'Challenge: cancellations this year',
      body: `<p>The CEO has a follow-up: <i>“Are cancellations getting worse?”</i> The first step is to know how many happened this year. Count the orders that are <b>Cancelled</b> and were placed on or after <b>1 January 2026</b>. You should see <b>92</b>.</p>
<p>(The records end on 30 June 2026, so “this year” means the first six months.)</p>`,
      starter: `-- Write your query below

`,
      hints: [
        `Copy the Returned example above and change the word inside the quotes to Cancelled.`,
        `SELECT COUNT(*) AS cancelled_in_2026 FROM orders WHERE order_status = 'Cancelled' AND order_date >= '2026-01-01';`
      ],
      solution: `SELECT COUNT(*) AS cancelled_in_2026 FROM orders WHERE order_status = 'Cancelled' AND order_date >= '2026-01-01';`,
      ordered: true
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>In this lesson you learned to:</p>
<ul>
<li>Describe a data analyst as a navigator who turns questions into answers people can act on</li>
<li>Name the four moves: listen, fetch, work it out, explain</li>
<li>Read and fill in a simple SQL query: <code>SELECT COUNT(*) ... FROM ... WHERE ...</code></li>
<li>Tell the difference between counting rows and counting <i>different</i> things with <code>DISTINCT</code></li>
<li>Turn a pile of numbers into a reply with sizes people can feel</li>
</ul>
<p><b>Interview-style questions:</b></p>
<ol>
<li>In your own words, what does a data analyst do?</li>
<li>The orders table has 10,000 rows. How many customers does the company have?</li>
<li>What is the difference between <code>COUNT(*)</code> and <code>COUNT(DISTINCT column)</code>?</li>
<li>Why is it not enough to send a manager a number?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> An analyst takes a business question, finds the data that can answer it, works out the answer, and explains it in plain words so someone can make a decision. The calculating is only one part. Understanding the question and explaining the result matter just as much.</p>
<p><b>2.</b> You can’t tell from that alone. One row in orders is one order, and customers repeat. I would count the rows in the customers table, or count the different customer_id values in orders, depending on whether I want all customers or only those who have ordered.</p>
<p><b>3.</b> <code>COUNT(*)</code> counts every row. <code>COUNT(DISTINCT column)</code> counts each different value in that column once, however many times it repeats.</p>
<p><b>4.</b> A bare number has no meaning until someone says what it measures and how big it is compared with something. A good reply says what the number is, gives it a size or a comparison, and points to what it means for the decision.</p>
</details>
<p><b>Coming next, Lesson 1.2: Four kinds of question.</b> You found 92 cancelled orders in 2026. Is that a lot? You cannot say yet, and the reason is that “what happened?”, “why?”, “what next?” and “what should we do?” are four different kinds of question, and each needs a different kind of work.</p>`
    }
  ]
});
