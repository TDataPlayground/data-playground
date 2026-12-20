LESSONS.push({
  id: 'fd-3-4',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '3.4 Five ways data goes wrong, plus a sixth',
  intro: `It is Tuesday of your fifth week at TradeFlow. Wanjiru, the data scientist, stops at your desk with a question: <i>“I want to build a model that predicts delivery times. Is the data good enough?”</i> It is a fair question, and a dangerous one to answer with “yes” or “no”. Data is not simply good or bad. It can be excellent in one way and broken in another, and the kind of break decides what you can safely do. Amina overhears and nods. <i>“Give Wanjiru a proper health check,”</i> she says. (The scene is <b>imagined</b>, but every number you will use is real.) A doctor does not say “you are healthy” after one look. She measures several things: pulse, pressure, temperature. In this lesson you learn the <b>six vital signs of data</b>, and then the most important skill of all: deciding what to do about what you find.`,
  steps: [
    {
      type: 'explain',
      title: 'The six vital signs of data',
      body: `<p>Think of a medical check-up. One question is asked at a time, and each has its own number. Data quality works the same way. Analysts use <b>five classic dimensions</b>, and we will add a <b>sixth</b>.</p>
<table class="mini">
<tr><th>Dimension</th><th>The question it asks</th><th>A TradeFlow example</th></tr>
<tr><td><b>Completeness</b></td><td>Is everything that should be here actually here?</td><td>58 of 2,000 customers (2.9%) have no email.</td></tr>
<tr><td><b>Accuracy</b></td><td>Does the value match what is true in the real world?</td><td>Hard to see from the data alone, because you need the real world to compare with. (An <b>imagined</b> case: the table says 479 units are in stock but a shelf count finds 12.)</td></tr>
<tr><td><b>Consistency</b></td><td>Does the data agree with itself, across columns, tables and formats?</td><td>460 Cancelled orders have a payment marked Paid.</td></tr>
<tr><td><b>Validity</b></td><td>Does each value obey the rules: the right format, range or allowed list?</td><td>Every quantity and every price is positive, and every date uses one format: valid.</td></tr>
<tr><td><b>Timeliness</b></td><td>Is it up to date enough for the decision?</td><td>842 deliveries dispatched before 2026 are still marked In Transit.</td></tr>
<tr><td><b>Uniqueness</b> (the sixth)</td><td>Is each real thing recorded once, and only once?</td><td>28 order lines are identical in every column except the line id.</td></tr>
</table>
<div class="callout analogy"><b>The big idea:</b> do not ask “is the data good?”. Ask six smaller questions and give each its own answer. “Complete and unique, but inconsistent between the order and payment systems” is far more useful to Wanjiru than “mostly fine”.</div>
<p><b>The good news first.</b> TradeFlow’s records pass several tests with full marks: every key is unique, no row points to a missing row, every quantity and price is positive, and every date has the same format. A good report says what is healthy, not only what is broken.</p>`
    },
    {
      id: 'fd-3-4-c1',
      type: 'check',
      title: 'In TradeFlow’s records, 326 orders have the status Completed, yet their payment has the status Failed. Which dimension is the best main label for this problem?',
      body: `<p>Think about what exactly is wrong: is something missing, impossible, repeated, or just disagreeing?</p>`,
      options: [
        'Consistency: the order record and the payment record disagree with each other',
        'Completeness: some values are missing',
        'Validity: the status text is not in the allowed list',
        'Uniqueness: the same order has been recorded twice'
      ],
      answer: 0,
      why: [
        'Yes. Both statuses are valid words, nothing is missing and nothing is repeated. The trouble is that the two records tell a different story about the same order. That is a consistency problem.',
        'Nothing is missing. Both the order status and the payment status are filled in. The problem is what they say.',
        'Completed and Failed are both normal, allowed statuses. Each one is valid alone. The problem appears only when you compare them.',
        'Each order appears once in the orders table and each payment once in payments. Nothing is duplicated.'
      ]
    },
    {
      id: 'fd-3-4-ex1',
      type: 'exercise',
      kind: 'sort',
      title: 'Sort the findings into dimensions',
      body: `<p>Name the <b>main</b> dimension for each finding. Five are real TradeFlow findings. The others are <b>imagined</b>.</p>`,
      buckets: ['Completeness', 'Accuracy', 'Consistency', 'Validity', 'Timeliness', 'Uniqueness'],
      items: [
        { text: '58 customers have no email address', bucket: 0, why: 'Real finding. A value that should be there is not. Completeness.' },
        { text: 'A stock table says 479 units are in stock, but a shelf count finds 12 (imagined)', bucket: 1, why: 'The recorded value does not match the real world. Accuracy.' },
        { text: '460 Cancelled orders have a payment marked Paid', bucket: 2, why: 'Real finding. Two records about one order tell different stories. Consistency.' },
        { text: '50 customer emails are in capital letters, while the rest are in small letters', bucket: 2, why: 'Real finding. The same kind of value is written in two different ways. Consistency.' },
        { text: 'An order line with a quantity of minus 3 (imagined)', bucket: 3, why: 'A quantity below zero breaks the rule for that column. Validity.' },
        { text: 'A date typed as 31/02/2025 in a column where every other date looks like 2025-02-28 (imagined)', bucket: 3, why: 'There is no 31 February, and the format is different. Validity.' },
        { text: '842 deliveries dispatched before 2026 are still marked In Transit', bucket: 4, why: 'Real finding. A status that was true once has not been brought up to date. Timeliness.' },
        { text: 'A price list that was last updated two years ago, and is used to quote today’s prices (imagined)', bucket: 4, why: 'The data is too old for the decision. Timeliness.' },
        { text: '28 order lines are identical in every column except the line id', bucket: 5, why: 'Real finding. The same line may be recorded more than once. Uniqueness.' }
      ],
      hints: [
        'Ask what is wrong: missing (completeness), not true to the world (accuracy), disagrees with other data (consistency), breaks a rule (validity), too old (timeliness), or repeated (uniqueness).',
        'Consistency and validity are the easiest to mix up. Consistency compares two things with each other. Validity checks one value against a rule.'
      ],
      solution: `<p><b>Completeness:</b> the 58 missing emails.<br><b>Accuracy:</b> the stock count that does not match the shelf.<br><b>Consistency:</b> Cancelled orders marked Paid, and the capital-letter emails.<br><b>Validity:</b> the minus 3 quantity and the impossible date.<br><b>Timeliness:</b> deliveries still In Transit since before 2026, and the two-year-old price list.<br><b>Uniqueness:</b> the 28 identical lines.</p>`
    },
    {
      type: 'explain',
      title: 'When one problem touches two dimensions',
      body: `<p>Real problems do not respect the labels. Take an <b>imagined</b> example: someone typed the word “pending” into the <code>quantity</code> column, where only numbers belong.</p>
<ul>
<li>It breaks <b>validity</b>: a word in a number column.</li>
<li>It also breaks <b>completeness</b>: the real quantity is missing.</li>
</ul>
<p>Which label do you write? The rule is simple: <b>name the main dimension, then say what else breaks.</b> Here the main one is validity, because the first thing wrong is the type of the value, and “also breaks completeness” goes in the note. Choosing a main label is not about being perfect. It is about making your report clear and easy to act on.</p>
<p>A real TradeFlow case: 5,037 of the 10,000 orders are dated <i>before</i> the customer’s signup date. The main dimension is <b>consistency</b>, because two dates in two tables contradict each other. It may also touch <b>accuracy</b> if one of the two dates is simply wrong. We cannot tell which from the data alone.</p>`
    },
    {
      type: 'explain',
      title: 'The 20% rule, tested on TradeFlow',
      body: `<p>Missing values raise a practical question: how much is too much? A common <b>rule of thumb</b> is this: when more than about <b>20%</b> of a column is missing, think very hard before relying on it. Below 20%, the column is usually usable, as long as you handle the gaps with care.</p>
<p>Test it on the two real blank counts in TradeFlow.</p>
<table class="mini">
<tr><th>Column</th><th>Blank</th><th>Share</th><th>Against 20%</th></tr>
<tr><td><code>delivery_date</code> in deliveries</td><td>1,239 of 9,500</td><td><b>13.0%</b></td><td>Under 20%</td></tr>
<tr><td><code>email</code> in customers</td><td>58 of 2,000</td><td><b>2.9%</b></td><td>Under 20%</td></tr>
</table>
<p>Both are under 20%, so neither column is ruled out. But look at what the <b>cause</b> says. The 1,239 missing delivery dates are all In Transit or Failed parcels, so they are blank <b>on purpose</b> and need no repair, only careful handling: a delivery-time average must be worked out only over deliveries that have a date. The 58 missing emails are different: they are real gaps, and 58 customers cannot be reached by email.</p>
<div class="callout watch"><b>A rule of thumb is a starting point, never a verdict.</b> A column 5% blank can still wreck an analysis if the blanks are all in your biggest customers. A column 30% blank can be perfectly fine if the blanks mean “not applicable”. The share tells you <i>how much</i> to worry. The cause tells you <i>whether</i> to.</div>`
    },
    {
      id: 'fd-3-4-ex2',
      type: 'exercise',
      kind: 'pick',
      title: 'Using the 20% rule properly',
      body: `<p>Tick <b>every</b> statement that is a sensible use of the 20% rule of thumb.</p>`,
      options: [
        'If more than about 20% of a column is missing, think hard before relying on it',
        'The 13.0% of deliveries with no delivery date is under 20%, and it also needs no repair, because those blanks are on purpose',
        'The 2.9% of customers with no email leaves the column usable, but 58 customers still cannot be contacted by email',
        'Any column that is under 20% blank is clean and can be ignored',
        'A column that is 35% blank (imagined) should simply be filled with its average, so the rule is satisfied',
        'The share of blanks alone decides whether a column is good, whatever the reason for the blanks'
      ],
      correct: [0, 1, 2],
      why: [
        'Right. This is the rule of thumb itself: a warning sign, not a law.',
        'Right. The share is under 20%, and the cause (parcels not yet delivered) shows the blanks are meaningful. Leave them blank and treat them with care.',
        'Right. Under 20% means the column is usable, but the gap still has a practical effect, and the report should say so.',
        'Wrong. Below 20% can still matter, especially when the blanks are concentrated in an important group.',
        'Wrong. Filling a third of a column with an average invents data, and hides the very problem the rule warns about.',
        'Wrong. The cause matters as much as the share. A blank that means “not yet delivered” is not the same as a blank that means “forgot to type”.'
      ],
      hints: [
        'The rule is a warning sign, not a verdict. Look for statements that keep both the share and the cause in view.',
        'Three statements are sensible. The three wrong ones either ignore the cause, treat 20% as a pass mark, or invent data to hide the gap.'
      ],
      solution: `<p>Sensible: the rule as a warning sign above about 20%; the 13.0% delivery dates, which are under 20% and blank on purpose; and the 2.9% missing emails, which leave the column usable but still cost 58 contactable customers. Not sensible: treating under 20% as automatically clean, filling a 35% gap with the average, or judging by the share alone.</p>`
    },
    {
      type: 'explain',
      title: 'Error, real but odd, or needs a question?',
      body: `<p>Finding a problem is only half the work. The other half is deciding what it <i>is</i>. Many findings that look like mistakes are real, and many that look fine are not. Sort every finding into one of three kinds, using one test: <b>can the data alone tell me what the truth is?</b></p>
<ul>
<li><b>Error.</b> It is wrong or badly formatted, and the correct value is clear. You can fix it and say what you changed. <i>50 emails in capital letters</i>: the address is the same, only the format differs.</li>
<li><b>Real but odd.</b> It looks strange but it is true. You leave it alone, and you may note it. <i>47 customers share a name with someone else</i>: they have different customer ids, and two people can share a name. And <i>one order has 7 lines</i> when most have 2 or 3 (6,076 orders have 2 lines, 3,028 have 3).</li>
<li><b>Needs a question.</b> The data cannot settle it. Someone who knows how the business works must answer. <i>5,037 orders are dated before the customer’s signup date</i>: does “signup date” mean the first order, or the date the account was created in a newer system? Only the system’s owner knows.</li>
</ul>
<div class="callout tip"><b>The danger of guessing.</b> Treating a “needs a question” finding as an error (and “fixing” it) can quietly destroy true data. Treating an error as “real but odd” lets bad data through. When in doubt, <b>do not change it. Write down what you found and who to ask.</b></div>
<p>One more real example. <b>28 order lines</b> are identical in every column except the line id. It could be a double entry by the system, or a customer who really did order the same item twice in one go. The data cannot say, so it <b>needs a question</b>. In all, 147 lines repeat an order and product pair that already appeared, and most of those differ in quantity, which is far more likely to be real.</p>`
    },
    {
      id: 'fd-3-4-c2',
      type: 'check',
      title: 'You find that 842 deliveries dispatched before 2026 are still marked In Transit. A colleague says: “Just change them all to Delivered, because they must have arrived by now.” What is the best response?',
      body: `<p>Remember the test: can the data alone tell you the truth?</p>`,
      options: [
        'Agree, because a parcel cannot take years to arrive',
        'Delete those 842 deliveries, because they are clearly wrong',
        'Do not change them. They may well be stale, but only the logistics team knows whether they were delivered, lost or returned. Record the finding and ask',
        'Leave them out of the report, because they are too awkward to explain'
      ],
      answer: 2,
      why: [
        'It is very likely that they are stale, but “Delivered” is only one of several possibilities. The parcels may have been lost, returned or cancelled. A guess written into the data becomes a false record.',
        'Deleting loses 842 real shipments, whatever happened to them. They need an answer, not a deletion.',
        'Yes. This is a “needs a question” finding. The data shows the status is out of date (timeliness), but it cannot show what really happened. Count it, describe it, and ask the people who know.',
        'Hiding a finding because it is awkward is the opposite of a data quality report. The 842 are 87.2% of all In Transit deliveries, which is worth knowing.'
      ]
    },
    {
      id: 'fd-3-4-ex3',
      type: 'exercise',
      kind: 'sort',
      title: 'Error, real but odd, or needs a question?',
      body: `<p>Sort each finding by what you should do with it. Nine are real TradeFlow findings. One is <b>imagined</b>.</p>`,
      buckets: ['Error: correct it', 'Real but odd: leave it', 'Needs a question: ask first'],
      items: [
        { text: '50 customer emails are written in capital letters', bucket: 0, why: 'The address is clear, and only the format differs. Safe to standardise, and say so.' },
        { text: '38 customer names have a title in front of the name', bucket: 0, why: 'The title is not part of the name, so it can be separated. Say what you changed.' },
        { text: 'A quantity of minus 3 on an order line (imagined)', bucket: 0, why: 'A negative quantity cannot be true here. It is an error, though the correct value may still need checking.' },
        { text: '47 customers share a name with someone else', bucket: 1, why: 'Different ids, and two people can share a name. Real, so leave it.' },
        { text: 'One order has 7 lines, when most orders have 2 or 3', bucket: 1, why: 'A big basket is perfectly possible. Unusual does not mean wrong.' },
        { text: '1,239 deliveries have no delivery date, all In Transit or Failed', bucket: 1, why: 'Blank on purpose, because the parcel has not arrived. Real, so leave it.' },
        { text: '5,037 orders are dated before the customer’s signup date', bucket: 2, why: 'The data cannot say what the signup date records. Ask the system’s owner.' },
        { text: '460 Cancelled orders have a payment marked Paid', bucket: 2, why: 'Was the money refunded, or the status never updated? Only the payment team knows.' },
        { text: '842 deliveries dispatched before 2026 are still marked In Transit', bucket: 2, why: 'Likely stale, but the truth (delivered, lost, returned) must come from the logistics team.' },
        { text: '28 order lines are identical in every column except the line id', bucket: 2, why: 'A double entry or a genuine repeat order. The data cannot say. Ask.' }
      ],
      hints: [
        'Use one test: can the data alone tell you the truth? If the fix is obvious, it is an error. If it is true, it is real but odd. If you would have to guess, it needs a question.',
        'Three findings are errors, three are real but odd, and four need a question.'
      ],
      solution: `<p><b>Error, correct it:</b> capital-letter emails, titles in names, the minus 3 quantity.<br><b>Real but odd, leave it:</b> shared names, the 7-line order, the blank delivery dates.<br><b>Needs a question:</b> orders before signup, Cancelled orders marked Paid, the old In Transit parcels, and the 28 identical lines.</p>`
    },
    {
      type: 'explain',
      title: 'Writing a finding: the report entry',
      body: `<p>A finding that is not written down properly cannot be acted on. Every finding in a data quality report follows the same five-line shape, so a reader can scan it in seconds.</p>
<table class="mini">
<tr><th>Line</th><th>What to write</th><th>Example</th></tr>
<tr><td><b>Finding</b></td><td>What you found, in plain words</td><td>Deliveries marked In Transit long after dispatch</td></tr>
<tr><td><b>Dimension</b></td><td>The main one, and what else breaks</td><td>Timeliness (may also be accuracy)</td></tr>
<tr><td><b>Evidence</b></td><td>The count and the share, from the data</td><td>842 of 966 In Transit deliveries (87.2%) were dispatched before 2026</td></tr>
<tr><td><b>Kind and impact</b></td><td>Error, real but odd, or needs a question, and what it affects</td><td>Needs a question. A delivery-time model would treat these parcels as unfinished</td></tr>
<tr><td><b>Next step</b></td><td>The action, or the question and who to ask</td><td>Ask the logistics team whether these parcels were delivered, lost or returned</td></tr>
</table>
<p>Notice what is <b>not</b> in the entry: blame, guesses written as facts, and changes made without a record. The entry only reports what is known and says what must be found out.</p>`
    },
    {
      id: 'fd-3-4-ex4',
      type: 'exercise',
      kind: 'pick',
      title: 'How to respond to the 5,037 orders dated before signup',
      body: `<p>This finding touches half the orders: 5,037 of 10,000 (50.4%). Tick <b>every</b> response that a careful analyst would make.</p>`,
      options: [
        'Delete all 5,037 orders, since they cannot be trusted',
        'Record it as a finding with the count and the share, and describe the evidence',
        'Ask the people who run the customer system what the signup date actually records',
        'Change each order date to the signup date, so the order sits after it',
        'Carry on, but treat any analysis that depends on signup date (such as time since joining) with caution, and say so',
        'Say nothing, because so many are affected that it must be normal'
      ],
      correct: [1, 2, 4],
      why: [
        'Wrong. Deleting half of the orders would destroy the very data the business runs on, over a date that may simply mean something else.',
        'Right. A clear entry with the number and the share lets anyone check it and act on it.',
        'Right. Only the owners of the system can say whether signup date means the first order, the account creation date, or something else.',
        'Wrong. Rewriting an order date to fit the signup date invents history and hides the question.',
        'Right. The orders themselves may be fine, but anything built on the signup date is in doubt. Saying so protects the reader.',
        'Wrong. A problem affecting half of the data is exactly what the report must flag. Being common does not make it normal.'
      ],
      hints: [
        'A careful analyst records, asks, and warns, and does not delete, rewrite or hide.',
        'Three responses are good: record the finding, ask the owners, and warn about anything that depends on the signup date.'
      ],
      solution: `<p>Good: record the finding with the count and share (5,037 of 10,000, 50.4%); ask the owners of the customer system what the signup date records; and carry on with caution, flagging any analysis that depends on signup date. Not good: deleting the orders, rewriting their dates, or saying nothing.</p>`
    },
    {
      id: 'fd-3-4-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Write two report entries',
      body: `<p>Choose <b>two</b> of these real TradeFlow findings and write each one as a report entry:</p>
<ul>
<li>58 of 2,000 customers (2.9%) have no email.</li>
<li>28 order lines are identical in every column except the line id (out of 25,000 lines).</li>
<li>842 of the 966 In Transit deliveries (87.2%) were dispatched before 2026.</li>
</ul>
<p>For each, give the <b>finding</b>, the <b>main dimension</b> (and what else may break), the <b>evidence</b> with a count and share, the <b>kind</b> (error, real but odd, or needs a question) with the impact, and the <b>next step</b>. Aim for at least 100 words in all.</p>`,
      placeholder: 'Entry 1. Finding: ... Dimension: ... Evidence: ... Kind and impact: ... Next step: ...  Entry 2. Finding: ...',
      minWords: 100,
      criteria: [
        'You wrote two separate entries, each about a different finding from the list',
        'Each entry names a main dimension that fits the finding, and mentions anything else that may also break',
        'Each entry gives a count and a share taken from the data, not made-up numbers',
        'Each entry says whether it is an error, real but odd, or needs a question, and gives a reason',
        'Each entry ends with a specific next step, naming who to ask or what to do, without changing data on a guess'
      ],
      pass: 4,
      hints: [
        'Use the five-line shape: finding, dimension, evidence, kind and impact, next step. Keep each entry short.',
        'For the share, use the numbers given: 2.9% of customers, 28 of 25,000 lines (about 0.1%), 87.2% of In Transit deliveries.'
      ],
      solution: `<p>A model answer:</p>
<p><b>Entry 1. Finding:</b> customers with no email address. <b>Dimension:</b> completeness. <b>Evidence:</b> 58 of 2,000 customers (2.9%) have a blank email. <b>Kind and impact:</b> a real gap, below the 20% rule of thumb, so the column is usable, but 58 customers cannot be contacted by email. Whether the gap is an error or simply customers who never gave an email is unknown, so it needs a question. <b>Next step:</b> ask the customer team whether email was optional at signup.</p>
<p><b>Entry 2. Finding:</b> order lines repeated exactly. <b>Dimension:</b> uniqueness (it would also inflate totals, which touches accuracy). <b>Evidence:</b> 28 of 25,000 order lines (about 0.1%) match another line in every column except the line id. <b>Kind and impact:</b> needs a question, because it could be a double entry or a genuine repeat order. If they are double entries, revenue by line is overstated slightly. <b>Next step:</b> ask the order system’s owners whether duplicates can occur, and do not delete any until they answer.</p>`
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>Back at Wanjiru’s desk. You do not say “yes” or “no”. You give her the health check: the data is <b>unique and valid</b> in its keys, quantities, prices and dates; <b>incomplete</b> in 58 emails (2.9%), which does not matter for a delivery model; and <b>inconsistent</b> between orders and payments. For her delivery-time model, the findings that matter are the 1,239 undated deliveries (blank on purpose, so average only over deliveries with a date) and the 842 old parcels still In Transit, which are a <b>question for the logistics team</b> before she trusts the delivery data. Wanjiru writes the question down. A clear answer has saved her from training a model on stale records.</p>
<p>In this lesson you learned to:</p>
<ul>
<li>Check data against six dimensions: completeness, accuracy, consistency, validity, timeliness and uniqueness</li>
<li>Name the main dimension for a problem, and say what else breaks</li>
<li>Use the 20% rule of thumb with its cause, not just its share</li>
<li>Sort findings into error, real but odd, and needs a question</li>
<li>Write a finding as a five-line report entry</li>
</ul>
<p><b>Interview-style questions:</b></p>
<ol>
<li>What are the dimensions of data quality? Give an example of each.</li>
<li>A column has 25% missing values. What do you do?</li>
<li>How do you tell a data error from an unusual but real value?</li>
<li>You find duplicate rows in a table. What do you do before deleting them?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> Completeness: is everything there, such as customers with no email. Accuracy: does it match reality, such as a stock count that differs from the shelf. Consistency: does it agree with itself, such as an order marked Cancelled with a payment marked Paid. Validity: does it follow the rules, such as a negative quantity. Timeliness: is it recent enough, such as deliveries still In Transit years later. Uniqueness: is each thing recorded once, such as identical order lines.</p>
<p><b>2.</b> First I ask why the values are missing. If the blanks are on purpose, such as a delivery date for a parcel not yet delivered, I leave them and handle them carefully. If they are real gaps, I check whether they are concentrated in one group, I tell the owners, and I think hard before relying on the column, because above about 20% missing it becomes risky. I never fill a large gap with an average without saying so.</p>
<p><b>3.</b> I ask whether the data alone can tell me the truth. If the correct value is obvious, it is an error and I can fix it and record the change. If the value is strange but true, like a very large order, I leave it. If I would have to guess, I write it up as a question for someone who knows the business.</p>
<p><b>4.</b> I first check whether they are really duplicates: are they identical in every column except the id, and could a customer genuinely have ordered the same thing twice? I count them, record the finding, and ask the owners of the system. I only remove duplicates once I know they are double entries, and I keep a record of what was removed.</p>
</details>
<p><b>Coming next, Lesson 3.5: The audit and the Data Quality Report.</b> You now have every tool: where data comes from, why it goes wrong, six dimensions to measure it, and a way to write down what you find. In the last lesson of the module you put them all together. You will follow a six-step audit from start to finish, and you will write a full Data Quality Report on TradeFlow, using the answers you wrote in Lessons 3.1 to 3.4.</p>`
    }
  ]
});
