LESSONS.push({
  id: 'fd-3-5',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '3.5 The audit and the Data Quality Report',
  intro: `It is Thursday of your fifth week at TradeFlow. Amina calls you into her office. <i>“Mr. Okafor wants to know whether he can trust TradeFlow’s data,”</i> she says. <i>“Not a lecture. A report he can read in five minutes, that tells him what is healthy, what is broken, and what to do next. You have spent this week learning to do exactly that. It is yours.”</i> (The request is <b>imagined</b>, but every number in the report you will write is real.) This lesson is the capstone of Module 3. You will learn a <b>six-step audit</b>, practise it on a small messy table, learn how to judge which problems matter most, and then write a full <b>Data Quality Report</b> on TradeFlow. Nothing is new here except the order. You already own every tool.`,
  steps: [
    {
      type: 'explain',
      title: 'The six-step audit',
      body: `<p>A pilot does not fly by memory. She works through a checklist, the same one every time, so nothing is forgotten. An <b>audit</b> is the analyst’s checklist for data. Here it is in six steps.</p>
<ol>
<li><b>Understand the data.</b> For every table, say what one row stands for, where the data came from, and how the key words are defined. (Lessons 3.2 and 3.3.)</li>
<li><b>Profile the data.</b> Count rows, count blanks, find the smallest and largest values, list the different values in each category column. This is looking before judging.</li>
<li><b>Test the six dimensions.</b> Completeness, accuracy, consistency, validity, timeliness and uniqueness, one at a time. (Lesson 3.4.)</li>
<li><b>Classify each finding.</b> Error, real but odd, or needs a question. (Lesson 3.4.)</li>
<li><b>Measure the impact.</b> How many rows, what share, and which decisions would be damaged? Then rank the findings.</li>
<li><b>Report and recommend.</b> Write the findings in a fixed shape, say what is healthy, and give next steps with names against them.</li>
</ol>
<div class="callout analogy"><b>The big idea:</b> an audit is not a hunt for bad news. It is a fair measurement. A good report is as clear about what is <b>healthy</b> as it is about what is broken, because the reader needs to know what they can safely use.</div>
<p>The order matters. If you test dimensions before you understand the tables, you will mistake a blank-on-purpose for a mistake. If you report before you measure impact, you will shout equally about a 0.1% problem and a 50% one.</p>`
    },
    {
      id: 'fd-3-5-c1',
      type: 'check',
      title: 'You are handed a table you have never seen. Which step comes first?',
      body: `<p>Think about what you need to know before any number you calculate can mean something.</p>`,
      options: [
        'Test the six dimensions, to find the problems quickly',
        'Write the report, and fill in the numbers later',
        'Fix every problem you can spot, so the table is clean',
        'Understand the data: what one row stands for, where it came from, and how its terms are defined'
      ],
      answer: 3,
      why: [
        'Without understanding the table first, you cannot tell a real problem from a blank that is there on purpose.',
        'A report written before the work is guesswork dressed up as an answer.',
        'Fixing before measuring changes the evidence. You would no longer know what the data looked like when it arrived.',
        'Yes. Everything else rests on this. What one row stands for, who recorded it and what its words mean decide how every later number should be read.'
      ]
    },
    {
      type: 'explain',
      title: 'Practice table: a small messy sample',
      body: `<p>Here is a small <b>imagined</b> sample of a customer table, with eight rows. Read it carefully. Every row hides something.</p>
<table class="mini">
<tr><th>#</th><th>name</th><th>email</th><th>country</th><th>signup_date</th><th>first_order</th><th>last_updated</th></tr>
<tr><td>1</td><td>Ada Obi</td><td>ada@mail.com</td><td>Nigeria</td><td>2025-03-02</td><td>2025-03-05</td><td>2026-05-10</td></tr>
<tr><td>2</td><td>ada obi</td><td>ADA@MAIL.COM</td><td>nigeria</td><td>2025-03-02</td><td>2025-03-05</td><td>2026-05-10</td></tr>
<tr><td>3</td><td>Kofi Mensah</td><td></td><td>Ghana</td><td>2025-04-10</td><td>2025-04-12</td><td>2026-04-02</td></tr>
<tr><td>4</td><td>Wanjiku Kamau</td><td>wk@mail.com</td><td>Kenya</td><td>2026-13-05</td><td>2026-02-01</td><td>2026-03-11</td></tr>
<tr><td>5</td><td>Peter Dlamini</td><td>pd@mail</td><td>South Africa</td><td>2024-07-19</td><td>2024-07-20</td><td>2026-01-30</td></tr>
<tr><td>6</td><td>Grace Uwase</td><td>gu@mail.com</td><td>Rwanda</td><td>2026-03-01</td><td>2025-12-20</td><td>2026-05-20</td></tr>
<tr><td>7</td><td>Samuel Eze</td><td>se@mail.com</td><td>Rwanda</td><td>2025-09-14</td><td>2025-09-18</td><td>2026-02-14</td></tr>
<tr><td>8</td><td>Chidinma Okoro</td><td>co@mail.com</td><td>Nigeria</td><td>2021-06-01</td><td>2021-06-03</td><td>2022-02-10</td></tr>
</table>
<p>One more fact, from outside the table: you phone Samuel Eze, and he tells you he lives in <b>Nigeria</b>. And Chidinma Okoro’s record is used each month to plan deliveries to her address, which she changed in 2025.</p>
<p>Your job in the next exercise is to name, for each of eight problems, the <b>main dimension</b> that is broken. Remember: name the main one, then say what else breaks.</p>`
    },
    {
      id: 'fd-3-5-ex1',
      type: 'exercise',
      kind: 'sort',
      title: 'Sort the problems in the sample table into dimensions',
      body: `<p>Look back at the sample table. Sort each problem under the <b>main</b> dimension it breaks. The table and its people are <b>imagined</b>.</p>`,
      buckets: ['Completeness', 'Accuracy', 'Consistency', 'Validity', 'Timeliness', 'Uniqueness'],
      items: [
        { text: 'Row 2 repeats row 1: same person and same dates, with different capital letters', bucket: 5, why: 'The same real person is recorded twice. Uniqueness. (It also breaks consistency, because of the capitals, but the repeat is the bigger problem.)' },
        { text: 'Row 2 writes the country as “nigeria” while row 1 writes “Nigeria”', bucket: 2, why: 'The same kind of value is written two ways. Consistency.' },
        { text: 'Row 3 has no email address', bucket: 0, why: 'A value that should be there is missing. Completeness.' },
        { text: 'Row 4 has a signup date in month 13', bucket: 3, why: 'There is no month 13, so the value breaks the rules for a date. Validity.' },
        { text: 'Row 5 has an email that stops after “@mail”', bucket: 3, why: 'An email needs an ending such as .com, so the format is broken. Validity.' },
        { text: 'Row 6 has a first order dated before the customer signed up', bucket: 2, why: 'Two dates in the same row contradict each other. Consistency.' },
        { text: 'Row 7 says Rwanda, but a phone call shows the customer lives in Nigeria', bucket: 1, why: 'The record does not match the real world, which only an outside check can show. Accuracy.' },
        { text: 'Row 8 was last updated in 2022, but is used to plan deliveries to an address that changed in 2025', bucket: 4, why: 'The record is too old for today’s decision. Timeliness.' }
      ],
      hints: [
        'For each problem ask: is something missing, untrue, contradicting other data, breaking a rule, too old, or repeated?',
        'Two problems are consistency, two are validity, and each of the other four dimensions has exactly one problem.'
      ],
      solution: `<p><b>Completeness:</b> row 3, no email.<br><b>Accuracy:</b> row 7, the phone call shows a different country.<br><b>Consistency:</b> “nigeria” against “Nigeria”, and row 6 ordering before signup.<br><b>Validity:</b> row 4’s month 13, and row 5’s incomplete email.<br><b>Timeliness:</b> row 8, last updated in 2022.<br><b>Uniqueness:</b> row 2 repeating row 1.</p>`
    },
    {
      id: 'fd-3-5-ex2',
      type: 'exercise',
      kind: 'order',
      title: 'Put the six audit steps in order',
      body: `<p>These are the six steps of the audit, but they are jumbled. Put them in the order an analyst should do them.</p>`,
      steps: [
        'Understand the data: what one row stands for, where it came from, how its terms are defined',
        'Profile the data: count rows and blanks, find smallest and largest values, list the categories',
        'Test the six dimensions, one at a time',
        'Classify each finding as an error, real but odd, or needs a question',
        'Measure the impact: how many rows, what share, and which decisions are affected',
        'Report and recommend: write each finding in the five-line shape, say what is healthy, and give next steps'
      ],
      why: [
        'Start by understanding, because it decides how every later number should be read.',
        'Then look before you judge. Profiling shows you what is actually in the table.',
        'With the profile in hand, test each dimension in turn, so none is forgotten.',
        'Each finding then gets a kind, which decides what may be done with it.',
        'Impact turns a list into a ranking. A problem touching half the data is not the same as one touching 0.1%.',
        'The report comes last, because it can only say what the earlier steps have found.'
      ],
      hints: [
        'The order goes: understand, look, test, classify, measure, report.',
        'Think of it as a path: first learn what the table is, then profile it, then test it, then name each finding, then weigh them, and finally write.'
      ],
      solution: `<p>The order is: <b>understand</b>, <b>profile</b>, <b>test the dimensions</b>, <b>classify</b>, <b>measure the impact</b>, <b>report and recommend</b>. A useful way to remember it: <i>learn, look, test, name, weigh, write.</i></p>`
    },
    {
      type: 'explain',
      title: 'Which problems matter most?',
      body: `<p>A report that lists twenty problems with equal weight helps nobody. Step 5 is about <b>ranking</b>. Two questions do most of the work: <b>how much of the data is touched</b>, and <b>which decisions would be damaged</b>. Here is TradeFlow’s full list, with both.</p>
<table class="mini">
<tr><th>Finding</th><th>How much</th><th>Decision it threatens</th></tr>
<tr><td>Orders dated before the customer’s signup date</td><td>5,037 orders (50.4%)</td><td>Anything built on how long a customer has been with TradeFlow</td></tr>
<tr><td>Orders handled by staff hired after the order date</td><td>4,927 orders (49.3%)</td><td>Any comparison by employee or role, such as cancellations by role</td></tr>
<tr><td>Cancelled (460) or Returned (437) orders still marked Paid</td><td>897 orders, 141,520,209.85 in payments</td><td>Revenue and cash figures</td></tr>
<tr><td>Completed orders with a Pending (457) or Failed (326) payment</td><td>783 orders (7.8%)</td><td>Reports of money collected</td></tr>
<tr><td>Deliveries dispatched before 2026 and still In Transit</td><td>842 of 966 In Transit (87.2%)</td><td>Delivery-time analysis and models</td></tr>
<tr><td>Customers with no email</td><td>58 of 2,000 (2.9%)</td><td>Email campaigns</td></tr>
<tr><td>Order lines identical except the id</td><td>28 of 25,000 (about 0.1%)</td><td>Line-level totals, only slightly</td></tr>
<tr><td>Emails in capitals, and names with titles</td><td>50 emails; 38 titles, 41 suffixes</td><td>Matching and de-duplicating customers</td></tr>
</table>
<p>Look at the table like an owner. The biggest shares sit at the top, but share is not everything: the <b>897 orders</b> are a smaller share, yet they carry <b>141,520,209.85</b> of money, and money is what Mr. Okafor asks about. The <b>28 duplicates</b> are a real finding, but a tiny one.</p>
<div class="callout tip"><b>Ranking rule.</b> Put first the findings that touch the <b>most data</b> or the <b>most money</b> or the <b>most important decision</b>. Put the small, cosmetic ones last, and do not leave them out: they cost a sentence, and the reader should know you saw them.</div>
<p>Also note what is <b>healthy</b>: every key is unique, no row points to a missing row, every quantity and price is positive, and every date has one format. Put that in the report too.</p>`
    },
    {
      id: 'fd-3-5-c2',
      type: 'check',
      title: 'Mr. Okafor mostly cares about money. Which finding should lead the findings section of the report?',
      body: `<p>Use the ranking table above: think about how much data is touched and how much money is attached.</p>`,
      options: [
        '58 customers with no email address (2.9%)',
        '897 Cancelled or Returned orders still marked Paid, carrying 141,520,209.85',
        '28 order lines that repeat in every column except the id',
        '50 customer emails written in capital letters'
      ],
      answer: 1,
      why: [
        'A real gap, but a small one, and it touches email campaigns, not money.',
        'Yes. It touches the figure he cares about most. 141,520,209.85 is money that may or may not have been refunded, and only the payment team can say which. That belongs at the top.',
        'Real, but about 0.1% of lines, and its effect on totals is tiny. It belongs near the bottom.',
        'A format problem that can be fixed in seconds, and one that does not change any total. It is a one-line note.'
      ]
    },
    {
      id: 'fd-3-5-ex3',
      type: 'exercise',
      kind: 'pick',
      title: 'Audit judgements',
      body: `<p>Tick <b>every</b> judgement that a careful auditor would make about TradeFlow.</p>`,
      options: [
        'TradeFlow’s data is first-party, so the audit can be skipped',
        'The keys are all unique and no row is an orphan, so the structure is healthy and should be reported as a strength',
        'The revenue figure of Paid payments (1,341,394,728.95) includes money on Cancelled and Returned orders, so it should not be used as money kept without asking the payment team',
        'Duplicates are always the worst problem, so the 28 identical lines must come first',
        'Findings should be ranked by how much they affect decisions, not only by how many rows they touch',
        'The audit is finished as soon as the first serious problem is found'
      ],
      correct: [1, 2, 4],
      why: [
        'Wrong. First-party only means you can investigate. TradeFlow’s own records contain several serious problems.',
        'Right. A report that names only problems makes the reader doubt everything. Say what can be trusted, too.',
        'Right. The Paid total carries 141,520,209.85 on orders that were Cancelled or Returned. Whether that money was refunded is a question for the payment team.',
        'Wrong. No dimension is always worst. The 28 identical lines are about 0.1% of the lines. Impact decides the order.',
        'Right. A problem touching a small share of rows can still damage a big decision, and the other way round.',
        'Wrong. One finding is the start of an audit. The six steps exist so that nothing is skipped.'
      ],
      hints: [
        'A careful auditor reports strengths, questions the money numbers, and ranks by impact. She does not skip steps, stop early, or rank by problem type.',
        'Three judgements are good: the strengths, the Paid total caution, and ranking by decision impact.'
      ],
      solution: `<p>Good judgements: report the healthy structure as a strength; do not treat the Paid total as money kept without asking the payment team; and rank findings by their effect on decisions. Poor judgements: skipping the audit because the data is first-party, putting duplicates first by default, and stopping at the first problem.</p>`
    },
    {
      id: 'fd-3-5-ex4',
      type: 'exercise',
      kind: 'rubric',
      title: 'Write one finding in report style',
      body: `<p>Choose <b>one</b> of these real TradeFlow findings, and write it as a report entry in the five-line shape (finding, dimension, evidence, kind and impact, next step). Aim for at least 70 words.</p>
<ul>
<li>460 Cancelled and 437 Returned orders still have a payment marked Paid (897 orders, 141,520,209.85 in payments).</li>
<li>457 Completed orders have a Pending payment, and 326 Completed orders have a Failed payment (783 orders, 7.8%).</li>
<li>4,927 orders (49.3%) were handled by a member of staff hired after the order date.</li>
</ul>`,
      placeholder: 'Finding: ... Dimension: ... Evidence: ... Kind and impact: ... Next step: ...',
      minWords: 70,
      criteria: [
        'You stated the finding clearly, in plain words that a non-technical reader can follow',
        'You named a main dimension that fits, and said what else may break',
        'Your evidence gives a count and a share or amount, using the numbers from the list',
        'You said whether it is an error, real but odd, or needs a question, and named the decision it threatens',
        'Your next step is specific: it names who to ask, or what to do, and does not change data on a guess'
      ],
      pass: 4,
      hints: [
        'Use the five lines in order: finding, dimension, evidence, kind and impact, next step. One or two sentences each.',
        'For the next step, think about who owns the system that holds the data: payment team, HR, or order system owners.'
      ],
      solution: `<p>A model answer:</p>
<p><b>Finding:</b> orders that were Cancelled or Returned still show a payment marked Paid. <b>Dimension:</b> consistency, because the order status and the payment status disagree (it may also touch accuracy, if money really was kept). <b>Evidence:</b> 460 Cancelled and 437 Returned orders, 897 in all, carry Paid payments worth 141,520,209.85. <b>Kind and impact:</b> this needs a question, because the data cannot say whether the money was refunded or the status was simply never updated. It threatens any revenue or cash figure that counts Paid payments, which is about 10.6% of the Paid total of 1,341,394,728.95. <b>Next step:</b> ask the payment team whether refunds are recorded in a separate place, and until they answer, do not report the Paid total as money kept.</p>`
    },
    {
      type: 'explain',
      title: 'Your capstone: the Data Quality Report',
      body: `<p>Now write the report for Mr. Okafor. It has <b>five sections</b>, and it should be readable in five minutes by someone who has never seen a TradeFlow table.</p>
<ol>
<li><b>Summary.</b> The verdict in three or four sentences: can he trust the data, for what, and for what not yet?</li>
<li><b>What is healthy.</b> The tests TradeFlow passes, so he knows what he can rely on.</li>
<li><b>Findings.</b> At least <b>four</b> entries, ranked by impact, each in the five-line shape. Use real numbers and shares.</li>
<li><b>Impact on decisions.</b> Which decisions are safe, which are at risk, and which need an answer first.</li>
<li><b>Next steps.</b> The questions to ask, in priority order, each with the team who can answer it. Nothing is changed in the data until they do.</li>
</ol>
<p>Below the box you will find your saved answers from the earlier lessons of this module. Use them. They are your raw material, and the details you wrote there came from your own work.</p>
<p>Two reminders. Anything not in TradeFlow’s records must be marked <b>imagined</b>. And the report states what is <i>known</i> and what must be <i>asked</i>: it does not guess.</p>`
    },
    {
      id: 'fd-3-5-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Capstone: the TradeFlow Data Quality Report',
      body: `<p>Write the Data Quality Report for Mr. Okafor in five sections: <b>1. Summary</b>, <b>2. What is healthy</b>, <b>3. Findings</b> (at least four entries, ranked by impact), <b>4. Impact on decisions</b>, and <b>5. Next steps</b>. Use real TradeFlow numbers. Aim for at least 250 words, and take your time.</p>`,
      showEarlier: [
        { id: 'fd-3-1-ex5', label: 'Your Lesson 3.1 written answer' },
        { id: 'fd-3-2-ex5', label: 'Your Lesson 3.2 table sketch' },
        { id: 'fd-3-3-ex5', label: 'Your Lesson 3.3 outside source' },
        { id: 'fd-3-4-ex5', label: 'Your Lesson 3.4 report entries' }
      ],
      placeholder: '1. Summary: ...\n2. What is healthy: ...\n3. Findings:\n   (a) ...\n   (b) ...\n   (c) ...\n   (d) ...\n4. Impact on decisions: ...\n5. Next steps: ...',
      minWords: 250,
      criteria: [
        'All five sections are present, in order, and clearly marked',
        'The summary gives a plain verdict: what can be trusted now and what cannot yet',
        'The healthy section names real passes, such as unique keys, no orphans, valid quantities, prices and dates',
        'At least four findings are written in the five-line shape, ranked by impact, each with a real count and share or amount',
        'The report links findings to decisions, such as revenue figures, delivery-time models or staff comparisons',
        'The next steps name specific teams and questions, and nothing in the data is changed on a guess'
      ],
      pass: 5,
      hints: [
        'Work from your saved answers below the box, and from the ranking table in this lesson. Start with the summary last, so that it says what the rest says.',
        'Rank by impact: the money (897 orders, 141,520,209.85), then the dates (5,037 and 4,927 orders), then the deliveries (842 stale), then the small ones (58 emails, 28 lines).'
      ],
      solution: `<p>A model answer:</p>
<p><b>1. Summary.</b> TradeFlow’s data is structurally sound, but several fields contradict each other. It can be trusted for counts of orders and for product and category analysis. It should not yet be used for money-kept figures, for comparisons by employee, or for delivery-time models until four questions are answered.</p>
<p><b>2. What is healthy.</b> Every key is unique, no row points to a missing row (zero orphans), every quantity and price is positive, and every date uses one format. The 1,239 blank delivery dates are on purpose: every one is In Transit or Failed.</p>
<p><b>3. Findings, ranked.</b> (a) <b>Cancelled or Returned orders marked Paid.</b> Consistency. 897 orders (460 Cancelled, 437 Returned) carry 141,520,209.85. Needs a question. Ask the payment team whether refunds are recorded elsewhere. (b) <b>Orders before signup.</b> Consistency. 5,037 of 10,000 orders (50.4%) pre-date the customer’s signup. Needs a question. Ask the customer system’s owners what signup date records. (c) <b>Staff hired after the order.</b> Consistency. 4,927 orders (49.3%). Needs a question. Ask HR whether orders were reassigned. (d) <b>Stale In Transit.</b> Timeliness. 842 of 966 In Transit deliveries (87.2%) were dispatched before 2026. Needs a question. Ask logistics. I would also list, briefly: 783 Completed orders with a Pending or Failed payment, 58 missing emails (2.9%), 28 identical lines, and 50 capital-letter emails.</p>
<p><b>4. Impact on decisions.</b> Safe: order counts, product and category analysis. At risk: revenue kept, because of finding (a); any analysis of customer tenure, because of (b); any comparison by employee or role, because of (c); and delivery-time models, because of (d).</p>
<p><b>5. Next steps.</b> In priority order: payment team (refunds), customer system owners (signup date), HR (staff assignment dates), logistics (old In Transit parcels). No data is changed until they answer.</p>`
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>Back in Amina’s office, you hand over a five-minute report. Mr. Okafor reads the summary and says, <i>“So I can trust the order counts, but not the money-kept figure yet. And you have four questions for four teams.”</i> That is exactly right. A clear report has turned a vague worry (“is the data any good?”) into a short list of actions with names beside them. You have also finished <b>Module 3</b>, and with it <b>the data side of the analyst’s foundations</b>.</p>
<p>In this lesson you learned to:</p>
<ul>
<li>Follow a six-step audit: understand, profile, test, classify, measure, report</li>
<li>Name the main dimension for each problem in a messy table</li>
<li>Rank findings by how much data and which decisions they touch</li>
<li>Write a finding in report style, with evidence and a next step</li>
<li>Write a full Data Quality Report with five sections</li>
</ul>
<p><b>Interview-style questions:</b></p>
<ol>
<li>Walk me through how you would audit a dataset you have just received.</li>
<li>You find 20 problems. How do you decide which to report first?</li>
<li>How would you explain a data quality problem to a non-technical manager?</li>
<li>What would you do if you found that a key business number was built on suspect data?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> I start by understanding it: what each table stands for, where it came from, and how its terms are defined. Then I profile it, counting rows and blanks and looking at ranges and categories. Next I test the six dimensions (completeness, accuracy, consistency, validity, timeliness, uniqueness), classify each finding as an error, real but odd, or needing a question, measure the impact, and finally report with next steps.</p>
<p><b>2.</b> I rank them by impact: how much of the data each problem touches, how much money is attached, and which decisions it threatens. The small cosmetic problems go at the end in a line each, so the reader knows I saw them, but they do not distract from the big ones.</p>
<p><b>3.</b> I lead with the verdict in plain words: what they can trust and what they cannot yet. I use one real example with a number, such as “897 orders are marked Cancelled or Returned but still show as Paid”, rather than a technical term. And I tell them what I will do next and who I need to ask.</p>
<p><b>4.</b> I tell the owner of the decision straight away, with the evidence and the size of the problem. I do not hide the number or quietly change it. I say which version of the number is safe to use today, and which question must be answered before the other can be used. Then I ask the people who own the source.</p>
</details>
<p><b>Coming next, Module 4: The Analytics Lifecycle, from question to decision.</b> Module 3 taught you to trust, or to question, a table of data. Module 4 puts everything so far into one journey: how an analysis travels from the first question to the decision that follows, and how to close the loop afterwards. You are no longer learning pieces. You are learning the whole job.</p>`
    }
  ]
});
