LESSONS.push({
  id: 'fd-2-5',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '2.5 Know what you know: assumptions, hypotheses and bias',
  intro: `It is Wednesday of your third week. You have a question, a finish line and a map. Before you show anyone a single finding, Amina asks two things. <i>“Write down what you have actually verified, and what you have only assumed.”</i> And then: <i>“Tell me how you could be wrong.”</i> It is the question that separates trusted analysts from confident ones. Here is the uncomfortable truth behind it: smart, careful people fool themselves every day. Not because they are careless, but because the mind loves a good story, and quietly stops looking once it has found one. In this lesson you will learn three habits that guard against that: keeping an honest list of assumptions, stating hypotheses that could be proved wrong, and recognising the three most common traps.`,
  steps: [
    {
      type: 'explain',
      title: 'Everything you do rests on assumptions',
      body: `<p>An <b>assumption</b> is anything you treat as true without having verified it in the data. Every analysis has them, so the question is never <i>whether</i> you are assuming. It is whether you <b>know what you are assuming</b>.</p>
<p>When the Head of Logistics said “it is a delivery problem”, he was assuming. He had not looked at the data. He might have been right, but his confidence came from experience, not evidence.</p>
<p>Writing assumptions down does two things. It forces you to notice them, which means you can <b>test</b> them instead of trusting them. And it protects you when someone challenges your findings, because you can say clearly: <i>“Here is what I verified, and here is what I assumed.”</i></p>
<p>Here is what an honest assumption log looks like for the cancellation analysis:</p>
<table class="mini">
<tr><th>Assumption</th><th>Can the records check it?</th><th>How</th></tr>
<tr><td>The employee on each order is the person who actually handled it</td><td>No, not from the records alone</td><td>Ask the engineer how the field is filled in</td></tr>
<tr><td>Every order TradeFlow received appears in the records</td><td>No</td><td>Ask the engineer how records are collected</td></tr>
<tr><td>A “Cancelled” status means the order really was cancelled</td><td>Partly</td><td>460 cancelled orders still show a Paid payment, which needs explaining</td></tr>
<tr><td>The three earlier half-years are a fair baseline</td><td>Yes</td><td>Their cancelled shares were 4.8%, 5.8% and 4.2%: the baseline itself moves by about 1.6 points</td></tr>
<tr><td>Coordinators’ extra cancellations are about coordinators, not the kind of orders they receive</td><td>Yes</td><td>Split by country and payment method (you will do this shortly)</td></tr>
</table>
<p>Look at the fourth row. Even the baseline is an assumption: a rise to 6.5% looks bigger against 4.2% than against 5.8%. Writing it down keeps you honest about how much weight the comparison can carry.</p>`
    },
    {
      id: 'fd-2-5-c1',
      type: 'check',
      title: 'Before analysing, you write: “I am assuming the order records include every order TradeFlow received.” What is this?',
      body: `<p>Think about what the sentence does.</p>`,
      options: [
        'Defining a success metric',
        'Translating a vague request',
        'Explicitly stating an assumption before the analysis begins',
        'Applying the MECE principle'
      ],
      answer: 2,
      why: [
        'A success metric would say what number you will measure and what threshold counts as meaningful. This sentence does neither.',
        'Translating a request turns a vague ask into a clear question. This sentence is about the data, not the request.',
        'Yes. It names something treated as true without being checked. Once written down, it can be tested or at least flagged.',
        'MECE is about splitting a problem into parts that do not overlap and cover everything. This sentence does not split anything.'
      ]
    },
    {
      id: 'fd-2-5-ex1',
      type: 'exercise',
      kind: 'sort',
      title: 'Known or assumed?',
      body: `<p>Here are eight statements from the cancellation analysis. Decide whether each one is <b>known</b> (checked in the records) or <b>assumed</b> (not checked, or not checkable from the records).</p>`,
      buckets: ['Known: checked in the records', 'Assumed: not checked'],
      items: [
        { text: 'In January to June 2026, 92 of 1,406 orders were cancelled', bucket: 0, why: 'A count that can be read straight from the order records.' },
        { text: 'Orders handled by Delivery Coordinators were cancelled 10.0% of the time in that period', bucket: 0, why: 'A rate calculated from the records: 28 cancelled out of 280 orders.' },
        { text: 'The employee on each order is the person who actually handled it', bucket: 1, why: 'The records have an employee field, but they do not prove what it means in practice. Someone who knows the system must confirm.' },
        { text: '500 orders have no delivery record, and every one of them is Cancelled', bucket: 0, why: 'A fact about the records themselves, which anyone can check.' },
        { text: 'Delivery Coordinators had a heavier workload in 2026', bucket: 1, why: 'Workload is not in the records. It may be true, but it is a guess until someone shows it.' },
        { text: '22 of the 40 coordinators had at least one cancelled order in 2026', bucket: 0, why: 'A count that can be checked directly in the records.' },
        { text: 'Every order TradeFlow received appears in the records', bucket: 1, why: 'The records cannot prove that nothing is missing from them. That has to be confirmed with the people who collect the data.' },
        { text: 'A cancelled order that still shows a Paid payment is a refund waiting to be processed', bucket: 1, why: 'It is a plausible explanation, not a verified one. It could also be a recording error.' }
      ],
      hints: [
        'Ask of each: could I point to the exact place in the records that shows this? If not, it is an assumption.',
        'Four statements are facts you can count from the records. The other four are about meaning, completeness, workload or causes.'
      ],
      solution: `<p><b>Known:</b> 92 of 1,406 cancelled; the coordinators’ 10.0%; the 500 orders with no delivery record; 22 of 40 coordinators with a cancellation.<br><b>Assumed:</b> the employee field means “who handled it”; coordinators had a heavier workload; every order is in the records; the cancelled-but-Paid orders are pending refunds.<br>The assumed ones are not wrong. They simply have not been verified, and a good report says so.</p>`
    },
    {
      type: 'explain',
      title: 'Hypotheses: a guess that says how it could be wrong',
      body: `<p>A <b>hypothesis</b> is a plausible explanation that you are going to test. A useful one has three parts:</p>
<ul>
<li>the <b>explanation</b>,</li>
<li>what you would <b>expect to see</b> if it is true,</li>
<li>and what would <b>prove it wrong</b>.</li>
</ul>
<p>That last part is the key. A theory that no possible result could contradict is not strong. It is empty. Here are the three theories from the meeting, turned into hypotheses (these are <b>imagined</b>, since TradeFlow’s records hold no complaints):</p>
<table class="mini">
<tr><th>Theory</th><th>If true, we would expect</th><th>It would be proved wrong if</th></tr>
<tr><td>Drivers are overloaded in some zones</td><td>Complaints concentrated in particular zones</td><td>Complaints are spread evenly across all zones</td></tr>
<tr><td>Suppliers are cutting corners</td><td>Problems concentrated in certain products or suppliers</td><td>Problems are spread evenly across all products and suppliers</td></tr>
<tr><td>The 48-hour campaign raised expectations</td><td>The rise starts right after the campaign, mostly about speed</td><td>The rise began before the campaign, or is not about speed</td></tr>
</table>
<p>Now a <b>real</b> hypothesis from TradeFlow’s records. <i>“Delivery Coordinators’ orders are cancelled more often only because they receive a different mix of orders (different countries, different payment methods).”</i> If that were true, the extra cancellations would <b>vanish</b> once you compare like with like. Here is what the records show for January to June 2026:</p>
<table class="mini">
<tr><th>Group</th><th>Delivery Coordinators</th><th>Everyone else</th><th>Coordinators higher?</th></tr>
<tr><td><b>All orders</b></td><td>10.0% (28 of 280)</td><td>5.7% (64 of 1,126)</td><td>Yes</td></tr>
<tr><td>Bank Transfer</td><td>12.2% (9 of 74)</td><td>6.4% (19 of 296)</td><td>Yes</td></tr>
<tr><td>Card</td><td>10.8% (8 of 74)</td><td>5.4% (14 of 258)</td><td>Yes</td></tr>
<tr><td>Cash on Delivery</td><td>7.5% (5 of 67)</td><td>4.4% (13 of 293)</td><td>Yes</td></tr>
<tr><td>Mobile Money</td><td>9.2% (6 of 65)</td><td>6.5% (18 of 279)</td><td>Yes</td></tr>
<tr><td>Ghana</td><td>12.0% (6 of 50)</td><td>5.3% (12 of 225)</td><td>Yes</td></tr>
<tr><td>Kenya</td><td>5.5% (3 of 55)</td><td>6.6% (15 of 226)</td><td>No</td></tr>
<tr><td>Nigeria</td><td>6.6% (4 of 61)</td><td>4.1% (8 of 197)</td><td>Yes</td></tr>
<tr><td>Rwanda</td><td>9.0% (6 of 67)</td><td>6.0% (15 of 250)</td><td>Yes</td></tr>
<tr><td>South Africa</td><td>19.1% (9 of 47)</td><td>6.1% (14 of 228)</td><td>Yes</td></tr>
</table>
<p>The “different mix” hypothesis mostly fails. Coordinators’ cancelled share is higher in <b>all four</b> payment methods and in <b>four of five</b> countries. The one exception, Kenya, rests on only 3 cancelled orders, which is too few to read much into. So the lead survives, and it has become a little stronger. But it is still a lead, not a proven cause: the same table could not tell you <i>why</i> coordinators’ orders are cancelled more.</p>`
    },
    {
      id: 'fd-2-5-c2',
      type: 'check',
      title: 'Which of these is a good hypothesis?',
      body: `<p>Remember the three parts: the explanation, what you would expect to see, and what would prove it wrong.</p>`,
      options: [
        'Something is wrong with delivery',
        'Drivers in some zones are overloaded, so complaints should be concentrated in those zones, and if they are spread evenly, I am wrong',
        'Customers are unhappy',
        'Things will probably get better soon'
      ],
      answer: 1,
      why: [
        'Too vague to test. Nearly any result could be made to fit “something is wrong with delivery”.',
        'Yes. It gives an explanation, says what to expect, and says exactly what result would prove it wrong.',
        'This is a symptom (Lesson 2.1), not a hypothesis. It says nothing about why, or how it could be tested.',
        'A hope is not a hypothesis. It has no explanation and no way of being proved wrong.'
      ]
    },
    {
      id: 'fd-2-5-ex2',
      type: 'exercise',
      kind: 'pick',
      title: 'What would prove a theory wrong?',
      body: `<p>Tick <b>every</b> statement that is a correct way to think about testing the three theories from the meeting.</p>`,
      options: [
        'If complaints are spread evenly across all delivery zones, the “overloaded drivers in some zones” theory is in trouble.',
        'If problems are spread evenly across all suppliers and products, the “suppliers cutting corners” theory is in trouble.',
        'If the rise in complaints began before the 48-hour campaign started, the “campaign raised expectations” theory is in trouble.',
        'A theory is proved right as soon as we find one example that fits it.',
        'If a manager is very confident, the theory needs no testing.',
        'A theory that no possible result could contradict is the strongest kind.'
      ],
      correct: [0, 1, 2],
      why: [
        'Yes. This theory predicts a concentration in certain zones. An even spread would count against it.',
        'Yes. “Cutting corners” predicts a pattern tied to particular suppliers or products. No pattern would count against it.',
        'Yes. A cause cannot come after its effect. If the rise started first, the campaign cannot be the explanation.',
        'No. One example that fits proves very little, because almost any theory can find one. You have to ask what the theory forbids, and check that.',
        'No. Confidence is not evidence. Experienced people are often right, which is exactly why their theories are worth testing carefully.',
        'No. A theory nothing could contradict tells you nothing. The strongest theories take a clear risk of being wrong, and survive it.'
      ],
      hints: [
        'For each theory, ask: what pattern does it predict, and what result would contradict it?',
        'Three statements describe results that would count against a theory. The other three are traps about confidence and fitting examples.'
      ],
      solution: `<p>The three correct statements each name a result that would count <i>against</i> a theory: an even spread of complaints, an even spread across suppliers, and a rise that started before the campaign. The false ones: that one fitting example proves a theory, that confidence replaces testing, and that a theory nothing could contradict is strong. A good analyst asks of every theory: <b>what would prove it wrong, and have I looked?</b></p>`
    },
    {
      type: 'explain',
      title: 'Three ways smart people fool themselves',
      body: `<p>Even with a good assumption log and sharp hypotheses, there are three traps that catch careful people. Learn their names, because a trap you can name is a trap you can spot.</p>
<p><b>1. Confirmation bias.</b> You look for, notice and remember the evidence that fits what you already believe, and skip the rest. The Head of Logistics reads through the complaints and notices every delivery-related one, and none of the others. <i>Defence:</i> before looking, write down what would change your mind, and go looking for that evidence on purpose.</p>
<p><b>2. Survivorship bias.</b> You study only what “survived” to be recorded, and forget what dropped out. TradeFlow’s delivery records contain only orders that were dispatched. Study “delivery performance” from them, and the 500 orders cancelled before dispatch are silently missing. The same happens with complaints: only customers who chose to complain appear. <i>Defence:</i> always ask <b>who or what is not in my data</b>, and why.</p>
<p><b>3. The mix effect (Simpson’s paradox).</b> A trend in the combined data can <b>reverse</b> when you split it into groups, because the groups have different mixes. It is rare, but striking. TradeFlow’s records contain no such reversal (we checked), so here is an <b>imagined</b> example, built to show how it works. Two couriers deliver in the city and in rural areas. The numbers show deliveries that arrived on time:</p>
<table class="mini">
<tr><th>Area</th><th>Courier A on time</th><th>Courier B on time</th><th>Better in this area</th></tr>
<tr><td>City</td><td>96% (48 of 50)</td><td>95% (285 of 300)</td><td>A</td></tr>
<tr><td>Rural</td><td>80% (240 of 300)</td><td>72% (36 of 50)</td><td>A</td></tr>
<tr><td><b>Overall</b></td><td><b>82%</b> (288 of 350)</td><td><b>92%</b> (321 of 350)</td><td><b>B</b></td></tr>
</table>
<p>Courier A is better in the city <i>and</i> better in rural areas. Yet overall, Courier B looks far better. How? Courier A handles mostly the hard rural deliveries (300 of its 350), while Courier B handles mostly the easy city ones (300 of its 350). The overall figure compares unlike with unlike. <i>Defence:</i> when you compare groups, ask whether they face the same mix, and split by the thing that might differ.</p>
<table class="mini">
<tr><th>Trap</th><th>What happens</th><th>The defence</th></tr>
<tr><td>Confirmation bias</td><td>You find what you were looking for</td><td>Decide in advance what would change your mind, and look for it</td></tr>
<tr><td>Survivorship bias</td><td>You study only what made it into the data</td><td>Ask what, or who, is missing</td></tr>
<tr><td>Mix effect</td><td>Combined numbers hide opposite trends in the groups</td><td>Compare like with like, and split by what might differ</td></tr>
</table>`
    },
    {
      id: 'fd-2-5-ex3',
      type: 'exercise',
      kind: 'sort',
      title: 'Which trap is it?',
      body: `<p>Each scenario below shows one of the three traps. Decide which: <b>confirmation bias</b>, <b>survivorship bias</b>, or the <b>mix effect</b> (Simpson’s paradox).</p>`,
      buckets: ['Confirmation bias', 'Survivorship bias', 'Mix effect (Simpson’s paradox)'],
      items: [
        { text: 'A manager is convinced suppliers are the problem, and counts only the complaints that mention product quality', bucket: 0, why: 'He is looking only at evidence that supports what he already believes.' },
        { text: 'An analyst studies delivery times using only orders that have a delivery record, ignoring orders cancelled before dispatch', bucket: 1, why: 'The orders that dropped out before dispatch are missing from the data. Only the “survivors” are studied.' },
        { text: 'A company tries to learn why customers leave by interviewing only the customers who stayed', bucket: 1, why: 'The people who left are exactly the ones who are missing, so the answers cannot explain why they left.' },
        { text: 'Courier A looks worse overall, but it mostly serves rural areas, where every courier does worse', bucket: 2, why: 'The overall figure hides a difference in mix. Within each type of area, the comparison may look completely different.' },
        { text: 'After forming a favourite theory, an analyst stops digging as soon as one number agrees with it', bucket: 0, why: 'Stopping when the first supporting evidence appears is a classic form of confirmation bias.' },
        { text: 'A rate rises overall even though it fell in every region, because more orders now come from the region with the highest rate', bucket: 2, why: 'The change in mix between regions pushes the overall rate the opposite way from every region. That is Simpson’s paradox.' }
      ],
      hints: [
        'Ask: is the problem about what the person chooses to look at (confirmation), what is missing from the data (survivorship), or how groups are combined (mix)?',
        'Two scenarios belong to each trap. Look for the words “only”, “ignoring” and “overall”.'
      ],
      solution: `<p><b>Confirmation bias:</b> counting only the quality complaints, and stopping at the first agreeing number.<br><b>Survivorship bias:</b> studying only dispatched orders, and interviewing only the customers who stayed.<br><b>Mix effect:</b> Courier A’s rural mix, and the rate that rose overall while falling in every region.<br>The common thread: each trap lets a convincing but wrong story survive. The defences are all questions: what would change my mind, what is missing, and are these groups comparable?</p>`
    },
    {
      id: 'fd-2-5-ex4',
      type: 'exercise',
      kind: 'pick',
      title: 'Read the courier table correctly',
      body: `<p>Look back at the imagined courier table. Courier A: city 96% on time (48 of 50), rural 80% (240 of 300), overall 82% (288 of 350). Courier B: city 95% (285 of 300), rural 72% (36 of 50), overall 92% (321 of 350). Tick <b>every</b> true statement.</p>`,
      options: [
        'Courier A is better than Courier B in the city and in rural areas.',
        'Courier B is better overall: 92% on time, against 82%.',
        'The overall figures mislead when comparing the couriers, because Courier A handles mostly the harder rural deliveries.',
        'Courier B is the better courier, because its overall number is higher.',
        'The overall number is always the best summary.',
        'The two sets of numbers must contain a calculation error.'
      ],
      correct: [0, 1, 2],
      why: [
        'True. 96% against 95% in the city, and 80% against 72% in rural areas. Courier A comes out ahead in both.',
        'True as a statement about the overall figures: 321 of 350 is about 92%, and 288 of 350 is about 82%. It is the conclusion drawn from it that is the problem.',
        'True. Courier A handles 300 rural deliveries out of 350, and Courier B only 50. The two are being compared across very different mixes.',
        'False. Within every type of area, Courier A does better. The higher overall figure for B comes from handling easier deliveries.',
        'False. The overall number is a useful summary only when the groups face the same mix. When they do not, it can point the wrong way.',
        'False. There is no mistake. Every figure is correct. The surprise comes from the different mix of deliveries.'
      ],
      hints: [
        'Compare the couriers inside each area first, then look at what share of each courier’s deliveries is rural.',
        'Three statements are true: A wins in each area, B wins overall, and the difference in mix explains the gap.'
      ],
      solution: `<p>The three true statements: A beats B in the city and in rural areas, B beats A overall, and the overall figure misleads because the couriers face different mixes (A mostly rural, B mostly city). The lesson: <b>when groups are compared, split by whatever might make them different</b>, and trust the like-for-like comparison.</p>`
    },
    {
      id: 'fd-2-5-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Write your assumption log',
      body: `<p>Here is your Part 4 from the Chapter 2 mini-project. You are about to analyse the imagined complaints problem: <b>complaints are up 35% over the last quarter</b>.</p>
<p>List <b>at least five assumptions</b> you are making. For each one, say whether it is something you could <b>verify with data</b> (and how) or something you would have to <b>take as given</b>. Aim for at least 80 words.</p>`,
      placeholder: '1. I am assuming... (verify: yes, by... / no, taken as given)\n2. ...',
      minWords: 80,
      criteria: [
        'You listed at least five distinct assumptions',
        'Each one is about the analysis itself (the data, definitions, time period or causes), not a general wish',
        'For each, you said whether it can be verified with data',
        'For the verifiable ones, you said how you would check',
        'At least one concerns what the records might miss, or how they were collected'
      ],
      pass: 4,
      hints: [
        'Think about the data (does it cover every channel?), the definitions (what counts as a complaint?), the time period (is it comparable?) and the causes (what am I taking for granted?).',
        'For each assumption, finish the sentence: “I could check this by...” or “I cannot check this because...”'
      ],
      solution: `<p>A model answer:</p>
<p><b>1.</b> The complaints data covers every contact channel, not just the app. <i>Verify:</i> yes, by asking which channels feed the records and comparing counts. <b>2.</b> The route change happened on the date I was told. <i>Verify:</i> yes, by checking the change log with operations. <b>3.</b> Complaint rates are comparable across zones despite different order volumes. <i>Verify:</i> yes, by calculating complaints per 100 orders. <b>4.</b> A complaint means the same thing now as it did before, with no change in how complaints are recorded. <i>Verify:</i> partly, by asking the support team whether the form or process changed. <b>5.</b> Customers who complain are representative of unhappy customers. <i>Verify:</i> no, taken as given, because customers who never complain are invisible in the records.</p>`
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>You hand Amina a one-page note with two lists: <b>verified</b> and <b>assumed</b>, and one line for each theory saying what would prove it wrong. She reads it twice. “This,” she says, “is what I can show the CEO without worrying.” Not because it is certain, but because it is honest about where it is not.</p>
<p>In this lesson you learned to:</p>
<ul>
<li>Keep an assumption log, and separate what you know from what you have assumed</li>
<li>Write a hypothesis with an explanation, an expectation and a way of being proved wrong</li>
<li>Test a lead against likely confusing factors (like country or payment method), and see whether it survives</li>
<li>Spot confirmation bias, survivorship bias and the mix effect, and name a defence for each</li>
</ul>
<p><b>Interview-style questions:</b></p>
<ol>
<li>How do you make sure your analysis is not just confirming what you already believe?</li>
<li>What is an assumption log, and why keep one?</li>
<li>What is Simpson’s paradox, and how do you guard against it?</li>
<li>A senior stakeholder has a strong theory before you have seen any data. How do you handle it?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> Before I look, I write down what result would change my mind, and then I look for that evidence on purpose. I also test my leading explanation against other splits of the data, such as by region or product, to see whether it survives. And I ask what is missing from my data, not only what is in it.</p>
<p><b>2.</b> It is a written list of everything I am treating as true without having verified it, with a note on whether each can be checked and how. It forces me to notice my assumptions, lets me test the checkable ones, and protects me when a finding is challenged, because I can say what I verified and what I assumed.</p>
<p><b>3.</b> It is when a trend in combined data reverses once the data is split into groups, because the groups have different mixes. For example, one courier can look worse overall but better in every area, if it handles mostly the hard deliveries. I guard against it by comparing like with like, and splitting by whatever might make the groups different before drawing conclusions.</p>
<p><b>4.</b> I treat their theory as a hypothesis worth testing, not as a finding or as an attack. I ask what pattern it predicts and what would prove it wrong, then check, and report honestly what I find. Respecting a theory by testing it carefully is more useful to them than agreeing without checking.</p>
</details>
<p><b>Coming next, Lesson 2.6: Is this worth your time? And the capstone.</b> Not every request that lands on your desk deserves the same effort. You will learn four questions that tell you which problems to work on, use the six-point checklist that experienced analysts run before every analysis, and finish Module 2 with the capstone: a problem-framing document that pulls together everything from this module.</p>`
    }
  ]
});
