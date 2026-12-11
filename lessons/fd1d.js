LESSONS.push({
  id: 'fd-1-4',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '1.4 How real analysis happens: the seven steps',
  intro: `It is Thursday morning, and the leadership meeting is at three o’clock. Amina stops by your desk with a cup of tea. “Before this afternoon,” she says, “show me how you got here. Not just the answer. I want to see how you work, step by step. Then I will know how far I can trust it.” Every analyst faces this moment sooner or later. A result is only as trustworthy as the process behind it. In this lesson you will learn the seven steps that every serious analysis follows, using the cancellation story you have been building all week.`,
  steps: [
    {
      type: 'explain',
      title: 'A road trip with seven stops',
      body: `<p>Think of a long road trip. First you decide <i>where you are going and why</i>. Then you decide how you will know you have arrived. You look at the map. You get the car ready. You drive. You notice what matters along the way. And at the end, you tell the people who were waiting for you what you found.</p>
<p>Analysis follows the same path. It might have different names at different companies, but the logic is always the same:</p>
<table class="mini">
<tr><th>Step</th><th>The question you ask</th><th>What you walk away with</th></tr>
<tr><td><b>1. Understand the problem</b></td><td>What decision is this for, by when, and what would change?</td><td>A clear decision and a deadline</td></tr>
<tr><td><b>2. Define success</b></td><td>How will we know we have a useful answer?</td><td>A measurable “done” line</td></tr>
<tr><td><b>3. Know your data</b></td><td>What do we have, what does each column mean, what might be missing or wrong?</td><td>A map of the data and its weak spots</td></tr>
<tr><td><b>4. Clean and prepare</b></td><td>What must be fixed or handled before we can trust the numbers?</td><td>Data you can trust, and notes on what you changed</td></tr>
<tr><td><b>5. Analyse and explore</b></td><td>What patterns, trends, outliers and relationships are there?</td><td>Findings</td></tr>
<tr><td><b>6. Generate insight</b></td><td>Which findings connect to the decision?</td><td>Insights</td></tr>
<tr><td><b>7. Communicate</b></td><td>How do I help someone act on this?</td><td>A decision made, and a follow-up</td></tr>
</table>
<div class="callout analogy"><b>It is not a perfectly straight road.</b> Steps 3 to 5 often loop: exploring the data raises a new question, and you go back a step. Sometimes a surprise sends you all the way back to step 1. That is normal, and a sign of careful work rather than a failure.</div>
<p>You will now walk through the steps in three stages, using the cancellation story.</p>`
    },
    {
      type: 'explain',
      title: 'Steps 1 and 2: before you touch any data',
      body: `<p><b>Step 1: understand the problem.</b> You practised this in Lesson 1.1. For Amina: the decision is <i>which of three fixes to fund</i>, the deadline is <i>three o’clock Thursday</i>, and what would change is <i>where the money goes</i>.</p>
<p><b>Step 2: define success.</b> This step is easy to skip, and costly to skip. It means writing down, before you start, how you will know you are done. Two parts:</p>
<ul>
<li><b>A sentence:</b> <i>“By three o’clock, tell Amina which of the three fixes matches where the extra cancellations are, how sure we are, and what to check next.”</i></li>
<li><b>A precise measure:</b> <i>“Share of orders cancelled” = cancelled orders ÷ all orders placed in the same months.</i> Same months in every year, so the comparison is fair (Lesson 1.2).</li>
</ul>
<p>Why be so precise? Without it, two analysts compute two different numbers and argue about who is right. With it, everybody is measuring the same thing. And a good answer might be “the rise is spread everywhere, so no single fix will solve it”. Knowing in advance that this is a useful answer too stops you from forcing a finding that is not there.</p>
<p>This step prevents the painful situation of spending three days on a thorough analysis and then presenting something that does not answer the question anyone had.</p>`
    },
    {
      id: 'fd-1-4-c1',
      type: 'check',
      title: 'Which step do beginners skip most often, and why is it the most expensive mistake?',
      body: `<p>Think about where wasted effort starts.</p>`,
      options: [
        'Step 5, analysing, because it takes too long',
        'Step 1, understanding the problem, because you can do hours of technically perfect work on the wrong question',
        'Step 4, because cleaning data is optional',
        'Step 7, because once the answer is found the work is done'
      ],
      answer: 1,
      why: [
        'Analysing is the step beginners enjoy most. They rarely skip it. The danger is doing it too early.',
        'Yes. It is invisible when you skip it, and it only shows up days later, when the work turns out to answer a question nobody asked.',
        'Cleaning is never optional. Skipping it is a mistake too, but the most expensive one comes earlier, before any data is touched.',
        'Skipping step 7 is also costly, because a finding nobody acts on creates no value. But the most expensive mistake happens at the start of the journey.'
      ]
    },
    {
      type: 'explain',
      title: 'Steps 3 and 4: know your data, then prepare it',
      body: `<p><b>Step 3: know your data.</b> Never assume that data is clean or complete. Ask: what does each record book contain? What does each column mean in the real world? What might be missing, and what might be wrong?</p>
<p><b>Step 4: clean and prepare.</b> Real data is messy. That is not a scare tactic, it is just the job. You will meet missing values, repeated records, inconsistent formatting, impossible numbers, and columns that mean something different from what they look like. TradeFlow’s records have all of these:</p>
<table class="mini">
<tr><th>What you may find</th><th>In TradeFlow’s records</th><th>What a careful analyst does</th></tr>
<tr><td>Missing values</td><td>58 of 2,000 customers have no email</td><td>Decides whether it matters. For cancellation shares, it does not.</td></tr>
<tr><td>Inconsistent formatting</td><td>50 emails are written in capital letters</td><td>Standardises them before counting customers by email</td></tr>
<tr><td>Impossible values</td><td>5,037 orders are dated before the customer signed up</td><td>Reports it to the engineer, and avoids anything that depends on signup dates until it is understood</td></tr>
<tr><td>Looks like a repeat, but is not</td><td>147 order lines repeat the same order and product, with different quantities</td><td>Checks first. These are real purchases, so deleting them would delete real sales.</td></tr>
<tr><td>Blank on purpose</td><td>1,239 deliveries have no delivery date, and all are In Transit or Failed</td><td>Leaves them alone. A parcel that has not arrived has no arrival date.</td></tr>
</table>
<div class="callout watch"><b>The silent trap.</b> Cancellations live in the orders records. Suppose you want delivery details too, so you combine the orders with the deliveries and keep only the orders found in both. But <b>500 orders have no delivery record at all, and every one of them is Cancelled</b> (an order that was cancelled never shipped). Combine the two and those 500 quietly vanish. Orders fall from 10,000 to 9,500. Cancelled orders fall from 529 to <b>29</b>. The cancellation share drops from <b>5.3% to 0.3%</b>, about 17 times smaller.<br>No error message appears. The numbers look neat and the answer is badly wrong. That is why steps 3 and 4 exist.</div>
<p>Wrong answers are worse than no answers, because people make real decisions on them.</p>`
    },
    {
      id: 'fd-1-4-c2',
      type: 'check',
      title: 'Why can an analysis built on messy data be worse than having no analysis at all?',
      body: `<p>Think about what happens after the analysis is sent.</p>`,
      options: [
        'Because messy data always makes the software crash',
        'Because it takes longer to finish',
        'Because the result will look less professional',
        'Because people may make real decisions on a wrong answer that looks right'
      ],
      answer: 3,
      why: [
        'Messy data rarely crashes anything. That is the problem: it produces tidy-looking answers that are wrong, and nothing warns you.',
        'Time is a cost, but it is not the real danger. A slow right answer beats a fast wrong one.',
        'Appearance is not the issue. A wrong answer can look very polished.',
        'Yes. With no analysis, people know they are guessing. With a wrong analysis, they feel certain, and act with confidence in the wrong direction.'
      ]
    },
    {
      type: 'explain',
      title: 'Steps 5 and 6: analyse, then turn findings into insight',
      body: `<p><b>Step 5: analyse and explore.</b> Now you do the actual work: look for patterns, trends, outliers and relationships, and let the data guide you to new questions. In the cancellation story, you compared the same months across years, then split the cancellations by role and by country.</p>
<p>And here the road loops. The role split raised a new question: <i>what do Delivery Coordinators do differently in 2026?</i> That question sends you back towards step 1, to ask Amina and the team. A good analysis often turns up a better question than the one you started with.</p>
<p>(This is also the step where tools come in: spreadsheets, SQL, Python. You will meet them in the next tracks. They are how you do step 5, not the job itself.)</p>
<p><b>Step 6: generate insight.</b> Analysis produces <i>findings</i>. An insight is a finding that connects to a decision.</p>
<div class="callout tip"><b>A finding:</b> “Sales dropped in March.”<br><b>An insight:</b> “Sales dropped in March specifically in Electronics, because our top-selling item went out of stock in three countries at once, and we have no early warning for stockouts.”<br>One of those sentences changes something. The other just floats in the air.</div>
<p>For TradeFlow, the finding is “the share cancelled rose from about 5% to 6.5%”. The insight is “the rise is concentrated in orders handled by Delivery Coordinators, which points to the delivery follow-up fix”.</p>`
    },
    {
      type: 'explain',
      title: 'Step 7: communicate, and help someone act',
      body: `<p>Here is something that surprises many new analysts: the analysis does not end when you find the answer. It ends when someone <b>acts</b> on it. A brilliant insight that nobody believes, or nobody understands, is wasted.</p>
<p>A strong short note to Amina has four parts: the finding, how sure you are, what to do, and what to check next. For example:</p>
<div class="callout work"><i>“Amina, cancellations rose to 6.5% of orders in January to June 2026, against 4.2% to 5.8% in the same months of earlier years. The rise is concentrated in orders handled by Delivery Coordinators: 10.0%, against 4.9% before. No other role rose by more than about two points. This points to the delivery follow-up fix.</i><br><i><b>How sure:</b> a strong lead, not yet a proven cause. The Delivery Coordinator group is only 280 orders this half-year, so we should test the finding before committing everything to it.</i><br><i><b>Recommendation:</b> fund delivery follow-up, and check how open orders are handled.</i><br><i><b>Also:</b> 460 cancelled orders still show a Paid payment, so finance should check for refunds owed.”</i></div>
<p>Notice the honesty. It says how sure you are, and what you do not know. That is what makes people trust you next time.</p>
<p>After the decision, the loop closes: a good analyst follows up to see whether the impact really arrived.</p>`
    },
    {
      id: 'fd-1-4-ex1',
      type: 'exercise',
      kind: 'order',
      title: 'Put the seven steps in order',
      body: `<p>Here are the seven steps again, described as actions and jumbled. Use the arrows to put them in the order that a careful analysis follows.</p>`,
      steps: [
        'Ask what decision the answer will feed, by when, and what would change',
        'Agree what a useful answer looks like, and which number will measure it',
        'Find out what each record book contains, and what might be missing or wrong',
        'Fix or handle the problems so that the numbers can be trusted',
        'Compare, split and explore the data to look for patterns',
        'Pick out the findings that connect to the decision',
        'Present the result clearly so that someone can act on it'
      ],
      why: [
        'Step 1: the decision comes first, before any data.',
        'Step 2: define success, so that you know when you are done.',
        'Step 3: know your data, because you should never assume it is clean.',
        'Step 4: clean and prepare, so the answers can be trusted.',
        'Step 5: analyse and explore, where the real calculating happens.',
        'Step 6: generate insight, by connecting findings to the decision.',
        'Step 7: communicate. The analysis ends when someone acts.'
      ],
      hints: [
        'Start with what you do before you touch any data, then what you do to the data, then what you do with the results.',
        'The order is: decision, success, know the data, clean it, explore it, find the insight, communicate it.'
      ],
      solution: `<p>The order is: <b>1</b> understand the problem, <b>2</b> define success, <b>3</b> know your data, <b>4</b> clean and prepare, <b>5</b> analyse and explore, <b>6</b> generate insight, <b>7</b> communicate. Notice how many steps happen before any calculating: the first four.</p>`
    },
    {
      id: 'fd-1-4-ex2',
      type: 'exercise',
      kind: 'sort',
      title: 'Which stage of the work is each action?',
      body: `<p>Here are eight actions from the cancellation story. Decide which stage of the seven steps each one belongs to: <b>before touching data</b> (steps 1 and 2), <b>getting the data ready</b> (steps 3 and 4), <b>finding the answer</b> (steps 5 and 6), or <b>delivering it</b> (step 7).</p>`,
      buckets: ['Before touching data', 'Getting the data ready', 'Finding the answer', 'Delivering it'],
      items: [
        { text: 'Ask Amina which decision the answer will feed', bucket: 0, why: 'Step 1. You are still working out what the work is for.' },
        { text: 'Agree that success is telling Amina by three o’clock which of the three fixes matches the rise, and how sure we are', bucket: 0, why: 'Step 2. It sets the finish line before the race starts.' },
        { text: 'Check what each record book contains and what each column really means', bucket: 1, why: 'Step 3. Getting to know the data before trusting it.' },
        { text: 'Discover that 500 orders have no delivery record, and find out why before combining tables', bucket: 1, why: 'Steps 3 and 4. Spotting and handling a problem in the data before it can mislead the analysis.' },
        { text: 'Compare cancellation shares by role, using the same months in every year', bucket: 2, why: 'Step 5. This is the actual exploring and comparing.' },
        { text: 'Write that the rise is concentrated in Delivery Coordinators’ orders and points to the delivery follow-up fix', bucket: 2, why: 'Step 6. A finding has been connected to a decision, which makes it an insight.' },
        { text: 'Write a short note to Amina with the finding, how sure you are, and what to do', bucket: 3, why: 'Step 7. Communicating so that someone can act.' },
        { text: 'Present at the three o’clock meeting and answer questions', bucket: 3, why: 'Step 7. Supporting the decision all the way to the room where it is made.' }
      ],
      hints: [
        'Ask: is the analyst still deciding what to do, preparing the data, discovering the answer, or telling someone?',
        'Two actions belong to each stage. The first two are about the decision, and the last two are about speaking to people.'
      ],
      solution: `<p><b>Before touching data:</b> asking about the decision, and agreeing what success means.<br><b>Getting the data ready:</b> checking what each record book contains, and spotting the 500 orders with no delivery record.<br><b>Finding the answer:</b> comparing shares by role, and writing the insight.<br><b>Delivering it:</b> the note to Amina, and the meeting.</p>`
    },
    {
      id: 'fd-1-4-ex3',
      type: 'exercise',
      kind: 'pick',
      title: 'The silent trap: what went wrong?',
      body: `<p>An analyst combines the orders and deliveries records, keeping only the orders found in both. The result: 9,500 orders, of which 29 are Cancelled, a cancellation share of 0.3%. The analyst tells Amina that cancellations are almost non-existent.</p>
<p>Tick <b>every</b> true statement.</p>`,
      options: [
        'The combining step quietly dropped the 500 orders that have no delivery record, and every one of them is Cancelled.',
        'Cancellations really are tiny, so Amina has nothing to worry about.',
        'Checking what each record book contains, and what is missing from it, before combining them would have caught this.',
        'Making the chart look better would have exposed the mistake.',
        'This is a failure in steps 3 and 4: knowing the data and preparing it.',
        'It is the engineer’s fault, so the analyst can ignore the result.'
      ],
      correct: [0, 2, 4],
      why: [
        'Yes. Those 500 orders were never shipped, so they have no delivery record. Combining and keeping only matches removed exactly the orders the analyst was studying.',
        'No. In the full records, 529 of 10,000 orders are cancelled, 5.3%. The 0.3% came from the mistake, not from the business.',
        'Yes. Step 3 asks what is in each record book and what might be missing. A quick look would have shown that deliveries has 500 fewer entries than orders.',
        'A prettier chart would have made the wrong answer look even more convincing. Nothing in the chart can tell you that rows are missing.',
        'Yes. Step 3 (know your data) and step 4 (prepare it) were skipped or rushed, and the error travelled all the way to Amina.',
        'The analyst owns the answer they give. An engineer can help explain why records are missing, but sending a number out without checking it is the analyst’s responsibility.'
      ],
      hints: [
        'Remember the “silent trap” callout: which orders have no delivery record, and what status do they all have?',
        'Three statements are true. They are about what the combine step did, what would have caught it, and which steps were skipped.'
      ],
      solution: `<p>The three true statements: the combine step dropped the 500 cancelled orders without a delivery record, a look at what each record book contains would have caught it, and it is a failure of steps 3 and 4. The false ones: that cancellations are tiny (they are 5.3%), that a better chart would help, and that the analyst can blame someone else. The lesson: <b>always compare row counts before and after combining data</b>. If rows disappear, find out why.</p>`
    },
    {
      id: 'fd-1-4-ex4',
      type: 'exercise',
      kind: 'rubric',
      title: 'Plan all seven steps for a new request',
      body: `<p>Next week, Amina sends a new message: <i>“Late deliveries seem to be growing. Find out what is going on before the meeting next week.”</i></p>
<p>Write one or two sentences for <b>each of the seven steps</b>, in order, saying what you would do. Use the TradeFlow deliveries records, where each delivery has a status such as Delivered, In Transit, Delayed or Failed. Aim for at least 90 words.</p>`,
      placeholder: '1. ...\n2. ...\n3. ...\n4. ...\n5. ...\n6. ...\n7. ...',
      minWords: 90,
      criteria: [
        'Steps 1 and 2 name a decision, a deadline, and a measurable definition of success (for example, the share of deliveries marked Delayed)',
        'Step 3 names the data you would check and at least one possible weakness in it',
        'Step 4 says what you would do about problems in the data, rather than ignoring them',
        'Steps 5 and 6 separate looking for patterns from deciding which finding matters for the decision',
        'Step 7 says who you would tell and what you would give them, and mentions following up',
        'All seven steps appear, in order'
      ],
      pass: 5,
      hints: [
        'Start with what you would ask Amina, in the same three questions as Lesson 1.1: the decision, the deadline, and what would change.',
        'For the data weakness, remember what you learned in Lesson 1.3 about blank delivery dates, and what you learned in this lesson about combining tables.'
      ],
      solution: `<p><b>1.</b> I would ask Amina what decision the answer feeds, such as whether to change courier partners or add dispatch staff, and when it must be made.</p>
<p><b>2.</b> Success: by the meeting, tell her whether delays really are growing and where, using the share of deliveries marked Delayed in the same months of each year.</p>
<p><b>3.</b> I would check the deliveries records: what each status means, which records have dispatch and delivery dates, and the fact that parcels still in transit or failed have no delivery date, which is normal.</p>
<p><b>4.</b> I would handle the blank dates on purpose rather than deleting rows, and check how many orders have no delivery record before combining anything, so that nothing disappears silently.</p>
<p><b>5.</b> I would compare the Delayed share by year, then split it by region, to look for where it grows.</p>
<p><b>6.</b> If delays are concentrated in a few regions, that is an insight pointing at a fix. A general rise with no pattern is a finding, but not yet an insight.</p>
<p><b>7.</b> I would send Amina a short note with the finding, how sure I am, my recommendation and what I would check next, and follow up afterwards to see whether delays fell.</p>`
    },
    {
      id: 'fd-1-4-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Which step will be hardest for you?',
      body: `<p>Be honest with yourself. Which of the seven steps will be the hardest for you, and why? Then pick <b>one small habit</b> you could practise this month to get better at it. Aim for at least 40 words.</p>`,
      placeholder: 'The step that will be hardest for me is... because... The habit I will practise is...',
      minWords: 40,
      criteria: [
        'You picked one specific step and said why it is hard for you',
        'Your reason is honest and based on how you actually work',
        'You described one concrete habit, not a vague wish',
        'Your habit is small enough to start this week'
      ],
      pass: 3,
      hints: [
        'Think about the last time you started a task. Did you ask questions first, or start working straight away?',
        'A good habit is something you can do in under a minute, such as writing down the decision before starting.'
      ],
      solution: `<p>A model answer:</p>
<p>“Step 1 will be hardest for me. When somebody gives me a task, my instinct is to start working straight away so that I look useful. This month, before any task, I will write the three questions on a sticky note (what decision, by when, what would change) and I will not start until I can answer them. If I cannot, I will go and ask.”</p>
<p>It names one step, gives an honest reason, and picks a habit small enough to start tomorrow.</p>`
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>Amina looks at your note, then at you. “This I can take to the meeting,” she says. Not because the answer is perfect, but because she can see how you got there, how sure you are, and what you would check next. That is what trust looks like in this job.</p>
<p>In this lesson you learned to:</p>
<ul>
<li>Name the seven steps of a real analysis, in order</li>
<li>See why four of them happen before any calculating</li>
<li>Define success before you start, with a sentence and a precise measure</li>
<li>Spot messy data, and avoid the silent trap of combining tables without checking row counts</li>
<li>Write a short, honest note that says what you found, how sure you are, and what to do</li>
</ul>
<p><b>Interview-style questions:</b></p>
<ol>
<li>Can you walk me through how you approach a new analysis?</li>
<li>How do you make sure your data is trustworthy before you analyse it?</li>
<li>A colleague says the analysis is finished once you find the answer. Do you agree?</li>
<li>Describe a way in which combining two data sources could mislead you.</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> I start with the decision, not the data: what is being decided, by when, and what would change. Then I define what a useful answer looks like. Next I get to know the data and what might be wrong with it, clean and prepare it, and only then explore it for patterns. I turn the findings into insights tied to the decision, and finally I communicate them so that someone can act, and follow up afterwards.</p>
<p><b>2.</b> I never assume it is clean. I check what each table contains, what each column really means, how much is missing, whether anything is impossible or repeated, and whether row counts make sense when I combine tables. I note what I changed, so others can check my work.</p>
<p><b>3.</b> No. The analysis finishes when someone acts on it. That means presenting it clearly to the right person, saying how sure I am, and following up to see whether the decision had the effect we expected.</p>
<p><b>4.</b> If I combine two tables and keep only matching rows, records that exist in one table but not the other disappear silently. For example, if cancelled orders never get a delivery record, joining orders to deliveries would remove exactly the cancelled orders and make cancellations look almost non-existent. I protect against it by comparing row counts before and after, and by asking why any rows vanish.</p>
</details>
<p><b>Coming next, Lesson 1.5: Think decision first.</b> This is where everything in Module 1 becomes a habit. You will practise the mental shift that separates beginners from analysts, and finish with a project of your own: a short problem-framing document, written before any data is touched. It is the best preparation you can have for Module 2.</p>`
    }
  ]
});
