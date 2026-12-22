LESSONS.push({
  id: 'fd-4-5',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '4.5 Capstone: the lifecycle plan for the TradeFlow board report',
  intro: `It is Friday of your sixth week at TradeFlow. Amina comes to your desk with a request that is half compliment and half assignment. <i>“This week you took Mr. Okafor’s vague request all the way to a board-ready story,”</i> she says. <i>“Next time someone asks for ‘the whole picture’, I want a new analyst to be able to follow what you did. Write it up as a plan: the whole journey, all seven stages, on one document.”</i> (The request is <b>imagined</b>, but the plan you write will rest on TradeFlow’s real records and your own work this week.) This is the capstone of Module 4, and of the whole foundations track. You will not learn anything brand new here. You will bring together everything you have learned into one document that shows how you think as an analyst. It belongs in your portfolio.`,
  steps: [
    {
      type: 'explain',
      title: 'What a plan is, and what makes one strong',
      body: `<p>A <b>plan</b> describes how you get from a request to a board-ready presentation. It is not the analysis itself. It says what questions you would ask, what data they need, how you would prepare it, what you would calculate, how you would explain it, how you would deliver it, and how you would follow up.</p>
<p>A strong plan is <b>specific</b>. A reader should be able to follow it without asking you anything, and a reviewer should be able to tell whether you have done what it says. A weak plan sounds sensible and says almost nothing. Here is the difference, stage by stage, with TradeFlow’s real facts.</p>
<table class="mini">
<tr><th>Stage</th><th>Weak</th><th>Strong</th></tr>
<tr><td><b>1</b></td><td>“Look at revenue”</td><td>“What was gross revenue in each country from July 2025 to June 2026, against the 12 months before? This shows whether the growth story holds.”</td></tr>
<tr><td><b>2</b></td><td>“Use the orders table”</td><td>“Payment amounts from payments, dates from orders, country from customers. Check that orders carry no country of their own, and which revenue definition is meant.”</td></tr>
<tr><td><b>3</b></td><td>“Clean the data”</td><td>“Attach country; leave the 1,239 undated deliveries out of delivery-time averages and report that; flag the 842 old In Transit deliveries; work on a copy and record every change.”</td></tr>
<tr><td><b>4</b></td><td>“Analyse and see what we find”</td><td>“A comparative analysis: totals by country for two 12-month periods, then percentage change.”</td></tr>
<tr><td><b>5</b></td><td>“Nigeria fell”</td><td>“Nigeria fell 16.2% in the latest half-year. We cannot yet say why. This suggests… and the next step is…”</td></tr>
<tr><td><b>6</b></td><td>“Send everything”</td><td>“A deck of no more than ten slides for the board, with the three key insights first, and method in the appendix.”</td></tr>
<tr><td><b>7</b></td><td>“Done after the meeting”</td><td>“Debrief with Amina the following week. Record Kenya’s Delayed share (9.7%) as a baseline, and track it monthly.”</td></tr>
</table>
<div class="callout analogy"><b>The big idea:</b> specific beats impressive. Every line in the right-hand column names a measure, a table, a number or a person. That is what makes a plan something others can follow, check and trust.</div>`
    },
    {
      id: 'fd-4-5-c1',
      type: 'check',
      title: 'You are asked to write the lifecycle plan for the board report. What belongs in the plan?',
      body: `<p>Remember what a plan is, and what it is not.</p>`,
      options: [
        'The finished charts and a final recommendation',
        'A list of every table in the database, without reference to the questions',
        'The questions, the data each needs with its gaps, the preparation, the analysis, how findings are interpreted and communicated, and the follow-up',
        'Only the questions, because the rest follows automatically'
      ],
      answer: 2,
      why: [
        'Finished charts and recommendations are the results of the analysis. A plan describes how you would get there.',
        'A list of tables with no link to the questions is an inventory, not a plan. The questions are what decide which tables matter.',
        'Yes. A plan covers the whole chain: question, data, preparation, analysis, interpretation, communication and follow-up, each specific enough to follow.',
        'The questions come first, but the rest does not follow automatically. The gaps, the preparation choices and the follow-up are exactly what a plan must spell out.'
      ]
    },
    {
      id: 'fd-4-5-ex1',
      type: 'exercise',
      kind: 'pick',
      title: 'Which lines belong in a strong plan?',
      body: `<p>Here are lines from a draft plan. Tick <b>every</b> line that is strong, meaning specific enough for another analyst to follow and check.</p>`,
      options: [
        'Stage 1: Understand what is going on in the business',
        'Stage 2: Delivery shares need the deliveries table and a country for each order. 1,239 deliveries have no delivery date, and 842 old ones are still In Transit',
        'Stage 3: Clean the data until it looks good',
        'Stage 5: For Kenya, state what the numbers show (Delayed share 5.9% to 9.7%), what it may mean, how sure we are, and what decision follows',
        'Stage 7: Present the deck and close the project',
        'Stage 6: Lead with three insights in no more than ten slides, with method in the appendix'
      ],
      correct: [1, 3, 5],
      why: [
        'Too vague. It names no question, no measure, no period and no decision. Nobody could tell whether it had been done.',
        'Strong. It names the table, the missing link (country), and two real gaps with numbers.',
        'Too vague. “Looks good” is not a standard. A strong line names what will be changed and what will be recorded.',
        'Strong. It says what the finding is, with numbers, and includes meaning, certainty and a decision.',
        'Weak. It ends the work at the presentation and says nothing about follow-up, the very thing Stage 7 exists for.',
        'Strong. It names the audience’s limit (ten slides), what goes first, and where the method goes.'
      ],
      hints: [
        'A strong line names a table, a number, a person or a measurable limit. A weak line could be copied into any project.',
        'Three lines are strong: the Stage 2 data map, the Stage 5 Kenya interpretation, and the Stage 6 deck structure.'
      ],
      solution: `<p>Strong lines: the Stage 2 data map with the two real gaps; the Stage 5 interpretation of Kenya; and the Stage 6 deck structure. Weak lines: “Understand what is going on” (Stage 1), “Clean the data until it looks good” (Stage 3), and “Present the deck and close the project” (Stage 7).</p>`
    },
    {
      id: 'fd-4-5-c2',
      type: 'check',
      title: 'A plan says: “Stage 4: analyse the data and see what we find.” What is wrong with this line?',
      body: `<p>Think about whether a reviewer could tell if this stage was done well.</p>`,
      options: [
        'Nothing is wrong, because analysis cannot be planned in advance',
        'It is too long for a plan',
        'It should give the exact numbers that the analysis will produce',
        'It names no kind of analysis, no measure, no period and no group, so nobody could tell whether it was done well'
      ],
      answer: 3,
      why: [
        'The kind of analysis can be planned from the questions: comparative, trend, segmentation or rate. Only the results are unknown in advance.',
        'The line is short, but length is not the issue. The issue is that it says nothing.',
        'The numbers cannot be known before the analysis is run. What can be named is the measure, the period, the groups and the kind of analysis.',
        'Yes. A strong Stage 4 line says, for each question, which kind of analysis will be run and on what: for example, a comparative analysis of gross payments by country across two 12-month periods.'
      ]
    },
    {
      id: 'fd-4-5-ex2',
      type: 'exercise',
      kind: 'sort',
      title: 'Which breakdown point does this plan line invite?',
      body: `<p>Each of these draft plan lines hides a risk. Sort each under the breakdown point from Lesson 4.4 that it would lead to. The lines are <b>imagined</b> examples of weak planning.</p>`,
      buckets: ['1 Stage 1 rushed', '2 Data problems found late', '3 No interpretation', '4 Designed for the analyst', '5 No follow-up'],
      items: [
        { text: 'Stage 1: look at the numbers and see what stands out', bucket: 0, why: 'No written question, so nothing to confirm with the CEO. A rushed Stage 1.' },
        { text: 'Stage 1: do not trouble the CEO with questions, to save his time', bucket: 0, why: 'Skipping the confirmation is how the wrong question gets answered perfectly.' },
        { text: 'Stage 2: assume the deliveries table is complete', bucket: 1, why: 'The 1,239 undated deliveries would be found halfway through the analysis.' },
        { text: 'Stage 3: skip cleaning, because the analysis is the real work', bucket: 1, why: 'Problems will surface in Stage 4, and cost far more time.' },
        { text: 'Stage 5: present the revenue table and let the board draw its own conclusions', bucket: 2, why: 'A table with no “so what?” leaves the room to work out the meaning.' },
        { text: 'Stage 5: report that Nigeria fell 16.2% and move on', bucket: 2, why: 'A finding with no meaning, no certainty and no decision attached.' },
        { text: 'Stage 6: send the full 45-page analysis workbook', bucket: 3, why: 'Organised around the analyst’s work, not the reader’s needs.' },
        { text: 'Stage 6: open the deck with the method, in the analyst’s own terms', bucket: 3, why: 'The insight is buried and the language is the analyst’s, not the board’s.' },
        { text: 'Stage 7: once the deck is sent, the project is finished', bucket: 4, why: 'There is no debrief and no tracking, so the loop is never closed.' },
        { text: 'Stage 7: do not record baselines, because the board will remember the numbers', bucket: 4, why: 'Without a recorded baseline, nobody can tell later whether a decision worked.' }
      ],
      hints: [
        'Ask where each line would make the work go wrong: the question, the data, the meaning, the delivery, or the afterwards?',
        'Each breakdown point has exactly two lines.'
      ],
      solution: `<p><b>1:</b> the “see what stands out” line, and the “do not trouble the CEO” line.<br><b>2:</b> assuming the deliveries table is complete, and skipping cleaning.<br><b>3:</b> letting the board draw its own conclusions, and reporting the Nigeria fall with no meaning.<br><b>4:</b> the 45-page workbook, and the method-first opening.<br><b>5:</b> treating the sent deck as the end, and not recording baselines.</p>`
    },
    {
      type: 'explain',
      title: 'How to write your plan',
      body: `<p>Your plan has <b>seven sections</b>, one per stage. You will write it in two drafts and then put them together. Below each box, the platform shows your earlier answers from this module, so you can reuse your own work.</p>
<table class="mini">
<tr><th>Stage</th><th>What your section contains</th></tr>
<tr><td><b>1 Define the question</b></td><td>Five specific, measurable, bounded questions, each with one sentence on why it matters for the board</td></tr>
<tr><td><b>2 Identify the data</b></td><td>For each question, the data needed, the table it comes from, and a gap to check first</td></tr>
<tr><td><b>3 Clean and prepare</b></td><td>A checklist of at least <b>six</b> specific tasks, based on what you know of TradeFlow’s data quality</td></tr>
<tr><td><b>4 Analyse</b></td><td>For each question, the kind of analysis (descriptive, comparative, trend, segmentation or rate) in one sentence</td></tr>
<tr><td><b>5 Interpret</b></td><td>For <b>two</b> questions, a full interpretation: finding, meaning, certainty, and the decision it implies</td></tr>
<tr><td><b>6 Communicate</b></td><td>Three to five sentences: what goes first, who the audience is, and what format</td></tr>
<tr><td><b>7 Support the decision</b></td><td>Two things you would do in the week after the board meeting to close the loop</td></tr>
</table>
<p>Three reminders as you write.</p>
<ul>
<li><b>Be specific.</b> Name tables, numbers, periods and people. Nothing a stranger could not follow.</li>
<li><b>Use real facts.</b> TradeFlow’s orders run for 42 months and carry no country; the 1,239 undated deliveries are blank on purpose; revenue has three definitions. Mark anything you invent as <b>imagined</b>.</li>
<li><b>Be honest about certainty.</b> Use “shows”, “suggests” and “may” as you learned.</li>
</ul>`
    },
    {
      id: 'fd-4-5-ex3',
      type: 'exercise',
      kind: 'rubric',
      title: 'Draft one: Stages 1 to 4',
      body: `<p>Write the first half of your plan: <b>Stage 1</b> (five questions, each with a sentence on why it matters), <b>Stage 2</b> (data, table and a gap for each), <b>Stage 3</b> (a checklist of at least six specific tasks), and <b>Stage 4</b> (the kind of analysis for each question). Aim for at least 200 words.</p>`,
      showEarlier: [
        { id: 'fd-4-1-ex5', label: 'Your Lesson 4.1 questions for Marketing' },
        { id: 'fd-4-2-ex5', label: 'Your Lesson 4.2 data mapping' },
        { id: 'fd-4-3-ex2', label: 'Your Lesson 4.3 analysis plan' }
      ],
      placeholder: 'Stage 1: Q1 ... Why it matters: ... Stage 2: Q1 needs ... from ... Gap: ... Stage 3 checklist: 1. ... Stage 4: Q1 is a ... analysis: ...',
      minWords: 200,
      criteria: [
        'Stage 1 has five separate questions that are specific, measurable and bounded, each with a sentence on why it matters for the board',
        'Stage 2 names, for each question, the data needed, the table it comes from and a gap to check',
        'Stage 3 has at least six specific tasks, such as attaching country, handling the undated deliveries, defining revenue and new customer, and flagging the 842 and 897 findings',
        'Stage 4 names a kind of analysis for each question, with the measure and the periods',
        'Nothing is vague: there is no line like “clean the data” or “analyse the data” without saying how'
      ],
      pass: 4,
      hints: [
        'Reuse your own work from 4.1, 4.2 and 4.3, shown below the box. Rewrite it for the board report, and make every line specific.',
        'For Stage 3, think of the audit you wrote in Module 3: what must be done, what must be flagged, and what can be left alone?'
      ],
      solution: `<p>A model answer:</p>
<p><b>Stage 1.</b> (1) What was gross revenue in each country from July 2025 to June 2026, against the 12 months before? <i>It shows whether the growth story holds.</i> (2) Which product categories grew, held steady or fell between those periods? <i>It shows where the business is strong.</i> (3) What share of deliveries dispatched from January to June 2026 were Delivered, Delayed or Failed in each country, against the six months before? <i>It shows where operations are under pressure.</i> (4) How many customers joined each month, and what share ordered again within 60 days? <i>It shows whether growth comes from new or returning customers.</i> (5) Which country shows the strongest momentum? <i>It tells the board where to focus.</i></p>
<p><b>Stage 2.</b> (1) Payment amounts from <code>payments</code>, order dates from <code>orders</code>, country from <code>customers</code>. Gap: orders carry no country, and revenue has three definitions. (2) Quantity and unit price from <code>order_items</code>, category from <code>products</code>. Gap: 28 identical lines. (3) Status and dispatch date from <code>deliveries</code>. Gap: 1,239 undated deliveries, 842 old In Transit. (4) Signup date from <code>customers</code>, order dates from <code>orders</code>. Gap: 5,037 orders pre-date signup. (5) Built from (1) and (3).</p>
<p><b>Stage 3.</b> Choose one revenue definition and print it on each chart. Attach each order’s country from its customer. Work out delivery time only on deliveries with a date, and report the 13.0% left out. Define “new customer” (signup date or first order). Flag the 842 old In Transit deliveries without changing them. Flag the 897 Cancelled or Returned orders still marked Paid (141,520,209.85). Work on a copy and record every change. Leave the capital-letter emails alone, since no question uses email.</p>
<p><b>Stage 4.</b> (1) Comparative: gross payments by country across two 12-month periods. (2) Segmentation plus comparative: order line value by category across two periods. (3) Comparative rates: status shares by country across two six-month periods. (4) A rate: second order within 60 days, with the definition of “new” stated. (5) Comparative: the latest half-year against the same half a year earlier, by country.</p>`
    },
    {
      id: 'fd-4-5-ex4',
      type: 'exercise',
      kind: 'rubric',
      title: 'Draft two: Stages 5 to 7',
      body: `<p>Write the second half of your plan: <b>Stage 5</b> (two full interpretations, using what you found about Kenya, Nigeria or any other real finding from Lesson 4.3), <b>Stage 6</b> (three to five sentences on what goes first, the audience and the format), and <b>Stage 7</b> (two things you would do the week after the meeting). Aim for at least 150 words.</p>`,
      showEarlier: [
        { id: 'fd-4-3-ex5', label: 'Your Lesson 4.3 Kenya interpretation' },
        { id: 'fd-4-4-ex5', label: 'Your Lesson 4.4 breakdown-point argument' }
      ],
      placeholder: 'Stage 5: Interpretation 1 ... Interpretation 2 ... Stage 6: I would lead with ... for ... in a ... Stage 7: Week after: 1. ... 2. ...',
      minWords: 150,
      criteria: [
        'Stage 5 has two separate interpretations, each stating the finding with real numbers',
        'Each interpretation says what it might mean, how sure you are, and what decision or next step follows',
        'Certainty words such as “shows”, “suggests” and “may” are used honestly, with no cause claimed that the data cannot prove',
        'Stage 6 leads with the insight, names the audience, chooses a format and keeps the method in an appendix',
        'Stage 7 has two concrete actions, such as a debrief with Amina and recording a baseline to track'
      ],
      pass: 4,
      hints: [
        'Reuse your Kenya interpretation from 4.3. For the second, consider Nigeria’s fall (8.3% and 16.2%), where the cause is unknown, or Electronics, down 4.4%.',
        'For Stage 7, name the person you would meet, and the number you would track. The baseline for Kenya is its Delayed share of 9.7% (26 of 267 deliveries).'
      ],
      solution: `<p>A model answer:</p>
<p><b>Stage 5.</b> <i>Kenya.</i> Kenya’s gross revenue rose 12.3% in the latest half-year while its Delayed share rose from 5.9% to 9.7%, the biggest rise of the five countries. This <b>suggests</b> growth may be outpacing delivery capacity, though the numbers are small (26 parcels against 15) and the records hold no capacity data. Next step: ask logistics, and decide whether to invest in Kenyan delivery before pushing growth. <i>Nigeria.</i> Nigeria’s gross revenue fell 8.3% over 12 months and 16.2% in the latest half-year, the largest fall in both. The data <b>shows</b> the fall but cannot say why: it could be fewer orders, smaller orders or fewer customers. Next step: split the fall into order counts and average order value, and ask Amina what changed in Nigeria, before the board treats it as a trend.</p>
<p><b>Stage 6.</b> The audience is Mr. Okafor and the board, so the format is a deck of no more than ten slides. It opens with three insights: revenue is flat (down 0.6%), Kenya’s growth and delays are rising together, and Nigeria’s fall is unexplained. The next slides give the evidence and the caveats, including the revenue definition and the 897 orders marked Paid. The method and the data quality list go in the appendix, with a separate short memo for Amina.</p>
<p><b>Stage 7.</b> In the week after the meeting I would hold a debrief with Amina to learn what was decided, and I would record baselines (Kenya’s 9.7% Delayed share, Nigeria’s half-year revenue) and track them monthly, so we can tell whether any decision worked.</p>`
    },
    {
      id: 'fd-4-5-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Capstone: the complete seven-stage plan',
      body: `<p>Now put it all together. Write the <b>complete lifecycle plan</b> for the TradeFlow board report, all <b>seven stages</b>, as one document you could hand to a new analyst. Combine and polish your two drafts, shown below the box, and improve anything that is vague. Aim for at least 350 words. This is the document that belongs in your portfolio.</p>`,
      showEarlier: [
        { id: 'fd-4-5-ex3', label: 'Your draft of Stages 1 to 4' },
        { id: 'fd-4-5-ex4', label: 'Your draft of Stages 5 to 7' }
      ],
      placeholder: 'TradeFlow board report: lifecycle plan\n\nStage 1: ...\nStage 2: ...\nStage 3: ...\nStage 4: ...\nStage 5: ...\nStage 6: ...\nStage 7: ...',
      minWords: 350,
      criteria: [
        'All seven stages are present, in order, each clearly marked',
        'Stage 1 has five specific, measurable, bounded questions with the reason each matters',
        'Stage 2 and Stage 3 name real tables and real TradeFlow gaps, with at least six preparation tasks',
        'Stage 4 names a kind of analysis for every question',
        'Stage 5 has two full interpretations with honest certainty and a decision or next step',
        'Stage 6 puts the insight first, names the audience and format, and keeps the method in the appendix',
        'Stage 7 has two concrete follow-up actions, including a baseline to track, and the plan reads as one document a stranger could follow'
      ],
      pass: 6,
      hints: [
        'Join your two drafts, then read each line and ask: could a new analyst follow this without asking me anything? If not, make it more specific.',
        'Check each stage against the weak and strong table near the top of this lesson, and replace any line that could belong to any project.'
      ],
      solution: `<p>A model answer, condensed:</p>
<p><b>Stage 1.</b> (1) What was gross revenue in each country from July 2025 to June 2026, against the 12 months before? (2) Which categories grew, held steady or fell? (3) What share of deliveries dispatched January to June 2026 were Delivered, Delayed or Failed in each country, against the six months before? (4) How many customers joined each month, and what share ordered again within 60 days? (5) Which country shows the strongest momentum? Each is tied to the board’s question of where TradeFlow stands and where it is going.</p>
<p><b>Stage 2.</b> Payments, orders and customers for (1) and (5); order lines and products for (2); deliveries for (3); customers and orders for (4). Gaps: orders carry no country; revenue has three definitions; 28 identical lines; 1,239 undated deliveries and 842 stale In Transit; 5,037 orders pre-date signup. Records span 42 months, so the comparisons are possible. No promotion or courier data exists.</p>
<p><b>Stage 3.</b> Choose one revenue definition and state it on every chart; attach country from the customer; work out delivery times only on dated deliveries and report the 13.0% left out; define “new customer”; flag the 842 old In Transit deliveries; flag the 897 Cancelled or Returned orders still marked Paid (141,520,209.85); work on a copy and record every change. Leave email formats alone.</p>
<p><b>Stage 4.</b> (1) Comparative by country. (2) Segmentation and comparison by category. (3) Comparative rates. (4) A rate, with the definition stated. (5) A comparison of the latest half-year against the one before.</p>
<p><b>Stage 5.</b> Kenya: revenue up 12.3% in the latest half-year while Delayed rose from 5.9% to 9.7%, which suggests growth may be outpacing capacity. The numbers are small and there is no capacity data, so ask logistics before deciding on investment. Nigeria: revenue fell 8.3% over 12 months and 16.2% in the half-year, the cause is unknown, so split the fall into orders and order value and ask Amina what changed.</p>
<p><b>Stage 6.</b> A deck of no more than ten slides for Mr. Okafor and the board: three insights first (flat revenue at 450.00M, Kenya’s growth and delays, Nigeria’s fall), then evidence and caveats, with method and data quality in the appendix and a memo for Amina.</p>
<p><b>Stage 7.</b> Debrief with Amina in the week after the meeting, and track baselines (Kenya’s 9.7% Delayed share, Nigeria’s half-year revenue) monthly.</p>`
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>Back with Amina, you hand her a one-document plan. She reads the first line of each section, nods, and says: <i>“A new analyst could follow this.”</i> That is the highest compliment a plan can earn. When a new request arrives, however vague, you no longer panic. You take a breath, and you say: <i>“Yes. Let me show you how I would approach it.”</i> Then you do.</p>
<p>In this lesson you learned to:</p>
<ul>
<li>Tell a strong, specific plan line from a weak one</li>
<li>See how weak plan lines invite the five breakdown points</li>
<li>Write all seven lifecycle stages into one coherent plan</li>
<li>Keep every line specific, using real tables, numbers and people</li>
<li>Present a portfolio-ready document that shows how you think</li>
</ul>
<p><b>A stretch challenge, if you want one:</b> choose an organisation you know well, such as a school, a shop or a workplace, and write down one question it should be asking but probably is not. Walk it through at least four of the seven stages. That is the whole job, anywhere.</p>
<p><b>Interview-style questions:</b></p>
<ol>
<li>Someone says, “Tell me how the business is doing.” Walk me through how you would approach it.</li>
<li>How do you decide how much detail to put in an analysis plan?</li>
<li>What do you do if one stage turns out to be impossible, for example because the data does not exist?</li>
<li>How do you know when an analysis is finished?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> I would not open any data yet. I would ask what decision the answer supports, and turn the request into specific questions: revenue by country over two periods, delivery results, customers and growth. I would confirm those in writing. Then I would map the questions to data and check the gaps, prepare the data on a copy, run the analysis, interpret it with the people who know the business, present the insight first in a short deck, and follow up after the meeting.</p>
<p><b>2.</b> Enough that a stranger could follow it and a reviewer could check it. I name the measure, the period, the table and the gap, but I do not try to predict the results. Detail that does not change what someone would do goes in an appendix.</p>
<p><b>3.</b> I say so early and offer options: ask the owner for the missing data, change the question to one we can answer, or leave it out. For example, if the records hold no promotion data, a question about the return on a promotion cannot be answered from them. I would not invent data or answer a different question without saying so.</p>
<p><b>4.</b> When the questions I agreed are answered, the findings are interpreted with their limits, the insight has reached the person who must act, and I have checked what was decided and recorded what to track. Analysis is not finished when the report is sent. It is finished when a decision has been supported and followed up.</p>
</details>
<p><b>That completes Module 4, and with it the Analyst Foundations track.</b> You can now think like an analyst: what analysis is, how to think before using a tool, how to trust or question data, and how to carry a question all the way to a decision. Everything that follows builds on this. Next, the platform moves on to its first real tools, and you will carry this seven-stage framework into every one.</p>`
    }
  ]
});
