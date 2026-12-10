LESSONS.push({
  id: 'fd-1-1',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '1.1 The Monday morning: what a data analyst really does',
  intro: `It is Monday, 9am, your first week as a junior data analyst at <b>TradeFlow</b>, a fast-growing e-commerce and logistics company that delivers across Nigeria, Ghana, Kenya, South Africa and Rwanda. You have worked toward this moment for a long time. You are excited, and a little nervous too. Both feelings are completely normal. Before you can even sit down, your manager Amina is at your desk. She turns her laptop towards you and says: <i>“Orders are steady. But more of them are being cancelled, and nobody knows why. I need you to figure it out by Thursday.”</i> Then she walks away. This lesson is about the next ten seconds, and why they matter more than anything you will do all week.`,
  steps: [
    {
      type: 'explain',
      title: 'The silence before the spreadsheet',
      body: `<p>On Amina’s screen there is a spreadsheet. Thousands of rows. Columns going in every direction. Numbers, dates, names, statuses. All of it sitting there, completely silent, waiting for you to make sense of it.</p>
<p>What is the first thought in your head?</p>
<p>It is probably not <i>“which formula do I need?”</i> and it is not <i>“SQL or Python?”</i> It is something much more basic, much more human: <b>“What is actually going on here?”</b></p>
<p>That question is where data analysis begins. Not in a tool. Not in a formula. Not even in the data. It begins in your head, in the way you think before you touch anything.</p>
<div class="callout tip"><b>Why this track has no tools at all.</b> Most people learn data work the wrong way round. They memorise spreadsheet shortcuts and code, then find they cannot say what question any of it is answering. In this track you build the thinking first. The tools come later, and they will make far more sense because of what you build here.</div>
<details><summary>Pause and think first (30 seconds)</summary><p>If you were the analyst standing at that desk, what would you do in the next ten seconds? Hold your answer in your head. At the end of the lesson you will see how it compares with what experienced analysts do.</p></details>
<p><b>By the end of this lesson you will be able to</b> explain what an analyst really does, say why organisations pay for it, tell a <i>task</i> from a <i>decision</i>, and ask the three questions that stop you wasting a week.</p>`
    },
    {
      type: 'explain',
      title: 'The big idea: an analyst helps people make better decisions',
      body: `<p>Here is what the job really is. Write it down somewhere if it helps:</p>
<div class="callout analogy"><b>A data analyst turns confusion into clarity, so that people can make decisions.</b></div>
<p>Think of a driver and a navigator. The driver knows where the car needs to go, but cannot read a whole map while driving. The navigator reads the map and says, <i>“Turn left in two hundred metres.”</i> In a company, the driver is a manager or a CEO, the <b>map is data</b>, and you are the navigator.</p>
<p>Amina’s problem is a <b>decision problem</b>. Somebody at TradeFlow has to decide what to do about the cancellations. Perhaps one country is the cause. Perhaps one payment method. Perhaps one courier partner. They cannot choose well until someone sees what is really happening.</p>
<p>Notice what is <b>not</b> in that sentence: charts, SQL, Python, dashboards. Those are how you do the job. They are not the job. Your task is not to produce charts that look impressive in meetings. It is to <b>reduce uncertainty</b>, so that someone else can act with confidence.</p>`
    },
    {
      id: 'fd-1-1-c1',
      type: 'check',
      title: 'Which sentence describes a data analyst’s job best?',
      body: `<p>Think about what the company actually needs from you.</p>`,
      options: [
        'Building charts that look impressive in meetings',
        'Writing SQL and Python as fast as possible',
        'Helping people make better decisions by turning data into clear answers',
        'Storing and protecting the company’s records'
      ],
      answer: 2,
      why: [
        'Charts are one way to show your work. A beautiful chart that changes no decision has done nothing for the company.',
        'Code is a tool you use along the way. Speed with a tool is useful, but it is not the purpose of the job.',
        'Yes. Everything an analyst does, from asking questions to drawing charts, serves this one purpose.',
        'That describes a data engineer, who builds and looks after the systems that hold the data. An analyst uses the data to help people decide.'
      ]
    },
    {
      type: 'explain',
      title: 'See it first: two analysts, one request',
      body: `<p>Two different analysts get Amina’s message. Read what each one does.</p>
<div class="callout watch"><b>Analyst A</b> opens the spreadsheet straight away. Two hours later, A sends Amina a clean table of cancellations by month. It is accurate. It is neatly formatted. Amina says “thanks”, and nothing changes.</div>
<div class="callout tip"><b>Analyst B</b> replies before opening anything: <i>“Quick questions so I look at the right things. What decision are you trying to make? By when do you need to act? And what would you do differently depending on what we find?”</i></div>
<p>Amina answers: <i>“We can fund one fix this month: calling customers to confirm orders, tighter checks on payments, or closer follow-up with couriers. We decide at Thursday’s three o’clock leadership meeting.”</i></p>
<p>Now Analyst B knows exactly what to look for, who will use the answer, and when. Same data. Same tools. Completely different result, because one analyst spent thirty seconds on the question before touching the data.</p>`
    },
    {
      id: 'fd-1-1-ex1',
      type: 'exercise',
      kind: 'pick',
      title: 'What did Analyst B do that Analyst A did not?',
      body: `<p>Tick <b>every</b> option that is true. More than one is right.</p>`,
      options: [
        'Asked what decision the answer would feed',
        'Opened the spreadsheet faster',
        'Asked when the decision has to be made',
        'Asked what Amina would do differently depending on what the data shows',
        'Produced a better-looking table'
      ],
      correct: [0, 2, 3],
      why: [
        'Yes. Knowing the decision tells you which parts of the data matter. Without it, every column is equally interesting, which means none of them is.',
        'Speed in the spreadsheet was never the problem. Analyst A was fast and still produced something nobody could use.',
        'Yes. A deadline decides how deep you can go. A good answer on Thursday at three beats a perfect one on Friday.',
        'Yes, and this is the most powerful of the three questions. You will see why in a moment.',
        'A tidy table is nice, but Analyst A’s table was already tidy. Looks were not what was missing.'
      ],
      hints: [
        'Look again at the three questions Analyst B asked. Tick the options that match those questions.',
        'Three of the five options are questions Analyst B asked. The other two are about speed and looks, which did not separate the two analysts.'
      ],
      solution: `<p>The three correct ticks are Analyst B’s three questions: <b>what decision</b> the answer will feed, <b>by when</b>, and <b>what Amina would do differently</b> depending on the result. Speed and looks were the same, or better, for Analyst A. What B had was a <i>purpose</i>.</p>`
    },
    {
      type: 'explain',
      title: 'The test that separates good analysis from busywork',
      body: `<p>There is a simple test that experienced analysts apply before they start any piece of work. It comes from a respected idea in economics called the <b>value of information</b>. Here it is in plain words:</p>
<div class="callout analogy"><b>The change-the-decision test.</b> Ask yourself: <i>could any answer I might find change what someone does?</i> If every possible result leads to the same action, the analysis is worth nothing, however clever it is.</div>
<p>Suppose Amina has already decided to call every customer to confirm orders, whatever the data says. Then a detailed study of why orders get cancelled is interesting, but it changes nothing. The time is better spent elsewhere. Now suppose she is genuinely torn between three fixes. Then every hour you spend finding out <i>which problem is biggest</i> could redirect real money and real effort.</p>
<p>That is why Analyst B’s third question was the most important one. It checks that the work can matter before the work begins.</p>`
    },
    {
      type: 'explain',
      title: 'Why organisations pay analysts: three ways data creates value',
      body: `<p>Companies do not pay analysts to make charts. They do not even pay them to find interesting patterns. They pay because better decisions do one of three things:</p>
<ul>
<li><b>Save money.</b> You find money leaking out somewhere nobody was looking, such as a delivery route that costs far more than the others.</li>
<li><b>Make money.</b> You find where extra effort earns extra sales, such as the product that sells best in one country and has never been tried in another.</li>
<li><b>Reduce risk.</b> You spot a danger early, while there is still time to act, such as a courier partner whose failures are quietly climbing.</li>
</ul>
<p>The analyst usually does not make the decision. A manager does. But without the analyst the decision may never be made at the right time, or may be made on a hunch. That is the value you create.</p>
<div class="callout work"><b>A real TradeFlow example.</b> In TradeFlow’s records, 529 orders ended as <i>Cancelled</i>. Yet 460 of those cancelled orders still show a payment marked <i>Paid</i>. That might be refunds that have not been processed, or a mistake in the records, or something else. An analyst who notices this early protects the finance team from reporting figures that may be wrong. That is risk reduction, and nobody asked for it.</div>`
    },
    {
      id: 'fd-1-1-ex2',
      type: 'exercise',
      kind: 'sort',
      title: 'Which kind of value does each finding create?',
      body: `<p>Each situation below is a finding an analyst might bring to a manager. Decide whether it mainly <b>saves money</b>, <b>makes money</b> or <b>reduces risk</b>, and choose a group for every item.</p>`,
      buckets: ['Saves money', 'Makes money', 'Reduces risk'],
      items: [
        { text: 'Find a delivery route that costs far more than the others, so it can be fixed', bucket: 0, why: 'This is about spending less for the same result. The money was leaking quietly until someone measured it.' },
        { text: 'Show that customers who get fast delivery order again more often, so the company invests in speed', bucket: 1, why: 'The finding points to where extra effort earns extra sales.' },
        { text: 'Warn that one courier partner’s failures have tripled, before big clients start to leave', bucket: 2, why: 'Nothing has been lost yet. The analyst spotted a danger early enough to act.' },
        { text: 'Notice that two warehouses hold the same slow-moving stock, so one pile can be cut', bucket: 0, why: 'Less money is tied up in stock that nobody is buying.' },
        { text: 'Find which product category sells best in Rwanda, so it can be launched in Ghana too', bucket: 1, why: 'A new source of sales, found by looking at what already works.' },
        { text: 'Notice that 460 cancelled orders still show a Paid payment, before finance reports figures that may be wrong', bucket: 2, why: 'Wrong figures lead to wrong decisions. Catching the problem early cuts that risk.' }
      ],
      hints: [
        'For each item ask: is this about spending less, earning more, or avoiding something bad before it happens?',
        'Two items are about spending less, two are about earning more, and two are about catching a danger early.'
      ],
      solution: `<p><b>Saves money:</b> the costly delivery route, and the duplicated slow-moving stock.<br><b>Makes money:</b> fast delivery driving repeat orders, and the Rwanda category launched in Ghana.<br><b>Reduces risk:</b> the courier whose failures tripled, and the cancelled orders still marked Paid.</p>`
    },
    {
      id: 'fd-1-1-c2',
      type: 'check',
      title: 'A junior analyst spends two days on a beautiful dashboard. The team nods, says thanks, and nothing changes. Did the dashboard create value?',
      body: `<p>Think about the change-the-decision test.</p>`,
      options: [
        'Not yet. Value only appears when the work changes a decision someone makes',
        'Yes, because it was accurate and well designed',
        'Yes, because the whole team saw it',
        'No, and the analyst should have chosen a different chart type'
      ],
      answer: 0,
      why: [
        'Correct. Accuracy and design are necessary, but they are not the point. The question to ask is always: what did someone do differently because of this?',
        'Accuracy and design are good habits, but a perfectly built dashboard that changes no decision has created no value for the company.',
        'Being seen is not the same as being used. People can look at something politely and still act exactly as they would have done anyway.',
        'The problem was not the chart type. Most likely the analyst never found out what decision the dashboard was meant to help with, before building it.'
      ]
    },
    {
      type: 'explain',
      title: 'A task or a decision? The difference that shapes your whole week',
      body: `<p>When Amina says <i>“figure out why orders are cancelled”</i>, she has handed you a <b>task</b>. A task is something you do: look into, pull together, build, report.</p>
<p>Behind almost every task is a <b>decision</b>. A decision is a fork in the road, where someone must choose and will do something different depending on what you find. Amina’s hidden decision is <i>“which of the three fixes do we fund this month?”</i></p>
<p>Beginners work on the task. Good analysts work back from the task to the decision, because the decision tells you what the work is really for. “Understand the cancellations” could take a month. “Tell Amina by Thursday which of three fixes would remove the most cancellations” can be done well in days.</p>
<div class="callout watch"><b>Three traps every new analyst falls into at least once.</b>
<ul>
<li><b>Starting with the tool.</b> Opening the spreadsheet before knowing the question.</li>
<li><b>Confusing busy with useful.</b> Producing many outputs (charts, tables) without changing any outcome (a decision).</li>
<li><b>Thinking you make the decision.</b> Your job is to make the decision possible, clear and well-timed. The manager decides.</li>
</ul></div>`
    },
    {
      id: 'fd-1-1-ex3',
      type: 'exercise',
      kind: 'sort',
      title: 'Spot the decision hiding behind the request',
      body: `<p>Managers do not label their requests. Read each sentence the way a manager might really say it, and decide whether it is a <b>task</b> or a <b>decision</b> waiting to be made.</p>`,
      buckets: ['A task', 'A decision'],
      items: [
        { text: 'Look into why complaints went up.', bucket: 0, why: 'This is something you do: look into. Nobody’s action changes just because it is finished.' },
        { text: 'We have to choose between renewing our courier contract or switching to a new partner.', bucket: 1, why: 'There is a fork in the road and someone must pick a side. The choice has real consequences.' },
        { text: 'Can you pull together a cancellation report?', bucket: 0, why: 'Pulling together a report is a task. The decision it should serve has not been named yet.' },
        { text: 'On Friday the CEO will either approve a second warehouse in Ghana or cancel the plan.', bucket: 1, why: 'Two options, one person who must choose, and a date. That is a decision.' },
        { text: 'Get me a clearer picture of our customers.', bucket: 0, why: 'A clearer picture is a task. A good analyst would ask: clearer for what choice?' },
        { text: 'This month we can fund only one fix: more order-confirmation staff or better payment checks.', bucket: 1, why: 'Two options, limited money, and one must be chosen. That is a decision.' }
      ],
      hints: [
        'Ask: will someone do something different afterwards because of this? If yes, a decision is hiding there.',
        'Tasks use words like look into, pull together and get me. Decisions name two or more options and someone who must choose between them.'
      ],
      solution: `<p><b>Tasks:</b> “Look into why complaints went up”, “pull together a cancellation report”, “get me a clearer picture of our customers”.<br><b>Decisions:</b> choosing a courier contract or a new partner, approving or cancelling the second warehouse, and funding one fix of two.<br>Every task above could be sharpened into a decision by asking the three questions you are about to write.</p>`
    },
    {
      id: 'fd-1-1-ex4',
      type: 'exercise',
      kind: 'rubric',
      title: 'Write the three questions you would ask Amina',
      body: `<p>Amina has just said: <i>“Orders are steady, but more are being cancelled and nobody knows why. Figure it out by Thursday.”</i></p>
<p>Before you open any data, write the <b>three questions</b> you would ask her, in your own words. Use real, specific sentences, as if you were speaking to her. Aim for at least 25 words in total. Then you will see a model answer and mark yourself against a checklist.</p>`,
      placeholder: '1. ...\n2. ...\n3. ...',
      minWords: 25,
      criteria: [
        'You asked what decision the answer will feed, meaning what she will actually do with it',
        'You asked by when she needs it, or when the decision will be made',
        'You asked what she would do differently depending on what the data shows',
        'Your questions are specific to cancellations at TradeFlow, not generic',
        'You did not mention any tool, formula or chart'
      ],
      pass: 4,
      hints: [
        'Think about Analyst B. His three questions were about the decision, the deadline, and what would change.',
        'Try this pattern: What are you deciding? When is it decided? If the answer pointed one way, what would you do, and if it pointed another way, what then?'
      ],
      solution: `<p><b>1.</b> “What decision is this for? Is there something you or leadership must choose in the next few weeks, such as where to spend effort or money?”</p>
<p><b>2.</b> “When is that decision made, so I know how deep I can go before then?”</p>
<p><b>3.</b> “Suppose I found that most cancellations come from one country. What would you do? And what would you do instead if they came mostly from one payment method? I want to be sure the answer could change your plan.”</p>
<p>Notice what the model leaves out: spreadsheets, SQL, formulas. These questions are about people, decisions and time. Question 3 applies the change-the-decision test directly.</p>`
    },
    {
      type: 'explain',
      title: 'Meet TradeFlow’s record books',
      body: `<p>You now know what to ask. Next, where would the answers live? Every company writes down what happens in its business. TradeFlow keeps eight record books. You are not touching any tool here. This is simply what the company writes down, and how much of it there is.</p>
<table class="mini">
<tr><th>Record book</th><th>What it records</th><th>Entries</th></tr>
<tr><td>customers</td><td>Who buys from TradeFlow, where they live, when they joined</td><td>2,000</td></tr>
<tr><td>regions</td><td>The delivery regions TradeFlow serves</td><td>50</td></tr>
<tr><td>employees</td><td>Who works at TradeFlow and in what role</td><td>200</td></tr>
<tr><td>products</td><td>What TradeFlow sells, with category and price</td><td>150</td></tr>
<tr><td>orders</td><td>Each order: who, when, and how it ended</td><td>10,000</td></tr>
<tr><td>order_items</td><td>The individual products inside each order</td><td>25,000</td></tr>
<tr><td>payments</td><td>How and whether each order was paid</td><td>10,000</td></tr>
<tr><td>deliveries</td><td>When each order was sent and what happened on the way</td><td>9,500</td></tr>
</table>
<p>The records run from 1 January 2023 to 30 June 2026. Notice that deliveries has 500 fewer entries than orders. That is a small mystery, and a good analyst would want to know why. (You will find out in Module 3.)</p>`
    },
    {
      id: 'fd-1-1-c3',
      type: 'check',
      title: 'Which record book tells you how each order ended: completed, cancelled, returned or still processing?',
      body: `<p>Read the table above again.</p>`,
      options: [
        'The customers book',
        'The products book',
        'The regions book',
        'The orders book'
      ],
      answer: 3,
      why: [
        'The customers book says who the customers are. It does not say what happened to their orders.',
        'The products book says what TradeFlow sells. It knows nothing about individual orders.',
        'The regions book lists delivery regions. It does not track orders.',
        'Yes. Each order is recorded there, along with how it ended. This is where the cancellation story starts.'
      ]
    },
    {
      type: 'explain',
      title: 'Back to Monday: a first glance at the real numbers',
      body: `<p>Later in this course you will learn to pull answers out of the data yourself. For now, here is what an analyst would find if they counted the cancelled orders in the first six months of each year, so that every year is compared fairly:</p>
<table class="mini">
<tr><th>January to June of</th><th>Orders</th><th>Cancelled</th><th>Share cancelled</th></tr>
<tr><td>2023</td><td>1,423</td><td>68</td><td>4.8%</td></tr>
<tr><td>2024</td><td>1,457</td><td>85</td><td>5.8%</td></tr>
<tr><td>2025</td><td>1,461</td><td>61</td><td>4.2%</td></tr>
<tr><td>2026</td><td>1,406</td><td>92</td><td>6.5%</td></tr>
</table>
<p>Amina was right. This year has the highest share of cancellations of the four. But look at what the numbers can and cannot do. They tell Amina <b>that</b> cancellations are up. They do not tell her <b>why</b>, and they do not tell her which of the three fixes to fund. Only the decision tells you what to dig into next. That is exactly why Analyst B asked his three questions first.</p>
<p>Is 6.5% really higher, or is it just the normal ups and downs of a business? You will learn how to tell in the Statistics track.</p>`
    },
    {
      id: 'fd-1-1-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Your turn: find a decision in your own world',
      body: `<p>Now bring this into your own life. Pick any organisation you know well: a shop, a school, a clinic, a church or mosque, a football club, a family business, a market stall, or your workplace. It does not need to be large.</p>
<p>Write a few sentences covering three things:</p>
<ol>
<li>A decision it makes regularly (daily, weekly or yearly).</li>
<li>What data already exists, or ideally would exist, to support that decision.</li>
<li>Who would act on the answer.</li>
</ol>
<p>Aim for at least 40 words. There are no wrong organisations, only thin answers.</p>`,
      placeholder: 'The organisation I chose is... The decision is... The data that could help is... The person who would act is...',
      minWords: 40,
      criteria: [
        'The decision is something someone would do differently, not just something to “understand”',
        'You named at least one kind of record or data that could support the decision',
        'You named a person or role who would act on the answer',
        'You explained how the data could change what they decide',
        'It is a real organisation you know, not an invented textbook one'
      ],
      pass: 4,
      hints: [
        'Start with a choice that has to be made again and again, such as how much to order, who to hire, or when to open.',
        'For the data, think about what is already written down: sales, attendance, stock, complaints, repairs, payments.'
      ],
      solution: `<p>A model answer, for a neighbourhood pharmacy:</p>
<p>“A pharmacy owner decides every week how much of each medicine to order. The data that could help is the daily sales record, the stock count, and a note of every time a customer asked for something that was out of stock. The owner would act on it: if malaria tablets sell twice as fast in the rainy season, the order grows before the shelf empties. Without the records, the owner guesses, and either runs out or ties up money in boxes that sit on the shelf.”</p>
<p>It names a decision, the data, the person, and how the data changes the choice. That four-part shape works for any organisation.</p>`
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>Look back at the question from the start of the lesson: what would you do in the first ten seconds? Experienced analysts do not reach for a tool. They reach for the three questions: <b>what decision, by when, and what would you do differently?</b> If your instinct was close to that, you already think like an analyst. If not, you have just learnt the habit that takes most people years.</p>
<p>In this lesson you learned to:</p>
<ul>
<li>Say what a data analyst really does: turn confusion into clarity so people can decide</li>
<li>Apply the change-the-decision test before starting any work</li>
<li>Name the three ways data creates value: save money, make money, reduce risk</li>
<li>Tell a task from a decision, and work back from one to the other</li>
<li>Ask the three questions that stop you wasting a week</li>
</ul>
<p><b>Interview-style questions:</b></p>
<ol>
<li>What does a data analyst actually do?</li>
<li>Your manager says “look into why sales dropped.” What do you do first?</li>
<li>How does an analyst create value for a company?</li>
<li>How do you know whether a piece of analysis is worth doing?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> A data analyst helps an organisation make better decisions by turning data into clear, usable answers. The goal is always to reduce uncertainty for the person who has to act, whether that is an operations manager, a product team or the CEO. Tools are how the work gets done, not what the work is.</p>
<p><b>2.</b> I would not open any data yet. I would ask what decision this will inform, by when it has to be made, and what would be done differently depending on the answer. Then I would work out which part of the data matters for that decision. That takes minutes and often saves days.</p>
<p><b>3.</b> By improving decisions so that the company saves money, makes money or reduces risk. For example, finding a route that costs far more than the others saves money, finding where extra effort earns extra sales makes money, and catching a failing supplier early reduces risk.</p>
<p><b>4.</b> I apply a simple test: could any answer I might find change what someone does? If every possible result leads to the same action, the analysis is not worth doing. If the answer could redirect real effort or money, it is.</p>
<p><i>A tip for any interview:</i> never name the tool before the problem. Lead with the problem you were solving, then your approach, then the impact. The tool is only a supporting detail.</p>
</details>
<p><b>Coming next, Lesson 1.2: Data, information and insight.</b> The table of cancellation shares above took thousands of raw order records and organised them into something readable. Is that <i>data</i>, <i>information</i> or <i>insight</i>? Three words that people use as if they meant the same thing, and the gap between them decides whether your work gets noticed.</p>`
    }
  ]
});
