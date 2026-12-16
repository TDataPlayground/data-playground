LESSONS.push({
  id: 'fd-3-1',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '3.1 Kinds of data: what you can and cannot do with each column',
  intro: `It is Thursday morning of your fourth week at TradeFlow. Amina shares a file to your drive and says: <i>“This is our master customer list. Marketing needs a breakdown of our top customers by country and age group. Can you have something ready by end of day?”</i> You open it. 2,000 rows. Customer ID, Name, Email, Country, Age, Registration date, Total spend. Perfect, exactly what you need. Then you look closer. The Age column holds “27”, “thirty-two”, “N/A”, “0”, and one cell that simply says “old”. The Country column has “Nigeria”, “NG”, “nigeria”, “NIGERIA”, and one entry that says “Lagos”, which is a city. The Total Spend column has some values with a currency sign, some plain numbers, and a handful that say “pending”. You cannot average ages when some are words. You cannot group by country when it is spelled four ways. You cannot add up spend when some values are not numbers. The data exists, but in this state it is almost useless. (This file is an <b>imagined</b> scene, because TradeFlow’s real customer records have no age or spend column. You will meet the real data in a moment.) This module teaches you to look at data the way experienced analysts do, and it starts with the most basic question: <b>what kind of data is in each column?</b>`,
  steps: [
    {
      type: 'explain',
      title: 'The receipt test',
      body: `<p>Think about a supermarket receipt. It lists the name of each item, the quantity, the price, and the date. Now think about what you can do with each part.</p>
<p>You can <b>add up the prices</b>. You can work out the average price, or find the most expensive item. Those calculations make sense, because price is a number that measures something.</p>
<p>But you cannot add up the <b>item names</b>. “Bread + Rice + Tomatoes” is not a calculation. You can <i>count</i> how many different items you bought, but adding the names themselves gives nonsense.</p>
<div class="callout analogy"><b>The big idea:</b> some data you can <b>measure and calculate with</b>. Other data you can only <b>count and sort into groups</b>. Knowing which is which is the foundation of working with data.</div>
<p>Why does it matter so much? Because using the wrong approach on the wrong type of data produces results that <b>look right but mean nothing</b>. Charts and tables built that way look perfectly fine. The mistake stays invisible until someone makes a bad decision from it.</p>`
    },
    {
      type: 'explain',
      title: 'Quantitative data: numbers you can measure',
      body: `<p><b>Quantitative data</b> represents measured or counted amounts. It answers: how much? how many? how long? You can add it, subtract it, average it and compare it. It comes in two flavours.</p>
<ul>
<li><b>Continuous</b> data can take any value in a range, including decimals. Weight, time, distance and money are continuous. In TradeFlow’s records, <code>unit_price</code> in the products table runs from 577.07 to 84,081.85, and payment <code>amount</code> values look like 246,702.23.</li>
<li><b>Discrete</b> data can only take certain values, usually whole numbers. In the records, <code>quantity</code> on an order line is always a whole number from 1 to 5, and <code>stock_quantity</code> is a whole number from 5 to 479.</li>
</ul>
<p>The difference decides which statements make sense. The average <code>quantity</code> per order line is 3.01, which is a useful statistic even though nobody buys 3.01 items. But if someone says the average number of countries TradeFlow operates in is 5.2, something has gone wrong: TradeFlow operates in exactly five, and 0.2 of a country does not exist.</p>`
    },
    {
      type: 'explain',
      title: 'Qualitative data: categories and labels',
      body: `<p><b>Qualitative data</b> describes characteristics: which one? what type? which group? You can <i>count</i> it (“how many orders were Cancelled?”) but you cannot do arithmetic with it. It also has two kinds.</p>
<ul>
<li><b>Nominal</b> data has no natural order. TradeFlow’s <code>order_status</code> (Cancelled, Completed, Processing, Returned), <code>payment_method</code>, <code>country</code> and product <code>category</code> are all nominal. Electronics is not “more than” Fashion.</li>
<li><b>Ordinal</b> data has a meaningful order, but the gaps are not equal. Think of a satisfaction rating from 1 to 5, or delivery priority (standard, express, same-day). You can rank them, but you cannot say “good” is exactly twice “poor”. <b>None of TradeFlow’s columns is ordinal</b>, so these examples are <b>imagined</b>.</li>
</ul>
<div class="callout watch"><b>A number that is really a label.</b> TradeFlow’s <code>customer_id</code> runs from 1 to 2,000. You can calculate its average, and the answer is exactly <b>1,000.5</b>. A perfectly good number, and completely meaningless: there is no customer 1,000.5. IDs are <i>labels</i> that happen to be written with digits. The same goes for <code>region_id</code> (its average is 25.5) and <code>order_id</code>. If a number names something instead of measuring something, treat it as a category.</div>`
    },
    {
      type: 'explain',
      title: 'Time-based data: the dimension that unlocks trends',
      body: `<p><b>Time-based data</b> records when things happened: order dates, delivery dates, signup dates. It is special because it unlocks questions that no other type can: <i>is performance improving? which month was busiest? how long does a delivery take?</i> Without dates, there are no trends.</p>
<p>Dates are also where real data gets messy. They can be stored as text (“15-03-2024”), as serial numbers in a spreadsheet, in mixed formats (“March 15”, “15/03/24”, “2024-03-15”), or be missing.</p>
<p>TradeFlow’s dates are in good shape. All of them are text in one form, <b>year-month-day</b>, such as 2023-01-01. The records run from 2023-01-01 to 2026-06-30. That form has a hidden benefit: sorted as plain text, it comes out in true date order.</p>
<p>Now see what happens with an <b>imagined</b> day-first format. Sort “15-03-2024”, “02-12-2025” and “20-01-2023” alphabetically and you get 02-12-2025, 15-03-2024, 20-01-2023. That is <b>not</b> chronological, because text sorts character by character, starting with the day. The same three dates written year-first, “2024-03-15”, “2025-12-02” and “2023-01-20”, sort correctly.</p>`
    },
    {
      type: 'explain',
      title: 'The five types at a glance',
      body: `<table class="mini">
<tr><th>Data type</th><th>What it represents</th><th>Real TradeFlow examples</th><th>What you can do with it</th></tr>
<tr><td><b>Continuous</b> (quantitative)</td><td>Measured amounts, with decimals</td><td><code>unit_price</code>, payment <code>amount</code></td><td>Add, subtract, average, find the smallest and largest</td></tr>
<tr><td><b>Discrete</b> (quantitative)</td><td>Counted whole numbers</td><td><code>quantity</code>, <code>stock_quantity</code></td><td>Count, sum, average (as a statistic)</td></tr>
<tr><td><b>Nominal</b> (qualitative)</td><td>Categories with no order, including labels such as IDs</td><td><code>order_status</code>, <code>country</code>, <code>customer_id</code></td><td>Count, group, compare frequencies</td></tr>
<tr><td><b>Ordinal</b> (qualitative)</td><td>Categories with a meaningful order</td><td>None in the records (imagined: satisfaction rating)</td><td>Count, rank, compare positions</td></tr>
<tr><td><b>Time-based</b></td><td>When events happened</td><td><code>order_date</code>, <code>delivery_date</code></td><td>Trends, durations, sequences</td></tr>
</table>`
    },
    {
      id: 'fd-3-1-c1',
      type: 'check',
      title: 'In the imagined customer file, 12 entries in the Age column are words, such as “thirty-two” and “old”. What kind of problem is this?',
      body: `<p>Think about what kind of data an age should be.</p>`,
      options: [
        'Continuous data is being treated as nominal data',
        'Qualitative data (words) has been entered in a column that should hold quantitative data (numbers)',
        'Ordinal data has been mixed with continuous data',
        'Time-based data has been formatted incorrectly'
      ],
      answer: 1,
      why: [
        'Age is not continuous in a way that matters here, and the problem is not how it is being treated. The values in the column are not all numbers.',
        'Yes. An age should be a number, so the column should be quantitative. Entries like “old” are words, which breaks any calculation such as an average.',
        'There is no ordinal data here. The problem is simply words appearing in a column that should hold numbers.',
        'Age is not a date. The words “thirty-two” and “old” have nothing to do with date formats.'
      ]
    },
    {
      id: 'fd-3-1-ex1',
      type: 'exercise',
      kind: 'sort',
      title: 'What type is each real column?',
      body: `<p>Here are ten real columns from TradeFlow’s records. Decide the data type of each: <b>continuous</b>, <b>discrete</b>, <b>nominal</b> or <b>time-based</b>. Remember that a number can still be a label.</p>`,
      buckets: ['Continuous number', 'Discrete number', 'Nominal category or label', 'Time-based'],
      items: [
        { text: 'unit_price in the products table (from 577.07 to 84,081.85)', bucket: 0, why: 'A measured amount that can take any value, with decimals.' },
        { text: 'amount in the payments table (for example 246,702.23)', bucket: 0, why: 'Money amounts with decimals are continuous.' },
        { text: 'quantity in the order_items table (whole numbers from 1 to 5)', bucket: 1, why: 'A count of items. It can only be a whole number.' },
        { text: 'stock_quantity in the products table (whole numbers from 5 to 479)', bucket: 1, why: 'A count of units in stock, always a whole number.' },
        { text: 'order_status (Cancelled, Completed, Processing, Returned)', bucket: 2, why: 'Four categories with no natural order. Nominal.' },
        { text: 'payment_method (Bank Transfer, Card, Cash on Delivery, Mobile Money)', bucket: 2, why: 'Four categories with no ranking between them. Nominal.' },
        { text: 'country in the customers table (five countries)', bucket: 2, why: 'A category. Ghana is not “more than” Kenya.' },
        { text: 'customer_id (numbers from 1 to 2,000)', bucket: 2, why: 'It looks like a number, but it is a label that names each customer. Its average (1,000.5) means nothing, so it is nominal.' },
        { text: 'order_date (from 2023-01-01 to 2026-06-30)', bucket: 3, why: 'It records when each order happened, which makes it time-based.' },
        { text: 'delivery_date in the deliveries table', bucket: 3, why: 'It records when a delivery arrived. Time-based.' }
      ],
      hints: [
        'Ask: is it a measured amount, a counted number, a category or label, or a date?',
        'Two columns are continuous, two are discrete, four are nominal (one of them looks like a number), and two are dates.'
      ],
      solution: `<p><b>Continuous:</b> <code>unit_price</code> and payment <code>amount</code>.<br><b>Discrete:</b> <code>quantity</code> and <code>stock_quantity</code>.<br><b>Nominal:</b> <code>order_status</code>, <code>payment_method</code>, <code>country</code>, and <code>customer_id</code> (a label that only looks like a number).<br><b>Time-based:</b> <code>order_date</code> and <code>delivery_date</code>.</p>`
    },
    {
      id: 'fd-3-1-ex2',
      type: 'exercise',
      kind: 'pick',
      title: 'Which calculations make sense?',
      body: `<p>Each option is a calculation someone could ask for on TradeFlow’s real records. Tick <b>every</b> one that makes sense for the type of data involved.</p>`,
      options: [
        'The average unit_price of the 150 products (about 20,964.49)',
        'The average customer_id (which comes out as exactly 1,000.5)',
        'The number of orders in each order_status',
        'The sum of all the order_status values',
        'The earliest order_date (2023-01-01)',
        'The average country'
      ],
      correct: [0, 2, 4],
      why: [
        'Makes sense. unit_price is a continuous measured amount, so its average is meaningful.',
        'Does not make sense. customer_id is a label. The calculation works, and the answer, 1,000.5, describes no customer at all.',
        'Makes sense. Counting how many rows fall in each category is exactly what you can do with nominal data.',
        'Does not make sense. You cannot add up words like “Cancelled” and “Completed”.',
        'Makes sense. order_date is time-based, and because the dates are written year-month-day, even sorting them as text puts them in true order.',
        'Does not make sense. A country is a category. There is no such thing as an average of Ghana, Kenya and Nigeria.'
      ],
      hints: [
        'For each calculation, ask: is the column measuring something, or only naming something?',
        'Three calculations are meaningful. The other three treat a label, a category, or words as if they were measurements.'
      ],
      solution: `<p>Meaningful: the average of the continuous <code>unit_price</code>, counting orders per <code>order_status</code>, and finding the earliest <code>order_date</code>. Meaningless: averaging <code>customer_id</code> (a label), summing <code>order_status</code> (words), and averaging <code>country</code> (a category). The calculations all run, but only some of them mean anything.</p>`
    },
    {
      type: 'explain',
      title: 'The two-minute scan',
      body: `<p>When an experienced analyst receives a file like the imagined customer list, they do not scroll and start calculating. They go through it <b>column by column</b> and silently give each column a type.</p>
<ul>
<li><b>Customer ID?</b> Nominal. A label, even though it looks like a number.</li>
<li><b>Age?</b> Discrete quantitative. But some values are words, so it needs fixing before any calculation.</li>
<li><b>Country?</b> Nominal qualitative.</li>
<li><b>Registration date?</b> Time-based.</li>
<li><b>Total spend?</b> Continuous quantitative. But some values say “pending”, which is a mixed-type problem to resolve first.</li>
</ul>
<p>This scan takes about two minutes, and it tells you three things at once: which columns are <b>ready to use</b>, which <b>need cleaning</b>, and which <b>calculations will and will not make sense</b>. Everything that follows becomes faster and more accurate.</p>`
    },
    {
      id: 'fd-3-1-c2',
      type: 'check',
      title: 'A column holds dates as text: “15-03-2024”, “02-12-2025” and “20-01-2023”. You sort the column alphabetically. What happens?',
      body: `<p>Think about how text is sorted, character by character.</p>`,
      options: [
        'They come out in the wrong order, because text sorts character by character, starting with the day',
        'They come out in the right order, because dates always sort correctly',
        'The software refuses to sort them',
        'They are automatically converted to numbers first'
      ],
      answer: 0,
      why: [
        'Yes. Sorted as text, the day comes first, so 02-12-2025 jumps ahead of 15-03-2024 and 20-01-2023. In year-month-day form, text order matches date order.',
        'Only if the format puts the year first. Day-first text sorts by the day, which scrambles the true order.',
        'Software happily sorts text. It will not warn you that the order is not chronological.',
        'Nothing converts them automatically. They stay as text, which is exactly why the order goes wrong.'
      ]
    },
    {
      id: 'fd-3-1-ex3',
      type: 'exercise',
      kind: 'sort',
      title: 'Nominal, ordinal, discrete or continuous?',
      body: `<p>Sort each example into the right type. Some are from TradeFlow’s real records, and some are <b>imagined</b> because the records contain no ordinal data.</p>`,
      buckets: ['Nominal', 'Ordinal', 'Discrete', 'Continuous'],
      items: [
        { text: 'Product category (Electronics, Fashion, Home & Kitchen, and so on)', bucket: 0, why: 'Categories with no order between them. Nominal.' },
        { text: 'Payment method', bucket: 0, why: 'Categories with no ranking. Nominal.' },
        { text: 'Customer satisfaction rating from 1 to 5 (imagined)', bucket: 1, why: 'The order matters (5 is better than 1), but the gaps are not guaranteed to be equal. Ordinal.' },
        { text: 'Delivery priority: standard, express, same-day (imagined)', bucket: 1, why: 'A clear order, but no way to say express is exactly twice as good as standard. Ordinal.' },
        { text: 'The number of items in an order', bucket: 2, why: 'A count, always a whole number. Discrete.' },
        { text: 'The number of employees in a role', bucket: 2, why: 'A count of people. Discrete.' },
        { text: 'Delivery distance in kilometres (imagined)', bucket: 3, why: 'A measurement that can take any value, like 12.7. Continuous.' },
        { text: 'The value of an order', bucket: 3, why: 'Money with decimals is continuous.' }
      ],
      hints: [
        'Ask: is it a category, a category with an order, a whole-number count, or a measurement with decimals?',
        'Two examples belong in each group. The ordinal ones are the two that can be ranked but not measured.'
      ],
      solution: `<p><b>Nominal:</b> product category, payment method.<br><b>Ordinal:</b> the satisfaction rating, the delivery priority.<br><b>Discrete:</b> items in an order, employees in a role.<br><b>Continuous:</b> delivery distance, order value.<br>A useful test: if you can ask “which one?” it is a category (nominal or ordinal). If you can ask “how many?” it is discrete. If you can ask “how much?” it is continuous.</p>`
    },
    {
      id: 'fd-3-1-ex4',
      type: 'exercise',
      kind: 'order',
      title: 'Put the two-minute scan in order',
      body: `<p>These six steps describe how an analyst scans one column. They are jumbled. Use the arrows to put them in the order you would do them.</p>`,
      steps: [
        'Read the column name and look at a few of its values',
        'Decide whether it is measured or counted (quantitative), or a category or label (qualitative)',
        'Narrow it down: continuous or discrete for numbers, nominal or ordinal for categories, or time-based for dates',
        'Ask whether it looks like one type but really belongs to another, such as an ID that looks like a number or a date stored as text',
        'Check that every value in the column matches the type, with no words among the numbers',
        'Note which calculations make sense, and which columns need cleaning first'
      ],
      why: [
        'Start by simply looking: the name and a few values tell you a lot.',
        'First split: can you calculate with it, or only count and group it?',
        'Second split: the exact type inside each family.',
        'The disguise check: IDs that look like numbers, dates stored as text, ratings that look like measurements.',
        'The consistency check: one wrong-looking value, like “old” in an age column, breaks the calculation.',
        'Finish by writing down what is ready and what needs work.'
      ],
      hints: [
        'Move from looking, to the broad family, to the exact type, to the traps, to checking every value, to the conclusion.',
        'The order is: look, quantitative or qualitative, exact type, disguise check, check every value, note what is ready.'
      ],
      solution: `<p>The order is: <b>look</b> at the column, decide <b>quantitative or qualitative</b>, choose the <b>exact type</b>, run the <b>disguise check</b>, <b>check every value</b>, and <b>note</b> what is ready and what needs cleaning. It takes about two minutes per dataset, and it prevents some of the most expensive silent mistakes.</p>`
    },
    {
      id: 'fd-3-1-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Classify the columns of a dataset you know',
      body: `<p>This is your Checkpoint 3A. Think of a simple dataset you know or can picture: your personal expenses, a product list, a class attendance sheet, a football league table, anything.</p>
<p>List <b>at least four columns</b>. For each one, say whether it is quantitative or qualitative. Then say <b>continuous or discrete</b> for numbers, or <b>nominal or ordinal</b> for categories (or time-based for dates). Finally, point out <b>one column that looks like one type but might really be another</b>, and say what that means for what you can calculate. Aim for at least 70 words.</p>`,
      placeholder: 'My dataset is... Column 1: ... (quantitative, discrete) ... One column that is not what it seems is... so I cannot...',
      minWords: 70,
      criteria: [
        'You listed at least four columns, with realistic names',
        'Each column is labelled quantitative, qualitative or time-based',
        'Numbers are labelled continuous or discrete, and categories nominal or ordinal',
        'You found at least one column that looks like one type but is really another, such as an ID, a date stored as text, or a rating',
        'You said what that means for what can be calculated with that column'
      ],
      pass: 4,
      hints: [
        'Pick something you really know, like a list of what you spent last week. Its columns might be date, item, category, amount, and payment method.',
        'For the disguise check, think about any column of codes, phone numbers, rating scores, or dates.'
      ],
      solution: `<p>A model answer, for a personal expenses list:</p>
<p>“<b>Date</b> is time-based. <b>Item</b> (for example ‘bread’) is qualitative and nominal. <b>Category</b> (food, transport, airtime) is qualitative and nominal. <b>Amount</b> is quantitative and continuous, because it can have decimals. <b>Number of units</b> is quantitative and discrete. <b>Satisfaction with the purchase</b>, rated 1 to 5, is qualitative and ordinal. The column that is not what it seems is the <b>receipt number</b>: it is written with digits, but it only labels each receipt, so adding or averaging it would be meaningless. I can count receipts, but I cannot calculate with their numbers.”</p>`
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>Back to Amina’s customer file. You do not start calculating. You spend two minutes giving every column a type, and you can say, in one message, exactly what is wrong: <i>“Age has words mixed in with numbers. Country is recorded in several spellings. Total spend has ‘pending’ among the amounts. None of them can be used for calculation until these are fixed.”</i> That is the first step to getting from a useless file to a usable one, and it takes you two minutes.</p>
<p>In this lesson you learned to:</p>
<ul>
<li>Separate quantitative data (measured or counted) from qualitative data (categories and labels)</li>
<li>Tell continuous from discrete, and nominal from ordinal, and recognise time-based data</li>
<li>Spot numbers that are really labels, and dates that are really text</li>
<li>Work out which calculations make sense for each type</li>
<li>Run the two-minute scan on any dataset</li>
</ul>
<p><b>Interview-style questions:</b></p>
<ol>
<li>What is the difference between quantitative and qualitative data? Give examples.</li>
<li>Why do you check the data type of each column before analysing?</li>
<li>What is the difference between discrete and continuous data?</li>
<li>A column of customer IDs is stored as numbers. Would you calculate its average? Why, or why not?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> Quantitative data is measured or counted, so you can calculate with it: order value, number of items, delivery distance. Qualitative data describes categories or labels, so you can count and group it but not do arithmetic with it: country, product category, payment method.</p>
<p><b>2.</b> Because the type decides which calculations make sense, and using the wrong one produces results that look right but mean nothing. A two-minute scan also shows which columns are ready and which need cleaning, such as numbers stored as text or words mixed into a numeric column.</p>
<p><b>3.</b> Discrete data takes specific values, usually whole numbers, like the number of items in an order. Continuous data can take any value in a range, including decimals, like distance or revenue.</p>
<p><b>4.</b> No. An ID is a label that names each customer. The average would be a calculable number, such as 1,000.5 for IDs from 1 to 2,000, but it would describe no one. I would treat it as a category, and use it only to count, to group, or to link records between tables.</p>
</details>
<p><b>Coming next, Lesson 3.2: How data is structured.</b> You can now say what kind of data is in a column. But a dataset is more than columns: it is a set of tables, each with rows, and the rows are linked together by keys. The most important question in the next lesson sounds almost too simple: in this table, what does <b>one row</b> stand for? Getting that wrong is the cause of some of the most common mistakes in analysis.</p>`
    }
  ]
});
