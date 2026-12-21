LESSONS.push({
  id: 'fd-4-1',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '4.1 The lifecycle map: from a vague request to a clear question',
  intro: `It is Monday of your sixth week at TradeFlow. Mr. Okafor has called a small meeting: just him, Amina and you. He folds his hands and says: <i>“I want to understand what is happening in the business. Not one problem, the whole picture. Revenue, deliveries, customers, where we are growing and where we are losing ground. Next month I will walk into the board meeting, and I want a clear, honest story about where TradeFlow stands and where it is going. Can you help me build that?”</i> (The meeting is <b>imagined</b>, but everything it leads to will use TradeFlow’s real records.) You feel the weight of the request. It is big, it is vague, and it has no obvious first step. Over the last five weeks you have learned many separate skills: what analysis is, how to think before touching data, how to check data quality. Now you need a <b>map</b> that connects them. This lesson gives you the map, and then takes the first and most important step on it.`,
  steps: [
    {
      type: 'explain',
      title: 'Why you need a map',
      body: `<p>Think about building a house. You do not start by laying bricks. First you learn what the family needs: how many bedrooms, what budget, what place. Then comes a plan. Then someone surveys the land. Then the foundation, then the structure, then the interior. Then an inspection. And only then does the family move in and use the house.</p>
<p>Skip a stage and you pay for it later. Build without surveying the land and the foundation may crack. Skip the inspection and hidden problems become expensive ones. Analysis follows the same logic. Every stage has a purpose, every stage depends on the one before it, and rushing past one to reach the exciting part creates problems that are costly to fix.</p>
<p>The analytics lifecycle has <b>seven stages</b>. Here is the whole map at once.</p>
<table class="mini">
<tr><th>Stage</th><th>What you do</th><th>The common mistake</th></tr>
<tr><td><b>1. Define the question</b></td><td>Turn a request into specific questions tied to a decision</td><td>Starting without a clear question</td></tr>
<tr><td><b>2. Identify and collect the data</b></td><td>Work out what data the questions need, and whether you have it</td><td>Assuming the data is complete and clean</td></tr>
<tr><td><b>3. Clean and prepare</b></td><td>Fix quality problems before analysing</td><td>Skipping cleaning to get started faster</td></tr>
<tr><td><b>4. Analyse</b></td><td>Calculate, compare, look for patterns</td><td>Stopping at surface-level findings</td></tr>
<tr><td><b>5. Interpret</b></td><td>Say what the findings mean, and how sure you are</td><td>Reporting numbers without a “so what?”</td></tr>
<tr><td><b>6. Communicate</b></td><td>Give decision-makers the insight in their language</td><td>Burying the key insight in a data dump</td></tr>
<tr><td><b>7. Support the decision</b></td><td>Answer questions, follow up, track what happened</td><td>Disappearing after the presentation</td></tr>
</table>
<div class="callout analogy"><b>The big idea:</b> the lifecycle is not seven chores. It is one chain. The question decides the data. The data decides the cleaning. The cleaning decides how far you can trust the analysis. The analysis decides what you can say. What you say decides what is decided. A weak link anywhere weakens everything after it.</div>
<p>You have already met the pieces. Stage 1 is the work of Module 2. Stage 2 and 3 use the data skills of Module 3. Stages 4 to 7 are the rest of your career. This module ties them together, one stage at a time.</p>`
    },
    {
      id: 'fd-4-1-c1',
      type: 'check',
      title: 'An analyst receives the request: “Can you look at our orders?” According to the lifecycle, what should happen before any data is opened?',
      body: `<p>Think about which stage always comes first.</p>`,
      options: [
        'Load the orders table and begin calculating totals right away',
        'Run a full data quality audit on the orders table',
        'Translate the vague request into specific, measurable questions tied to a decision',
        'Choose the chart type for the final presentation'
      ],
      answer: 2,
      why: [
        'Calculating before knowing the question produces numbers nobody asked for. You would be answering a question that does not yet exist.',
        'An audit is valuable, but it belongs after you know what the data must answer. An audit with no question has no standard to judge the data against.',
        'Yes. “Look at our orders” is a direction, not a question. Stage 1 turns it into questions such as “how did monthly order counts change over the last 12 months, by country?” Only then does data enter.',
        'The chart comes at the very end, once you know what the answer is. Choosing it now puts the cart before the horse.'
      ]
    },
    {
      type: 'explain',
      title: 'Stage 1: from a direction to a question',
      body: `<p>Look carefully at what Mr. Okafor said. <i>“A clear, honest story about where TradeFlow stands and where it is going.”</i> That is a <b>direction</b>. It tells you where he wants to end up. It does not tell you what to calculate. Stage 1 is the work of turning that direction into <b>specific, answerable questions</b>, and it is not finished until you can write them down in plain sentences.</p>
<p>Here are five questions that turn his direction into work. Each one is specific, measurable and tied to the board meeting.</p>
<ol>
<li>What was TradeFlow’s revenue in each country over the last 12 months (July 2025 to June 2026), and how does it compare with the 12 months before?</li>
<li>Which product categories grew, held steady or declined between those two periods?</li>
<li>What share of deliveries were delivered, delayed or failed in each country over the last six months, compared with the six months before?</li>
<li>How many new customers joined each month, and what share of customers placed a second order within 60 days of their first?</li>
<li>Which country shows the strongest growth momentum right now?</li>
</ol>
<p>Two notes about TradeFlow’s real records. First, they cover <b>42 months</b>, from 2023-01-01 to 2026-06-30, so a 12-month comparison is possible. Second, the records hold <b>five countries</b> and <b>five product categories</b>, and 50 regions (ten per country), but <b>no zones</b>. So the questions use countries, not zones. A question you cannot answer with the data you have is not yet a good question. Stage 2 checks this properly.</p>
<div class="callout tip"><b>The five-point test.</b> A good question is <b>specific</b> (no vague words like “performance”), <b>measurable</b> (a number can answer it), <b>tied to a decision</b> (someone will act differently depending on the answer), <b>answerable</b> (the data exists) and <b>bounded</b> (it says which period and which group).</div>`
    },
    {
      id: 'fd-4-1-ex1',
      type: 'exercise',
      kind: 'sort',
      title: 'Direction or question?',
      body: `<p>Sort each statement. A <b>direction</b> says where someone wants to go but cannot yet be answered with a number. A <b>clear question</b> passes the five-point test. Some of these refer to TradeFlow’s real records.</p>`,
      buckets: ['Still a direction', 'A clear analytical question'],
      items: [
        { text: 'Look at our orders', bucket: 0, why: 'No question, no period, no decision. It says nothing about what to calculate.' },
        { text: 'Understand how deliveries are doing', bucket: 0, why: '“Doing” could mean speed, success, cost or complaints. It is not measurable as written.' },
        { text: 'Find out what is going on in Kenya', bucket: 0, why: 'Going on with what? Orders, deliveries, customers? There is no number that could answer this.' },
        { text: 'See whether customers are happy', bucket: 0, why: 'Happy is not a measurable quantity. TradeFlow’s records also hold no satisfaction scores or complaints.' },
        { text: 'What was gross revenue in each country from July 2025 to June 2026, compared with the 12 months before?', bucket: 1, why: 'Specific, measurable, bounded in time and by country, and answerable from the payments table. It supports a growth story.' },
        { text: 'What share of deliveries dispatched from January to June 2026 were Delayed, in each country, compared with July to December 2025?', bucket: 1, why: 'It names a status, a period, a comparison and a group, and the deliveries table can answer it.' },
        { text: 'Which product category changed most in order line value between the last 12 months and the 12 months before?', bucket: 1, why: 'Clear measure (line value), clear periods, and answerable from the order lines and products.' },
        { text: 'What share of customers with an order placed a second order within 60 days of their first?', bucket: 1, why: 'A defined rate with a defined window. It can be calculated from the orders table.' }
      ],
      hints: [
        'Apply the five-point test: could someone calculate a number from the data and say “this is the answer”?',
        'Four statements are directions and four are clear questions. The clear ones name a measure, a period and a group.'
      ],
      solution: `<p><b>Still a direction:</b> “Look at our orders”, “Understand how deliveries are doing”, “Find out what is going on in Kenya”, and “See whether customers are happy”.<br><b>A clear analytical question:</b> the revenue-by-country comparison, the Delayed share by country, the category change, and the 60-day second-order rate.</p>`
    },
    {
      type: 'explain',
      title: 'What happens when a stage is skipped',
      body: `<p>The chapter you are reading makes a bold claim: the stages are a chain, and a weak link damages everything after it. Here are three <b>imagined</b> cases from TradeFlow, each with a skipped stage.</p>
<ul>
<li><b>Stage 1 skipped.</b> An analyst hears “the whole picture”, spends three days building a revenue report, and hands it over. Mr. Okafor needed the delivery story. The analysis was accurate and answered the wrong question. This is the most common and most costly breakdown of all.</li>
<li><b>Stage 2 skipped.</b> An analyst starts calculating a delivery-time average and finds halfway through that 1,239 deliveries have no delivery date. They go back, lose a day, and rework everything. The time they thought they saved was borrowed, with interest.</li>
<li><b>Stage 7 skipped.</b> The board agrees to invest in Kenya’s logistics. Nobody checks, three months later, whether deliveries improved. The organisation never learns whether the decision worked.</li>
</ul>
<p>A useful habit: when you feel the urge to skip ahead because “the data is probably fine” or “I know what they want”, <b>pause</b>. That pause is what separates analysts whose work can be relied on from analysts who are occasionally right by accident.</p>`
    },
    {
      id: 'fd-4-1-c2',
      type: 'check',
      title: 'An analyst spends three days on a polished revenue report, but the CEO needed to understand delivery problems. Which stage failed?',
      body: `<p>The calculations were accurate and the report was clear. So where did the work go wrong?</p>`,
      options: [
        'Stage 1: the question was not defined and confirmed before the work began',
        'Stage 3: the data was not cleaned carefully enough',
        'Stage 5: the findings were not interpreted',
        'Stage 6: the report was too long'
      ],
      answer: 0,
      why: [
        'Yes. The work answered a question nobody asked. A ten-minute confirmation with the CEO at the start would have caught it. This is why Stage 1 is the most important stage.',
        'Nothing suggests the data was wrong. A perfectly clean table still answers the wrong question if the question was wrong.',
        'Interpretation comes later. The failure here happened before any calculation: the wrong target was chosen.',
        'Length is not the problem described. The report could be one page long and still answer the wrong question.'
      ]
    },
    {
      id: 'fd-4-1-ex2',
      type: 'exercise',
      kind: 'order',
      title: 'Put the seven stages in order',
      body: `<p>These are the seven stages of the analytics lifecycle, but they are jumbled. Put them in the order an analyst should follow.</p>`,
      steps: [
        'Define the question',
        'Identify and collect the data',
        'Clean and prepare the data',
        'Analyse the data',
        'Interpret the findings',
        'Communicate the results',
        'Support the decision'
      ],
      why: [
        'Everything starts with the question and the decision it supports.',
        'The questions decide which data is needed, and whether it exists.',
        'Data is made trustworthy before it is analysed, never after.',
        'Only now, on prepared data, do you calculate and compare.',
        'Findings become useful when you say what they mean and how sure you are.',
        'Insight is translated into the language of the decision-maker.',
        'The work ends when a decision is made and followed up, not when the report is sent.'
      ],
      hints: [
        'Think of the chain: question, data, cleaning, analysis, meaning, message, decision.',
        'The order is: define, identify data, clean, analyse, interpret, communicate, support the decision.'
      ],
      solution: `<p>The order is: <b>1 Define the question</b>, <b>2 Identify and collect the data</b>, <b>3 Clean and prepare</b>, <b>4 Analyse</b>, <b>5 Interpret</b>, <b>6 Communicate</b>, <b>7 Support the decision</b>. A short way to remember it: <i>ask, find, fix, count, explain, tell, follow up.</i></p>`
    },
    {
      id: 'fd-4-1-ex3',
      type: 'exercise',
      kind: 'sort',
      title: 'Which stage is this?',
      body: `<p>Each activity belongs to one stage of the lifecycle. Sort every activity under its stage. The activities come from the TradeFlow board report.</p>`,
      buckets: ['1 Define the question', '2 Identify the data', '3 Clean and prepare', '4 Analyse', '5 Interpret', '6 Communicate', '7 Support the decision'],
      items: [
        { text: 'Write down the five questions the board report will answer, and send them to Amina to confirm', bucket: 0, why: 'Writing and confirming the questions is the heart of Stage 1.' },
        { text: 'List which tables hold payments, deliveries and each customer’s country', bucket: 1, why: 'Mapping questions to tables is Stage 2.' },
        { text: 'Check that the orders run from 2023-01-01 to 2026-06-30, so a 12-month comparison is possible', bucket: 1, why: 'Checking the data can answer the question, including how far back it goes, is Stage 2.' },
        { text: 'Mark the 1,239 blank delivery dates as blank on purpose, and standardise emails written in capitals', bucket: 2, why: 'Fixing and documenting data quality before analysis is Stage 3.' },
        { text: 'Calculate revenue by country for the last 12 months and for the 12 months before', bucket: 3, why: 'Calculating and comparing is Stage 4.' },
        { text: 'Ask Amina what changed in Kenya recently, so that a finding can be explained', bucket: 4, why: 'Adding business context to explain what a finding means is Stage 5.' },
        { text: 'Open the board presentation with the three most important insights, not the method', bucket: 5, why: 'Deciding what goes first for the audience is Stage 6.' },
        { text: 'Stay available for the CEO’s questions and book a debrief the week after the meeting', bucket: 6, why: 'Staying available and following up is Stage 7.' },
        { text: 'Check, two months after a logistics decision, whether the delivery figures improved', bucket: 6, why: 'Tracking what happened after a decision closes the loop. Stage 7.' }
      ],
      hints: [
        'Ask what the analyst is doing: asking, finding data, fixing data, calculating, explaining, presenting, or following up?',
        'Two activities belong to Stage 2, and two to Stage 7. Every other stage has exactly one.'
      ],
      solution: `<p><b>1:</b> writing and confirming the five questions. <b>2:</b> listing the tables and checking the date range. <b>3:</b> marking blanks as intended and standardising the capital-letter emails. <b>4:</b> calculating revenue by country for two periods. <b>5:</b> asking Amina what changed in Kenya. <b>6:</b> opening with the three key insights. <b>7:</b> staying available for questions, and checking results two months later.</p>`
    },
    {
      type: 'explain',
      title: 'Confirm before you start',
      body: `<p>Here is what a careful analyst does after the meeting with Mr. Okafor. She does not open the data. She goes to her desk, opens a blank document, and writes the questions down. Then she sends them to Amina and Mr. Okafor with a short note. An <b>imagined</b> version:</p>
<div class="callout analogy"><i>“Before I start, I want to be sure I am focused on the right things. Here are the five questions I plan to answer for the board report. Does this capture what you need? If anything is missing or less important, please tell me now.”</i></div>
<p>That email takes ten minutes. If one question was wrong or missing, it costs a single reply to fix, not three days of rework. And it does something else: it gives the CEO a <b>chance to think about what he really wants</b>, which people often do not know until they see it written down.</p>
<p>Professionals do this every time. It is not caution. It is speed, because the fastest analysis is the one you only do once.</p>`
    },
    {
      id: 'fd-4-1-ex4',
      type: 'exercise',
      kind: 'pick',
      title: 'How to respond to the CEO’s request',
      body: `<p>Mr. Okafor has just asked for “the whole picture”. Tick <b>every</b> response that a careful analyst would make.</p>`,
      options: [
        'Pull every report you can find and send them all, so nothing is missed',
        'Write the questions down and send them to Amina and Mr. Okafor to confirm before starting',
        'Ask what decision or message the board report has to support',
        'Open the orders table and see what looks interesting',
        'Pick the tool first, and decide the questions once the charts are built',
        'Check that every question is specific, measurable, bounded in time and answerable with data you can name'
      ],
      correct: [1, 2, 5],
      why: [
        'Wrong. A pile of reports is not a story. It pushes the thinking onto the CEO, which is exactly what he asked you to do.',
        'Right. Written questions can be confirmed or corrected in one reply. This is the cheapest insurance in the whole lifecycle.',
        'Right. Knowing the decision lets you choose which questions matter and which can wait.',
        'Wrong. Exploring with no question gives you interesting facts, not answers. It also makes it very hard to say when you are finished.',
        'Wrong. The tool serves the question. Starting with the tool makes the analysis fit the tool instead of the decision.',
        'Right. This is the five-point test. A question that fails it should be rewritten before any work starts.'
      ],
      hints: [
        'A careful analyst clarifies the decision, writes the questions, and checks them. She does not drown the CEO in reports, wander through the data, or start with a tool.',
        'Three responses are good: confirm in writing, ask about the decision, and test each question against the five points.'
      ],
      solution: `<p>Good: write the questions and confirm them with Amina and Mr. Okafor; ask what decision the report supports; and test every question for being specific, measurable, bounded and answerable. Not good: sending every report, exploring the orders table at random, or choosing the tool first.</p>`
    },
    {
      id: 'fd-4-1-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Checkpoint: turn a vague request into four questions',
      body: `<p>A different request has just come in. The <b>Head of Marketing</b> says: <i>“We spent a lot on promotions last quarter. I want to know if it was worth it.”</i></p>
<p>Translate this into <b>at least four specific, measurable questions</b>. For each, write one sentence saying <b>which decision</b> it would help the Head of Marketing make. Take your time: Stage 1 is the most important stage of all. Aim for at least 90 words. (The promotion details are <b>imagined</b>, so use any realistic period and measures.)</p>`,
      placeholder: 'Question 1: ... This helps decide ... Question 2: ... This helps decide ...',
      minWords: 90,
      criteria: [
        'You wrote at least four separate questions, not one question repeated in different words',
        'Each question is specific and measurable, with a named measure such as orders, order value or repeat purchases',
        'Each question is bounded, naming a period or a comparison, such as promotion weeks against the weeks before',
        'Each question has a sentence naming a decision it would support, such as whether to repeat, change or stop the promotion',
        'At least one question looks beyond the immediate sales spike, for example at whether promoted customers came back later'
      ],
      pass: 4,
      hints: [
        'Break “was it worth it?” into parts: did sales rise, by how much, who bought, did they return, and what did it cost?',
        'Each question needs a measure, a period, a comparison and a decision. For the decision, ask: what would the Head of Marketing do differently depending on the answer?'
      ],
      solution: `<p>A model answer:</p>
<p><b>1.</b> How did the number of orders per week during the promotion compare with the same number of weeks before it? <i>This helps decide whether the promotion lifted sales at all.</i></p>
<p><b>2.</b> How did the average order value change during the promotion compared with before it? <i>This helps decide whether the promotion simply gave away margin on orders that would have happened anyway.</i></p>
<p><b>3.</b> What share of customers who bought during the promotion were new, and what share were existing customers? <i>This helps decide whether to use promotions to win customers or to reward loyal ones.</i></p>
<p><b>4.</b> Of the customers who bought during the promotion, what share placed another order within 60 days, compared with customers who bought at full price? <i>This helps decide whether promoted customers become repeat customers or one-off bargain hunters.</i></p>
<p><b>5.</b> What did the promotion cost in total, and what was the revenue gained over what would have happened without it? <i>This helps decide whether to repeat it.</i></p>
<p>A note for the next lesson: TradeFlow’s records hold no promotion costs and no promotion dates, so question 5 could not be answered from them. Spotting that, before starting, is exactly what Stage 2 is for.</p>`
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>Back in the meeting. When Mr. Okafor asks if you can help, you no longer feel the weight. You say: <i>“Yes. Let me turn that into five specific questions, confirm them with you and Amina, and then show you the plan.”</i> You know the whole map, and you know where you start. A big, vague request has become a short list of questions that someone can check.</p>
<p>In this lesson you learned to:</p>
<ul>
<li>Describe the seven stages of the analytics lifecycle and why they form a chain</li>
<li>Tell a direction from a clear analytical question</li>
<li>Apply the five-point test: specific, measurable, tied to a decision, answerable and bounded</li>
<li>Spot the cost of a skipped stage</li>
<li>Confirm the questions in writing before touching any data</li>
</ul>
<p><b>Interview-style questions:</b></p>
<ol>
<li>Walk me through how you approach an analytical project from start to finish.</li>
<li>You are given a vague request. What do you do first?</li>
<li>Why do you start with the question and not with the data?</li>
<li>How do you make sure you have understood what a stakeholder really needs?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> I follow seven stages. First I define the question and the decision it supports. Then I identify the data I need and check whether it exists. I clean and prepare it, analyse it, interpret what the findings mean, communicate the insight in the audience’s language, and finally support the decision by following up on what happened. I always start from the decision, not from the tool or the data.</p>
<p><b>2.</b> I turn it into specific questions. I ask what decision the answer will support, I write the questions down with a measure, a period and a group, and I send them back to the person for confirmation before touching any data.</p>
<p><b>3.</b> Because the question decides which data, cleaning and analysis are needed. Starting with the data produces interesting facts that may not answer anything. And a mistake in the question makes every later stage perfectly accurate and perfectly useless.</p>
<p><b>4.</b> I write down what I think they want, as questions, and ask them to confirm or correct it. It takes one email. It also helps them see what they actually need, which people often discover only when they read it written down.</p>
</details>
<p><b>Coming next, Lesson 4.2: Find the data, then fix it.</b> You have five clear questions and a chef’s problem: do you actually have the ingredients? Next you will map each question to the tables that can answer it, discover which questions TradeFlow’s records cannot answer at all, and prepare a cleaning checklist, using the real findings from your Data Quality Report.</p>`
    }
  ]
});
