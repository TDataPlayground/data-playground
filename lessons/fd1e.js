LESSONS.push({
  id: 'fd-1-5',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '1.5 Think decision first: the habit that changes everything',
  intro: `It is Friday, the end of your first week. Amina stops by your desk one more time. “New one for you,” she says. “Customer complaints have gone up 35% over the last two months. Leadership is genuinely concerned about what it means for the business. Look into it.” Notice what you feel. A small pull to open something and start. You have spent a week learning to resist it, and this lesson turns that week into a habit. You will practise the mental shift that separates beginners from analysts, and finish with a project of your own, written before a single piece of data is touched.`,
  steps: [
    {
      type: 'explain',
      title: 'Two ways to think about the same request',
      body: `<p>There is a way that beginners think about data work, and a way that analysts think about it. The gap between them is not skill or years of experience. It is <b>where your attention goes first</b>.</p>
<table class="mini">
<tr><th>Beginner: tool first</th><th>Analyst: decision first</th></tr>
<tr><td>“What formula do I need?”</td><td>“What decision is this in service of?”</td></tr>
<tr><td>“Which function or query should I use?”</td><td>“What question does the data need to answer?”</td></tr>
<tr><td>“How fast can I get a chart out?”</td><td>“What would change if I found what I am looking for?”</td></tr>
</table>
<p>That shift changes what you work on, how long you spend on things, what goes into your results, and how useful those results turn out to be. And the good news is that it is not complicated. It is a <b>habit</b>, and habits can be built on purpose.</p>
<div class="callout tip"><b>The three-question gate.</b> Every time someone asks you to do something with data, before you open anything, answer these:
<ul>
<li><b>What decision is this analysis in service of?</b></li>
<li><b>Who needs to act on the answer?</b></li>
<li><b>What would they do differently if I found something meaningful?</b></li>
</ul>
If you cannot answer them, go and ask before you start.</div>
<p>It might feel uncomfortable at first. You might worry that asking makes you look unsure of yourself. The opposite is true. Analysts who ask these questions earn trust early, because their work is always relevant, always connected to something real, and always worth reading.</p>`
    },
    {
      id: 'fd-1-5-c1',
      type: 'check',
      title: 'Amina says: “Complaints are up 35%. Look into it.” Which thought is the decision-first one?',
      body: `<p>Look at where each thought points.</p>`,
      options: [
        'What decision is this for, and what would change if I found something?',
        'Which formula should I use to calculate the increase?',
        'Should I use SQL or Python for this?',
        'How many rows are in the complaints file?'
      ],
      answer: 0,
      why: [
        'Yes. It starts from the purpose. Everything else you choose, the method, the tool and the data, follows from the answer.',
        'This is a tool-first thought. The formula depends on the question, and you do not know the question yet.',
        'Also tool-first. The choice of tool comes late, after you know what you are trying to find out.',
        'This looks at the data before knowing what for. It may be a perfectly good fact, but it is not the first thing to ask.'
      ]
    },
    {
      type: 'explain',
      title: 'From a vague request to a question data can answer',
      body: `<p>“Look into the complaints” is a task, not a question. To get to work, you need to turn it into <b>specific questions</b> that data could actually answer. A good analytical question usually has three parts:</p>
<ul>
<li>a <b>measure</b> (what you count or calculate),</li>
<li>a <b>split</b> (how you break it down: by product, country, region),</li>
<li>and a <b>comparison</b> (against when, or against what).</li>
</ul>
<table class="mini">
<tr><th>Too vague to act on</th><th>Specific enough to answer</th></tr>
<tr><td>“Why are complaints up?”</td><td>“Which product categories generate the most complaints, and has each category’s share changed over the past two months?”</td></tr>
<tr><td>“How is delivery doing?”</td><td>“What share of deliveries are marked Delayed in each country this half-year, compared with the same months last year?”</td></tr>
<tr><td>“Are customers happy?”</td><td>“Has the share of orders that were Returned changed since last year, and for which product categories?”</td></tr>
</table>
<p>If a question names a measure, a split and a comparison, you can usually see exactly what data you would need, and what an answer would look like. If it does not, keep sharpening.</p>`
    },
    {
      id: 'fd-1-5-ex1',
      type: 'exercise',
      kind: 'sort',
      title: 'Vague or specific?',
      body: `<p>Decide whether each question is <b>too vague to act on</b> or <b>specific enough to answer</b>. Look for a measure, a split and a comparison.</p>`,
      buckets: ['Too vague to act on', 'Specific enough to answer'],
      items: [
        { text: 'Why are customers unhappy?', bucket: 0, why: 'No measure, no split, no comparison. You could spend a month on this and still not know when you are done.' },
        { text: 'Which product categories generate the most complaints, and has each category’s share changed over the past two months?', bucket: 1, why: 'It names a measure (complaints), a split (product category) and a comparison (the past two months). You can see exactly what data would answer it.' },
        { text: 'How is the business doing?', bucket: 0, why: 'This could mean sales, profit, customers or morale. Without more detail, there is no way to answer it.' },
        { text: 'Has the share of orders cancelled risen in the same months of each year, and in which country is it highest?', bucket: 1, why: 'A clear measure (share cancelled), a fair comparison (same months of each year) and a split (country).' },
        { text: 'Look into the delivery problems.', bucket: 0, why: 'This is a task, not a question. It does not say which problem, how to measure it, or what to compare.' },
        { text: 'What share of deliveries are marked Delayed in each region this half-year, compared with last year?', bucket: 1, why: 'A measure (share Delayed), a split (region) and a comparison (this half-year against last year).' }
      ],
      hints: [
        'For each question, look for three things: what is being measured, how it is broken down, and what it is compared with.',
        'Three questions contain all three parts. The other three are tasks or wishes with no clear way to answer.'
      ],
      solution: `<p><b>Too vague:</b> “Why are customers unhappy?”, “How is the business doing?”, and “Look into the delivery problems.”<br><b>Specific:</b> the complaints by product category, the cancelled share by country over the same months, and the Delayed share by region.<br>A quick test: could you write down exactly which numbers you would need? If not, the question is not ready.</p>`
    },
    {
      type: 'explain',
      title: 'Spot the traps before they spot you: assumptions and risks',
      body: `<p>Every analysis rests on assumptions, and every assumption is a place where you could be wrong. A good analyst writes them down early. Here are five that show up again and again. Imagine each one applied to “complaints are up 35%”:</p>
<ul>
<li><b>A count, not a rate.</b> If the number of orders also rose, complaints per order may not have changed at all.</li>
<li><b>A change in how things are recorded.</b> If a new complaints form made it easier to complain, the increase may be in recording, not in unhappiness.</li>
<li><b>The time window.</b> Two months might be too short, or might include a seasonal peak, such as a holiday rush.</li>
<li><b>What the records miss.</b> Most unhappy customers never complain. Complaint records undercount real dissatisfaction.</li>
<li><b>Cause versus coincidence.</b> If complaints and late deliveries both rise, that does not prove the delays caused the complaints.</li>
</ul>
<p>Writing these risks down is not pessimism. It is what makes your final answer trustworthy, because you can say honestly what it does and does not show.</p>`
    },
    {
      id: 'fd-1-5-c2',
      type: 'check',
      title: 'Complaints are up 35% in two months. What is the very first thing worth checking?',
      body: `<p>Think about whether the 35% is a solid number.</p>`,
      options: [
        'Which chart type will show the increase most clearly',
        'Which courier partner to blame',
        'Whether the CEO’s concern is justified',
        'Whether the 35% is real: did orders also rise, or did the way complaints are recorded change?'
      ],
      answer: 3,
      why: [
        'Chart choice comes much later. There is no point drawing the increase until you know it is real.',
        'Blaming comes before evidence. You do not yet know whether anything is wrong, or where.',
        'The CEO’s concern is a reason to take the request seriously, not a fact that needs checking.',
        'Yes. A rise in a raw count can come from more orders, or from a change in how complaints are logged. Checking that first stops you from solving a problem that may not exist.'
      ]
    },
    {
      id: 'fd-1-5-ex2',
      type: 'exercise',
      kind: 'pick',
      title: 'Which of these are real risks to the analysis?',
      body: `<p>You are about to look into “complaints up 35% in two months”. Tick <b>every</b> statement that describes a genuine risk to a trustworthy answer.</p>`,
      options: [
        'The number of orders may also have risen, so complaints per order may not have changed.',
        'The way complaints are recorded may have changed recently, making them easier to log.',
        'Two months may be too short a window, or may include a seasonal peak.',
        'The chart might not be coloured attractively.',
        'The analyst has not yet decided between SQL and Python.',
        'Many unhappy customers never complain, so the records may undercount real dissatisfaction.'
      ],
      correct: [0, 1, 2, 5],
      why: [
        'A real risk. A rise in the raw count may just reflect more business. Always ask whether it is a count or a rate.',
        'A real risk. If the recording changed, the “increase” may be a change in the records, not in customer experience.',
        'A real risk. Short windows are easily distorted by seasons, promotions and one-off events.',
        'Not a risk to whether the answer is trustworthy. Presentation matters, but it cannot make a wrong answer right.',
        'Not a risk to the analysis itself. The tool choice comes after the question, and a good answer can be reached with either.',
        'A real risk. The records only show customers who chose to complain, so they say less than they seem to about overall satisfaction.'
      ],
      hints: [
        'Ask of each statement: could this make the numbers mislead me, or lead me to the wrong conclusion?',
        'Four statements are about the data and how it was gathered. The other two are about looks and tools.'
      ],
      solution: `<p>The four real risks: a rise in count without a rise in rate, a change in how complaints are recorded, a short or seasonal time window, and records that undercount unhappy customers. The other two (chart colours and the choice between SQL and Python) do not threaten whether the answer is <i>right</i>.</p>`
    },
    {
      type: 'explain',
      title: 'The problem-framing document: four parts, one page',
      body: `<p>Before touching any data, a good analyst writes a short <b>problem-framing document</b>. One page is plenty. It has four parts:</p>
<ol>
<li><b>The decision.</b> What leadership would <i>do</i> differently, not just “understand the issue”.</li>
<li><b>Your questions.</b> At least five specific analytical questions, with a measure, a split and a comparison.</li>
<li><b>The data you would need.</b> For each question, what data would help. You do not need to know yet whether it exists.</li>
<li><b>The risks.</b> The assumptions you are making, and what could mislead you.</li>
</ol>
<p>Here is a short worked example for a different request: <i>“Customer signups seem to be slowing down. Look into it.”</i></p>
<div class="callout work"><b>1. Decision.</b> Whether to increase next quarter’s marketing budget, decided at the monthly leadership meeting. If signups are truly falling, spend more; if the dip is normal, keep the budget.<br><br>
<b>2. Questions.</b> (a) How many customers signed up between January and June of each year, and how does 2026 compare? (b) Is the 2026 figure below 2025 by more than the normal year-to-year ups and downs? (c) Which countries account for any drop? (d) Did signups slow before or after any change in marketing? (e) Are the newest customers placing orders as often as earlier customers did at the same stage?<br><br>
<b>3. Data needed.</b> The customer records, with signup dates and countries. A calendar of marketing activity, which may not exist yet.<br><br>
<b>4. Risks.</b> January to June signups in the records were 279, 242, 292 and 265 in 2023 to 2026. So 2026 is below 2025 but above 2024, and the dip may be ordinary wobble. Also, signup dates themselves may be unreliable: 5,037 orders are dated before the customer’s signup.</div>
<p>Notice what is missing: no formulas, no software, no code. Just clear thinking on one page. One more habit that senior analysts swear by: <b>share the framing with the person who asked before you start</b>, so you find out you misunderstood after five minutes, not five days.</p>`
    },
    {
      id: 'fd-1-5-ex3',
      type: 'exercise',
      kind: 'order',
      title: 'From a vague request to a framed problem',
      body: `<p>Here are the steps of framing a problem, jumbled. Use the arrows to put them in the order a careful analyst follows.</p>`,
      steps: [
        'Hear the request, and resist the urge to open any data',
        'Ask the three questions: what decision, who acts, what would change',
        'Write the decision down in one sentence',
        'Write specific questions that data could answer',
        'List the data you would need, and the risks and assumptions',
        'Share your framing with the person who asked, and check you understood before starting'
      ],
      why: [
        'The first move is restraint. A week ago the pull to open the spreadsheet would have won.',
        'The three questions turn a task into the decision behind it.',
        'One sentence forces clarity. If you cannot write it, you do not yet understand the request.',
        'Specific questions, each with a measure, a split and a comparison.',
        'Data and risks come after the questions, because the questions decide which data matters.',
        'Last, check. It costs five minutes now, and can save days of work on the wrong thing.'
      ],
      hints: [
        'Start with what you do before any thinking tools: hearing the request. Finish with checking with the person.',
        'The order is: hear it, ask the three questions, name the decision, write questions, list data and risks, then check.'
      ],
      solution: `<p>The order is: <b>hear</b> the request without opening data, <b>ask</b> the three questions, <b>name</b> the decision, <b>write</b> specific questions, <b>list</b> the data and risks, and finally <b>share</b> it to check you understood. The last step is the one most analysts forget, and it is the cheapest insurance in the job.</p>`
    },
    {
      id: 'fd-1-5-ex4',
      type: 'exercise',
      kind: 'rubric',
      title: 'Teach it back to a friend',
      body: `<p>One of the best ways to find out whether you really understand something is to explain it to someone else. Imagine a friend who is learning spreadsheets says: <i>“I will just open the data and see what I find.”</i></p>
<p>In your own words, explain to your friend why decision-first is a better way to work. Use one example from TradeFlow or from your own world, and avoid jargon. Aim for at least 60 words.</p>`,
      placeholder: 'My friend, here is why I would not start by opening the data...',
      minWords: 60,
      criteria: [
        'You explained the idea in plain words that a friend would understand',
        'You gave a specific example from TradeFlow or from your own world',
        'You mentioned asking about the decision, the deadline, or what would change',
        'You explained what can go wrong if you start with the data',
        'You avoided jargon, or explained any term you used'
      ],
      pass: 4,
      hints: [
        'Use the Analyst A and Analyst B story from Lesson 1.1, or invent one from your own life, such as shopping without a list.',
        'Finish this sentence for your friend: “If you open the data first, the risk is that...”'
      ],
      solution: `<p>A model answer:</p>
<p>“If you open the data first, you will find plenty, and none of it may matter. It is like walking into a market without knowing what you need to cook: you will spend all your time looking at things, and still go home without the right ingredients. At TradeFlow, one analyst spent two hours on a perfect table of cancellations, and nothing changed. Another asked the manager three questions first: what are you deciding, by when, and what would you do differently? Then he knew exactly what to look for. Same data, completely different result. So ask first, then open the data.”</p>`
    },
    {
      id: 'fd-1-5-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Your project: frame the complaints problem',
      body: `<p>Here is the scenario from the start of the lesson. <b>Customer complaints have gone up 35% over the last two months. Leadership is genuinely concerned about what it means for the business, and Amina asks you to “look into it”.</b></p>
<p>Before touching any data, write a short problem-framing document with the four parts you have learned:</p>
<ol>
<li><b>The decision:</b> what leadership would <i>do</i> differently. (“Understand the complaints” is a task, not a decision.)</li>
<li><b>Your questions:</b> at least five specific analytical questions, each with a measure, a split and a comparison.</li>
<li><b>The data you would need:</b> for each question, what data would help. Look back at the eight record books from Lesson 1.1. Does everything you need exist there?</li>
<li><b>The risks:</b> what assumptions are you making, and what might mislead you?</li>
</ol>
<p>There is no single correct answer. This project is about the quality of your thinking. Aim for at least 120 words, and keep this document: it is worth reading again before any interview.</p>`,
      placeholder: '1. The decision: ...\n2. My questions: ...\n3. The data I would need: ...\n4. The risks: ...',
      minWords: 120,
      criteria: [
        'The decision is something leadership would do differently, not just “understand the complaints”',
        'You wrote at least five specific questions, not vague ones like “why are complaints up?”',
        'At least one question checks whether the 35% is real, for example complaints per order, or a change in how complaints are recorded',
        'For the data, you noticed that TradeFlow’s eight record books have no complaints record, and said how you would find out whether one exists',
        'You named at least two assumptions or ways the analysis could mislead',
        'You did not mention any tool, formula or software'
      ],
      pass: 5,
      hints: [
        'For the decision, think about the choices leadership could make: where to spend effort or money to reduce complaints, and whether to act this month.',
        'For the data, reread the table of record books in Lesson 1.1. Is there one that holds complaints? If not, that is important, and worth saying.'
      ],
      solution: `<p>A model answer:</p>
<p><b>1. The decision.</b> Leadership has limited effort and money. They probably need to decide where to focus first to bring complaints down: delivery, product quality or customer support. They want to decide this month.</p>
<p><b>2. My questions.</b> (a) Has the number of complaints per 100 orders risen, or only the raw count? (b) Did anything change in how complaints are recorded in the last two months, such as a new form or channel? (c) Which product categories generate the most complaints, and has each category’s share changed? (d) Which countries and delivery regions generate the most complaints, compared with the previous two months? (e) What are customers complaining about (late delivery, wrong item, damage, payment), and which reasons grew most?</p>
<p><b>3. The data I would need.</b> A complaints record with date, order number, reason and outcome. None of TradeFlow’s eight record books holds complaints, so my first job is to find out whether such records exist, who keeps them, and how far back they go. I would also need the orders (to calculate complaints per order), the deliveries, the products and the customers.</p>
<p><b>4. The risks.</b> I am assuming complaints are recorded fully and consistently, and that the 35% compares like with like (two months against the previous two, with no holiday peak or one large customer driving it). A count is not a rate. A complaint is not the same as an unhappy customer, because many never complain. And if complaints and delays rise together, that does not prove one causes the other.</p>`
    },
    {
      type: 'explain',
      title: 'Module 1 complete: what you can do now',
      body: `<p>One week ago you were handed a silent spreadsheet and a request to “figure it out”. Look at what you can do now:</p>
<ul>
<li><b>Lesson 1.1:</b> say what an analyst really does, and ask the three questions that find the decision behind a task</li>
<li><b>Lesson 1.2:</b> tell data, information and insight apart, and climb the ladder to something people can act on</li>
<li><b>Lesson 1.3:</b> explain the three data jobs, and how an analyst, an engineer and a scientist depend on each other</li>
<li><b>Lesson 1.4:</b> follow the seven steps of a real analysis, and avoid the silent trap of messy data</li>
<li><b>Lesson 1.5:</b> think decision first, turn vague requests into specific questions, and frame a problem on one page</li>
</ul>
<p>Not one of these needed a tool. That was the point. You have built the thinking that every tool later in this course will sit on top of.</p>
<p><b>Interview-style questions:</b></p>
<ol>
<li>Tell me about a time you turned data into a business decision.</li>
<li>A stakeholder gives you a vague request. What do you do?</li>
<li>How do you decide what to analyse first?</li>
<li>Why do you ask questions before you open the data?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> A good answer has four beats: the problem, the question you asked first, what you found, and what changed. For example, using the practice case from this module: “On a practice project, a manager told me cancellations were rising and she had to choose between three fixes. Before touching any data I asked what decision this was for, by when, and what she would do differently. I compared the same months across years, found that the rise was concentrated in orders handled by one role (10.0% against 4.9%), told her it was a strong lead rather than a proven cause, and recommended piloting that fix.” In a real interview, use your own real example, and always say what changed afterwards.</p>
<p><b>2.</b> I do not start working. I ask what decision it will inform, who will act on it, and what they would do differently. Then I turn the request into specific questions, each with a measure, a split and a comparison, list the data and the risks, and check my understanding with the person before starting.</p>
<p><b>3.</b> I start from the decision. I analyse first whatever is most likely to change that decision, and I check early whether the headline number is real, for example whether a count is also a rate.</p>
<p><b>4.</b> Because the questions decide which data matters and how long to spend. A few minutes of questions saves hours of excellent work on the wrong problem, and makes my result relevant to the person who has to act.</p>
<p><i>One rule for every interview:</i> never name the tool before the problem. Lead with the problem you were solving, then your approach, then the impact. The tool is only a supporting detail.</p>
</details>
<p><b>Coming next, Module 2: The Analyst Mindset.</b> You know what analysis is. Now go deeper into how to think when the problem in front of you is vague, messy and unclear. How do you separate the symptom from the real cause? How do you turn a confused request into a focused question? How do you define success before you start, so you know when you have arrived? These are the skills that make an analyst truly indispensable on any team.</p>`
    }
  ]
});
