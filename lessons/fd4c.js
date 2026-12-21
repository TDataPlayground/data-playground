LESSONS.push({
  id: 'fd-4-3',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '4.3 Analyse and interpret: from numbers to meaning',
  intro: `It is Wednesday of your sixth week at TradeFlow. The questions are confirmed, the data is mapped, and the preparation list is done. Amina smiles. <i>“Now the part everyone imagines when they hear the word analyst.”</i> (The scene is <b>imagined</b>, but every number in this lesson comes from TradeFlow’s real records.) You are about to run the numbers behind the board report. But notice what had to happen first: three stages of careful work before a single total was calculated. That is what makes the numbers trustworthy. And once the numbers exist, a second job begins that many analysts never finish: working out what they <b>mean</b>. A finding tells you <i>what</i>. An interpretation tells you <i>what it means, why it might be happening, and what it implies for a decision</i>. This lesson covers both.`,
  steps: [
    {
      type: 'explain',
      title: 'Stage 4: five kinds of analysis',
      body: `<p>Analysis is not one activity. It is a small toolbox, and each tool answers a different kind of question. Here are the five you will use most.</p>
<table class="mini">
<tr><th>Kind</th><th>The question it answers</th><th>A TradeFlow example</th></tr>
<tr><td><b>Descriptive</b></td><td>What happened?</td><td>Total payments, or total orders</td></tr>
<tr><td><b>Comparative</b></td><td>How does this compare with that?</td><td>The last 12 months against the 12 before, by country</td></tr>
<tr><td><b>Trend</b></td><td>Which way is it moving over time?</td><td>Orders per month across 42 months</td></tr>
<tr><td><b>Segmentation</b></td><td>How does it break down by group?</td><td>Order line value by product category</td></tr>
<tr><td><b>Rate or ratio</b></td><td>What proportion, or how efficient?</td><td>The share of customers who ordered a second time within 60 days</td></tr>
</table>
<div class="callout analogy"><b>The big idea:</b> analysis is not about finding something impressive. It is about finding something <b>true</b>. Sometimes the data will say something uncomfortable: a strategy is not working, a market is shrinking, the numbers do not match the CEO’s optimism. Your job is to report what is true, not what people hope to hear. The moment you start shaping findings to fit expectations, you have stopped being an analyst.</div>
<p>Analysis also has a second habit: <b>follow the data</b>. The best findings are often ones nobody asked for. You calculate what the questions need, and you stay alert for what looks surprising.</p>`
    },
    {
      id: 'fd-4-3-ex1',
      type: 'exercise',
      kind: 'sort',
      title: 'Which kind of analysis is it?',
      body: `<p>Sort each task under the <b>main</b> kind of analysis it is. Every task uses TradeFlow’s real records.</p>`,
      buckets: ['Descriptive', 'Comparative', 'Trend', 'Segmentation', 'Rate or ratio'],
      items: [
        { text: 'The total number of orders in the records', bucket: 0, why: 'A single count that says what happened. Descriptive.' },
        { text: 'The total of all payment amounts in the records', bucket: 0, why: 'One total, no comparison. Descriptive.' },
        { text: 'Revenue by country, July 2025 to June 2026 against the 12 months before', bucket: 1, why: 'Two periods side by side. Comparative.' },
        { text: 'Kenya’s revenue from January to June 2026 against January to June 2025', bucket: 1, why: 'Two periods compared. Comparative.' },
        { text: 'Monthly gross payments in Kenya across the last 12 months', bucket: 2, why: 'One measure followed through time. Trend.' },
        { text: 'The number of orders placed in each month from January 2023 to June 2026', bucket: 2, why: 'A series over time. Trend.' },
        { text: 'Order line value for each of the five product categories', bucket: 3, why: 'The total broken down by group. Segmentation.' },
        { text: 'The number of customers in each of the five countries', bucket: 3, why: 'A count split by group. Segmentation.' },
        { text: 'The share of customers who placed a second order within 60 days of their first', bucket: 4, why: 'A proportion with a defined window. Rate.' },
        { text: 'Cancelled orders as a share of all orders', bucket: 4, why: 'One count divided by another. Rate.' }
      ],
      hints: [
        'Ask what the task does: give one total, set two things side by side, follow time, split into groups, or divide one count by another?',
        'Each kind has exactly two tasks. Look for the words “against” (comparative), “each month” (trend), “for each” or “in each” (segmentation), and “share of” (rate).'
      ],
      solution: `<p><b>Descriptive:</b> the total orders and the total payments.<br><b>Comparative:</b> revenue by country across the two 12-month periods, and Kenya’s half-year against half-year.<br><b>Trend:</b> Kenya’s monthly payments, and orders per month over 42 months.<br><b>Segmentation:</b> line value by category, and customers by country.<br><b>Rate or ratio:</b> the 60-day second-order share, and Cancelled as a share of orders.</p>`
    },
    {
      id: 'fd-4-3-ex2',
      type: 'exercise',
      kind: 'rubric',
      title: 'Checkpoint: plan the analysis before you run it',
      body: `<p>Before you see any results, plan Stage 4 for <b>two</b> of the five board questions from Lesson 4.1: revenue by country, category growth, delivery results, new customers and second orders, or growth momentum. For each of the two, write <b>what calculation or comparison you would make</b>, <b>what result would count as meaningful</b>, and <b>one unexpected finding you would stay alert for</b>. Aim for at least 90 words.</p>`,
      placeholder: 'Question A: I would calculate ... A meaningful result would be ... I would stay alert for ... Question B: ...',
      minWords: 90,
      criteria: [
        'You chose two different questions and addressed both',
        'For each, you named a specific calculation or comparison, with the measure, the periods and the groups',
        'For each, you said what size or kind of result would be meaningful, rather than just “any difference”',
        'For each, you named a specific unexpected finding to watch for, such as one country moving against the others',
        'Your plan matches the kinds of analysis in the table, such as comparative, trend or rate'
      ],
      pass: 4,
      hints: [
        'Take a question like “revenue by country”. The calculation is the total per country for two periods. The result is the percentage change. The surprise could be one country moving the opposite way.',
        'A meaningful result is one big enough to matter for the board. A change of a fraction of a percent may be noise, and a large change deserves a closer look.'
      ],
      solution: `<p>A model answer:</p>
<p><b>Revenue by country.</b> I would add up gross payment amounts for each country (using the customer’s country) in July 2025 to June 2026 and in the 12 months before, and work out the percentage change. A meaningful result would be a change of several percent that holds in more than one comparison, since single months jump around. I would stay alert for one country moving opposite to the others, or the total hiding a big rise in one country and a big fall in another.</p>
<p><b>Delivery results.</b> I would work out, for each country, the share of deliveries dispatched in the last six months that were Delivered, Delayed or Failed, and compare it with the six months before. A meaningful result would be a rise of several percentage points that is not just a handful of parcels. I would stay alert for statuses that look stale, such as old deliveries still In Transit, and for a country whose delays rise while its revenue rises.</p>`
    },
    {
      type: 'explain',
      title: 'Running the numbers',
      body: `<p>Now the board report’s numbers. First, the <b>definition</b>, because Lesson 3.3 taught you never to show a number without one. Revenue below is <b>gross payments</b> (every payment, whatever the order status), attributed to each customer’s country. Periods: the last 12 months is July 2025 to June 2026, and the prior 12 months is July 2024 to June 2025.</p>
<table class="mini">
<tr><th>Country</th><th>Last 12 months</th><th>Prior 12 months</th><th>Change</th></tr>
<tr><td>Rwanda</td><td>102.43M</td><td>99.75M</td><td>+2.7%</td></tr>
<tr><td>Ghana</td><td>92.20M</td><td>91.02M</td><td>+1.3%</td></tr>
<tr><td>Kenya</td><td>88.03M</td><td>84.36M</td><td>+4.3%</td></tr>
<tr><td>Nigeria</td><td>84.96M</td><td>92.61M</td><td>-8.3%</td></tr>
<tr><td>South Africa</td><td>82.38M</td><td>84.83M</td><td>-2.9%</td></tr>
<tr><td><b>All five</b></td><td><b>450.00M</b></td><td><b>452.57M</b></td><td><b>-0.6%</b></td></tr>
</table>
<p>The business is flat overall, but that flat total hides movement: Kenya up, Nigeria down. A second comparison, January to June 2026 against January to June 2025, shows recent momentum: <b>Kenya +12.3%</b>, Rwanda +2.5%, Ghana -6.8%, South Africa -8.9%, <b>Nigeria -16.2%</b>. Kenya’s orders also rose, from 260 to 281 (+8.1%) in that comparison.</p>
<p>Now deliveries. These are shares of deliveries <b>dispatched</b> in each period (January to June 2026 against July to December 2025), with the number of deliveries in brackets.</p>
<table class="mini">
<tr><th>Country</th><th>Delayed, recent</th><th>Delayed, before</th><th>Failed, recent</th><th>Failed, before</th></tr>
<tr><td>Kenya</td><td>9.7% (267)</td><td>5.9% (253)</td><td>2.2%</td><td>2.8%</td></tr>
<tr><td>Rwanda</td><td>7.4% (297)</td><td>5.3% (304)</td><td>3.0%</td><td>3.6%</td></tr>
<tr><td>Ghana</td><td>7.0% (257)</td><td>6.0% (285)</td><td>3.5%</td><td>2.5%</td></tr>
<tr><td>Nigeria</td><td>6.5% (245)</td><td>5.4% (277)</td><td>2.9%</td><td>3.2%</td></tr>
<tr><td>South Africa</td><td>6.0% (252)</td><td>4.7% (234)</td><td>1.6%</td><td>3.4%</td></tr>
</table>
<p>Delays rose in every country, and rose most in Kenya: 26 of 267 deliveries Delayed, against 15 of 253 before. And by category, order line value over the same two 12-month periods: Electronics 170.66M against 178.53M (<b>-4.4%</b>), Home &amp; Kitchen 102.05M against 98.66M (+3.4%), Fashion 97.47M against 93.96M (+3.7%), Beauty &amp; Health 48.67M against 49.81M (-2.3%), Books &amp; Stationery 31.16M against 31.60M (-1.4%).</p>
<p>Nobody asked you to look for it, but a pattern has appeared: <b>Kenya is growing faster than any other market, and its delays are rising fastest.</b> That is exactly what “follow the data” means.</p>`
    },
    {
      id: 'fd-4-3-c1',
      type: 'check',
      title: 'Using the revenue table, which country had the strongest revenue growth over the last 12 months compared with the 12 before?',
      body: `<p>Be careful: the largest country and the fastest-growing country are not the same question.</p>`,
      options: [
        'Rwanda, because it has the highest revenue',
        'Kenya, with growth of 4.3%',
        'Ghana, because its revenue is steady',
        'South Africa, because it is the smallest'
      ],
      answer: 1,
      why: [
        'Rwanda is the biggest by value (102.43M), but it grew 2.7%. Size and growth are different questions.',
        'Yes. Kenya grew 4.3%, the highest growth rate. Over January to June 2026 its growth was even larger, 12.3%.',
        'Ghana grew only 1.3%. “Steady” describes it, but it is not the strongest growth.',
        'South Africa’s revenue fell 2.9%. Being the smallest has nothing to do with growth, and it is shrinking.'
      ]
    },
    {
      id: 'fd-4-3-ex3',
      type: 'exercise',
      kind: 'pick',
      title: 'What do the results actually support?',
      body: `<p>Tick <b>every</b> statement that the results above support.</p>`,
      options: [
        'Total gross payments fell slightly, by about 0.6%, between the two 12-month periods',
        'Kenya had the strongest revenue growth of the five countries over the last 12 months',
        'Rwanda grew fastest, because it has the largest revenue',
        'Nigeria had the largest revenue fall, both over the last 12 months and over January to June',
        'Every country’s revenue grew over the last 12 months',
        'The data proves that a new courier partner caused the extra delays in Kenya'
      ],
      correct: [0, 1, 3],
      why: [
        'Supported. 450.00M against 452.57M is a fall of about 0.6%.',
        'Supported. Kenya’s 4.3% is the highest of the five, and its recent half-year growth was 12.3%.',
        'Not supported. Rwanda is the largest, but it grew 2.7%, less than Kenya. Size is not growth.',
        'Supported. Nigeria fell 8.3% over 12 months, and 16.2% in the half-year comparison, more than any other country in both.',
        'Not supported. Nigeria (-8.3%) and South Africa (-2.9%) both fell.',
        'Not supported. TradeFlow’s records hold no courier information at all, so the data cannot say what caused the delays. Any cause would be a hypothesis to test, not a finding.'
      ],
      hints: [
        'Check each statement against the numbers. Watch for confusing size with growth, and for claims about causes that the records cannot show.',
        'Three statements are supported. The three that are not either mix up size and growth, ignore the falls, or claim a cause that no data can prove.'
      ],
      solution: `<p>Supported: total gross payments fell about 0.6%; Kenya grew fastest (+4.3%); and Nigeria fell most in both comparisons (-8.3% and -16.2%). Not supported: Rwanda growing fastest just because it is biggest, every country growing, and any claim about a courier, since the data holds no courier information.</p>`
    },
    {
      type: 'explain',
      title: 'Stage 5: a finding is not yet a meaning',
      body: `<p>Here is a <b>finding</b>: <i>Kenya’s Delayed share rose from 5.9% to 9.7% of deliveries.</i> It is accurate and clear. But what would you do with it? A finding says <b>what</b>. An <b>interpretation</b> adds what it means, why it might be happening, how sure you are, and what it implies for a decision.</p>
<p>Here is an interpretation of the same facts: <i>“Kenya is TradeFlow’s fastest-growing market (revenue up 12.3% in the latest half-year), and its Delayed share has risen from 5.9% to 9.7%, about 26 parcels against 15. That <b>suggests</b> growth may be outpacing delivery capacity in Kenya. The numbers are small, and the records hold no courier or capacity information, so this is a hypothesis to test with the logistics team, not a conclusion.”</i></p>
<p>Notice the words. “Suggests”, “may”, “hypothesis”. They are not weakness. They are <b>honesty about how solid the foundation is</b>. A careful analyst chooses among three levels: <b>“the data shows X”</b> (it is a fact), <b>“the data suggests X”</b> (it points that way but other explanations exist), and <b>“I believe X may be true but would need more data”</b> (a hunch worth testing).</p>
<p>Interpretation needs three things working together: <b>accurate numbers</b>, <b>knowledge of the business</b> (which you get by asking people, such as Amina), and <b>judgment</b> about what is signal and what is noise. That last one matters. Kenya’s monthly gross payments in the last 12 months bounced around: 10.60M in January 2026 and just 4.33M in February. One month proves nothing. Compare periods, not months.</p>
<div class="callout watch"><b>Beware the number with two answers.</b> “How many new customers did TradeFlow win in the last 12 months?” has two honest answers. By <b>signup date</b>: 571 customers. By <b>first order</b>: only 41, because 1,616 of the 1,982 customers who ordered have a first order dated before their signup (that is the 5,037-orders problem from Module 3, seen from another side). Neither number is wrong. They answer different questions. The honest report states both, says which was used, and asks the system’s owners what signup date really records.</div>
<p>And a number with <b>no benchmark</b> cannot be called good or bad. 398 of TradeFlow’s 1,982 customers (20.1%) placed a second order within 60 days of their first. Is that low? In this business, the typical gap between a customer’s first and second order is <b>169 days</b>, and 97.1% of customers do order a second time eventually. So a 60-day window may simply be the wrong yardstick for TradeFlow. (A benchmark such as “the industry averages 42%” would be <b>imagined</b> here, and it would be unwise to lean on it without knowing how that figure was defined.)</p>`
    },
    {
      id: 'fd-4-3-c2',
      type: 'check',
      title: 'An analyst reports: “Kenya’s Delayed share rose from 5.9% to 9.7%.” Nothing else is said. What is missing?',
      body: `<p>Think about what the reader of this sentence still does not know.</p>`,
      options: [
        'The exact data source used',
        'A chart of the trend',
        'An interpretation: what it means, how sure we are, and what decision it implies',
        'A comparison with the average across all countries'
      ],
      answer: 2,
      why: [
        'The source can be given in a footnote. The bigger gap is that the reader cannot tell why they should care.',
        'A chart might help, but a chart of a finding is still a finding. The reader still does not know what it means.',
        'Yes. The sentence says what happened, and stops. It does not say why it might be happening, how solid the evidence is, or what anyone should do. A finding without a “so what?” rarely changes a decision.',
        'A comparison adds context but is not the missing piece: even with it, the reader would still not know what to do about the finding.'
      ]
    },
    {
      id: 'fd-4-3-ex4',
      type: 'exercise',
      kind: 'sort',
      title: 'Finding or interpretation?',
      body: `<p>Sort each statement. A <b>finding</b> reports what the numbers say. An <b>interpretation</b> adds what it means, how sure we are, or what to do. All numbers are real.</p>`,
      buckets: ['Finding', 'Interpretation'],
      items: [
        { text: 'Kenya’s gross revenue rose 12.3% between January to June 2025 and January to June 2026', bucket: 0, why: 'A fact from the numbers, with no meaning attached.' },
        { text: 'Kenya’s Delayed share rose from 5.9% to 9.7% of deliveries', bucket: 0, why: 'A fact. It does not say why, or what it implies.' },
        { text: 'Electronics order line value fell 4.4% over the last 12 months', bucket: 0, why: 'A fact about one category. No meaning yet.' },
        { text: 'Nigeria’s gross revenue fell 16.2% in the half-year comparison', bucket: 0, why: 'A fact. It says how much, not why.' },
        { text: 'Kenya is growing fastest while its deliveries slip, which suggests growth may be outpacing delivery capacity. This is a hypothesis to test with the logistics team', bucket: 1, why: 'Links two findings, offers a reason, states how sure it is, and points to a next step.' },
        { text: 'Electronics is still the largest category by far, but its 4.4% fall is the biggest money change of any category, so it deserves the board’s attention first', bucket: 1, why: 'Says what the fall means in context and what to do with it.' },
        { text: 'Nigeria’s steep fall needs explaining before the board sees it, because the data cannot say whether fewer orders, smaller orders or fewer customers is behind it', bucket: 1, why: 'Says what it means, states what is unknown, and implies the next step.' },
        { text: 'A 60-day second-order rate of 20.1% should not be called low, because customers typically wait 169 days between first and second orders, so 60 days may be the wrong yardstick', bucket: 1, why: 'Explains how to read the number, and why a naive reading would mislead.' }
      ],
      hints: [
        'A finding could be a line in a table. An interpretation has a “because”, a “suggests”, or a “so”.',
        'Four statements are findings and four are interpretations. The interpretations contain a reason, a level of certainty or a next step.'
      ],
      solution: `<p><b>Findings:</b> Kenya’s +12.3%, Kenya’s Delayed share from 5.9% to 9.7%, Electronics -4.4%, and Nigeria’s -16.2%.<br><b>Interpretations:</b> Kenya’s growth possibly outpacing delivery capacity; Electronics’ fall as the biggest money change; Nigeria’s fall needing an explanation first; and the 20.1% second-order rate needing the right yardstick.</p>`
    },
    {
      id: 'fd-4-3-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Write the interpretation for Kenya',
      body: `<p>Write a full interpretation of Kenya for the board report. Use these real facts: Kenya’s gross revenue rose <b>4.3%</b> over the last 12 months and <b>12.3%</b> in January to June 2026 against January to June 2025. Its orders rose from <b>260 to 281</b>. Its Delayed share rose from <b>5.9% (15 of 253 deliveries)</b> to <b>9.7% (26 of 267)</b>, while its Failed share fell from 2.8% to 2.2%. TradeFlow’s records hold no courier or capacity data.</p>
<p>Your interpretation should say <b>what the finding is</b>, <b>what it might mean</b>, <b>at least two other explanations or reasons for caution</b>, <b>how sure you are</b> (use words such as “shows”, “suggests” or “may”), and <b>what decision or next step it implies</b>. Aim for at least 110 words.</p>`,
      placeholder: 'The finding is... This suggests... However, other explanations are... I am (fairly / not very) sure because... The decision or next step is...',
      minWords: 110,
      criteria: [
        'You stated the finding with real numbers: revenue growth and the rise in the Delayed share',
        'You explained what the pattern might mean, linking growth with delivery pressure, in plain words',
        'You gave at least two other explanations or reasons for caution, such as small numbers, stale In Transit statuses, a few large orders, or the fall in Failed parcels',
        'You used careful certainty language, such as “suggests” or “may”, and did not claim to have proved a cause',
        'You stated a decision or next step, such as asking the logistics team, or deciding whether to invest in Kenya’s delivery capacity'
      ],
      pass: 4,
      hints: [
        'Start with the two findings side by side. Then ask: what single story could explain both? Then ask: what else could?',
        'Remember the numbers are small: 26 parcels against 15. And Failed deliveries went down, not up. Both are reasons for caution.'
      ],
      solution: `<p>A model answer:</p>
<p>Kenya is TradeFlow’s fastest-growing market: gross revenue is up 4.3% over the last 12 months and 12.3% in the latest half-year, with orders up from 260 to 281. Over the same time its Delayed share rose from 5.9% to 9.7%, the biggest rise of the five countries. Together, this <b>suggests</b> that Kenya’s growth may be outpacing its delivery capacity, so some parcels are arriving late. I am only moderately sure. The numbers behind the delay rise are small: 26 parcels against 15, so chance could play a part. Some In Transit statuses in the records look stale, which could distort shares. Failed deliveries actually fell, from 2.8% to 2.2%, so delivery has not simply got worse across the board. And TradeFlow’s records hold no courier or capacity data, so I cannot say why parcels are late. <b>Next step:</b> ask the logistics team what changed in Kenya, and check whether the delays are concentrated in particular regions or weeks. If they confirm a capacity problem, the decision for the board is whether to invest in Kenyan delivery before pushing growth further.</p>`
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>Back with Amina, you do not hand over a table. You say: <i>“Overall revenue is flat, down 0.6%. But the flat total hides two stories: Kenya is growing fastest, up 12.3% in the latest half-year, and Nigeria is falling hardest, down 16.2%. In Kenya, delays are also rising fastest, which suggests growth may be outpacing delivery capacity, though the numbers are small and we need logistics to confirm. In Nigeria, I cannot yet say why. I would like your help with what changed there.”</i> Amina adds context you did not have. That is how interpretation works: <b>collaboratively, with the people who know the business.</b></p>
<p>In this lesson you learned to:</p>
<ul>
<li>Choose among five kinds of analysis: descriptive, comparative, trend, segmentation and rate</li>
<li>Run a comparison with a stated definition and stated periods</li>
<li>Tell what results support from what they do not</li>
<li>Tell a finding from an interpretation, and write a full interpretation</li>
<li>Say “shows”, “suggests” or “may” honestly, and spot a number with two answers or no benchmark</li>
</ul>
<p><b>Interview-style questions:</b></p>
<ol>
<li>Tell me about a time data surprised you, or went against what people expected.</li>
<li>How do you handle it when the data does not clearly support a conclusion?</li>
<li>What is the difference between a finding and an insight?</li>
<li>How do you avoid reading too much into a single month’s number?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> In a board-report analysis, I found that revenue overall was flat, but the total hid two opposite stories: one market growing fast, with delays rising alongside, and another falling sharply. I had not been asked to look for that. It emerged from comparing countries. I checked the numbers and the definitions, asked the business owners for context, and presented it with its limits.</p>
<p><b>2.</b> I say so plainly. I use wording such as “the data suggests” or “this may be”, explain what else could produce the same numbers, and state what extra data would raise my confidence. I would rather give a decision-maker an honest “probably, and here is why we cannot be sure” than a confident answer the data cannot support.</p>
<p><b>3.</b> A finding says what the numbers show: “the delayed share rose from 5.9% to 9.7%”. An insight, or interpretation, adds what it means, how sure we are, and what it implies for a decision: “this suggests growth may be outpacing capacity, so we should check with logistics before pushing further”.</p>
<p><b>4.</b> By comparing periods, not single months, and by asking how big the swings usually are. One month can jump because of a few large orders. I look for a result that holds across more than one comparison, and I say how many rows sit behind the number, because a rise from 15 to 26 parcels is far less solid than a rise from 150 to 260.</p>
</details>
<p><b>Coming next, Lesson 4.4: Communicate and support the decision.</b> You have a true finding and an honest interpretation. Now the hardest part: getting it across to a busy CEO and a board, and making sure something happens afterwards. You will learn to lead with the insight, to keep the method out of the way, to follow up after the meeting, and to spot the five places where analyses most often break down.</p>`
    }
  ]
});
