LESSONS.push({
  id: 'fd-1-2',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '1.2 Data, information, insight: the ladder from raw facts to decisions',
  intro: `It is Tuesday morning. Amina walks past your desk and asks, “Found anything yet?” You have three things open on your screen. <b>A:</b> a file with 10,000 order records. <b>B:</b> a table showing what share of orders were cancelled in each half-year. <b>C:</b> one sentence you wrote last night: <i>“The rise is concentrated in orders handled by Delivery Coordinators, which points to delivery follow-up as the fix to test first.”</i> Only one of these is something Amina can use at Thursday’s meeting. Which one, and why? The answer is the gap between three words that people use as if they meant the same thing, and understanding that gap will change how you work.`,
  steps: [
    {
      type: 'explain',
      title: 'Data: the raw ingredients',
      body: `<p><b>Data</b> is raw, recorded facts. A number in a cell. A date in a column. A delivery status that says “Failed”. On its own, data means nothing. It just exists.</p>
<div class="callout analogy"><b>Think of a kitchen counter.</b> Tomatoes, onions, peppers, stock cubes and a bottle of palm oil are all there. Everything needed for a good pot of stew. But nobody is eating yet. Ingredients on a counter feed no one.</div>
<p>Here are the first five rows of TradeFlow’s orders. This is what data looks like:</p>
<table class="mini">
<tr><th>order_id</th><th>customer_id</th><th>employee_id</th><th>order_date</th><th>order_status</th></tr>
<tr><td>1</td><td>1473</td><td>146</td><td>2025-11-28</td><td>Completed</td></tr>
<tr><td>2</td><td>781</td><td>120</td><td>2024-05-02</td><td>Cancelled</td></tr>
<tr><td>3</td><td>575</td><td>175</td><td>2024-07-15</td><td>Returned</td></tr>
<tr><td>4</td><td>1580</td><td>139</td><td>2024-08-28</td><td>Completed</td></tr>
<tr><td>5</td><td>80</td><td>158</td><td>2024-07-15</td><td>Completed</td></tr>
</table>
<p>Every row is a fact: <i>order 2 was placed on 2 May 2024 and was cancelled.</i> True, precise, and useless to Amina. Multiply it by 10,000 and it is still useless, because nothing has been said yet about what it means.</p>`
    },
    {
      id: 'fd-1-2-c1',
      type: 'check',
      title: 'One row in the records says: order 2, placed on 2 May 2024, status Cancelled. What is it?',
      body: `<p>Remember the kitchen counter.</p>`,
      options: [
        'An insight',
        'Information',
        'A decision',
        'Data'
      ],
      answer: 3,
      why: [
        'An insight would connect to a choice someone has to make. One cancelled order, on its own, points at nothing.',
        'Information is data that has been organised or summarised, for example a count or a percentage. One row is just a single recorded fact.',
        'A decision is a choice someone makes. This row is simply a record of something that happened.',
        'Yes. A single recorded fact, exactly as written down, with nothing summarised or interpreted.'
      ]
    },
    {
      type: 'explain',
      title: 'Information: the ingredients, organised',
      body: `<p><b>Information</b> is what you get when you organise or summarise data so that it is easier to understand. You take thousands of facts and turn them into something a person can read.</p>
<p>Count the deliveries in TradeFlow’s records: 9,500. Count the ones marked “Delayed”: 655. Now you can say <i>“6.9% of deliveries are delayed.”</i> Or take the order records and count the cancelled ones in the first six months of each year:</p>
<table class="mini">
<tr><th>January to June of</th><th>Orders</th><th>Cancelled</th><th>Share cancelled</th></tr>
<tr><td>2023</td><td>1,423</td><td>68</td><td>4.8%</td></tr>
<tr><td>2024</td><td>1,457</td><td>85</td><td>5.8%</td></tr>
<tr><td>2025</td><td>1,461</td><td>61</td><td>4.2%</td></tr>
<tr><td>2026</td><td>1,406</td><td>92</td><td>6.5%</td></tr>
</table>
<p>That table is real progress. Ten thousand rows have become sixteen numbers, and one thing stands out. In kitchen terms, the stew is cooked. But it is still on the stove. Nobody has told Amina what to do with it. <b>Knowing that 6.5% of orders were cancelled does not tell anyone what to do about it.</b></p>`
    },
    {
      type: 'explain',
      title: 'Insight: information that points at a decision',
      body: `<p><b>Insight</b> is what happens when information answers a specific question in a way that leads to action. The kitchen version: the stew is on the table, and somebody knows who is hungry.</p>
<p>Amina’s question is <i>“which fix do we fund?”</i> So look at the cancelled orders from another angle. Split them by the role of the employee who handled each order:</p>
<table class="mini">
<tr><th>Role handling the order</th><th>Share cancelled, 2023 to 2025</th><th>Share cancelled, January to June 2026</th></tr>
<tr><td>Delivery Coordinator</td><td>4.9%</td><td><b>10.0%</b> (28 of 280)</td></tr>
<tr><td>Regional Manager</td><td>4.9%</td><td>7.0% (19 of 270)</td></tr>
<tr><td>Sales Associate</td><td>5.7%</td><td>5.6% (17 of 302)</td></tr>
<tr><td>Support Agent</td><td>4.6%</td><td>5.2% (15 of 287)</td></tr>
<tr><td>Warehouse Staff</td><td>5.2%</td><td>4.9% (13 of 267)</td></tr>
</table>
<p>Now something useful appears. The overall rise is not spread evenly. Orders handled by Delivery Coordinators were cancelled about twice as often as before, and no other role rose by more than about two points. That is an <b>insight</b>, because it connects to Amina’s choice: it points towards the <i>delivery follow-up</i> fix, not the customer calls and not the payment checks.</p>
<div class="callout tip"><b>The “so what?” test.</b> After any finding, ask: <i>so what? Who would do what differently?</i> If you cannot answer, you have information. If you can, you have an insight. This is the same idea as the change-the-decision test from Lesson 1.1, applied to a finding instead of to a plan.</div>
<p>Notice how insight is made. There is no magic. You <b>compare</b> (before against now), you <b>split</b> (by role, by country), and you <b>connect</b> the result to a decision.</p>`
    },
    {
      id: 'fd-1-2-c2',
      type: 'check',
      title: 'The table shows that 6.5% of orders were cancelled in the first half of 2026. By itself, what is that?',
      body: `<p>Apply the “so what?” test.</p>`,
      options: [
        'An insight, because it is a clear number',
        'Information. It is organised and clear, but it does not yet say what anyone should do',
        'Data, because it is a number',
        'A decision, because it is important'
      ],
      answer: 1,
      why: [
        'A clear number is not an insight. Ask “so what?”. Nothing in 6.5% tells Amina which of three fixes to fund.',
        'Yes. Thousands of order records have been summarised into one share, but it is still waiting for a question that gives it meaning.',
        'It started as data, but a share calculated from thousands of rows has already been organised and summarised. That makes it information.',
        'A decision is a choice that somebody makes. A number cannot be a decision, however important it is.'
      ]
    },
    {
      id: 'fd-1-2-ex1',
      type: 'exercise',
      kind: 'sort',
      title: 'Data, information or insight?',
      body: `<p>Every item below is a real fact about TradeFlow. Decide which rung of the ladder it sits on: raw <b>data</b>, summarised <b>information</b>, or a decision-pointing <b>insight</b>.</p>`,
      buckets: ['Data', 'Information', 'Insight'],
      items: [
        { text: 'Order 2: placed on 2 May 2024 by customer 781, status Cancelled', bucket: 0, why: 'A single recorded fact, exactly as written down. Nothing has been summarised.' },
        { text: 'The delivery status of one parcel reads: Failed', bucket: 0, why: 'One fact about one parcel. It is raw until someone counts, compares or connects it.' },
        { text: '655 of 9,500 deliveries (6.9%) are marked Delayed', bucket: 1, why: 'Thousands of records have been counted and turned into a share. That is information, but it does not say what anyone should do.' },
        { text: 'In the first half of 2026, 92 of 1,406 orders were cancelled (6.5%)', bucket: 1, why: 'Well organised and easy to read, but still no answer to “so what?”.' },
        { text: 'The rise in cancellations is concentrated in orders handled by Delivery Coordinators, so delivery follow-up is the fix to test first', bucket: 2, why: 'It compares, splits, and connects to Amina’s choice between three fixes. Someone can act on it.' },
        { text: 'Of the 529 cancelled orders, 460 still show a Paid payment, so finance should check for refunds owed before reporting revenue', bucket: 2, why: 'It ends with something that someone should do, and it names who. That is what makes it an insight.' }
      ],
      hints: [
        'Ask of each item: has anything been counted or summarised yet? And does it end with something someone should do?',
        'Two items are single raw facts, two are counted or summarised but stop there, and two end with an action for someone.'
      ],
      solution: `<p><b>Data:</b> the single cancelled order, and the single failed parcel.<br><b>Information:</b> the 6.9% delayed deliveries, and the 6.5% cancelled in the first half of 2026.<br><b>Insight:</b> the concentration in Delivery Coordinators’ orders, and the 460 cancelled orders still marked Paid. Both end with someone acting differently.</p>`
    },
    {
      type: 'explain',
      title: 'The ladder, one rung at a time',
      body: `<p>Data, information and insight are the first three rungs of a ladder that goes all the way to real-world change:</p>
<table class="mini">
<tr><th>Rung</th><th>What it is</th><th>TradeFlow example</th></tr>
<tr><td><b>Data</b></td><td>Raw, recorded facts</td><td>10,000 order records</td></tr>
<tr><td><b>Information</b></td><td>Data organised or summarised</td><td>92 of 1,406 orders cancelled in the first half of 2026 (6.5%)</td></tr>
<tr><td><b>Insight</b></td><td>Information that connects to a decision</td><td>The rise is concentrated in orders handled by Delivery Coordinators (10.0% against 4.9%)</td></tr>
<tr><td><b>Decision</b></td><td>What someone chooses to do</td><td>Amina funds closer delivery follow-up</td></tr>
<tr><td><b>Action</b></td><td>The work that follows</td><td>Coordinators contact couriers and customers about open orders</td></tr>
<tr><td><b>Impact</b></td><td>What changes as a result</td><td>Fewer orders are cancelled, which you measure afterwards</td></tr>
</table>
<p>Your job as an analyst is to move things up this ladder as quickly and as accurately as you can. You climb from data to insight. The manager takes the decision. You stay close, because a good analyst also checks, later, whether the impact really arrived.</p>
<p>That is also the answer to the Tuesday puzzle. A is data, B is information, and <b>C is the insight</b>. Amina can use only C on Thursday.</p>`
    },
    {
      id: 'fd-1-2-ex2',
      type: 'exercise',
      kind: 'order',
      title: 'Put the ladder in order',
      body: `<p>These six steps happened in the cancellation story, but they are jumbled. Use the arrows to put them in the order they happen, from the bottom of the ladder to the top.</p>`,
      steps: [
        'Thousands of order records sit in the company’s system',
        'The records are counted into cancellation shares for each half-year',
        'The rise is found to be concentrated in orders handled by one role',
        'Amina chooses to fund closer delivery follow-up',
        'Coordinators start contacting couriers and customers about open orders',
        'Fewer orders are cancelled in the months that follow'
      ],
      why: [
        'Data: raw facts, recorded as things happen.',
        'Information: the data organised into something a person can read.',
        'Insight: the information connected to the choice Amina has to make.',
        'Decision: a person picks a direction.',
        'Action: the real work that follows the decision.',
        'Impact: the change in the world. An analyst checks that it really happened.'
      ],
      hints: [
        'Start with what exists before anyone has done anything: the raw records. Then ask what happens to them first.',
        'The order is: records, then counted into shares, then the pattern that matters, then the choice, then the work, then the result.'
      ],
      solution: `<p>The order is: <b>data</b> (records in the system), <b>information</b> (counted into shares), <b>insight</b> (the rise is concentrated in one role), <b>decision</b> (Amina funds delivery follow-up), <b>action</b> (coordinators start contacting couriers and customers), <b>impact</b> (fewer cancellations). Each step depends on the one before it, and skipping a step, such as deciding without an insight, is how bad decisions get made.</p>`
    },
    {
      type: 'explain',
      title: 'Four ways the ladder breaks',
      body: `<p>Real analysts get tripped up on this ladder in four predictable ways. Learn them now and you will avoid most of the mistakes that cost beginners their credibility.</p>
<div class="callout watch"><b>1. Stopping at information.</b> A report full of tables and percentages with no “so what?” is the most common failure in the working world. Readers nod politely, and nothing changes.</div>
<div class="callout watch"><b>2. Mistaking a lead for proof.</b> Slice the data enough ways (by role, by country, by payment method) and something will always stand out, purely by chance. The Delivery Coordinator pattern is a strong <b>lead</b>, not yet a proven fact. In the Statistics track (Lesson 8.2) you will put this exact finding through hard tests to see whether it survives.</div>
<div class="callout watch"><b>3. Building insight on dirty data.</b> Remember the 460 cancelled orders that still show a Paid payment? If records like that are wrong, any share you calculate from them inherits the error. You will meet this properly in Module 3.</div>
<div class="callout watch"><b>4. Forgetting that the same information gives different insights.</b> The cancellation table could point Amina to delivery follow-up, but the same table could tell the finance team something entirely different. Insight always depends on the decision it serves, which is why you ask about the decision first.</div>`
    },
    {
      id: 'fd-1-2-ex3',
      type: 'exercise',
      kind: 'pick',
      title: 'Which of these are insights?',
      body: `<p>Amina’s Thursday question is still: <i>which fix do we fund?</i> Below are six statements an analyst might write in a report. Tick <b>every</b> one that is a real insight for a decision, and leave the rest.</p>`,
      options: [
        '655 of TradeFlow’s 9,500 deliveries are marked Delayed.',
        'In the first half of 2026, orders handled by Delivery Coordinators were cancelled 10.0% of the time against 4.9% before, and no other role rose by more than about two points. The rise sits in one group, which points towards the delivery follow-up fix.',
        'The orders records contain 10,000 rows.',
        'The share of cancelled orders in the first half of 2026 is 6.5%.',
        'Of the 529 cancelled orders, 460 still show a Paid payment, so finance should check for refunds owed before reporting this quarter’s revenue.',
        'Order 5 was placed on 15 July 2024 and completed.'
      ],
      correct: [1, 4],
      why: [
        'Counted and summarised, so it is information. It does not point at any choice.',
        'Yes. It compares, splits, and ends with a direction for Amina’s choice.',
        'That is a fact about the size of the records, which is data. It leads to no action.',
        'Clear and correct, but it is information. It says what happened, not what to do.',
        'Yes. It ends with an action and a named owner, so someone can act on it straight away.',
        'A single recorded fact, which is raw data.'
      ],
      hints: [
        'Apply the “so what?” test to each one: does it end with something someone should do, or a direction for a choice?',
        'Only two statements point at an action. The others stop at facts or numbers.'
      ],
      solution: `<p>The two insights are the Delivery Coordinator finding and the paid-but-cancelled orders. Both connect a pattern to something that a named person can do. The other four are facts or summaries: useful building blocks, but they leave the “so what?” to the reader, and readers rarely do it for you.</p>`
    },
    {
      type: 'explain',
      title: 'Your turn to climb the ladder',
      body: `<p>Now you will do the climb yourself. Here is something new for Amina: how cancellations changed in each country, before 2026 and in the first half of 2026.</p>
<table class="mini">
<tr><th>Country</th><th>Share cancelled, 2023 to 2025</th><th>Share cancelled, January to June 2026</th></tr>
<tr><td>Ghana</td><td>5.1%</td><td>6.5% (18 of 275)</td></tr>
<tr><td>Kenya</td><td>5.2%</td><td>6.4% (18 of 281)</td></tr>
<tr><td>Nigeria</td><td>5.2%</td><td>4.7% (12 of 258)</td></tr>
<tr><td>Rwanda</td><td>4.5%</td><td>6.6% (21 of 317)</td></tr>
<tr><td>South Africa</td><td>5.5%</td><td>8.4% (23 of 275)</td></tr>
</table>
<p>Reminder of Amina’s choice: customer calls, payment checks, or delivery follow-up.</p>`
    },
    {
      id: 'fd-1-2-ex4',
      type: 'exercise',
      kind: 'rubric',
      title: 'Write one information sentence and one insight sentence',
      body: `<p>Using the country table above, write <b>two sentences</b>:</p>
<ol>
<li>An <b>information</b> sentence: what the table shows, with numbers, and no advice.</li>
<li>An <b>insight</b> sentence: what the pattern means for Amina’s decision.</li>
</ol>
<p>Aim for at least 40 words in total. Then you will see a model answer and mark yourself.</p>`,
      placeholder: 'Information: ...\nInsight: ...',
      minWords: 40,
      criteria: [
        'Your information sentence reports what the table shows, using numbers, without saying what to do',
        'Your insight sentence says what the pattern means for a choice or action, not just what it shows',
        'You described a pattern that is really in the table, such as which countries rose and by how much',
        'You avoided claiming a cause or proof (words like “proves” or “because”)',
        'You kept the two sentences separate: facts first, meaning second'
      ],
      pass: 4,
      hints: [
        'For the information sentence, copy the shape of the table into words: which countries, which numbers, before and after.',
        'For the insight sentence, ask: if this pattern is true, what does it say about a fix aimed at one country, against a fix aimed at everywhere?'
      ],
      solution: `<p><b>Information:</b> “In the first half of 2026, the share of orders cancelled was 6.5% in Ghana, 6.4% in Kenya, 4.7% in Nigeria, 6.6% in Rwanda and 8.4% in South Africa. Before 2026, every country sat between 4.5% and 5.5%.”</p>
<p><b>Insight:</b> “The rise is spread across four of the five countries rather than concentrated in one, so a fix aimed at a single country would miss most of it. South Africa is highest, but with only 23 cancellations it is a lead to check, not a conclusion.”</p>
<p>Notice that a finding of <i>“it is not one country”</i> is still an insight. Ruling a direction out helps a decision just as much as pointing to one.</p>`
    },
    {
      id: 'fd-1-2-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Climb the ladder in your own world',
      body: `<p>Go back to the organisation you chose in Lesson 1.1, or pick a new one: a shop, school, clinic, club, market stall or your workplace.</p>
<p>Write three short examples about that same organisation:</p>
<ol>
<li>One piece of <b>data</b>: a single recorded fact.</li>
<li>One piece of <b>information</b>: a count, share or average built from that kind of data.</li>
<li>One <b>insight</b>: what that information means for a decision, and who would act.</li>
</ol>
<p>Aim for at least 50 words in total.</p>`,
      placeholder: 'Organisation: ...\nData: ...\nInformation: ...\nInsight: ...',
      minWords: 50,
      criteria: [
        'Your data example is a single recorded fact, not a total or a percentage',
        'Your information example summarises data (a count, share or average) without saying what to do',
        'Your insight links the information to a choice someone could make',
        'You named who would make or act on that decision',
        'All three examples belong to the same organisation and clearly connect to each other'
      ],
      pass: 4,
      hints: [
        'Start with one real record, such as a single sale, a single visit, or a single repair.',
        'For the insight, finish the sentence: “so the owner (or manager, or teacher) should...”'
      ],
      solution: `<p>A model answer, for a neighbourhood pharmacy:</p>
<p><b>Data:</b> “On Tuesday the 14th, 12 boxes of malaria tablets were sold.”<br><b>Information:</b> “Over the last eight weeks, weekly sales of malaria tablets rose from about 40 boxes to about 80.”<br><b>Insight:</b> “Sales jump every year when the rains start, and the shelf ran empty both times, so the owner should raise the order a month before the rains, and put somebody in charge of checking the stock count weekly.”</p>
<p>The three pieces connect: one fact, a pattern built from many facts like it, and a decision with an owner.</p>`
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>Back to Tuesday’s puzzle: A was data, B was information, C was the insight. Next time you open a spreadsheet, you will know which rung you are standing on, and which one you owe somebody.</p>
<p>In this lesson you learned to:</p>
<ul>
<li>Tell data, information and insight apart, with real TradeFlow examples</li>
<li>Apply the “so what?” test to any finding</li>
<li>Describe the whole ladder: data, information, insight, decision, action, impact</li>
<li>Recognise four ways the ladder breaks: stopping at information, treating a lead as proof, building on dirty data, and ignoring the decision</li>
<li>Write an information sentence and an insight sentence about the same table</li>
</ul>
<p><b>Interview-style questions:</b></p>
<ol>
<li>What is the difference between data, information and insight? Give an example.</li>
<li>How do you know a finding is an insight and not just a result?</li>
<li>A colleague sends you a report full of tables and percentages with no conclusion. What would you add?</li>
<li>How do you make sure an insight is not just chance?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> Data is raw recorded facts, such as one order record. Information is data organised or summarised, such as “6.5% of orders were cancelled this half-year”. Insight is information that answers a specific question in a way that leads to action, such as “the rise is concentrated in one group, which points to a particular fix”.</p>
<p><b>2.</b> I ask “so what?”. If I can say who should do what differently because of it, it is an insight. If I cannot, it is information, however accurate it is.</p>
<p><b>3.</b> I would add the “so what”: which finding matters most, what it means for the decision the reader has to make, and what I recommend. I would also say how sure I am, and what I would check next.</p>
<p><b>4.</b> By treating it as a lead until it has been tested. I check whether the pattern holds in other cuts of the data, whether the numbers are large enough, and whether I looked at many slices and picked the best one. Formal statistical tests help with that, and I would use them before presenting it as fact.</p>
</details>
<p><b>Coming next, Lesson 1.3: Three jobs, one data team.</b> You have climbed from data to insight. But who built the record books you started from? Who would predict next quarter’s orders? And where do you fit? Picture a hospital, and three very different people who all work with data.</p>`
    }
  ]
});
