LESSONS.push({
  id: 'fd-2-2',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '2.2 From a vague request to a clear question',
  intro: `It is Thursday of your second week, and four messages have landed in the analytics inbox. <i>“Something feels off with our Kenya numbers.”</i> <i>“Can you look into the delivery situation?”</i> <i>“We need more insights about our customers.”</i> <i>“Sales seem slow. Can you check?”</i> Read them again. Not one of them is an analytical question. They are feelings, concerns and hunches, and each one is an invitation to go fishing without knowing what you are fishing for. A weak analyst opens the data and comes back with a table nobody asked for. A strong analyst translates first. In this lesson you will learn how, in three steps, and you will use it on a real hunch about TradeFlow’s Kenya numbers.`,
  steps: [
    {
      type: 'explain',
      title: 'People bring feelings, not questions',
      body: `<p>People rarely come to analysts with clear, well-defined questions. They come with <b>concerns, frustrations and hunches</b>. That is not their fault. They run warehouses, sales teams and budgets, and they notice things long before they know how to measure them.</p>
<p>Here is a thought that changes how you hear these requests: <b>a hunch is a clue.</b> When someone says “something feels off with Kenya”, they have <i>seen something</i>. They just have not said what. Your first job is not to answer the sentence. It is to find out what they noticed.</p>
<p>The translation takes three steps:</p>
<ol>
<li><b>Find the real question</b> behind the request.</li>
<li><b>Make it specific, measurable and decision-relevant.</b></li>
<li><b>Confirm</b> it with the person who asked.</li>
</ol>`
    },
    {
      type: 'explain',
      title: 'Step 1: find the real question behind the request',
      body: `<p>When someone says “we need insights about our customers”, they do not actually want a general report about customers. They want something specific. They just have not put it into words yet. Your job is to help them get there, with a few gentle questions:</p>
<ul>
<li><b>What did you notice</b> that made you ask? (This decodes the hunch.)</li>
<li><b>What decision</b> are you trying to make?</li>
<li><b>What would you do differently</b> based on what I find?</li>
</ul>
<p>Here is how that sounds in practice. The Head of Logistics says: <i>“The Nairobi warehouse seems to have issues.”</i> (An <b>imagined</b> example: TradeFlow’s records have no warehouse data.)</p>
<div class="callout work"><b>You:</b> “What made you say that?”<br><b>Head of Logistics:</b> “Orders out of Nairobi take longer to leave the building, and the team looks stretched.”<br><b>You:</b> “And what decision is this feeding?”<br><b>Head of Logistics:</b> “Whether to add two people on the evening shift, before the budget closes on Friday.”</div>
<p>In thirty seconds, a vague worry became a <b>decision</b> (add two evening-shift staff or not), a <b>deadline</b> (Friday) and a <b>clue</b> (orders leave the building slowly). Now you know what to look for.</p>`
    },
    {
      type: 'explain',
      title: 'Step 2: make the question specific, measurable and decision-relevant',
      body: `<p>A good analytical question has three properties. Test any question against all three:</p>
<ul>
<li><b>Specific.</b> It has a clear scope: which things, which place, which period.</li>
<li><b>Measurable.</b> It can be answered with data.</li>
<li><b>Decision-relevant.</b> Its answer would change what someone does.</li>
</ul>
<p>Missing any one of the three makes a question weaker. Look at what each failure sounds like:</p>
<table class="mini">
<tr><th>Question</th><th>What is missing</th></tr>
<tr><td>“Is Kenya doing okay?”</td><td>Not specific, and not measurable. Okay by what measure?</td></tr>
<tr><td>“Why is Kenya struggling?”</td><td>Not measurable. It assumes an answer and names no number.</td></tr>
<tr><td>“How many orders came from Kenya on 3 March 2025?”</td><td>Specific and measurable, but not decision-relevant. Nobody will do anything differently.</td></tr>
</table>
<p>Now compare vague requests with clear translations:</p>
<table class="mini">
<tr><th>Vague request</th><th>Clear analytical question</th></tr>
<tr><td>“Something feels off with our Kenya numbers”</td><td>“How do Kenya’s order volumes and delivery success compare with the same months last year, and with our other four countries?”</td></tr>
<tr><td>“We need more customer insights”</td><td>“What distinguishes customers who make a second purchase within 30 days from those who do not?”</td></tr>
<tr><td>“Can you check the delivery situation?”</td><td>“What percentage of deliveries missed the promised window last month, broken down by region?”</td></tr>
<tr><td>“Sales seem slow”</td><td>“Which product categories and countries showed below-average growth in units sold over the last 60 days, compared with the 60 days before?”</td></tr>
</table>
<p>Notice the difference. The clear questions tell you exactly what to look for, where, and how to measure it. You can sit down and start immediately. The vague ones send you wandering.</p>`
    },
    {
      id: 'fd-2-2-c1',
      type: 'check',
      title: 'You are asked to “look into customer retention.” Which is the best translation into a clear analytical question?',
      body: `<p>Test each option against the three properties: specific, measurable, decision-relevant.</p>`,
      options: [
        'Tell me everything about our customers.',
        'What percentage of customers who placed their first order in the first half of 2025 placed a second order within 60 days, broken down by country?',
        'Why are customers leaving?',
        'Create a dashboard about customer behaviour.'
      ],
      answer: 1,
      why: [
        'Far too broad. It has no scope, no measure, and no decision behind it.',
        'Yes. It is specific (first orders in a named period), measurable (a percentage within 60 days) and decision-relevant (it shows where retention is weak, so someone can act).',
        '“Why” questions are important, but this one is not measurable as written. It also assumes customers are leaving, which has not been checked.',
        'This is a task, not a question. A dashboard does not say what you are trying to find out.'
      ]
    },
    {
      type: 'explain',
      title: 'Step 3: confirm with the person who asked',
      body: `<p>Before you start, share your translated question with the person who made the request. It can be as short as:</p>
<div class="callout tip"><i>“Based on what you described, I plan to look at X and Y, comparing them with Z. I am assuming this is to decide whether to add staff. Does that sound like what you need?”</i></div>
<p>This takes thirty seconds. It can save you three days. It is also not a sign that you are unsure. It tells the other person that you are careful, and it gives them a chance to say <i>“actually, what worried me was...”</i>, which is often the most useful sentence in the conversation.</p>
<p>Let us see the three steps on a real hunch.</p>`
    },
    {
      type: 'explain',
      title: 'A worked example: “Something feels off with our Kenya numbers”',
      body: `<p><b>Step 1.</b> You ask what they noticed. The Head of Logistics says deliveries into Kenya seem slower, and wonders whether to add capacity there. <b>Step 2.</b> You translate the request:</p>
<div class="callout work"><i>“How do Kenya’s order volumes, share of orders cancelled and share of deliveries marked Delayed in January to June 2026 compare with the same months of 2025, and with TradeFlow’s other four countries?”</i></div>
<p>It is specific (one country, one period), measurable (three shares and counts) and decision-relevant (whether to add delivery capacity). Here is what the real TradeFlow records show for that question:</p>
<table class="mini">
<tr><th>Country</th><th>Orders, Jan to Jun 2025</th><th>Orders, Jan to Jun 2026</th><th>Change</th><th>Share cancelled, 2026</th><th>Deliveries marked Delayed, 2026 orders</th></tr>
<tr><td>Ghana</td><td>307</td><td>275</td><td>-10%</td><td>6.5%</td><td>18 of 257 (7.0%)</td></tr>
<tr><td><b>Kenya</b></td><td><b>260</b></td><td><b>281</b></td><td><b>+8%</b></td><td><b>6.4%</b></td><td><b>26 of 266 (9.8%)</b></td></tr>
<tr><td>Nigeria</td><td>287</td><td>258</td><td>-10%</td><td>4.7%</td><td>16 of 247 (6.5%)</td></tr>
<tr><td>Rwanda</td><td>307</td><td>317</td><td>+3%</td><td>6.6%</td><td>22 of 296 (7.4%)</td></tr>
<tr><td>South Africa</td><td>300</td><td>275</td><td>-8%</td><td>8.4%</td><td>15 of 255 (5.9%)</td></tr>
</table>
<p>Look at what the translation turned up. The hunch was not empty. Kenya is one of only two countries whose orders grew, while Ghana, Nigeria and South Africa fell by 8% to 10%. At the same time, Kenya has the highest share of delayed deliveries (9.8%, against 5.9% to 7.4% elsewhere). Its cancellations are ordinary. So “off” probably means <b>growing fast, with deliveries slower than elsewhere</b>.</p>
<div class="callout watch"><b>An honest caution.</b> 26 delayed deliveries is a small number, and a gap between 9.8% and 7% could be partly chance. This is a lead worth a closer look, not proof of a problem. A good analyst says so when reporting back.</div>`
    },
    {
      id: 'fd-2-2-c2',
      type: 'check',
      title: 'In the Kenya table, which summary is the most honest?',
      body: `<p>Look at what the numbers show, and at how big the counts are.</p>`,
      options: [
        'Nothing is off: Kenya is just like the other countries',
        'Kenya is in crisis: delayed deliveries are far above everywhere else',
        'Kenya has the most customers of any country',
        'Kenya’s orders grew while three countries’ fell, and its share of delayed deliveries is the highest, which is worth a closer look but is not yet proof of a problem'
      ],
      answer: 3,
      why: [
        'That ignores two things that really do stand out: Kenya’s growth in orders, and its highest share of delayed deliveries.',
        'Too strong. 26 delayed deliveries is a small count, and the gap with other countries could be partly chance. “Crisis” goes beyond what the evidence shows.',
        'Not true. Rwanda has the most customers (438), and Kenya has 393. It also has nothing to do with the question asked.',
        'Yes. It reports what stands out, uses the real numbers, and is honest that it is a lead to check rather than a verdict.'
      ]
    },
    {
      id: 'fd-2-2-ex1',
      type: 'exercise',
      kind: 'pick',
      title: 'Which questions pass all three tests?',
      body: `<p>Test each question for being <b>specific</b>, <b>measurable</b> and <b>decision-relevant</b>. Tick <b>every</b> question that passes all three.</p>`,
      options: [
        'Why is Kenya struggling?',
        'What share of Kenya’s deliveries in January to June 2026 were marked Delayed, compared with the other four countries and with the same months of 2025?',
        'How many orders came from Kenya on 3 March 2025?',
        'Which product categories lost units sold in the first half of 2026 compared with the first half of 2025, and in which countries was the drop biggest?',
        'Tell me everything about our customers.',
        'What share of customers who placed a first order in 2025 placed a second order within 60 days, by country?'
      ],
      correct: [1, 3, 5],
      why: [
        'Not measurable. It assumes Kenya is struggling and names no number to check. It fails on specific and measurable.',
        'Yes. Specific (one country, one period), measurable (a share), and decision-relevant (it can guide whether to add delivery capacity).',
        'Specific and measurable, but nobody will do anything differently because of the answer. It fails on decision-relevance.',
        'Yes. It names a measure (units sold), a comparison (same half-year last year) and a split (category and country), and the answer would guide where to act.',
        'No scope, no measure, no decision. It fails all three tests.',
        'Yes. Specific (first orders in 2025), measurable (a share within 60 days), and decision-relevant (it shows where follow-up could improve repeat buying).'
      ],
      hints: [
        'For each question, ask three things: is the scope clear, could a number answer it, and would the answer change what someone does?',
        'Three questions pass all three tests. Two fail because they are vague, and one is precise but pointless.'
      ],
      solution: `<p>The three that pass: the Delayed share in Kenya compared with other countries and last year, the product categories and countries with falling units, and the share of 2025 first-time customers who ordered again within 60 days. The others fail: “Why is Kenya struggling?” (not measurable), “How many orders on 3 March 2025?” (not decision-relevant) and “Tell me everything” (nothing is clear).</p>`
    },
    {
      id: 'fd-2-2-ex2',
      type: 'exercise',
      kind: 'sort',
      title: 'Match each clear question to the vague request it came from',
      body: `<p>Four vague requests came into the inbox. Below are eight clear questions that analysts wrote in response, two for each request. Match every clear question to the request it translates.</p>`,
      buckets: ['“Something feels off with our Kenya numbers”', '“Can you look into the delivery situation?”', '“We need more customer insights”', '“Sales seem slow, can you check?”'],
      items: [
        { text: 'How do Kenya’s order volumes and delivery success compare with the same months last year, and with the other four countries?', bucket: 0, why: 'It names Kenya, and compares it over time and with other countries. That is the translation of the Kenya hunch.' },
        { text: 'Has the share of Kenya’s deliveries marked Delayed changed since last year, and is it higher than in the other countries?', bucket: 0, why: 'A second angle on the same hunch: Kenya, deliveries, and a comparison.' },
        { text: 'What percentage of deliveries missed the promised window last month, broken down by region?', bucket: 1, why: 'It turns “the delivery situation” into a measured share, split by region, for a clear period.' },
        { text: 'Which regions have the highest share of deliveries marked Delayed this half-year compared with last year?', bucket: 1, why: 'Another way to make “the delivery situation” measurable: which regions, which share, which comparison.' },
        { text: 'What distinguishes customers who make a second purchase within 30 days from those who do not?', bucket: 2, why: 'A specific form of “customer insights”: it names a behaviour and asks what predicts it.' },
        { text: 'Which countries have the highest share of customers who have ordered only once?', bucket: 2, why: 'Another specific angle on customers: repeat buying, split by country.' },
        { text: 'Which product categories and countries showed below-average growth in units sold over the last 60 days compared with the 60 days before?', bucket: 3, why: 'It makes “sales seem slow” measurable: units sold, by category and country, against the previous period.' },
        { text: 'In which countries did the number of orders fall in the first half of 2026 compared with the first half of 2025?', bucket: 3, why: 'A second measurable version of “sales seem slow”: orders by country, compared with last year.' }
      ],
      hints: [
        'Look for the topic words: Kenya, deliveries, customers, and sales or units sold.',
        'Two questions are about Kenya in particular, two about deliveries in general, two about customers, and two about sales or orders.'
      ],
      solution: `<p><b>Kenya hunch:</b> the two questions that name Kenya.<br><b>Delivery situation:</b> the two about the share of deliveries missing the window or marked Delayed, by region.<br><b>Customer insights:</b> the second purchase within 30 days, and customers who ordered only once.<br><b>Sales seem slow:</b> below-average growth in units sold, and countries where orders fell.<br>Notice that each vague request can be translated several ways. Which one is best depends on the decision behind it, which is why Step 1 comes first.</p>`
    },
    {
      id: 'fd-2-2-ex3',
      type: 'exercise',
      kind: 'order',
      title: 'Put the translation process in order',
      body: `<p>These five steps describe how a careful analyst handles a vague request, but they are jumbled. Use the arrows to put them in the right order.</p>`,
      steps: [
        'Listen to the request, and notice what the person actually saw or felt',
        'Ask what decision it feeds and what they would do differently',
        'Rewrite it as a question that is specific, measurable and decision-relevant',
        'Send your translated question back and ask whether it sounds like what they need',
        'Only then start looking at the data'
      ],
      why: [
        'Listening comes first. The hunch is a clue to what the person noticed.',
        'The decision and the planned action tell you what the work is really for.',
        'Now you can write the question, with the decision in mind.',
        'The confirmation step. It costs thirty seconds and can save days.',
        'Data comes last. By now you know what to look for, where, and why.'
      ],
      hints: [
        'Start with listening and asking, then writing, then checking, and only then touching data.',
        'The order is: listen, ask about the decision, write the question, confirm it, then open the data.'
      ],
      solution: `<p>The order is: <b>listen</b> for what the person noticed, <b>ask</b> about the decision, <b>write</b> a specific, measurable, decision-relevant question, <b>confirm</b> it with the person, and only then <b>look at the data</b>. Strong analysts do all of the first four before they touch a single record.</p>`
    },
    {
      id: 'fd-2-2-ex4',
      type: 'exercise',
      kind: 'rubric',
      title: 'Translate three requests',
      body: `<p>Here are three vague requests that landed in the TradeFlow analytics inbox this week. These are <b>imagined</b>, so you are translating, not calculating.</p>
<ul>
<li><b>Request 1</b>, from the CEO: <i>“I want to understand our best customers.”</i></li>
<li><b>Request 2</b>, from the Head of Logistics: <i>“The Nairobi warehouse seems to have issues.”</i></li>
<li><b>Request 3</b>, from the Marketing Manager: <i>“Our promotions do not seem to be working.”</i></li>
</ul>
<p>For each one, write the <b>translated question</b>, and then one sentence naming the <b>decision</b> it serves. Aim for at least 90 words in total.</p>`,
      placeholder: 'Request 1: Question: ... Decision: ...\nRequest 2: Question: ... Decision: ...\nRequest 3: Question: ... Decision: ...',
      minWords: 90,
      criteria: [
        'Each translated question names a measure, a way of breaking it down, and a comparison or time period',
        'Each question could be answered with data, with no “why is it struggling” style wording',
        'Each is followed by a sentence naming the decision it serves',
        'Each decision is something someone would do differently, not just “understand it”',
        'You translated all three requests'
      ],
      pass: 4,
      hints: [
        'For each request, first ask yourself: what might the person have noticed? Then turn that into a measure, a split and a comparison.',
        'For the decision, finish this sentence: “If the answer shows X, they will... and if it shows Y, they will...”'
      ],
      solution: `<p>A model answer:</p>
<p><b>1.</b> <i>Question:</i> “Which 20% of customers account for the largest share of net revenue, and how do they differ from other customers in country and number of orders?” <i>Decision:</i> where to focus loyalty and retention effort.</p>
<p><b>2.</b> <i>Question:</i> “How do order-processing time, error rate and delivery success for orders shipped from the Nairobi warehouse compare with the other warehouses over the last 60 days?” <i>Decision:</i> whether to add staff or change a process there.</p>
<p><b>3.</b> <i>Question:</i> “For each promotion in the last six months, how did units sold and revenue in the promoted categories change against the period before, and against categories without a promotion?” <i>Decision:</i> whether to renew, redesign or stop each promotion.</p>
<p>Each question has a measure, a split and a comparison, and each decision is something someone would actually do.</p>`
    },
    {
      id: 'fd-2-2-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Write the confirmation message',
      body: `<p>Step 3 is the one people skip. Practise it. The Head of Logistics has told you: <i>“The Nairobi warehouse seems to have issues.”</i> You have translated it into a clear question.</p>
<p>Write the <b>short message</b> you would send back before starting. It should say what you plan to look at, and end with a real question that lets them correct you. Aim for at least 40 words.</p>`,
      placeholder: 'Hello, thanks for flagging this. To make sure I look at the right things, I plan to...',
      minWords: 40,
      criteria: [
        'It states in plain words what you plan to look at',
        'It names the measures and what they will be compared with',
        'It says what decision you think the answer will feed',
        'It ends with a real question that invites correction',
        'It is short, polite and free of jargon'
      ],
      pass: 4,
      hints: [
        'A good pattern: “I plan to look at... compared with... I am assuming this is to decide... Does that sound right, or is there something specific you noticed?”',
        'Do not apologise or hedge. A confident, clear message makes people trust your care, not doubt your skill.'
      ],
      solution: `<p>A model message:</p>
<p>“Hello, thanks for flagging this. To make sure I look at the right things, I plan to compare the Nairobi warehouse with the other warehouses over the last 60 days on order-processing time, error rate and delivery success. I am assuming this is to decide whether it needs more staff or a change in process. Does that sound like what you need, or is there something specific you have noticed that I should start with?”</p>
<p>It says what you will look at, what it will be compared with, what you think it is for, and it ends with a question that lets the person correct you before you spend a day on it.</p>`
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>On Friday morning, the four vague messages in the inbox have each become a clear question, and each one has been confirmed with the person who asked. The Kenya hunch turned out to have something real inside it, and you can say exactly what, and how sure you are. That is how an analyst becomes someone people bring their hunches to.</p>
<p>In this lesson you learned to:</p>
<ul>
<li>Treat a hunch as a clue, and ask what the person noticed</li>
<li>Find the decision and the planned action behind a vague request</li>
<li>Test any question for being specific, measurable and decision-relevant</li>
<li>Translate a vague request into a clear question, and confirm it before you start</li>
<li>Report an honest lead as a lead, not a verdict</li>
</ul>
<p><b>Interview-style questions:</b></p>
<ol>
<li>How do you handle unclear or ambiguous analytical requests?</li>
<li>A requester says, “just give me everything you can find about our customers.” How do you respond?</li>
<li>How do you check that you have understood a request without looking unsure?</li>
<li>What makes an analytical question a good one?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> I start by understanding what decision the analysis is meant to support, and what the person noticed that prompted it. I ask what they would do differently based on what I find. Then I translate the request into a specific, measurable question and confirm it with them before I start. I also write down my assumptions, so that I am not treating things as true that I have not checked.</p>
<p><b>2.</b> I would not start gathering everything. I would ask what they are trying to decide, and what would change if they knew more. Then I would propose two or three specific questions and ask which matters most. “Everything” usually means they have not yet found the question, and my job is to help them find it.</p>
<p><b>3.</b> By framing it as a plan, not a doubt: “Based on what you described, I plan to look at X compared with Y. Does that match what you need?” It shows care and saves everyone time. Careful analysts do this, and it earns trust.</p>
<p><b>4.</b> It is specific (clear scope), measurable (answerable with data) and decision-relevant (the answer would change what someone does). If one of the three is missing, I keep sharpening it.</p>
<p><i>One rule for every interview:</i> when you describe how you approach an analysis, always mention something you do <i>before</i> touching the data. It shows that your thinking comes first.</p>
</details>
<p><b>Coming next, Lesson 2.3: Defining success, the metric and the threshold.</b> You now have a clear question. But how will you know when you have found something meaningful? And what happens when two people calculate “revenue” from the same orders and get different answers? One of TradeFlow’s own numbers, 1,581,981,450.50 against 1,419,860,053.32, is about to show you why the number you choose decides the answer you get.</p>`
    }
  ]
});
