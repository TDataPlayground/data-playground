LESSONS.push({
  id: 'fd-2-1',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '2.1 Symptom or root cause? Learning to ask why',
  intro: `It is Wednesday afternoon of your second week at TradeFlow, and the weekly operations review has just started. Around the table sit the Head of Logistics, the Marketing Manager, the Finance Lead, and your manager Amina. The CEO, Mr. Okafor, opens with one sentence: <i>“Customer complaints are up 35% this quarter, and cancelled orders keep rising. I need to know why, and I need to know what we are doing about it before Friday.”</i> The room goes quiet for a moment. Then everyone starts talking at once. Everyone has a theory. Everyone is confident. And not one person in the room has looked at the data yet. Mr. Okafor turns to Amina, and Amina turns to you: <i>“Can you figure out what is really going on?”</i> This is the moment where the analyst mindset either shows up or it does not. And the first thing a good analyst does is not open a spreadsheet. It is to slow down and think.`,
  steps: [
    {
      type: 'explain',
      title: 'Three confident theories, and no data',
      body: `<p>Listen to what each person at the table says.</p>
<ul>
<li>The <b>Head of Logistics</b>: <i>“It is a delivery problem. Drivers are being overloaded in some zones.”</i></li>
<li>The <b>Marketing Manager</b>: <i>“It is product quality. Some suppliers have been cutting corners.”</i></li>
<li>The <b>Finance Lead</b>: <i>“Customers expect more now. We ran a ‘guaranteed 48-hour delivery’ campaign last month that operations could not always keep.”</i></li>
</ul>
<p>Each of them may be right. Each of them may be wrong. But notice what they have in common: each one jumped from a <b>symptom</b> (complaints are up) straight to an <b>answer</b>, without checking anything.</p>
<div class="callout tip"><b>A note on the data.</b> Remember from Lesson 1.5 that none of TradeFlow’s eight record books holds complaints. So for the rest of this lesson, you work on the part of the symptom that the records <i>can</i> show: <b>cancelled orders</b>. Where an example uses numbers that are not in the records, it is marked as <b>imagined</b>.</div>
<p>This lesson gives you the habit that a good analyst uses in that room: separate what is <i>changing</i> from <i>why it is changing</i>, and be honest about which answers you know and which you are guessing.</p>`
    },
    {
      type: 'explain',
      title: 'A symptom tells you something is wrong. A real problem tells you why.',
      body: `<p>Think about a headache. The pain is real, and you want it to stop. But the headache is not the problem. It is a <b>signal</b> that something else is going on. Maybe you are dehydrated. Maybe you have stared at a screen for six hours. Maybe your blood pressure is high. If you take a painkiller every time without finding the cause, you are treating the symptom, not the problem.</p>
<p>Business analysis works the same way. When someone brings you a problem, what they describe is almost never the real problem. It is the symptom.</p>
<div class="callout analogy"><b>A symptom describes <i>what is changing</i>. A real problem explains <i>why</i> it is changing.</b></div>
<p>Here are five symptoms, each paired with a <b>possible</b> real problem behind it (these examples are imagined, to show the difference):</p>
<table class="mini">
<tr><th>Symptom (what is changing)</th><th>Possible real problem (why)</th></tr>
<tr><td>Revenue dropped in March</td><td>The top-selling product went out of stock in two countries</td></tr>
<tr><td>Customer retention is falling</td><td>Customers who buy once receive no follow-up message</td></tr>
<tr><td>Daily app users have declined</td><td>A competitor launched a similar product at a lower price</td></tr>
<tr><td>Profit margins are shrinking</td><td>Logistics costs rose 22% but prices were not adjusted</td></tr>
<tr><td>Complaints are up 35%</td><td>Delivery times increased after a route restructuring</td></tr>
</table>
<p>Why does it matter? Because if you analyse the symptom without finding the real problem, you will find answers, but they will be answers to the wrong question.</p>`
    },
    {
      id: 'fd-2-1-c1',
      type: 'check',
      title: 'A TradeFlow manager tells you: “Our app engagement is down.” What is this statement best described as?',
      body: `<p>Does it say what is changing, or why?</p>`,
      options: [
        'A real problem',
        'A clear analytical question',
        'A symptom',
        'A success metric'
      ],
      answer: 2,
      why: [
        'A real problem would explain why engagement is down. This statement only says that it is down.',
        'A clear question would name a measure, a split and a comparison. “Engagement is down” is an observation, not a question.',
        'Yes. It tells you something is changing, but not why. It is the starting point of the investigation, not the end.',
        'A success metric would say what number will show you have found something meaningful. This is a description of a problem, not a measure of success.'
      ]
    },
    {
      type: 'explain',
      title: 'The why-chain, and the one rule that keeps it honest',
      body: `<p>The way to move from a symptom to a real problem is to ask one simple question, over and over:</p>
<div class="callout analogy"><b>Why?</b></div>
<p>Each answer becomes the next question, and each step should get <b>more specific</b>. It is sometimes called the “five whys”, though five is not a magic number. Stop when you reach something that someone can act on, and that you can check.</p>
<p>Now here is the rule that separates careful analysts from confident ones:</p>
<div class="callout watch"><b>A chain is only as strong as its evidence.</b> Every answer in a why-chain is either something you <b>know</b> (you checked it in the data) or something you <b>guess</b> (a hypothesis that still has to be tested). The chain ends where the evidence ends. Beyond that point, you are not reporting findings. You are listing hypotheses.</div>
<p>Let us do it with TradeFlow’s real records. The symptom is the rise in cancelled orders. Here is how far the data can take you:</p>
<table class="mini">
<tr><th>Question</th><th>Answer from the records</th><th>Status</th></tr>
<tr><td><b>The symptom:</b> are cancellations really up?</td><td>6.5% of orders in January to June 2026, against 4.2% to 5.8% in the same months of earlier years</td><td>Known</td></tr>
<tr><td><b>Why 1:</b> where is the rise?</td><td>In orders handled by Delivery Coordinators: 10.0%, against 4.9% before. No other role rose by more than about two points.</td><td>Known</td></tr>
<tr><td><b>Why 2:</b> is it one person?</td><td>No. 22 of the 40 coordinators had at least one cancelled order in 2026, and the most any one had was 3.</td><td>Known</td></tr>
<tr><td><b>Why 3:</b> is it one short spike?</td><td>No. Cancelled coordinator orders in January to June 2026 were 4, 3, 6, 5, 6 and 4. Steady, month after month.</td><td>Known</td></tr>
<tr><td><b>Why 4:</b> did coordinators simply get more orders?</td><td>No. They handled about 21% of orders before and about 20% in 2026.</td><td>Known</td></tr>
<tr><td><b>Why 5:</b> what changed in how coordinators handle orders in 2026?</td><td><b>The records cannot say.</b> A new process? A heavier workload? A different target? Each is plausible. None is verified.</td><td>Guess</td></tr>
</table>
<p>The data took you four steps down, and then it stopped. The fifth “why” needs a <b>conversation</b>, not a query. That is not a failure. It is the most useful thing you can tell Amina: <i>here is exactly where the evidence ends, and here is whom to ask next</i>.</p>`
    },
    {
      id: 'fd-2-1-c2',
      type: 'check',
      title: 'In the chain above, why can the analyst not write “Delivery Coordinators were overloaded” in the report?',
      body: `<p>Look at the status of Why 5.</p>`,
      options: [
        'Because overload is a guess: nothing in the records shows workload, so it is a hypothesis to test',
        'Because overload never causes cancellations',
        'Because analysts are not allowed to mention workload',
        'Because the chain already has too many steps'
      ],
      answer: 0,
      why: [
        'Yes. The records show where cancellations are, not what the coordinators were experiencing. Overload may be right, but writing it as a finding would present a guess as a fact.',
        'Overload could well cause cancellations. The problem is not that the idea is wrong, but that nothing in the records has checked it.',
        'There is no such rule. Analysts can and should raise hypotheses, as long as they are labelled as hypotheses.',
        'There is no fixed number of steps. A chain should go as deep as the evidence allows, and no deeper.'
      ]
    },
    {
      id: 'fd-2-1-ex1',
      type: 'exercise',
      kind: 'sort',
      title: 'Symptom or possible real problem?',
      body: `<p>Each statement below is either a <b>symptom</b> (what is changing) or a <b>possible real problem</b> (why it is changing). Choose a group for every item.</p>`,
      buckets: ['A symptom: what is changing', 'A possible real problem: why it is changing'],
      items: [
        { text: 'Revenue dropped in March', bucket: 0, why: 'It says that something changed, but not why. That makes it a symptom.' },
        { text: 'The top-selling product went out of stock in two countries at once', bucket: 1, why: 'It explains a cause that could produce a revenue drop. It is something you could check and fix.' },
        { text: 'Customer retention is falling', bucket: 0, why: 'A change in a number. It tells you where to look, not what is wrong.' },
        { text: 'Customers who buy once receive no follow-up message', bucket: 1, why: 'It describes a gap in how the company works, which could explain falling retention.' },
        { text: 'Daily app users have declined', bucket: 0, why: 'An observation of what is changing. The reason is not stated.' },
        { text: 'A competitor launched a similar product at a lower price', bucket: 1, why: 'An outside change that could explain why users left.' },
        { text: 'Profit margins are shrinking', bucket: 0, why: 'A change in a number. It is a signal that something is wrong, not the cause.' },
        { text: 'Logistics costs rose 22%, but prices were not adjusted', bucket: 1, why: 'It names a specific cause, and one that someone could act on.' }
      ],
      hints: [
        'Ask of each statement: does it only say that a number is changing, or does it explain why?',
        'Four statements describe a number going up or down. The other four describe something that happened, or failed to happen, behind the numbers.'
      ],
      solution: `<p><b>Symptoms:</b> revenue dropped, retention is falling, app users have declined, profit margins are shrinking.<br><b>Possible real problems:</b> the stock-out of the top seller, no follow-up message for one-time buyers, the competitor’s cheaper product, and the logistics cost rise with no price adjustment.<br>A quick test: if you can ask “why?” and the statement has no answer, it is a symptom.</p>`
    },
    {
      id: 'fd-2-1-ex2',
      type: 'exercise',
      kind: 'order',
      title: 'Build a why-chain in the right order',
      body: `<p>Here is an <b>imagined</b> chain for the complaints problem (these numbers are not in TradeFlow’s records). The steps are jumbled. Use the arrows to put them in the order they would be asked, from the broad symptom down to the specific cause.</p>`,
      steps: [
        'Complaints are up 35%',
        'Which type of complaint is most common? Delivery complaints',
        'Which delivery zone produces most of them? The South-West',
        'What changed in the South-West recently? A route restructuring three weeks ago',
        'What exactly changed? The number of stops per driver rose sharply, and nobody was tracking it'
      ],
      why: [
        'The starting point: a symptom, a number that is changing.',
        'First narrowing: of all complaints, which kind? This tells you which part of the business to look at.',
        'Second narrowing: where is it happening? A problem in one zone is a different problem from one everywhere.',
        'Third narrowing: what changed there? Now you are looking for a cause, not just a location.',
        'The mechanism: a specific, measurable thing that somebody can fix, and a gap that somebody can close.'
      ],
      hints: [
        'Each step should be more specific than the one before. Start with the broadest statement.',
        'The order goes: the symptom, then the type, then the place, then what changed, then exactly what changed.'
      ],
      solution: `<p>The order is: <b>symptom</b> (complaints are up), <b>type</b> (delivery), <b>place</b> (the South-West), <b>what changed</b> (a route restructuring), <b>mechanism</b> (stops per driver). Notice the pattern: each answer narrows the problem, from <i>what</i> to <i>which kind</i> to <i>where</i> to <i>what changed</i> to <i>exactly how</i>. In a real analysis, each of those steps would also be checked against the data and marked as known or guessed.</p>`
    },
    {
      id: 'fd-2-1-ex3',
      type: 'exercise',
      kind: 'pick',
      title: 'How should the analyst treat the three theories?',
      body: `<p>Back in the meeting, the Head of Logistics, the Marketing Manager and the Finance Lead each have a confident theory. Tick <b>every</b> statement that describes how a good analyst should treat them.</p>`,
      options: [
        'Each theory should be treated as a hypothesis to test, not as a finding.',
        'Because the Head of Logistics has the most experience, his theory should be accepted first.',
        'More than one theory can be partly true at the same time.',
        'The analyst’s first job is to decide which person is right.',
        'Each theory predicts something different in the data, so the data can help sort them out.',
        'It is rude to question a manager’s theory, so the analyst should avoid testing it.'
      ],
      correct: [0, 2, 4],
      why: [
        'Yes. A theory is a starting point, however confident the person is. It becomes a finding only after it survives a check against the evidence.',
        'Experience is valuable, but it does not replace evidence. Accepting a theory because of who said it is how analysts end up solving the wrong problem.',
        'Yes. Causes often combine. Delivery problems and a promise that was too bold can both contribute at once.',
        'The goal is not to pick a winner. The goal is to find out what is actually happening, and every theory may contribute a piece.',
        'Yes. If suppliers cut corners, you would expect trouble with certain products. If drivers are overloaded, trouble in certain zones. If the campaign raised expectations, a change right after it began. Each theory leaves a different fingerprint.',
        'Testing a theory is not an attack on the person. It is how a team finds out which ideas are right, and a good manager welcomes it.'
      ],
      hints: [
        'Think about the difference between an opinion and a finding. What turns one into the other?',
        'Three statements are true. They are about treating theories as hypotheses, allowing for more than one cause, and noticing that each theory predicts something different.'
      ],
      solution: `<p>The three true statements: treat each theory as a <b>hypothesis</b>, allow for <b>more than one cause</b>, and use the fact that each theory predicts a <b>different pattern</b> in the data. A theory you cannot test is just an opinion with confidence. A theory that tells you what to look for is the start of an analysis.</p>`
    },
    {
      id: 'fd-2-1-ex4',
      type: 'exercise',
      kind: 'rubric',
      title: 'Go three whys deep on three symptoms',
      body: `<p>Practise the habit. For each symptom below, ask “why?” at least <b>three times in a chain</b>, each answer becoming the next question. These are <b>imagined</b> TradeFlow situations, so you will be reasoning about possibilities.</p>
<ul>
<li><b>Symptom 1:</b> TradeFlow’s Electronics category had its lowest sales month of the year in February.</li>
<li><b>Symptom 2:</b> A TradeFlow warehouse in Accra, Ghana has the highest staff turnover across all five countries.</li>
<li><b>Symptom 3:</b> TradeFlow’s average order value has dropped by 18% over the past six months.</li>
</ul>
<p>Where you could only guess, say so, and say what evidence would confirm it. Aim for at least 90 words in total.</p>`,
      placeholder: 'Symptom 1: Why? ... Why? ... Why? ...\nSymptom 2: ...\nSymptom 3: ...',
      minWords: 90,
      criteria: [
        'Each chain has at least three “why” steps, each answering the one before',
        'Each step gets more specific rather than repeating or widening the previous one',
        'You noticed where you would need evidence to verify an answer, and said what it would be',
        'You marked at least some answers honestly as guesses to be tested',
        'Each chain ends somewhere someone could act, not at a vague statement like “bad management”'
      ],
      pass: 4,
      hints: [
        'For each symptom, begin by asking what exactly changed (which products, which people, which orders), then why that changed.',
        'After each answer, ask yourself: do I know this, or am I guessing? If you are guessing, write what you would check.'
      ],
      solution: `<p>A model answer for one symptom (yours should cover all three):</p>
<p><b>Symptom 1: Electronics had its lowest month in February.</b> <i>Why?</i> Fewer units were sold in some countries (to check: units by country and month). <i>Why?</i> Perhaps the two best-selling products ran out of stock there (to check: stock records for February). <i>Why?</i> Perhaps the reorder was placed late, because the forecast ignored the promotion that usually boosts January sales (a guess, to confirm with the buying team). The chain ends at something that can be acted on: reordering rules and forecasts.</p>
<p>For <b>Symptom 2</b>, a good chain moves from “who leaves, and when” to “what changed for those staff”, and ends at a specific cause such as shift patterns or pay. For <b>Symptom 3</b>, it moves from “are customers buying smaller baskets, cheaper products, or both?” to what changed in the product mix or discounts. In each case, notice which steps are known and which are hypotheses.</p>`
    },
    {
      id: 'fd-2-1-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Find the real problem in your own world',
      body: `<p>Think about an organisation you know personally: a school, a clinic, a small business, a church or mosque, a sports team, a workplace.</p>
<p>Identify <b>one real symptom</b> it is experiencing right now. Then ask “why?” at least <b>three times</b> in a chain, marking what you know and what you are guessing. Finally, write the <b>clear analytical question</b> that should be investigated. Aim for at least 70 words.</p>`,
      placeholder: 'The organisation is... The symptom is... Why? ... Why? ... Why? ... The question to investigate is...',
      minWords: 70,
      criteria: [
        'You described a real symptom, a change you could see or measure, not an opinion',
        'You asked “why?” at least three times, each step more specific than the last',
        'You separated what you know from what you are guessing',
        'Your final question names something that could be measured',
        'It is about a real place you know, not an invented textbook one'
      ],
      pass: 4,
      hints: [
        'Pick something where you have noticed a change: fewer customers, more absences, longer queues, more repairs.',
        'To write the final question, name a measure, how you would break it down, and what you would compare it with.'
      ],
      solution: `<p>A model answer, for a school:</p>
<p>“The symptom: attendance at my school is lowest on Fridays. <i>Why?</i> Many pupils leave early or do not come (known from the register). <i>Why?</i> Perhaps because Friday afternoons are mostly sports and assembly, so pupils feel lessons do not matter (a guess). <i>Why?</i> Perhaps because the timetable puts the practical classes there, and parents allow absences (a guess to check by asking). The question to investigate: what share of pupils are absent on each weekday, broken down by class and by term, compared with the rest of the week?”</p>
<p>It names a real symptom, goes three whys deep, is honest about what is a guess, and ends with a measurable question.</p>`
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>Back in the meeting, you do not announce an answer. You say: <i>“Each of these theories points to a different pattern in the data. Give me until Friday to check which patterns are really there, and I will tell you what I can confirm and where the evidence ends.”</i> Mr. Okafor nods. That is exactly what he needed to hear.</p>
<p>In this lesson you learned to:</p>
<ul>
<li>Tell a symptom (what is changing) from a real problem (why it is changing)</li>
<li>Build a why-chain where each answer is more specific than the last</li>
<li>Label every answer as <b>known</b> or <b>guessed</b>, and stop where the evidence stops</li>
<li>Treat confident theories as hypotheses, and notice that each one predicts something different in the data</li>
</ul>
<p><b>Interview-style questions:</b></p>
<ol>
<li>Tell me about a time you identified the real problem behind the stated problem.</li>
<li>A senior manager gives you a confident explanation for a problem before you have looked at any data. What do you do?</li>
<li>How do you know when to stop asking “why?”</li>
<li>What is the difference between a finding and a hypothesis?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> A good answer has four beats: what I was asked, what felt off about it, the question I asked instead, and what I found. For example, from a practice case: “The stated problem was that cancellations were up. I asked where, and found the rise concentrated in one group of orders. I checked that it was not one person or one short spike, and that the order mix had not changed. Then I told the manager that the records could not explain why, so I recommended a conversation with the team instead of guessing.” In a real interview, use your own real example.</p>
<p><b>2.</b> I take the explanation seriously, and I treat it as a hypothesis. I ask what it would predict in the data, check whether that pattern is there, and report honestly what I found. I do not accept or reject it because of who said it.</p>
<p><b>3.</b> I stop when I reach something that someone can act on and that I can verify. If the next answer would be a guess, I stop and label it as a hypothesis, and say what evidence or conversation would test it.</p>
<p><b>4.</b> A finding is something I have checked against the evidence. A hypothesis is a plausible explanation that still has to be tested. Mixing them up is one of the most common ways analysis goes wrong.</p>
</details>
<p><b>Coming next, Lesson 2.2: From a vague request to a clear question.</b> The people around that table did not give you clear questions. They gave you feelings: “something feels off with Kenya”, “can you look into delivery?”, “we need more customer insights”. How do you turn a hunch into a question that data can answer, and how do you check you understood before you spend three days on it?</p>`
    }
  ]
});
