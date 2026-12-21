LESSONS.push({
  id: 'fd-4-2',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '4.2 Find the data, then fix it: Stages 2 and 3',
  intro: `It is Tuesday of your sixth week at TradeFlow. The five questions for the board report have been confirmed with one reply from Mr. Okafor. Amina stops at your desk. <i>“Good,”</i> she says. <i>“Now, do we actually have the ingredients?”</i> (The exchange is <b>imagined</b>, but the data you are about to check is real.) A chef does not start cooking with whatever is on the counter. She reads the recipe, lists every ingredient, checks the pantry, and decides what to do about anything missing. Then, before cooking, she washes, peels and trims. Those two habits are Stage 2 and Stage 3 of the lifecycle. Nobody will applaud them, and everything that follows depends on them.`,
  steps: [
    {
      type: 'explain',
      title: 'Stage 2: map every question to its data',
      body: `<p>For each question, write down what data it needs, which table holds it, and what could be wrong with it. Here is that map for TradeFlow’s five board questions, built from the real records.</p>
<table class="mini">
<tr><th>Question</th><th>Data needed, and where it lives</th><th>Gap to check first</th></tr>
<tr><td><b>1.</b> Revenue by country, last 12 months against the 12 before</td><td>Payment amounts (<code>payments</code>), order dates (<code>orders</code>), country (<code>customers</code>)</td><td>Orders carry no country of their own: it comes from the customer. And “revenue” has three versions (gross, net, paid)</td></tr>
<tr><td><b>2.</b> Category growth</td><td>Quantity and unit price (<code>order_items</code>), category (<code>products</code>), order date (<code>orders</code>)</td><td>28 order lines are identical except the id. Categories are clean: only five exist</td></tr>
<tr><td><b>3.</b> Delivery results by country</td><td>Status and dispatch date (<code>deliveries</code>), country through the order and customer</td><td>500 orders have no delivery row. 1,239 deliveries have no delivery date. 842 old deliveries are still In Transit</td></tr>
<tr><td><b>4.</b> New customers and 60-day second orders</td><td>Signup date (<code>customers</code>), order dates (<code>orders</code>)</td><td>5,037 orders are dated before the customer’s signup, so “new customer” needs a definition</td></tr>
<tr><td><b>5.</b> Strongest growth momentum</td><td>Built from questions 1 and 3</td><td>Inherits every gap above</td></tr>
</table>
<p>Look at the right-hand column. Every gap there is something you already learned to find in Module 3. This is how the two modules connect: the audit skills are what let you fill in this table honestly.</p>
<div class="callout analogy"><b>The big idea:</b> Stage 2 is not collecting data for its own sake. It is checking, <i>before any analysis</i>, that every question has the ingredients it needs, and writing down what is missing or doubtful. Discovering a gap now costs a sentence. Discovering it in Stage 4 costs a day.</div>`
    },
    {
      type: 'explain',
      title: 'The ingredients that are not in the pantry',
      body: `<p>Sometimes the honest answer to “do we have the data?” is no. TradeFlow’s eight tables hold orders, order lines, payments, deliveries, customers, regions, employees and products. They do <b>not</b> hold:</p>
<ul>
<li>promotion dates or promotion costs, so “was the promotion worth it?” cannot be answered from them</li>
<li>zones or city names, so “delivery success by zone” cannot be answered</li>
<li>courier names, complaints, or reasons for cancellation</li>
<li>costs or profit margins, so only revenue can be measured, not profit</li>
<li>industry benchmarks, so “is our rate good?” has nothing to compare to</li>
</ul>
<p>A good analyst says so early, in plain words, with the options: <i>“We cannot answer this from our own records. We could (a) ask Marketing for the promotion spreadsheet, (b) change the question to something we can answer, or (c) leave it out of this report.”</i> That sentence is far more useful than a confident answer built on missing data.</p>
<p>What you <b>do</b> have is generous. The orders run for <b>42 months</b>, from 2023-01-01 to 2026-06-30, so a comparison of the last 12 months with the 12 before is comfortably possible. (An <b>imagined</b> business with only 10 months of history could not show a 12-month trend. Always check how far back the data goes.)</p>`
    },
    {
      id: 'fd-4-2-c1',
      type: 'check',
      title: 'You find that 1,239 of the 9,500 deliveries (13.0%) have no delivery date. What is the most appropriate response?',
      body: `<p>Remember what you learned in Module 3 about these blanks, and what the rest of each row still tells you.</p>`,
      options: [
        'Delete every row with a missing delivery date, so the table is complete',
        'Fill each blank with the dispatch date, so every row has a date',
        'Fill each blank with today’s date, so the gaps disappear',
        'Keep the rows, work out delivery times only for deliveries that have a date, and say so clearly in the report'
      ],
      answer: 3,
      why: [
        'Those rows still carry a status and a dispatch date, and they say which parcels are In Transit or Failed. Deleting them removes the very parcels that did not arrive and makes delivery look better than it is.',
        'A delivery date equal to the dispatch date says the parcel arrived on the day it left. That is false for parcels that have not arrived.',
        'This invents arrival dates that never happened, and the numbers would then be wrong in a way nobody could detect.',
        'Yes. The blanks are on purpose, so the rows stay. The delivery-time average is worked out only where a date exists, and the report states the 13.0% that was left out. Document the gap, decide how it affects the analysis, and flag it.'
      ]
    },
    {
      id: 'fd-4-2-ex1',
      type: 'exercise',
      kind: 'sort',
      title: 'Can TradeFlow’s records answer it?',
      body: `<p>Sort each question by what Stage 2 would conclude. Use what you know of the eight tables.</p>`,
      buckets: ['Yes, from the records', 'Yes, but a gap or definition must be handled first', 'No, the records do not hold it'],
      items: [
        { text: 'How many orders were placed in each month of 2025?', bucket: 0, why: 'The orders table has an order date for every order, so counting by month is direct.' },
        { text: 'Which product category sold the most units in the last 12 months?', bucket: 0, why: 'Quantities, products and categories are all present and clean, and there are only five categories.' },
        { text: 'What was revenue in each country in the last 12 months?', bucket: 1, why: 'The data exists, but “revenue” has three versions and orders have no country, so a definition and a join are needed first.' },
        { text: 'What was the average delivery time in each country?', bucket: 1, why: 'The 1,239 undated deliveries must be left out of the average and the exclusion reported.' },
        { text: 'How many new customers joined each month?', bucket: 1, why: 'Signup dates exist, but 5,037 orders pre-date signup, so “new” needs a definition: signup date or first order.' },
        { text: 'What share of deliveries are still In Transit?', bucket: 1, why: 'The status exists, but 842 In Transit deliveries were dispatched before 2026, so the status looks stale.' },
        { text: 'Was last quarter’s promotion worth the money?', bucket: 2, why: 'There are no promotion dates, promotion costs or discount fields in the records.' },
        { text: 'Which delivery zone has the most failures?', bucket: 2, why: 'There are regions and countries, but no zones.' },
        { text: 'Which courier is slowest?', bucket: 2, why: 'No courier is recorded anywhere.' },
        { text: 'Why do customers cancel?', bucket: 2, why: 'The orders table has a status but no reason for cancellation.' }
      ],
      hints: [
        'Ask: does every field the question needs exist in one of the eight tables? If yes, does a gap or a word definition need handling first?',
        'Two are clean yes, four are yes with care, and four cannot be answered at all.'
      ],
      solution: `<p><b>Yes, from the records:</b> orders per month, and the best-selling category.<br><b>Yes, but handle a gap first:</b> revenue by country (definition and join), average delivery time (leave out undated deliveries), new customers per month (define “new”), and the In Transit share (stale statuses).<br><b>No:</b> promotion return, delivery zones, couriers, and reasons for cancellation.</p>`
    },
    {
      id: 'fd-4-2-ex2',
      type: 'exercise',
      kind: 'pick',
      title: 'Which checks belong in Stage 2?',
      body: `<p>Before any analysis for the board report, tick <b>every</b> check that a careful analyst would make.</p>`,
      options: [
        'Nothing, because TradeFlow’s data is first-party and therefore always ready to use',
        'How far back the orders go, to be sure a 12-month comparison is possible',
        'Where the country for each order comes from, because the orders table has none',
        'The colour of the chart that will go in the final slides',
        'Which revenue definition the board expects, because gross, net and paid give three different totals',
        'How many promotions ran last quarter, using the promotion costs in the records'
      ],
      correct: [1, 2, 4],
      why: [
        'Wrong. First-party data can still contain serious gaps, as the Data Quality Report in Module 3 showed.',
        'Right. TradeFlow’s orders cover 42 months, so a 12-month comparison works. If they covered only 10 months, the question would need changing.',
        'Right. Country lives on the customers table, so every revenue-by-country number needs a join through the customer.',
        'Wrong. Chart colour is a Stage 6 concern. It has no place in the data check.',
        'Right. Gross, net of cancellations and returns, and Paid give three different totals, and the board must know which one it sees.',
        'Wrong. The records hold no promotion data at all. A careful analyst notices the absence and says so.'
      ],
      hints: [
        'Stage 2 checks that the data exists, reaches back far enough, and can be joined to what the question needs.',
        'Three checks are right: the date range, the missing country on orders, and the revenue definition.'
      ],
      solution: `<p>Good Stage 2 checks: how far back the orders go (42 months), where each order’s country comes from (the customers table), and which revenue definition is meant. Not Stage 2: assuming first-party data is ready, picking chart colours, or looking for promotion costs that the records do not hold.</p>`
    },
    {
      type: 'explain',
      title: 'Stage 3: prepare the wood before you build',
      body: `<p>Imagine making a table from wood that arrived with knots, rough edges and uneven lengths. Cutting and sanding is not the exciting part. But skip it, and the finished table wobbles. Data preparation is the same: it makes everything built on top of it solid.</p>
<p>Three rules keep preparation honest.</p>
<ol>
<li><b>Clean only what the questions need.</b> Do not polish every column. Fix what would change an answer.</li>
<li><b>Never overwrite the raw data.</b> Work on a copy, so the original is always there to check against.</li>
<li><b>Record every change.</b> If you cannot say what you changed and why, nobody, including you next month, can trust the result.</li>
</ol>
<p>Here is the preparation list for the TradeFlow board report. It comes straight from the audit you wrote in Module 3.</p>
<table class="mini">
<tr><th>Task</th><th>Why it matters for the questions</th></tr>
<tr><td>Choose one revenue definition and write it on every chart</td><td>Question 1 gives three different answers otherwise</td></tr>
<tr><td>Attach each order’s country from its customer</td><td>Questions 1, 3 and 5 are by country</td></tr>
<tr><td>Work out delivery time only where a delivery date exists, and report how many were left out</td><td>Question 3: 1,239 deliveries (13.0%) have no date, on purpose</td></tr>
<tr><td>Decide whether “new customer” means signup date or first order date</td><td>Question 4: 5,037 orders pre-date signup</td></tr>
<tr><td>Flag the 842 old deliveries still In Transit, without changing them</td><td>Question 3: the status may be stale, and only logistics can say</td></tr>
<tr><td>Flag the 897 Cancelled or Returned orders still marked Paid</td><td>Question 1: 141,520,209.85 hangs on this</td></tr>
</table>
<p>Just as important is what is <b>not</b> on the list. Country names have no spelling variants, every date uses one format, and every amount is numeric, so standardising countries, fixing date formats and clearing text from number columns are not needed here. Quantities run from 1 to 5, and prices from 577.07 to 84,081.85, and these are real products, not mistakes, so no outlier should be removed. <b>Do not repair what is not broken.</b></p>
<p>Preparation is also <b>iterative</b>: you clean, check, spot something else, and clean again. That is normal, not failure.</p>`
    },
    {
      id: 'fd-4-2-c2',
      type: 'check',
      title: 'You must correct 50 customer emails that are in capital letters, because a later step matches customers by email. What is the safest way to do it?',
      body: `<p>Think about how you would later explain, or undo, what you did.</p>`,
      options: [
        'Edit the original table directly, because it is quicker and there is only one table to keep',
        'Work on a copy of the data, make the change there, and write down what was changed and why',
        'Make the change in your head when you need it, and remember to do the same next time',
        'Leave the capitals alone and hope the matching works anyway'
      ],
      answer: 1,
      why: [
        'Changing the original destroys the evidence. If the change turns out to be wrong, there is nothing to go back to.',
        'Yes. The raw data stays untouched, the change is applied to a copy, and a note records what changed and why. Anyone can check or reverse it.',
        'An undocumented change cannot be repeated or checked. Memory is not a record.',
        'Mixed capitals would make the same person look like two customers, which breaks the matching the step relies on.'
      ]
    },
    {
      id: 'fd-4-2-ex3',
      type: 'exercise',
      kind: 'sort',
      title: 'Do it, flag it, or leave it?',
      body: `<p>For the TradeFlow board report, decide what to do with each item. <b>Do before analysing</b> means a task you complete in Stage 3. <b>Flag in the report</b> means the issue is real and affects an answer, but only someone else can settle it, so it is reported, not changed. <b>Leave alone</b> means it does not affect these five questions.</p>`,
      buckets: ['Do before analysing', 'Flag in the report', 'Leave alone'],
      items: [
        { text: 'Choose one definition of revenue, and write it on every chart', bucket: 0, why: 'A definition decision belongs to you, and it must be made before any total is calculated.' },
        { text: 'Attach each order’s country by looking it up on the customer record', bucket: 0, why: 'Needed for every by-country question, and fully within your control.' },
        { text: 'Calculate delivery time only for deliveries that have a delivery date', bucket: 0, why: 'This handles the blank-on-purpose dates correctly. Report how many were left out.' },
        { text: 'Decide whether “new customer” means signup date or first order date', bucket: 0, why: 'Your choice, and it changes question 4. Make it early and state it.' },
        { text: '842 deliveries dispatched before 2026 are still In Transit', bucket: 1, why: 'Likely stale, but only the logistics team knows the truth. Report it, do not change it.' },
        { text: '897 Cancelled or Returned orders still show a Paid payment, worth 141,520,209.85', bucket: 1, why: 'Whether the money was refunded is for the payment team. Flag it and state which revenue definition you used.' },
        { text: '5,037 orders are dated before the customer’s signup date', bucket: 1, why: 'Only the system’s owners can say what signup date records. Flag it, and note its effect on question 4.' },
        { text: '50 customer emails are in capital letters', bucket: 2, why: 'None of the five questions uses email, so this changes no answer.' },
        { text: '58 customers have no email address', bucket: 2, why: 'Email is not used by any of the five questions. Leave it.' },
        { text: 'Every quantity and price is positive and every date has one format', bucket: 2, why: 'Already healthy, so there is nothing to repair. Do not repair what is not broken.' }
      ],
      hints: [
        'Ask: does it change an answer? If it does and you can decide, do it. If it does but someone else must decide, flag it. If it does not, leave it.',
        'Four items are tasks you do, three are flags, and three are leave alone.'
      ],
      solution: `<p><b>Do before analysing:</b> choose the revenue definition, attach each order’s country, calculate delivery time only on dated deliveries, and decide what “new customer” means.<br><b>Flag in the report:</b> the 842 stale In Transit deliveries, the 897 Cancelled or Returned orders marked Paid, and the 5,037 orders before signup.<br><b>Leave alone:</b> the capital-letter emails, the missing emails, and the valid quantities, prices and dates.</p>`
    },
    {
      id: 'fd-4-2-ex4',
      type: 'exercise',
      kind: 'order',
      title: 'The preparation routine',
      body: `<p>These six steps describe a safe way to prepare data, but they are jumbled. Put them in the order an analyst should follow.</p>`,
      steps: [
        'Keep an untouched copy of the raw data, and do all work on a second copy',
        'List the quality issues that could change an answer to the questions',
        'For each issue, decide whether to fix it, flag it, or leave it alone',
        'Apply the fixes, and record every change and the reason for it',
        'Re-check the data, to see that the fixes worked and nothing new broke',
        'Hand the prepared data over together with the list of what was changed and what was flagged'
      ],
      why: [
        'The raw copy protects you. Everything else can be undone because it exists.',
        'Looking only for issues that matter keeps the work focused on the questions.',
        'Each issue gets a deliberate decision, so nothing is changed on impulse.',
        'A change without a record cannot be checked by anyone.',
        'Fixing one thing can break another, so checking again is part of the job.',
        'The prepared data and its change log travel together, so the next person can trust it.'
      ],
      hints: [
        'First protect the original, then find the issues that matter, decide, act and record, check again, and hand over.',
        'The order is: keep raw copy, list issues, decide per issue, apply and record, re-check, hand over with notes.'
      ],
      solution: `<p>The order is: <b>keep a raw copy</b>, <b>list the issues that matter</b>, <b>decide fix, flag or leave for each</b>, <b>apply the fixes and record each one</b>, <b>re-check</b>, and <b>hand over the data with the change notes</b>. The three rules behind it: clean only what the questions need, never overwrite the raw data, and record every change.</p>`
    },
    {
      id: 'fd-4-2-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Checkpoint: map the marketing questions to data',
      body: `<p>Look back at the questions you wrote in Lesson 4.1 for the Head of Marketing’s promotion request (your saved answer is shown below the box). For <b>each question</b>, name <b>the data fields you would need</b>, <b>the TradeFlow table they would most likely come from</b>, and <b>one gap or quality concern</b> to check before starting. If a question needs data that TradeFlow’s records simply do not hold, say so plainly and say what you would do about it. Aim for at least 90 words.</p>`,
      showEarlier: [
        { id: 'fd-4-1-ex5', label: 'Your Lesson 4.1 questions for Marketing' }
      ],
      placeholder: 'Question 1 needs ... from the ... table. A gap to check: ... Question 2 needs ...',
      minWords: 90,
      criteria: [
        'Every one of your questions is covered, and none is skipped',
        'For each question you named specific data fields, not just a general area such as “sales data”',
        'For each question you named a likely TradeFlow table, such as orders, order_items, payments or customers',
        'You gave a real gap or quality concern for each, such as the order date range, customers with orders before signup, or Cancelled orders still marked Paid',
        'You noticed that promotion dates and costs are not in TradeFlow’s records, and said what you would do, such as asking Marketing for them or changing the question'
      ],
      pass: 4,
      hints: [
        'Take your questions one at a time and ask: which columns would a number come from, and in which table do they live?',
        'The promotion itself is the missing ingredient: which dates did it run, and what did it cost? Say where you would get that.'
      ],
      solution: `<p>A model answer, for questions like those in the model answer to 4.1:</p>
<p><b>Orders per week during the promotion against before.</b> Needs the order date and order id, from <code>orders</code>, plus the promotion’s start and end dates. Gap: the records hold no promotion dates, so I would ask Marketing for them. I would also check that Cancelled orders are handled in the same way in both periods.</p>
<p><b>Average order value.</b> Needs quantity and unit price from <code>order_items</code>, or the payment amount from <code>payments</code>. Gap: the two can differ in definition (gross payments or net of Cancelled and Returned), so I would state which I use. Also 897 Cancelled or Returned orders still show Paid.</p>
<p><b>New against existing customers.</b> Needs the signup date from <code>customers</code> and order dates from <code>orders</code>. Gap: 5,037 orders pre-date the signup date, so “new” has to be defined as signup date or first order, and I would say which.</p>
<p><b>Second order within 60 days.</b> Needs customer id and order date from <code>orders</code>. Gap: the history must be long enough to see 60 days after the promotion. The records stop at 2026-06-30, so a late promotion could not be followed.</p>
<p><b>Cost against revenue gained.</b> Needs promotion cost, which is <b>not in any TradeFlow table</b>. I would ask Marketing for the spend, or remove this question until it exists.</p>`
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>Back at your desk with Amina. She asks, <i>“Do we have the ingredients?”</i> and now you can answer in a minute, with a table. <i>“Yes for four of the five questions, with three things to handle: which revenue definition we use, how we define a new customer, and leaving the undated deliveries out of the delivery-time average. We do not hold promotion data, so I suggest we ask Marketing for it.”</i> Amina nods. You have spent an hour and saved a day, and, more importantly, nothing will surprise you in Stage 4.</p>
<p>In this lesson you learned to:</p>
<ul>
<li>Map each question to the data it needs, the table that holds it, and a gap to check</li>
<li>Say plainly when the records cannot answer a question, and offer options</li>
<li>Follow three rules of preparation: clean only what the questions need, never overwrite the raw data, record every change</li>
<li>Decide for each issue whether to fix it, flag it or leave it</li>
<li>Avoid repairing what is not broken</li>
</ul>
<p><b>Interview-style questions:</b></p>
<ol>
<li>How do you decide what data you need for an analysis?</li>
<li>You discover that 15% of a key column is missing. What do you do?</li>
<li>Why does data preparation take so much of an analyst’s time?</li>
<li>How do you keep track of the changes you make to data?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> I start from the questions, not from the tables. For each question I list the measure, the groups and the dates it needs, then find which tables hold them, and check how far back they go and whether the pieces can be joined. I write down every gap before starting, and I say plainly when a question needs data we do not hold.</p>
<p><b>2.</b> First I ask why it is missing. If the blanks are on purpose, such as a delivery date for a parcel not yet delivered, I keep the rows and handle them carefully. If they are real gaps, I check whether they are concentrated in one group, and I decide whether the column can still answer the question. Either way I document how many were affected and how I handled them, and I flag it in the report. I do not delete or fill in values to make the problem disappear.</p>
<p><b>3.</b> Because real data comes from people and systems that make mistakes, and everything built on top of it depends on it. It is also iterative: fixing one issue often reveals another. It takes time because skipping it costs far more time later, when an error is found in the middle of the analysis or, worse, after the presentation.</p>
<p><b>4.</b> I never change the raw data. I work on a copy, and I keep a change log that records what was changed, how many records were affected, and why. Anyone reading my work can then check it, repeat it, or undo it.</p>
</details>
<p><b>Coming next, Lesson 4.3: Analyse and interpret.</b> The ingredients are ready. Now you cook. In the next lesson you will run the real numbers behind the board report, see Kenya emerge as TradeFlow’s growth leader, and learn the difference between a finding and an interpretation. You will also learn why “the data suggests” is sometimes the most honest sentence an analyst can write.</p>`
    }
  ]
});
