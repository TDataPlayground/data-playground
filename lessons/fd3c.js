LESSONS.push({
  id: 'fd-3-3',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '3.3 Where data comes from, and how it goes wrong',
  intro: `It is Monday of your fifth week at TradeFlow, and the leadership meeting has just started. Mr. Okafor asks a simple question: <i>“What was our revenue?”</i> Three people answer at once, and they give three different numbers. One says <b>1,581,981,450.50</b>. Another says <b>1,419,860,053.32</b>. A third says <b>1,341,394,728.95</b>. Nobody is lying, and nobody has made an arithmetic mistake. Mr. Okafor looks at Amina, and Amina looks at you. <i>“Before we argue about the answer,”</i> she says, <i>“let us find out where each number came from.”</i> (The meeting is <b>imagined</b>, but all three totals are real. You will rebuild each one in this lesson.) Every number in a report was recorded by someone, somewhere, under some definition. This lesson teaches you to ask the questions that find out who, where, and what exactly.`,
  steps: [
    {
      type: 'explain',
      title: 'Who saw it? Three kinds of source',
      body: `<p>Imagine you want to know what happened at a football match. You could have been <b>in the stadium</b> yourself. You could ask a <b>friend who was there</b> and who tells you what they saw. Or you could read a <b>newspaper report</b> written by a stranger for thousands of readers. The same match, three very different levels of closeness, and three different reasons to trust (or question) what you hear.</p>
<p>Data sources work the same way.</p>
<ul>
<li><b>First-party data</b> is data your own organisation collected, through its own systems. You were in the stadium. TradeFlow’s order system recording an order is first-party.</li>
<li><b>Second-party data</b> is another organisation’s first-party data, which they share with you directly. Your friend who was there. A courier company sending TradeFlow its own delivery log is second-party. The courier saw it first-hand. TradeFlow did not.</li>
<li><b>Third-party data</b> is collected by someone else for general use, and sold or published for anyone. The newspaper. A national statistics office publishing average incomes, or a market research firm publishing industry reports, is third-party.</li>
</ul>
<p>A separate question is <b>internal or external</b>. Internal data lives inside your organisation. External data comes from outside. First-party data is almost always internal. Second-party and third-party data are external.</p>
<div class="callout analogy"><b>The big idea:</b> the further the data is from the person who first recorded it, the more you must ask <b>how it was collected, what it leaves out, and how it defines its terms</b>. Close does not mean perfect, and far does not mean useless. It means you know what questions to ask.</div>`
    },
    {
      type: 'explain',
      title: 'TradeFlow’s own tables',
      body: `<p>All eight of TradeFlow’s tables (customers, regions, employees, products, orders, order items, payments and deliveries) are <b>first-party, internal</b> data. TradeFlow’s own systems recorded every row. That is the best position to be in: you know where the data came from, you can ask the person who built the system, and nobody else decided what to include.</p>
<p>But first-party does <b>not</b> mean clean. You are about to see that TradeFlow’s own records hold real problems. It means you can <b>investigate</b> them, because you can find out who to ask.</p>
<p>The second-party and third-party sources in this lesson are <b>imagined</b>, because TradeFlow’s records contain no outside data at all. Yet analysts nearly always bring outside data in sooner or later, because internal data cannot tell you how you compare with anyone else.</p>`
    },
    {
      id: 'fd-3-3-c1',
      type: 'check',
      title: 'A courier company sends TradeFlow a file of its own delivery times for TradeFlow parcels, under an agreement between the two companies. What kind of source is this, from TradeFlow’s point of view? (imagined)',
      body: `<p>Think about who first recorded the data, and how it reached TradeFlow.</p>`,
      options: [
        'First-party data, because it is about TradeFlow’s parcels',
        'Third-party data, because it is published for the general public',
        'Second-party data: the courier recorded it first-hand and shared it directly with TradeFlow',
        'Internal data, because TradeFlow now holds the file'
      ],
      answer: 2,
      why: [
        'Being about TradeFlow does not make it first-party. First-party means TradeFlow’s own systems recorded it. Here the courier’s systems did.',
        'Third-party data is collected for general use and made widely available. This file was shared directly, for one purpose, between two companies.',
        'Yes. The courier saw the deliveries first-hand and shared the file directly. It is another organisation’s first-party data, which makes it second-party, and external.',
        'Where the file is stored does not decide its source. What matters is who recorded it. The courier did, so it is external.'
      ]
    },
    {
      id: 'fd-3-3-ex1',
      type: 'exercise',
      kind: 'sort',
      title: 'First-party, second-party or third-party?',
      body: `<p>Sort each source, from the point of view of TradeFlow. The TradeFlow tables are real. The rest are <b>imagined</b>.</p>`,
      buckets: ['First-party', 'Second-party', 'Third-party'],
      items: [
        { text: 'TradeFlow’s orders table, recorded by its own order system', bucket: 0, why: 'TradeFlow’s own system recorded it. First-party and internal.' },
        { text: 'TradeFlow’s payments table', bucket: 0, why: 'Also recorded by TradeFlow’s own systems. First-party.' },
        { text: 'TradeFlow’s customers table, built from its own sign-ups', bucket: 0, why: 'TradeFlow collected it directly from its own customers. First-party.' },
        { text: 'A courier company’s delivery log, shared with TradeFlow under a contract (imagined)', bucket: 1, why: 'Recorded first-hand by the courier and shared directly. Second-party.' },
        { text: 'A payment provider’s monthly settlement report, sent only to TradeFlow (imagined)', bucket: 1, why: 'Another organisation’s own records, sent directly to TradeFlow. Second-party.' },
        { text: 'A national statistics office’s published figures for average household income in Kenya (imagined)', bucket: 2, why: 'Collected for general use and available to anyone. Third-party.' },
        { text: 'A market research firm’s report on e-commerce growth in Africa, bought by many companies (imagined)', bucket: 2, why: 'Collected by someone else for general sale. Third-party.' },
        { text: 'A public weather service’s daily rainfall figures for each country (imagined)', bucket: 2, why: 'Published for general use. Third-party.' }
      ],
      hints: [
        'Ask: did TradeFlow’s own systems record it (first), did one other organisation record it and share it directly (second), or was it published for general use (third)?',
        'Three sources are first-party, two are second-party, and three are third-party.'
      ],
      solution: `<p><b>First-party:</b> the orders, payments and customers tables.<br><b>Second-party:</b> the courier’s delivery log and the payment provider’s settlement report.<br><b>Third-party:</b> the national income figures, the market research report and the public weather figures.<br>A useful test is to ask: <i>who first recorded this, and did they share it with just us or with everyone?</i></p>`
    },
    {
      type: 'explain',
      title: 'The same word, different numbers: the definition trap',
      body: `<p>Back to the meeting. Three people gave three totals for <i>revenue</i>. Here is where each one comes from, all from TradeFlow’s own records.</p>
<table class="mini">
<tr><th>Number</th><th>How it is built</th></tr>
<tr><td><b>1,581,981,450.50</b></td><td>Every payment amount added up, whatever the order’s status (10,000 payments). This is the <b>gross</b> figure.</td></tr>
<tr><td><b>1,419,860,053.32</b></td><td>The same, but leaving out orders that were <b>Cancelled</b> or <b>Returned</b>. This is revenue <b>net</b> of cancellations and returns.</td></tr>
<tr><td><b>1,341,394,728.95</b></td><td>Only payments marked <b>Paid</b> (8,461 payments). This is money that has actually been received.</td></tr>
</table>
<p>All three are correct. All three are called “revenue” by somebody. They differ because each one answers a slightly different question: <i>what was ordered, what was kept, and what was paid?</i></p>
<p>Look at the gap between the net figure and the paid figure. There are <b>460 Cancelled</b> and <b>437 Returned</b> orders whose payment is still marked <b>Paid</b>, and those payments add up to <b>141,520,209.85</b>. Whether that money was refunded, or whether the status was simply never updated, is a question for the people who run the payment system. The data alone cannot say.</p>
<div class="callout watch"><b>The definition trap.</b> Here is an <b>imagined</b> version from another business. Marketing says it costs 4,000 to win a new customer: that is the advertising spend divided by new customers. Finance says it costs 7,000: that adds the salaries of the sales team and the cost of the software. Both call it “customer acquisition cost”. Both are right <i>by their own definition</i>. An analyst who combines or compares the two without noticing will produce a confident number that means nothing.</div>
<p>The defence is a single habit. Whenever a number matters, ask: <b>“How exactly is this defined, and who defined it?”</b> Then write the definition next to the number.</p>`
    },
    {
      id: 'fd-3-3-ex2',
      type: 'exercise',
      kind: 'pick',
      title: 'Which responses handle the definition trap well?',
      body: `<p>Mr. Okafor still wants one revenue number for the board. Tick <b>every</b> response that a careful analyst would make.</p>`,
      options: [
        'Ask what decision the number is for, then choose the definition that fits it, and say which one was used',
        'Pick the biggest number, because it looks best in the report',
        'Show all three numbers side by side, with a one-line definition of each',
        'Average the three numbers, to get one “fair” figure',
        'Ask the people who run the payment system why 897 Cancelled or Returned orders still show a Paid payment',
        'Report “revenue” without a definition, because everyone in the room already knows what it means'
      ],
      correct: [0, 2, 4],
      why: [
        'Correct. The right definition depends on the decision. A cash-flow question needs Paid. A sales-performance question may need the net figure. Always name the definition you chose.',
        'Choosing by how good it looks is not analysis. It also invites the awkward moment when Finance quotes a different number.',
        'Correct. Showing all three with their definitions makes the differences visible, so nobody is surprised and the discussion can move on to the decision.',
        'An average of three differently defined numbers answers no question at all. It is a number that nobody can explain or reproduce.',
        'Correct. 460 plus 437 is 897 orders where the status and the payment disagree. The analyst cannot settle this alone, but the people who run the system can.',
        'The meeting has just proved that not everyone means the same thing by “revenue”. A number without a definition cannot be checked or trusted later.'
      ],
      hints: [
        'A good response either picks a definition for a stated reason, shows the definitions openly, or goes to the people who own the source.',
        'Three responses are good. The other three hide the differences, or invent a number nobody can explain.'
      ],
      solution: `<p>Good: choose the definition that fits the decision and say which one you used; show all three numbers with their definitions; and ask the owners of the payment system about the 897 orders where status and payment disagree. Not good: picking the biggest, averaging the three, or reporting “revenue” without saying what it means.</p>`
    },
    {
      type: 'explain',
      title: 'Why data goes wrong: five common causes',
      body: `<p>Data does not go wrong by magic. Almost every problem has one of five causes. Knowing the cause tells you where to look and who to ask. Below, each cause comes with something real from TradeFlow’s records. Where the real records cannot tell us the cause for certain, the explanation is a <b>likely guess</b>, and a guess is something to check, not to assume.</p>
<ul>
<li><b>Human entry.</b> People type things in, and people make slips: capitals, spaces, spelling. <i>In TradeFlow’s records, 50 customer emails are written in capital letters and 58 customers have no email at all.</i> Hand typing is a likely cause.</li>
<li><b>System migrations.</b> When data moves from an old system to a new one, things get lost, changed or reset. <i>Imagined example:</i> after a move to a new system, every old customer shows the migration day as their signup date.</li>
<li><b>Multiple sources combined.</b> Two systems that were never designed to match are joined together, and they disagree on spellings, codes and definitions. <i>In TradeFlow’s records, 460 Cancelled and 437 Returned orders still have a payment marked Paid.</i> An order system and a payment system that do not update each other would produce exactly this.</li>
<li><b>Missing by design.</b> Sometimes a blank is not a mistake: the value does not exist yet. <i>In TradeFlow’s records, 1,239 of the 9,500 deliveries (13.0%) have no delivery date, and every one is In Transit or Failed.</i> A parcel that has not arrived has no arrival date. Likewise, 500 orders have no delivery row at all, and all 500 are Cancelled.</li>
<li><b>Historical accumulation.</b> Data collected over years carries old rules, old staff and old habits. <i>In TradeFlow’s records, 4,927 orders were handled by a member of staff hired after the order date, and 5,037 orders are dated before the customer’s signup date.</i> Records that were later reassigned, back-filled or re-created over the years could explain this, but the data alone does not tell us.</li>
</ul>
<div class="callout tip"><b>Why the cause matters.</b> A typo is fixed by cleaning. A mismatch between systems is fixed by asking the owners of both systems. A blank that is missing by design is <i>not</i> fixed at all: you must leave it blank and treat it correctly. Fixing the wrong cause the wrong way can quietly damage good data.</div>`
    },
    {
      id: 'fd-3-3-c2',
      type: 'check',
      title: 'An analyst finds 1,239 deliveries with no delivery date and decides to fill every blank with the dispatch date, “to tidy the data”. What is the problem?',
      body: `<p>Remember what the 1,239 deliveries have in common.</p>`,
      options: [
        'Nothing, because every row should have a date',
        'These blanks are missing by design: the parcels are In Transit or Failed and have not arrived, so a filled-in date would be false information',
        'The dispatch date is always wrong, so it cannot be used',
        'The analyst should delete the whole deliveries table'
      ],
      answer: 1,
      why: [
        'Not every blank is a problem. A parcel that has not arrived has no arrival date, and forcing one in creates records that say it arrived on the day it left.',
        'Yes. Every one of the 1,239 is In Transit or Failed. The blank carries meaning: it says “not delivered”. Filling it in would erase that meaning and make delivery times look better than they are.',
        'The dispatch date is a normal, valid column. The mistake is using it to invent an arrival date.',
        'Deleting the table throws away the 7,606 delivered records and everything else the table knows. The blanks only need correct handling.'
      ]
    },
    {
      id: 'fd-3-3-ex3',
      type: 'exercise',
      kind: 'sort',
      title: 'Which cause fits best?',
      body: `<p>Sort each situation under the most likely <b>main</b> cause of the problem. Two are real TradeFlow findings. The others are <b>imagined</b>.</p>`,
      buckets: ['Human entry', 'System migration', 'Multiple sources combined', 'Missing by design', 'Historical accumulation'],
      items: [
        { text: 'One customer is recorded as “Nigeria”, another as “nigeria”, and another as “NIGERIA” (imagined)', bucket: 0, why: 'Three people typed the same thing three ways. Human entry.' },
        { text: '50 customer emails are written in capital letters', bucket: 0, why: 'Real finding. Capitals in emails are a typing habit, so hand entry is the most likely cause.' },
        { text: 'After a switch to a new database, thousands of customers all show the same signup date, the day of the switch (imagined)', bucket: 1, why: 'The date was reset when the data moved. System migration.' },
        { text: 'Product codes changed format when the old stock system was replaced, and old orders use the old codes (imagined)', bucket: 1, why: 'The format changed because the system was replaced. System migration.' },
        { text: 'The sales system records “Kenya” and the courier’s file records “KE” for the same country (imagined)', bucket: 2, why: 'Two systems with different conventions joined together. Multiple sources combined.' },
        { text: 'Each of two departments counts a “customer” differently, and the two lists will not match (imagined)', bucket: 2, why: 'Two definitions, two sources. Multiple sources combined.' },
        { text: '1,239 deliveries have no delivery date, all of them In Transit or Failed', bucket: 3, why: 'Real finding. A parcel that has not arrived has no arrival date. The blank is intended.' },
        { text: 'A “date of cancellation” column is blank for every order that was never cancelled (imagined)', bucket: 3, why: 'There is nothing to record, so the blank is correct. Missing by design.' },
        { text: 'A product category that was renamed three years ago still appears under the old name on old orders (imagined)', bucket: 4, why: 'Old rules and names linger in old records. Historical accumulation.' },
        { text: 'A staff member who left years ago is still listed as the handler of old orders (imagined)', bucket: 4, why: 'History keeps the people and rules of its time. Historical accumulation.' }
      ],
      hints: [
        'Ask: was it a typing slip, a data move, two systems clashing, a value that does not exist yet, or old records carrying old rules?',
        'Each cause has exactly two situations. The two blank-value situations are the missing-by-design ones.'
      ],
      solution: `<p><b>Human entry:</b> the three spellings of Nigeria, and the capital-letter emails.<br><b>System migration:</b> the reset signup dates and the changed product codes.<br><b>Multiple sources combined:</b> “Kenya” against “KE”, and the two customer definitions.<br><b>Missing by design:</b> the 1,239 undated deliveries and the blank cancellation dates.<br><b>Historical accumulation:</b> the renamed category and the departed staff member.</p>`
    },
    {
      type: 'explain',
      title: 'Tracing a number back to its source',
      body: `<p>Experienced analysts never trust a number until they can say where it came from. That does not mean checking everything. It means being able to walk backwards, step by step, from the number on the page to the row where it began.</p>
<p>Take the figure <b>1,581,981,450.50</b>. Here is the walk.</p>
<ol>
<li><b>What does the number claim?</b> “Total revenue.” That word needs a definition.</li>
<li><b>Which table and column does it come from?</b> The <code>amount</code> column in the <code>payments</code> table.</li>
<li><b>How was it calculated?</b> Every row added up, with no filter on status. So it is the gross figure.</li>
<li><b>Who recorded the rows, and when?</b> TradeFlow’s own payment system, between 2023-01-01 and 2026-06-30.</li>
<li><b>Can it be checked another way?</b> Yes. Quantity times unit price added up over the 25,000 order lines gives the same 1,581,981,450.50. Two routes, one answer: that is strong evidence.</li>
<li><b>What is left out or doubtful?</b> It includes Cancelled and Returned orders, so it is not the money kept.</li>
</ol>
<div class="callout analogy"><b>A parcel with a tracking number.</b> You do not need to open every parcel. You only need to be able to see each stop it passed through. A number you can trace is a number you can defend.</div>`
    },
    {
      id: 'fd-3-3-ex4',
      type: 'exercise',
      kind: 'order',
      title: 'Trace the number: put the steps in order',
      body: `<p>A dashboard shows a revenue figure that someone doubts. These six steps trace it back to its source, but they are jumbled. Put them in the order you would take them.</p>`,
      steps: [
        'Read exactly what the dashboard calls the number, and write down its stated definition',
        'Find which table and column the number comes from',
        'Work out how it was calculated: which rows were added, and which were filtered out',
        'Find out who or what recorded those rows, and over which dates',
        'Check the number a second, independent way, such as another table or a total from another department',
        'Write down what the number includes, what it leaves out, and how far it can be trusted'
      ],
      why: [
        'Start with the label and the definition. You cannot trace a number whose meaning is unclear.',
        'Next, find where it physically lives, because everything else starts from that column.',
        'Then see exactly how it was built. Most differences between numbers hide in the filters.',
        'Knowing who recorded it and when tells you how close you are to the original event.',
        'A second route to the same answer is the strongest check you can get.',
        'End by writing the verdict down, so the next reader does not have to repeat the work.'
      ],
      hints: [
        'Go from meaning, to location, to method, to origin, to a second check, to a written conclusion.',
        'The order is: read the label, find the table and column, see the calculation, find who recorded it, check another way, write down the verdict.'
      ],
      solution: `<p>The order is: <b>read the label and definition</b>, <b>find the table and column</b>, <b>work out the calculation and filters</b>, <b>find who recorded it and when</b>, <b>check it a second way</b>, and <b>write down what it includes, leaves out and how far to trust it</b>. This takes minutes, and it turns a number you hope is right into one you can defend.</p>`
    },
    {
      id: 'fd-3-3-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Choose an outside source to check delivery speed',
      body: `<p>Amina asks: <i>“Are TradeFlow’s deliveries fast enough?”</i> TradeFlow’s own records show that deliveries with a recorded date took between 1 and 10 days, with an average of 5.51 days. But those numbers cannot say whether 5.51 days is <b>good</b>, because they have nothing to compare to.</p>
<p>Suggest <b>one extra, outside source</b> that would let you benchmark the speed, and write about it. Say <b>what the source is</b>, whether it is <b>second-party or third-party</b>, <b>who recorded it</b>, <b>how far you would trust it and why</b>, and <b>one question you would ask about how it defines its terms</b> before using it. Aim for at least 80 words.</p>`,
      placeholder: 'The extra source I would use is... It is second-party / third-party because... It was recorded by... I would trust it (more / less) because... Before using it I would ask how it defines...',
      minWords: 80,
      criteria: [
        'You named a specific, realistic outside source, such as a courier’s delivery log, an industry report, or published delivery times for similar companies',
        'You said whether it is second-party or third-party, and your reasoning matches the definition',
        'You said who recorded the data and how close that is to the original events',
        'You gave a reason for how far you would trust it, naming a strength or a weakness',
        'You raised a question about how the source defines its terms, such as what counts as a delivery day or whether it covers the same countries'
      ],
      pass: 4,
      hints: [
        'Think about who else knows how long TradeFlow’s parcels take, or who publishes delivery times for companies like TradeFlow.',
        'For the definition question, think about what “delivery time” might mean: from order to door, or from dispatch to door? Working days or calendar days?'
      ],
      solution: `<p>A model answer:</p>
<p>“I would ask the courier company for its own delivery log for TradeFlow parcels. That is <b>second-party</b> data, because the courier recorded it first-hand and shares it directly with TradeFlow. It is close to the original events, which is a strength, because the courier’s drivers and scanners saw each handover. The weakness is that the courier may flatter its own performance. Before using it, I would ask how it defines a delivery day. If the courier counts <b>working days from pickup</b> and TradeFlow counts <b>calendar days from dispatch</b>, the two sets of figures would not be comparable. I would also check that it covers all five countries and not only the biggest ones. For a wider benchmark, a published industry report would be third-party, and I would treat it with more care, because I would not know who it measured.”</p>`
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>Back in the leadership meeting. When Mr. Okafor asks again what revenue was, you do not pick a number. You explain that the three figures answer three different questions: <b>what was ordered</b> (1,581,981,450.50), <b>what was kept after cancellations and returns</b> (1,419,860,053.32), and <b>what has been paid</b> (1,341,394,728.95). You ask which decision the number is for, and you flag the 897 orders where status and payment disagree, for the payment system’s owners to explain. The room stops arguing about numbers and starts talking about the decision.</p>
<p>In this lesson you learned to:</p>
<ul>
<li>Separate first-, second- and third-party data, and internal from external</li>
<li>Spot the definition trap, where one word hides several different numbers</li>
<li>Name the five common causes of messy data, and why the cause decides the fix</li>
<li>Recognise blanks that are missing by design, and leave them alone</li>
<li>Trace a number back to its source, step by step</li>
</ul>
<p><b>Interview-style questions:</b></p>
<ol>
<li>What is the difference between first-party and third-party data?</li>
<li>Two departments report different numbers for the same metric. How do you handle it?</li>
<li>Give three reasons why real-world data is messy.</li>
<li>How would you check that a number in a report is trustworthy?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> First-party data is collected by your own organisation through its own systems, like TradeFlow’s order records. Third-party data is collected by someone else for general use and published or sold to many, like a national statistics report. First-party data is closer to the source and you can investigate it. Third-party data lets you compare yourself with others, but you must check how it was collected and defined.</p>
<p><b>2.</b> First I do not assume either is wrong. I ask how each team defines the metric, what rows and filters each uses, and where the data comes from. Usually the definitions differ. Then I ask what decision the number is for, choose the definition that fits, and report all versions side by side, each with its definition written next to it.</p>
<p><b>3.</b> People make typing slips and use different spellings and formats. Data moved between systems loses or changes things. Different systems joined together use different codes and definitions. Some blanks are missing on purpose, like a delivery date for a parcel that has not arrived. And old records carry old rules, names and staff.</p>
<p><b>4.</b> I trace it back: I confirm the definition, find the table and column, check how it was calculated and which rows were filtered, learn who recorded it and when, and compare it with a second independent route, such as another table or another department’s total. Then I write down what it includes, what it leaves out and how far I trust it.</p>
</details>
<p><b>Coming next, Lesson 3.4: Five ways data goes wrong, plus a sixth.</b> You can now say where data comes from and why it goes wrong. Next you will learn to measure the damage. Completeness, accuracy, consistency, validity and timeliness are the five tests every analyst uses, and there is a sixth that many forget. You will also learn the most important skill of all: telling a real <b>error</b> from something that is <b>real but odd</b>.</p>`
    }
  ]
});
