LESSONS.push({
  id: 'fd-1-3',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '1.3 Three jobs, one data team: analyst, scientist and engineer',
  intro: `It is Wednesday. Amina takes you to meet the rest of the data team over a cup of tea. “Three of you sit together,” she says, “and each of you asks a different question.” She introduces <b>Chidi</b>, who builds and looks after the systems that collect TradeFlow’s records, and <b>Wanjiru</b>, who builds models that try to see what is coming. “And you,” she says, turning to you, “are the one who tells us what is happening and why.” Three people, three jobs, one team. By the end of this lesson you will know how the jobs differ, how they depend on each other, and why starting as an analyst is the right place to begin.`,
  steps: [
    {
      type: 'explain',
      title: 'Picture a hospital',
      body: `<p>The easiest way to see the three jobs is to step out of TradeFlow and into a hospital.</p>
<p>The <b>data engineer</b> builds and looks after the patient records system. Every visit, diagnosis and prescription is captured, stored correctly and available when needed. They keep the lights on behind the scenes.</p>
<p>The <b>data analyst</b> reads those records and tells the hospital administrator: <i>“Emergency department waiting times have increased by 40% since March. The main cause appears to be understaffing on Tuesday evening shifts.”</i></p>
<p>The <b>data scientist</b> goes one step further and builds a model that predicts which days next month will be the most overcrowded, so the hospital can change its staffing <i>before</i> the problem happens.</p>
<table class="mini">
<tr><th>Role</th><th>The question they own</th><th>What they actually do</th></tr>
<tr><td><b>Data engineer</b></td><td>How do we collect, store and move data reliably?</td><td>Build the pipelines, databases and systems that make data available</td></tr>
<tr><td><b>Data analyst</b></td><td>What is happening, and why?</td><td>Explore, summarise and explain existing data so people can decide</td></tr>
<tr><td><b>Data scientist</b></td><td>What is likely to happen next?</td><td>Build models and run experiments to predict or test outcomes</td></tr>
</table>
<p>Three different questions, three different jobs, all valuable, all connected.</p>`
    },
    {
      id: 'fd-1-3-c1',
      type: 'check',
      title: 'In the hospital, who tells the administrator that waiting times are up 40% and that Tuesday evening understaffing is the main cause?',
      body: `<p>Look at the question each role owns.</p>`,
      options: [
        'The data engineer',
        'The data scientist',
        'The data analyst',
        'The hospital administrator'
      ],
      answer: 2,
      why: [
        'The engineer built the records system that made this finding possible, but explaining what is happening in those records is not their job.',
        'The scientist would answer a different question: which days next month will be overcrowded. This finding looks back at what already happened.',
        'Yes. “What is happening, and why?” is the analyst’s question. The finding is about the past and the present, and it points to a cause.',
        'The administrator is the person who receives the finding and makes the decision. They are the driver, not the navigator.'
      ]
    },
    {
      type: 'explain',
      title: 'The same three jobs at TradeFlow',
      body: `<p>At TradeFlow the same three questions look like this:</p>
<ul>
<li><b>Chidi, the data engineer:</b> <i>“How do we make sure every order, payment and delivery is recorded correctly and reaches the database?”</i></li>
<li><b>You, the data analyst:</b> <i>“What is happening with cancellations, and where?”</i> (You climbed this ladder in Lesson 1.2.)</li>
<li><b>Wanjiru, the data scientist:</b> <i>“Which open orders are most likely to be cancelled before they ship? And how many orders should we expect next quarter?”</i></li>
</ul>
<p>Here is where it gets interesting. The three jobs do not work in separate rooms. Look at what happens when you open TradeFlow’s real records:</p>
<div class="callout work"><b>A strange date.</b> In <b>5,037 of the 10,000 orders</b> (50.4%), the order date is <i>earlier</i> than the date the customer signed up. An order cannot come before the customer exists. You, the analyst, spot it. But the data alone cannot tell you <i>why</i>. Only Chidi can trace how signup dates get recorded, find where the mix-up starts, and fix it at the source so it stops happening. You find it, he fixes it.</div>
<div class="callout tip"><b>A gap that is not a problem.</b> 1,239 of the 9,500 deliveries have no delivery date. Looks like missing data. But look closer: every one of them is either <i>In Transit</i> (966) or <i>Failed</i> (273). A parcel that has not arrived, or never will, has no arrival date. Nothing is broken. A good analyst checks before calling something a mistake.</div>
<div class="callout analogy"><b>Why Wanjiru cares.</b> A model learns from history. If half the orders have impossible dates, a model that uses dates will learn nonsense. Her forecasts depend on the analyst’s checks and the engineer’s fixes. This is why the three jobs belong to one team.</div>`
    },
    {
      id: 'fd-1-3-c2',
      type: 'check',
      title: 'Half of TradeFlow’s orders carry a date before the customer signed up. Who is best placed to trace how the records get this wrong, and fix it at the source?',
      body: `<p>Think about who looks after how records are collected and stored.</p>`,
      options: [
        'The data engineer, who looks after how records are collected and stored',
        'The data scientist, who builds prediction models',
        'The CEO, who owns the company’s results',
        'Nobody. A problem like this cannot be fixed'
      ],
      answer: 0,
      why: [
        'Yes. The analyst finds and reports the problem, and the engineer can trace it through the systems that record the data and fix it where it starts.',
        'A scientist would be hurt by the problem, because models learn from this data, but fixing how records are collected is not their job.',
        'The CEO cares about the result, but is not the person who traces or repairs the way records are collected.',
        'Problems like this can be fixed, and fixing them at the source is exactly what engineers do.'
      ]
    },
    {
      id: 'fd-1-3-ex1',
      type: 'exercise',
      kind: 'sort',
      title: 'Whose question is it?',
      body: `<p>Each question below is something a TradeFlow data person might ask. Decide which of the three roles <b>owns</b> it.</p>`,
      buckets: ['Data engineer', 'Data analyst', 'Data scientist'],
      items: [
        { text: 'How do we make sure every new order reaches the database within minutes, with nothing lost?', bucket: 0, why: 'This is about collecting and moving data reliably. That is the engineer’s question.' },
        { text: 'Where and how should we store years of delivery records so that they stay safe and quick to search?', bucket: 0, why: 'Storing data safely and making it quick to use is the engineer’s job.' },
        { text: 'Which country had the biggest rise in cancelled orders this half-year, and by how much?', bucket: 1, why: 'It looks at what already happened and measures it. That is the analyst’s question.' },
        { text: 'Why are Delivery Coordinators’ orders cancelled twice as often as before?', bucket: 1, why: 'Explaining why something happened, using existing records, is the analyst’s question.' },
        { text: 'Which of today’s open orders are most likely to be cancelled before they ship?', bucket: 2, why: 'It looks forward and needs a model that predicts. That is the scientist’s question.' },
        { text: 'How many orders should TradeFlow expect in each of the next three months?', bucket: 2, why: 'A forecast of what has not happened yet is the scientist’s question.' }
      ],
      hints: [
        'Ask: is this about collecting and storing data, explaining what already happened, or predicting what comes next?',
        'Two questions are about storing and moving data, two explain the past, and two look into the future.'
      ],
      solution: `<p><b>Data engineer:</b> getting every order into the database reliably, and storing years of records safely.<br><b>Data analyst:</b> the biggest rise by country, and why Delivery Coordinators’ orders are cancelled more often.<br><b>Data scientist:</b> which open orders will probably be cancelled, and how many orders to expect.<br>The easy test: <i>engineer = the pipes, analyst = the past and present, scientist = the future.</i></p>`
    },
    {
      type: 'explain',
      title: 'How the three jobs pass work to each other',
      body: `<p>Here is the journey of one piece of information through a healthy data team:</p>
<ol>
<li>Something happens in the business, and a system records it.</li>
<li>The engineer’s pipeline moves the record to a safe, organised place and keeps it correct.</li>
<li>The analyst explores the stored records and finds the pattern behind a business question.</li>
<li>The scientist builds on that clean history to predict what comes next.</li>
<li>A manager uses the insight and the forecast to decide.</li>
</ol>
<p>Each job leans on the one before it. This is why an analyst who understands the other two jobs is so valuable: you know what to ask the engineer for, and what the scientist needs from you.</p>
<div class="callout analogy"><b>In real life the lines blur.</b> On a small team, one person may do parts of all three jobs. Job adverts use many names: “BI analyst”, “analytics engineer”, “machine learning engineer”. Do not worry about the labels. Look at the question being owned.</div>
<p><b>Why start as an analyst?</b> Every organisation needs analysts more urgently and more consistently than almost any other data role. And you cannot predict what will happen until you understand what is happening now, so analyst skills sit underneath everything the scientist does. Starting here is not starting small. It is starting at the foundation.</p>`
    },
    {
      id: 'fd-1-3-ex2',
      type: 'exercise',
      kind: 'order',
      title: 'Follow the data through the team',
      body: `<p>These five steps describe how information moves through TradeFlow’s data team, but they are jumbled. Use the arrows to put them in the order they happen.</p>`,
      steps: [
        'A customer places an order, and TradeFlow’s system records it',
        'An engineer’s pipeline moves the record into the company database and keeps it safe and correct',
        'An analyst explores the stored records and finds the pattern behind a business question',
        'A scientist uses the clean history to build a model of what is likely to happen next',
        'A manager uses the insight and the forecast to make a decision'
      ],
      why: [
        'Everything starts with something happening in the business and being recorded.',
        'The engineer makes sure the record is moved somewhere safe and stays correct. Without this, the later steps have nothing reliable to work on.',
        'The analyst works on the stored records to find out what is happening and why.',
        'The scientist builds on the clean history and the analyst’s understanding to predict what is next.',
        'A person takes the insight and the forecast and decides what to do. The data team exists to make this step better.'
      ],
      hints: [
        'Start with the moment something happens in the business. Then ask: what has to happen to that record before anyone can analyse it?',
        'The order is: event recorded, record stored by the engineer, pattern found by the analyst, prediction built by the scientist, decision made by the manager.'
      ],
      solution: `<p>The order is: <b>record</b> (the order is placed and recorded), <b>store</b> (the engineer’s pipeline), <b>explain</b> (the analyst finds the pattern), <b>predict</b> (the scientist builds a model), <b>decide</b> (the manager chooses). If any link is weak, the ones after it suffer: bad records mean bad analysis, and bad analysis means a model that learns the wrong lesson.</p>`
    },
    {
      id: 'fd-1-3-ex3',
      type: 'exercise',
      kind: 'pick',
      title: 'Which statements about the three roles are true?',
      body: `<p>Tick <b>every</b> statement that is true. Several are common myths, so read carefully.</p>`,
      options: [
        'Data analysts and data scientists do the same job with different titles.',
        'Without engineers, analysts would have no reliable data to work with.',
        'A scientist needs to understand what is happening now before forecasting what comes next.',
        'You have to become a data scientist to have a serious career with data.',
        'On a small team, one person often does parts of all three jobs.',
        'An analyst’s job is finished as soon as the insight is found.'
      ],
      correct: [1, 2, 4],
      why: [
        'Myth. They ask different questions: the analyst asks what is happening and why, the scientist asks what is likely to happen next. The work overlaps, but the focus is different.',
        'True. Engineers build and maintain the systems that make data available and reliable. Without that, analysts spend their time hunting for data instead of using it.',
        'True. Prediction builds on understanding. A forecast made without knowing what is really happening now will quietly go wrong.',
        'Myth. Analysts and engineers have serious, well-paid and in-demand careers. Many organisations need analysts more urgently than scientists.',
        'True. Small teams rarely have a separate person for each job, so one person often covers parts of all three.',
        'Myth. The job is finished when someone acts on the insight. A finding that nobody uses has created no value (Lesson 1.1).'
      ],
      hints: [
        'Test each statement against the hospital example and the TradeFlow team. Does it match what each person actually does?',
        'Three statements are true. The three false ones are myths about job titles, careers, and when an analyst is “done”.'
      ],
      solution: `<p>The three true statements are: engineers make reliable data possible, scientists build on an understanding of the present, and small teams blur the three jobs. The myths: that analyst and scientist are the same job, that science is the only serious path, and that an analyst’s work ends when the insight is found (it ends when somebody acts).</p>`
    },
    {
      id: 'fd-1-3-ex4',
      type: 'exercise',
      kind: 'rubric',
      title: 'Explain the three roles in a place you know',
      body: `<p>The book used a hospital. Now pick a different place you know well: a football club, a supermarket, a school, a bus company, a farm, a radio station, anywhere you like.</p>
<p>Explain the three roles there. Who would build the record system and what would it record? What would the analyst tell the boss? What would the scientist try to predict? Aim for at least 60 words.</p>`,
      placeholder: 'The place I chose is... The data engineer would... The data analyst would tell the boss... The data scientist would predict...',
      minWords: 60,
      criteria: [
        'You described what the engineer would set up to record or store data, and what it records',
        'The analyst’s example looks at what has already happened, and ends with something the boss could act on',
        'The scientist’s example is about the future, such as a prediction or a forecast',
        'All three examples belong to the same place and clearly fit together',
        'You used plain, specific examples rather than just repeating the job definitions'
      ],
      pass: 4,
      hints: [
        'Start with what the place writes down every day: sales, matches played, passengers, attendance, rainfall.',
        'For the analyst, think of a finding that starts “We lose most of our...” or “Our busiest time is...”. For the scientist, think of a question that starts “Who is most likely to...” or “How much will...”.'
      ],
      solution: `<p>A model answer, for a football club:</p>
<p>“In a football club, the data engineer builds the system that records every match: minutes played, passes, shots and injuries, and makes sure it all arrives correctly. The analyst studies those records and tells the coach: ‘We concede most of our goals in the last fifteen minutes, usually down our left side.’ The scientist builds a model that predicts which players are most likely to get injured next month, so the coach can rest them first. Three people, three questions: what is recorded, what is happening, and what comes next.”</p>`
    },
    {
      id: 'fd-1-3-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Where do you fit?',
      body: `<p>This one is about you. Write 4 to 6 sentences covering three things:</p>
<ol>
<li>Which of the three roles interests you most right now, and why.</li>
<li>One real question you would love to answer with data.</li>
<li>How the other two roles would help you.</li>
</ol>
<p>It is fine to be unsure. Just say what you would try first. Aim for at least 50 words.</p>`,
      placeholder: 'The role that interests me most is... because... A question I would love to answer is... The other two roles would help me by...',
      minWords: 50,
      criteria: [
        'You chose a role and gave a real reason for choosing it',
        'You described a specific question you would like to answer with data',
        'You explained how at least one of the other two roles would help you',
        'You connected it to something you really care about, such as an interest, a job or a place',
        'You were honest about what you are still unsure of, and what you would try first'
      ],
      pass: 3,
      hints: [
        'Think about the kind of question that makes you curious: money, sport, farming, machines, health, music, school results.',
        'Finish this sentence: “I would start as a... because...”'
      ],
      solution: `<p>A model answer:</p>
<p>“I studied mechanical engineering, and I keep thinking about how many machines break without warning. I would start as an analyst, because I want to understand what the maintenance records really say before I try to predict anything. The question I would love to answer is: which machines break most often, and at what time of year? An engineer would help by making sure the repair logs and sensor readings are recorded properly, and a scientist could later build on my findings to predict failures before they happen. I am not sure yet whether I will move towards the science side, and that is fine. I will decide after a year of real questions.”</p>`
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>You walked into Wednesday’s tea break not knowing who these two people were. Now you could explain to anyone what each of the three does, and why the team needs all three.</p>
<p>In this lesson you learned to:</p>
<ul>
<li>Name the question each role owns: engineer (how do we collect and store data?), analyst (what is happening, and why?), scientist (what will happen next?)</li>
<li>See how the jobs pass work along, and why each one depends on the one before it</li>
<li>Recognise that a problem found by the analyst is often fixed by the engineer, at the source</li>
<li>Explain why starting as an analyst is a strong foundation, not a small start</li>
</ul>
<p><b>Interview-style questions:</b></p>
<ol>
<li>What is the difference between a data analyst, a data scientist and a data engineer?</li>
<li>Where do you see yourself on a data team, and how would you work with the other two roles?</li>
<li>A model that a scientist built is giving strange predictions. Where would you look first?</li>
<li>Why do many data careers start in analysis?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> The engineer builds and maintains the systems that collect, store and move data reliably. The analyst uses that data to explain what is happening and why, so people can decide. The scientist builds models to predict what is likely to happen next. They answer different questions, and each depends on the one before.</p>
<p><b>2.</b> I see myself as an analyst, because I want to turn data into decisions. I would work with the engineer on data quality, reporting problems early and asking how the data is collected, and with the scientist, by giving them a clear picture of what is really happening now so their models are built on solid ground.</p>
<p><b>3.</b> I would start with the data, not the model. I would check whether the input records are complete and correct, whether anything changed in how they are collected, and whether the data the model sees now looks like the data it learned from. Most strange predictions come from strange data.</p>
<p><b>4.</b> Because analysis is the foundation. You have to understand what is happening in the business before you can predict anything, and every organisation needs people who can turn data into decisions. The skills (asking good questions, checking data, explaining results) carry into any data role.</p>
</details>
<p><b>Coming next, Lesson 1.4: How real analysis happens, in seven steps.</b> You have met the question, the ladder, and the team. Now Amina asks you for something harder: show me how you would run an analysis from start to finish. There are seven steps, and you have already practised the one that most beginners skip.</p>`
    }
  ]
});
