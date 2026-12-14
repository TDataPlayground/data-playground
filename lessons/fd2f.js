LESSONS.push({
  id: 'fd-2-6',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '2.6 Is this worth your time? The checklist, and your capstone',
  intro: `It is Thursday of your third week, and the analytics inbox has seven new requests. The team has time for three. Amina puts her coffee down. “Not every problem that lands on your desk deserves the same effort,” she says. “Some will change a big decision. Some are interesting but not urgent. Some cannot be answered with the data we have. Nobody teaches this, and it costs junior analysts a lot of time and credibility.” This is the last lesson of Module 2, and it does three things. It gives you four questions for choosing which problems to work on. It gives you the six-point checklist that experienced analysts run before every analysis. And it ends with your capstone: a problem-framing document that pulls together everything you have learned in this module.`,
  steps: [
    {
      type: 'explain',
      title: 'More requests than hours: four questions',
      body: `<p>Before you invest hours in an analysis, ask yourself four questions:</p>
<ol>
<li><b>If we find the answer, will it actually change what someone does?</b> If the honest answer is “probably not”, you may be analysing for the sake of analysing.</li>
<li><b>Can this be answered with the data we have?</b> Some questions are important, but the data either does not exist or cannot be trusted. Knowing this up front saves you from building on sand.</li>
<li><b>Is this the right time?</b> If the decision it supports will not be made for six months, you can spend this week elsewhere.</li>
<li><b>Am I solving the stated problem or the real problem?</b> Go back to the symptom and the cause (Lesson 2.1).</li>
</ol>
<p>Experienced teams turn this into a simple <b>triage list</b> with two columns: <i>“Decision it supports”</i> and <i>“When that decision needs to be made”</i>. A request with nothing in the first column goes back to the sender with one question: <i>“What would you do differently based on what I find?”</i> A request whose decision is more than three weeks away is usually deprioritised, unless the analysis will take a long time to build.</p>
<p>This is not laziness. It is discipline. The team produces more impact precisely because it is selective, since every hour on a low-priority request is an hour not spent on something that changes a decision.</p>`
    },
    {
      type: 'explain',
      title: 'Question 2 on real records: what can TradeFlow’s eight record books answer?',
      body: `<p>The second question deserves a closer look, because it is the one beginners forget. Here is what TradeFlow’s eight record books actually hold: customers (name, email, country, region, signup date), orders, order items, payments, products, employees, regions, and deliveries (status, dispatch date, delivery date).</p>
<p>Now run four typical requests past them. (The first two figures are from your book’s scenarios, so they are <b>imagined</b>.)</p>
<table class="mini">
<tr><th>Request</th><th>What the records hold</th><th>Can it be answered?</th></tr>
<tr><td>A: “A complete demographic breakdown of every customer since launch”</td><td>Country, region and signup date only. No age, gender or other details.</td><td>Only a very thin version</td></tr>
<tr><td>B: “Why are South Africa’s delivery costs 28% higher than Nigeria’s?”</td><td>No cost field in any record book. Deliveries hold status and dates only.</td><td>Not yet. First, find out where cost data lives.</td></tr>
<tr><td>C: “Do male or female customers buy more Electronics?”</td><td>No gender field.</td><td>No</td></tr>
<tr><td>D: “How are our current Kenya courier partners performing?”</td><td>Delivery status and dates, but no courier field.</td><td>Kenya’s overall delivery performance, yes (for example, 26 of 266 deliveries Delayed). A comparison between couriers, no.</td></tr>
</table>
<p>Knowing this on Thursday morning saves you a week. A good analyst says it early and says what would be needed: <i>“I can only answer a thin version of this with our current records. To answer it properly we would need X. Do you know where that lives?”</i></p>`
    },
    {
      id: 'fd-2-6-c1',
      type: 'check',
      title: 'A request arrives with no decision attached. What is the best first move?',
      body: `<p>Look back at the triage list.</p>`,
      options: [
        'Start on it right away, because all requests matter equally',
        'Ignore it until the person asks again',
        'Do it last, after everything else is finished',
        'Send it back with a question: “What would you do differently based on what I find?”'
      ],
      answer: 3,
      why: [
        'Not all requests matter equally. Starting without a decision is how analysts spend days on work that changes nothing.',
        'Ignoring people damages trust. A short clarifying question is polite, and it usually gets the work started the right way.',
        'Leaving it until last does not fix the missing decision. It just delays the same problem.',
        'Yes. It is courteous, it takes thirty seconds, and it either reveals a real decision or shows that the request can wait.'
      ]
    },
    {
      id: 'fd-2-6-ex1',
      type: 'exercise',
      kind: 'sort',
      title: 'Triage the requests',
      body: `<p>Use the four questions to decide whether each request deserves <b>high</b>, <b>medium</b> or <b>low</b> priority right now. Think about the decision, the timing, and the data.</p>`,
      buckets: ['High priority', 'Medium priority', 'Low priority'],
      items: [
        { text: 'A junior marketing coordinator asks for a complete demographic breakdown of every customer since launch, with no campaign or decision mentioned', bucket: 2, why: 'No decision, no deadline, and the records only hold country and signup date anyway. Send it back with the question about the decision.' },
        { text: 'The Finance Lead asks why South Africa’s delivery costs are 28% higher than Nigeria’s, because the CFO reviews the logistics budget on Monday (imagined)', bucket: 0, why: 'A clear decision, a near deadline and real money. But no record book holds delivery costs, so your first step is to find out where the cost data lives.' },
        { text: 'Someone mentions in the corridor that they would like to know whether male or female customers buy more Electronics', bucket: 2, why: 'No decision, no owner, and there is no gender field in the records. Ask what they would do with the answer.' },
        { text: 'The CEO’s office asks you to analyse the performance of the current Kenya courier partners before a two-year contract is signed', bucket: 0, why: 'A big, long commitment is about to be made, so the decision is clear and valuable. Be honest early that the records have no courier field.' },
        { text: 'Marketing wants to compare product price lists across categories ahead of a pricing review in two months', bucket: 1, why: 'A real decision, but it is two months away. Plan it, but it does not need to displace this week’s urgent work.' },
        { text: 'You notice that 5,037 orders are dated before the customer’s signup date, and the next analysis that relies on signup dates starts in two weeks', bucket: 1, why: 'It does not feed a decision today, but it will mislead any analysis that uses signup dates. Worth fixing soon, in time for that analysis.' }
      ],
      hints: [
        'For each request ask: is there a decision, how soon is it, and can the data answer it?',
        'Two requests have a clear, urgent decision. Two have a real decision that is further away or indirect. Two have no decision at all.'
      ],
      solution: `<p><b>High:</b> the CFO’s Monday budget review, and the two-year Kenya courier contract. Both have a clear decision and an urgent date, and both need an honest early note about missing data.<br><b>Medium:</b> the pricing review in two months, and the signup-date problem ahead of the next analysis.<br><b>Low:</b> the demographic breakdown with no decision, and the corridor question about gender.<br>The low ones are not refused. They go back with one question: <i>what would you do differently based on what I find?</i></p>`
    },
    {
      id: 'fd-2-6-ex2',
      type: 'exercise',
      kind: 'pick',
      title: 'Which triage statements are sound?',
      body: `<p>Tick <b>every</b> statement that describes good judgement about which requests to work on.</p>`,
      options: [
        'A request with no decision attached should go back with the question: “What would you do differently based on what I find?”',
        'The most senior person’s request should always go first.',
        'A question that cannot be answered with the data available should be flagged early, with a note on what data would be needed.',
        'A decision that is months away may not need analysis this week, unless the analysis takes a long time to build.',
        'Saying “not yet” to a request means you are not a team player.',
        'The easiest request should always be done first.'
      ],
      correct: [0, 2, 3],
      why: [
        'Yes. It is courteous and quick, and it protects everybody’s time.',
        'No. Seniority is not the test. The test is the size of the decision and how soon it must be made. A senior request without a clear decision still goes back with a question.',
        'Yes. Better to say on Thursday that you cannot answer something than to discover it on Monday after days of work.',
        'Yes. Timing matters. Unless a long build is needed, it can wait while urgent decisions get your attention.',
        'No. Being selective is how a team produces more impact. A clear, polite “not yet, and here is why” earns respect.',
        'No. Easy and valuable are different things. Doing the easiest first often leaves the important work late.'
      ],
      hints: [
        'Think back to the four questions: a decision, the data, the timing, and the real problem.',
        'Three statements are sound. The other three are about seniority, being agreeable, and picking the easy option.'
      ],
      solution: `<p>The three sound statements: send back requests that have no decision, flag unanswerable questions early, and let distant decisions wait. The false ones rank requests by seniority, treat “not yet” as unhelpful, or choose the easiest first. The test is always the same: <b>how big is the decision, and how soon is it?</b></p>`
    },
    {
      type: 'explain',
      title: 'The pre-work checklist: six points before any analysis',
      body: `<p>Before you start <b>any</b> analysis, however small, run this checklist. It takes less than five minutes, and it will save you hours.</p>
<table class="mini">
<tr><th>Checklist point</th><th>Where you practised it</th></tr>
<tr><td><b>1. What is the symptom, and what is the real problem?</b> Go at least three “why” levels deep.</td><td>Lesson 2.1</td></tr>
<tr><td><b>2. What is the clear analytical question?</b> One specific, measurable sentence.</td><td>Lesson 2.2</td></tr>
<tr><td><b>3. Who will act on the answer, and what will they do?</b></td><td>Lessons 1.1 and 1.5</td></tr>
<tr><td><b>4. How will I know when I have found something meaningful?</b> The metric and the threshold.</td><td>Lesson 2.3</td></tr>
<tr><td><b>5. What am I assuming?</b> Write down at least three, and mark which can be verified.</td><td>Lesson 2.5</td></tr>
<tr><td><b>6. Have I covered all the angles, and does anything overlap?</b> The MECE check.</td><td>Lesson 2.4</td></tr>
</table>
<div class="callout analogy"><b>Why use a checklist at all?</b> Even experienced pilots run a checklist before every flight. Not because they have forgotten how to fly, but because people under pressure miss things. A checklist is not a sign of weakness. It is a sign of discipline. The best analysts still use one.</div>`
    },
    {
      id: 'fd-2-6-c2',
      type: 'check',
      title: 'You are about to start a quick analysis. Which checklist point would catch the thought “I assume the delivery records include every order”?',
      body: `<p>Think about what that thought is.</p>`,
      options: [
        'Name the symptom and go three “whys” deep',
        'Write the clear analytical question',
        'Write down your assumptions, and mark which can be verified',
        'Run the MECE check'
      ],
      answer: 2,
      why: [
        'That point is about getting from a symptom to the real problem. It does not deal with what you are assuming about the data.',
        'Writing the question is essential, but it does not surface what you are taking for granted.',
        'Yes. “The delivery records include every order” is an assumption. Written down, you can check it, and you would discover that 500 orders have no delivery record.',
        'The MECE check would catch gaps in how you split a problem. It is related, but the thought here is about the data, which is the assumptions point.'
      ]
    },
    {
      id: 'fd-2-6-ex3',
      type: 'exercise',
      kind: 'order',
      title: 'Put the pre-work checklist in order',
      body: `<p>Here are the six checklist points, jumbled. Use the arrows to put them in the order you would run them before starting an analysis.</p>`,
      steps: [
        'Name the symptom, and go at least three whys toward the real problem',
        'Write the clear analytical question in one specific, measurable sentence',
        'Name who will act on the answer, and what they will do',
        'Define how you will know you have found something meaningful: the metric and the threshold',
        'Write down at least three assumptions, and mark which can be verified',
        'Run the MECE check: have I covered every angle, and does anything overlap?'
      ],
      why: [
        'First, make sure you are working on the real problem, not just the symptom.',
        'Then turn it into a question that data can answer.',
        'Name the person and the action, so the work serves a decision.',
        'Define success before opening the data, so you know when you have found something.',
        'Write down what you are taking for granted, so you can test it.',
        'Finally, check that your way of splitting the problem covers everything and double-counts nothing.'
      ],
      hints: [
        'The checklist moves from the problem, to the question, to the decision, to success, to assumptions, to the structure.',
        'The order is: symptom and real problem, clear question, who acts, success definition, assumptions, MECE check.'
      ],
      solution: `<p>The order is: <b>symptom and real problem</b>, <b>clear question</b>, <b>who acts and what they will do</b>, <b>success (metric and threshold)</b>, <b>assumptions</b>, and the <b>MECE check</b>. It is a short list on purpose: you can run all six in five minutes, and you will be ahead of most people who open the data first.</p>`
    },
    {
      id: 'fd-2-6-ex4',
      type: 'exercise',
      kind: 'rubric',
      title: 'Reply to a request that has no decision attached',
      body: `<p>The junior marketing coordinator has written: <i>“Can you build a complete demographic breakdown of every customer we have ever had since TradeFlow launched?”</i> There is no campaign and no decision mentioned.</p>
<p>Write the <b>reply</b> you would send. It should be polite, ask the key question, say honestly what TradeFlow’s customer records do and do not hold, and offer a way forward rather than just refusing. Aim for at least 50 words.</p>`,
      placeholder: 'Hello, thanks for the request. To make sure I give you something useful, I would like to ask...',
      minWords: 50,
      criteria: [
        'The tone is polite and helpful, not a refusal',
        'It asks what decision this is for, or what they would do differently with the answer',
        'It says honestly what the customer records hold (country, region and signup date) and that age or gender are not recorded',
        'It offers a narrower, specific question, or an alternative way forward',
        'It ends with a question that invites a reply'
      ],
      pass: 4,
      hints: [
        'A good pattern: thank them, ask about the decision, say what the data can and cannot do, suggest a specific question, and ask if that would help.',
        'You can suggest a specific question such as which countries have the most customers who ordered only once.'
      ],
      solution: `<p>A model reply:</p>
<p>“Hello, thanks for the request. A full breakdown of every customer is a big piece of work, so I want to make sure it answers something you need. What decision is it for, and what would you do differently depending on what it shows? One thing to know in advance: our customer records currently hold only country, region and signup date, so a breakdown by age or gender is not possible yet. If you tell me the campaign you are planning, I can suggest one or two specific questions, such as which countries have the most customers who have ordered only once. Would that work for you?”</p>
<p>It is polite, it asks for the decision, it is honest about the data, and it offers something useful instead of simply saying no.</p>`
    },
    {
      type: 'explain',
      title: 'Your capstone: a problem-framing document',
      body: `<p>Everything in Module 2 comes together here. In Lesson 1.5 you wrote a first problem-framing document for the complaints problem. Now you will go back and <b>significantly improve it</b>, using everything you have learned since.</p>
<p>The next exercise is your capstone. It has five parts, and it builds on your earlier answers. Open the panel marked <b>“Your earlier answers, saved in this browser”</b> to see what you wrote in Lessons 1.5, 2.3, 2.4 and 2.5, and copy them into the answer box if they help. (Answers you wrote before this upgrade were not saved, so a part may say “Not written yet”. Write it fresh, and it will be saved from now on.)</p>
<p>This document is portfolio-ready. A well-thought-out problem-framing document is something you can show an interviewer and say: <i>“This is how I approach problems before I touch any data.”</i></p>`
    },
    {
      id: 'fd-2-6-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Capstone: the improved problem-framing document',
      body: `<p><b>The scenario:</b> customer complaints have gone up 35% over the last quarter. Leadership is concerned, and Amina asks you to “look into it”. Write your improved problem-framing document, before touching any data, with these five parts:</p>
<ol>
<li><b>Symptom and real problem.</b> Ask “why?” at least four times in a chain. Mark which answers you know and which you guess.</li>
<li><b>The clear analytical question.</b> One specific, measurable, decision-relevant question, and a sentence on why it is better than the vague request.</li>
<li><b>Success definition.</b> The metric, the baseline, and a threshold with a number and a minimum size.</li>
<li><b>Assumptions.</b> At least five, each marked as verifiable (and how) or taken as given.</li>
<li><b>A MECE structure of the possible causes.</b> One organising rule, at least three branches, and a check for overlaps and gaps.</li>
</ol>
<p>Start by stating the <b>decision</b> the work serves. Also say what you would do about the fact that none of TradeFlow’s eight record books holds complaints. Aim for at least 250 words, and take your time.</p>`,
      showEarlier: [
        { id: 'fd-1-5-ex5', label: 'Your Lesson 1.5 framing document' },
        { id: 'fd-2-3-ex5', label: 'Your Lesson 2.3 success definition' },
        { id: 'fd-2-4-ex5', label: 'Your Lesson 2.4 MECE tree' },
        { id: 'fd-2-5-ex5', label: 'Your Lesson 2.5 assumption log' }
      ],
      placeholder: 'The decision: ...\n1. Symptom and real problem: ...\n2. The clear question: ...\n3. Success definition: ...\n4. Assumptions: ...\n5. MECE structure: ...\nData: ...',
      minWords: 250,
      criteria: [
        'Part 1 has a why-chain of at least four steps, each more specific than the last, with at least one answer marked as a guess',
        'Part 2 has one clear question that is specific, measurable and decision-relevant, and says why it beats the vague request',
        'Part 3 defines the metric precisely, names a baseline, and gives a threshold with a number and a minimum size',
        'Part 4 lists at least five assumptions, each marked as verifiable or taken as given',
        'Part 5 has one organising rule, at least three branches, and no obvious overlap or gap',
        'You noticed that none of the eight TradeFlow record books holds complaints, and said what you would do about it',
        'You stated the decision the work serves, and mentioned no tool, formula or software'
      ],
      pass: 6,
      hints: [
        'Do the parts in order and keep each one short. If you wrote answers in earlier lessons, copy them in from the panel and improve them.',
        'Check each part against its criterion before you move on: four whys, one clear question, a metric with a threshold, five assumptions, one MECE rule.'
      ],
      solution: `<p>A model answer:</p>
<p><b>The decision.</b> Leadership has to decide where to focus effort and money first to bring complaints down (delivery, product, customer service, payment or the website), at the next monthly review.</p>
<p><b>1. Symptom and real problem.</b> Complaints are up 35% (known from the CEO’s figure, to be verified as a rate). <i>Why?</i> Perhaps one type grew most, such as delivery (to check). <i>Why?</i> Perhaps in a few zones only (to check). <i>Why there?</i> Perhaps something changed in those zones recently, such as routes or staffing (a guess, to confirm with operations). <i>Why was it not noticed?</i> Perhaps no metric tracks it (a guess).</p>
<p><b>2. The clear question.</b> Which complaint types and delivery zones account for most of the increase in complaints per 100 orders, compared with the previous quarter? It beats “look into complaints” because it names a measure, a split and a comparison, and its answer tells leadership where to act.</p>
<p><b>3. Success definition.</b> Metric: complaints per 100 orders, by type and zone. Baseline: the previous quarter. Threshold: a type or zone is a lead if its rate rose by at least 15 percentage points and it covers at least 100 orders. If none qualifies, I will report that the rise is spread out and a single fix is unlikely.</p>
<p><b>4. Assumptions.</b> (a) Complaints cover every channel: verify by asking which channels feed the records. (b) A complaint means the same as before, with no change in how they are recorded: verify with the support team. (c) The quarter is comparable with the last, with no holiday peak: verify with a longer history. (d) Order volume has not changed enough to mislead counts: verify by using rates. (e) Customers who complain represent unhappy customers: taken as given, since silent customers are invisible.</p>
<p><b>5. MECE structure.</b> Rule: the type of problem the customer experienced. Product (quality, wrong item, missing item). Delivery (late, damaged in transit, lost). Customer service (slow reply, rude reply). Payment (wrong charge, failed refund). Website or app (checkout errors, wrong prices). Other. A damaged item counts as delivery if damaged in transit, and as product if it left the warehouse damaged.</p>
<p><b>Data.</b> None of TradeFlow’s eight record books holds complaints, so my first step is to find out who keeps complaint records and how far back they go. I would also need the orders (to calculate rates) and the deliveries.</p>`
    },
    {
      type: 'explain',
      title: 'Module 2 complete: what you can do now',
      body: `<p>Three weeks ago you were handed a silent spreadsheet. Now, when a worried manager says “look into it”, you know exactly what to do before you open anything. Look at what Module 2 gave you:</p>
<ul>
<li><b>Lesson 2.1:</b> separate a symptom from a real problem, and label every answer known or guessed</li>
<li><b>Lesson 2.2:</b> turn a hunch into a clear question, and confirm it before you start</li>
<li><b>Lesson 2.3:</b> define success with a metric and a threshold, written before you look</li>
<li><b>Lesson 2.4:</b> break a problem into parts that cover everything and overlap nothing</li>
<li><b>Lesson 2.5:</b> keep an assumption log, state testable hypotheses, and spot three traps</li>
<li><b>Lesson 2.6:</b> choose which problems deserve your time, and run a six-point checklist</li>
</ul>
<p>None of this needed a tool. That is the point. The tools you meet later in this course will amplify your thinking. They will not replace it.</p>
<p><b>Interview-style questions:</b></p>
<ol>
<li>How do you decide which analyses to prioritise when you have more requests than time?</li>
<li>How do you make sure your analysis actually gets used?</li>
<li>Walk me through what you do before you touch any data.</li>
<li>A request cannot be answered with the data available. What do you do?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> I look at how big the decision is and how soon it must be made. I also check whether the data exists to answer the question properly. A request with no decision attached goes back with a clarifying question before I start. Requests tied to a distant decision wait, unless the analysis takes a long time to build.</p>
<p><b>2.</b> I understand the decision up front, so my findings are directly relevant to it. I define what a meaningful finding looks like before I start, so my output is focused instead of a data dump. And I present findings in the context of what someone should do next, not only what I found.</p>
<p><b>3.</b> I run a short checklist. I separate the symptom from the real problem, write one clear measurable question, name who will act and what they will do, and define success with a metric and a threshold. Then I write down my assumptions and check that my way of splitting the problem covers everything without overlap.</p>
<p><b>4.</b> I say so early, and I say what would be needed. For example, “I can only answer a thin version of this with the current records. To answer it properly we would need cost data. Do you know where it is kept?” I also offer the best partial answer the data can support.</p>
<p><i>One rule for every interview:</i> when you describe how you approach an analysis, always mention something you do before touching the data. Interviewers notice immediately when a process starts with “first I open the data”.</p>
</details>
<p><b>Coming next, Module 3: Data Types, Sources and Quality.</b> You have built the thinking. Now you shift from how to think to what you are actually working with. Data comes in many types, from many sources, in many states of quality, and not understanding those differences is one of the fastest ways to draw wrong conclusions from technically correct analysis. By the end of Module 3, you will look at any dataset, messy or clean, with the same calm, systematic eye that experienced analysts bring to everything they touch.</p>`
    }
  ]
});
