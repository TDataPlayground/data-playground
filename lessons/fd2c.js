LESSONS.push({
  id: 'fd-2-3',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '2.3 Defining success: the metric and the threshold',
  intro: `It is Friday morning of your second week. You have a clear question, and it has been confirmed with the person who asked. Before you start, Amina asks one more thing: <i>“How will we know when you have found something worth acting on?”</i> It sounds simple. Almost nobody answers it. And what happens when you skip it is predictable. You find one thing, then another, then another. There is always more to look at. Eventually you come up for air with twenty findings and no idea which ones matter. In this lesson you will learn to define success <b>before</b> you look, with two things: the <b>metric that matters</b> and the <b>threshold for action</b>. You will also discover, with TradeFlow’s own numbers, that even a word as simple as “revenue” can hide three different answers.`,
  steps: [
    {
      type: 'explain',
      title: 'Without a finish line, analysis never ends',
      body: `<p>Defining success means agreeing, with yourself and with whoever asked, on two things:</p>
<ul>
<li><b>The metric that matters.</b> What specific number, rate or comparison will answer the question?</li>
<li><b>The threshold for action.</b> What would the answer have to show for it to be worth acting on?</li>
</ul>
<p>Why bother? Because it gives your analysis <b>direction</b>. You are not exploring aimlessly. You are looking for something specific, and when you find it, you know. It also stops you from two opposite mistakes: overreacting to a tiny difference, and shrugging at a huge one.</p>
<p>There is a third benefit, which shows up in the meeting. You can say <i>“I found two groups that meet the threshold we agreed, and here they are”</i> instead of handing over a pile of numbers and hoping the audience works out which ones matter.</p>`
    },
    {
      type: 'explain',
      title: 'The metric: the number you choose decides the answer',
      body: `<p>Suppose the CEO asks, <i>“What was TradeFlow’s revenue?”</i> Three careful analysts look at the same ten thousand orders and report three different numbers:</p>
<table class="mini">
<tr><th>Definition of “revenue”</th><th>What it counts</th><th>Result (currency units)</th></tr>
<tr><td><b>Gross order value</b></td><td>The value of every order, whatever happened to it</td><td>1,581,981,450.50</td></tr>
<tr><td><b>Net order value</b></td><td>The value of orders, leaving out those that were Cancelled or Returned</td><td>1,419,860,053.32</td></tr>
<tr><td><b>Payments marked Paid</b></td><td>The money recorded as received, across 8,461 payments</td><td>1,341,394,728.95</td></tr>
</table>
<p>Nobody made a mistake. They answered three different questions. Gross minus net is 162,121,397.18, about <b>10%</b> of gross: that is the value of orders that did not stay sold. And the Paid figure is not a clean “safe” number either: <b>141,520,209.85 of it sits on orders that were Cancelled or Returned</b> (the same oddity you met in Lessons 1.1 and 1.2, where 460 cancelled orders still show a Paid payment).</p>
<div class="callout tip"><b>The rule.</b> Before you start, write the definition of your metric in one sentence: what is counted, and what is left out. “Net order value: the value of every order except those marked Cancelled or Returned.” Then everyone is measuring the same thing, and nobody has to argue about who is right.</div>`
    },
    {
      id: 'fd-2-3-c1',
      type: 'check',
      title: 'One analyst reports TradeFlow’s revenue as 1,581,981,450.50 and another reports 1,419,860,053.32, using the same orders. What is the most likely explanation?',
      body: `<p>Think about what each number counts.</p>`,
      options: [
        'One of them made an arithmetic mistake',
        'The records have changed between the two calculations',
        'They used different definitions: one counted every order (gross), the other left out Cancelled and Returned orders (net)',
        'The larger number is always the correct one'
      ],
      answer: 2,
      why: [
        'Possible in general, but here both figures are correct for the definitions they used. The difference is exactly the value of the Cancelled and Returned orders.',
        'The records are the same for both. The difference comes from what each analyst chose to count.',
        'Yes. Gross counts every order. Net leaves out Cancelled and Returned orders. Both are legitimate, and they answer different questions.',
        'A bigger figure is not automatically more correct. Which is right depends on the question: how much was ordered, or how much stayed sold?'
      ]
    },
    {
      type: 'explain',
      title: 'Counts, rates, bases and baselines',
      body: `<p>Once you know <i>what</i> to measure, there are three more choices that quietly decide the answer.</p>
<p><b>1. A count or a rate?</b> A <b>count</b> is “how many”: 28 cancelled orders. A <b>rate</b> (or share) divides by a <b>base</b>: 28 cancelled out of 280 orders is 10.0%. Counts depend on how big the group is, rates do not, so rates are usually fairer for comparing groups.</p>
<p><b>2. How big is the base?</b> A rate built on a tiny base swings wildly. In January to June 2026, each of TradeFlow’s 200 employees handled about 7 orders (between 1 and 15). Rank all 200 by their share of cancelled orders, and the person at the top has 1 cancelled order out of 2, which is <b>50%</b>. It looks dramatic and means almost nothing. Now keep only the 40 employees who handled at least 10 orders, and the highest share is <b>25%</b>. A good definition of success says how big the base must be before a rate is taken seriously.</p>
<p><b>3. Compared with what?</b> A number alone says little. You need a <b>baseline</b>: the same months last year, the other four countries, or the group’s own earlier level. Lesson 1.2 showed what happens without one: 92 cancelled orders looked like good news until it was compared with the same months of earlier years.</p>`
    },
    {
      id: 'fd-2-3-ex1',
      type: 'exercise',
      kind: 'sort',
      title: 'Count, rate, or comparison with a baseline?',
      body: `<p>Each statement below is real TradeFlow data. Decide whether it is a <b>count</b> (how many), a <b>rate</b> (a share of a base), or a <b>comparison with a baseline</b>.</p>`,
      buckets: ['A count', 'A rate (a share of a base)', 'A comparison with a baseline'],
      items: [
        { text: '281 orders came from Kenya in January to June 2026', bucket: 0, why: 'A plain count of how many. It is not divided by anything, and not compared with anything.' },
        { text: '6.4% of Kenya’s orders in that period were cancelled', bucket: 1, why: 'Cancelled orders divided by all of Kenya’s orders. A share of a base.' },
        { text: 'Kenya’s orders rose 8% compared with the same months of 2025', bucket: 2, why: 'The 2026 figure is set against a baseline (the same months last year).' },
        { text: '26 deliveries to Kenya were marked Delayed', bucket: 0, why: 'A count of delayed deliveries. Without knowing how many deliveries there were, it is hard to judge.' },
        { text: '9.8% of Kenya’s deliveries were marked Delayed, against 5.9% to 7.4% in the other four countries', bucket: 2, why: 'It includes a baseline: the other four countries. That is what makes the 9.8% meaningful.' },
        { text: '4.7% of Nigeria’s orders in that period were cancelled', bucket: 1, why: 'A share of a base, with no comparison stated.' }
      ],
      hints: [
        'Ask of each: is it just a number of things, a share of a total, or does it say “compared with” something?',
        'Two are plain counts, two are shares with no comparison, and two set a figure against a baseline.'
      ],
      solution: `<p><b>Counts:</b> 281 orders, and 26 delayed deliveries.<br><b>Rates:</b> 6.4% of Kenya’s orders cancelled, and 4.7% of Nigeria’s.<br><b>Comparisons with a baseline:</b> orders up 8% on the same months of 2025, and 9.8% delayed against 5.9% to 7.4% elsewhere.<br>The comparisons are the most useful, because a number only means something next to another number.</p>`
    },
    {
      type: 'explain',
      title: 'The threshold for action: decide before you look',
      body: `<p>The second half of success is the <b>threshold</b>: how big a finding must be to deserve action. If complaints in one zone are 5% higher than in another, is that worth escalating? What if it is 40% higher? Deciding in advance stops you from overreacting to small differences and underreacting to large ones.</p>
<p>Here is a threshold from your book, in an <b>imagined</b> complaints analysis: <i>“I am looking for delivery zones where the complaint rate rose by more than 15 percentage points since the route restructuring. If two or more zones meet this, that is a meaningful pattern worth escalating. If none do, the problem may be more spread out and needs a different approach.”</i> Thirty seconds of thinking, and the whole analysis has a destination.</p>
<p>Now a real one. For the cancellation question, suppose you wrote down this <b>two-part threshold</b> before looking: <i>“A role group is a lead if its cancelled share is at least <b>3 percentage points above its own 2023 to 2025 level</b>, and it handled at least <b>200 orders</b> in the period.”</i> The second part guards against the small-base trap. Here is how the five roles score:</p>
<table class="mini">
<tr><th>Role handling the order</th><th>Change in cancelled share</th><th>Orders handled, Jan to Jun 2026</th><th>Meets the threshold?</th></tr>
<tr><td>Delivery Coordinator</td><td>about +5 points (4.9% to 10.0%)</td><td>280</td><td><b>Yes</b></td></tr>
<tr><td>Regional Manager</td><td>about +2 points (4.9% to 7.0%)</td><td>270</td><td>No</td></tr>
<tr><td>Sales Associate</td><td>about 0 (5.7% to 5.6%)</td><td>302</td><td>No</td></tr>
<tr><td>Support Agent</td><td>about +1 (4.6% to 5.2%)</td><td>287</td><td>No</td></tr>
<tr><td>Warehouse Staff</td><td>about 0 (5.2% to 4.9%)</td><td>267</td><td>No</td></tr>
</table>
<p>Exactly one role qualifies, and nobody could accuse you of choosing the cut-off to suit the answer, because it was written down first.</p>
<div class="callout watch"><b>Why “before you look” matters.</b> If you set the threshold after seeing the results, it is very easy, and very human, to draw the line wherever your favourite finding happens to fall. Writing it down first stops you moving the goalposts. And “nothing met the threshold” is a real, useful answer: it tells leadership that no single fix will solve the problem.</div>`
    },
    {
      id: 'fd-2-3-c2',
      type: 'check',
      title: 'Why should the threshold for action be set before you look at the results?',
      body: `<p>Think about what could happen if you set it afterwards.</p>`,
      options: [
        'So that you cannot move the goalposts to suit the finding you happen to like',
        'Because thresholds make the analysis run faster',
        'Because managers are required to approve every threshold',
        'Because the data changes if you set the threshold later'
      ],
      answer: 0,
      why: [
        'Yes. A threshold chosen after seeing the numbers tends to land wherever the interesting finding is. Choosing it first keeps the test fair.',
        'It does not affect speed. Its value is in fairness and focus, not in time saved.',
        'Approval is a good habit in some teams, but it is not the reason. The reason is to keep the analysis honest.',
        'The data is the same either way. What changes is whether you are tempted to adjust the test to fit the answer.'
      ]
    },
    {
      id: 'fd-2-3-ex2',
      type: 'exercise',
      kind: 'pick',
      title: 'Three revenue figures: what is true?',
      body: `<p>TradeFlow’s records give gross order value (1,581,981,450.50), net order value (1,419,860,053.32) and payments marked Paid (1,341,394,728.95). Tick <b>every</b> statement that is true.</p>`,
      options: [
        'Gross order value counts every order, including orders that were later Cancelled or Returned.',
        'Net order value is lower than gross because it leaves out Cancelled and Returned orders.',
        'One of the three figures must be a mistake.',
        'The gap between gross and net is about 10% of gross.',
        'The Paid figure is the safest to use, because it can never include a cancelled order.',
        'The biggest figure should be reported because it looks best.'
      ],
      correct: [0, 1, 3],
      why: [
        'True. Gross is the value of everything ordered, whatever happened afterwards.',
        'True. That is the definition of net order value used here.',
        'False. Each figure is correct for its own definition. The mistake would be to mix them up, or to report one without saying which.',
        'True. The gap is 162,121,397.18, which is about 10.25% of gross.',
        'False. 141,520,209.85 of the Paid total sits on orders that are Cancelled or Returned. “Paid” does not guarantee that the sale stayed a sale.',
        'False. Reporting the flattering number is how an analyst loses trust. State the definition, and choose the figure that answers the question being asked.'
      ],
      hints: [
        'For each statement, check it against what each figure counts. Remember the gap and the oddity in the Paid figure.',
        'Three statements are true. They are about what gross counts, what net leaves out, and the size of the gap.'
      ],
      solution: `<p>The three true statements: gross counts every order, net leaves out Cancelled and Returned orders, and the gap is about 10% of gross. The false ones: that a figure must be wrong (they answer different questions), that Paid is automatically safe (141,520,209.85 of it is on cancelled or returned orders), and that the biggest figure should be reported (the right figure is the one that answers the question).</p>`
    },
    {
      id: 'fd-2-3-ex3',
      type: 'exercise',
      kind: 'sort',
      title: 'Metric, baseline or threshold?',
      body: `<p>A well-defined success statement has three kinds of parts. Decide whether each piece below is the <b>metric</b> (what you measure), the <b>baseline</b> (what you compare with), or the <b>threshold</b> (how big counts as worth acting on).</p>`,
      buckets: ['The metric', 'The baseline', 'The threshold'],
      items: [
        { text: 'The share of orders that were cancelled', bucket: 0, why: 'This is the number being measured. A cancelled count divided by all orders.' },
        { text: 'The same months of 2023 to 2025', bucket: 1, why: 'This is what the 2026 figure is compared with. It makes the comparison fair.' },
        { text: 'At least 3 percentage points above the group’s earlier level', bucket: 2, why: 'It says how big a difference must be before it deserves action.' },
        { text: 'The share of deliveries marked Delayed', bucket: 0, why: 'A rate being measured, with the delayed count as the top and all deliveries as the base.' },
        { text: 'The other four countries', bucket: 1, why: 'It gives the Kenya figure something to be compared with.' },
        { text: 'At least 200 orders in the group, so that small numbers do not fool us', bucket: 2, why: 'A threshold about size. It decides when a group is large enough to take its rate seriously.' }
      ],
      hints: [
        'The metric is what you measure. The baseline is what you compare it with. The threshold is the line that says “act”.',
        'Two items name a measured share, two name something to compare against, and two give a cut-off.'
      ],
      solution: `<p><b>Metric:</b> the cancelled share, and the delayed share.<br><b>Baseline:</b> the same months of 2023 to 2025, and the other four countries.<br><b>Threshold:</b> at least 3 percentage points above the earlier level, and at least 200 orders.<br>A complete success definition has all three: what you measure, what you compare it with, and how big a difference counts.</p>`
    },
    {
      id: 'fd-2-3-ex4',
      type: 'exercise',
      kind: 'pick',
      title: 'Which success definitions are well formed?',
      body: `<p>Five analysts wrote a success definition for different TradeFlow questions. Tick <b>every</b> one that has a clear metric, a baseline, and a threshold, and is written before looking.</p>`,
      options: [
        'We will look for anything interesting about cancellations.',
        'We will compare the share of orders cancelled in each role, January to June 2026, with the same role’s share in 2023 to 2025. A role is a lead if its share is at least 3 points higher and it handled at least 200 orders.',
        'Success is finding the biggest number we can.',
        'We will compare each country’s Delayed share of deliveries this half-year with last year. A country is worth escalating if its share rose by at least 2 points and covers at least 200 deliveries. If none qualifies, the problem is probably spread out and we will say so.',
        'We will decide what counts as important after we see the results.'
      ],
      correct: [1, 3],
      why: [
        'Not well formed. “Anything interesting” has no metric, no baseline and no threshold. It invites a fishing trip.',
        'Well formed. It names the metric (share cancelled), the baseline (the same role’s earlier share), and a two-part threshold, and it was written before looking.',
        'Not well formed. “The biggest number” is not a metric. It could be a count, a tiny base, or a mistake.',
        'Well formed. A clear metric, a baseline (last year), a two-part threshold, and a plan for what to say if nothing qualifies.',
        'Not well formed. Deciding afterwards is exactly the mistake the threshold is meant to prevent.'
      ],
      hints: [
        'Look for three things in each: what is measured, what it is compared with, and how big a difference counts.',
        'Two definitions have all three. The other three are vague, or decide the rule after seeing the results.'
      ],
      solution: `<p>The two well-formed definitions are the cancelled share by role (with its two-part threshold) and the Delayed share by country (with a plan for the case where nothing qualifies). The others lack a metric, a baseline or a threshold, or leave the decision until after the results are in.</p>`
    },
    {
      id: 'fd-2-3-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Write a success definition',
      body: `<p>Back to the imagined complaints problem from your meeting: <i>“Customer complaints are up 35% over the last quarter. Leadership wants to know where the problem is.”</i> Assume TradeFlow keeps complaint records, with the delivery zone of each order.</p>
<p>Write a short success definition with four parts: the <b>metric</b> (precisely defined), the <b>baseline</b>, the <b>threshold</b> (with a number, and a minimum size), and <b>what you will conclude if nothing meets the threshold</b>. Aim for at least 60 words.</p>`,
      placeholder: 'The metric is... compared with... A zone is worth escalating if... If no zone meets this, I will...',
      minWords: 60,
      criteria: [
        'The metric is precisely defined: what is counted, and what it is divided by',
        'There is a clear baseline, such as an earlier period or other zones',
        'The threshold has a number, not just “a big increase”',
        'You included a minimum size, so that small numbers do not mislead',
        'You said what you would conclude if nothing meets the threshold'
      ],
      pass: 4,
      hints: [
        'Use the pattern: “I will measure X per Y, compared with Z. A group is worth escalating if it rose by at least N and has at least M cases. If none does, I will report that the problem is spread out.”',
        'For the metric, think about complaints per 100 orders in each zone, rather than the raw number of complaints.'
      ],
      solution: `<p>A model answer:</p>
<p>“I will measure complaints per 100 orders in each delivery zone, comparing the weeks since the change with the same number of weeks before. A zone is worth escalating if its rate rose by at least 15 percentage points and it had at least 100 orders in each period. If two or more zones qualify, I will present it as a concentrated problem with a clear place to start. If none qualifies, I will report that the problem looks spread out, and that a single local fix is unlikely to solve it, so a different approach is needed.”</p>
<p>It defines the metric as a rate, names a baseline, gives numbers for both the size of the change and the size of the group, and says what a “no” result would mean.</p>`
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>Before opening anything, you send Amina three lines: the metric, the baseline, and the threshold. She replies with a single word: <i>“Agreed.”</i> Now every hour that follows has a destination, and whatever you find, you will know whether it counts.</p>
<p>In this lesson you learned to:</p>
<ul>
<li>Define success with two parts: the metric that matters and the threshold for action</li>
<li>Write a metric definition in one sentence, including what is left out</li>
<li>Choose between a count and a rate, check the size of the base, and compare against a baseline</li>
<li>Set a threshold before looking, and treat “nothing met it” as a real answer</li>
</ul>
<p><b>Interview-style questions:</b></p>
<ol>
<li>How do you define success before you start an analysis?</li>
<li>Two reports show different revenue figures for the same period. What do you do?</li>
<li>When would you use a rate instead of a count?</li>
<li>Why decide on a threshold before looking at the data?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> I agree two things before opening any data: the metric that will answer the question, defined precisely, and the threshold for action, meaning how big a result must be to deserve a decision. I also name the baseline I will compare against, and I write all of it down so everyone is measuring the same thing.</p>
<p><b>2.</b> I assume neither is wrong at first. I compare the definitions: what each one counts and leaves out. Often one is gross and the other net, or one counts orders and the other counts payments. Then I agree with the requester which definition answers their question, and state it clearly every time I report the number.</p>
<p><b>3.</b> When I am comparing groups of different sizes, because counts grow with the group and rates do not. I also check the size of the base, since a rate built on a tiny base can swing wildly. For example, one employee with 1 cancelled order out of 2 has a 50% rate, which says almost nothing.</p>
<p><b>4.</b> Because a threshold chosen after seeing the results tends to land wherever the favourite finding is. Setting it first keeps the test fair, and it means that “nothing met the threshold” becomes a clear and honest answer.</p>
</details>
<p><b>Coming next, Lesson 2.4: Cover everything, overlap nothing.</b> You know the question, and you know what success looks like. Now you need to break a big, messy problem into parts, so that you do not miss an entire class of cause, and do not count the same thing twice. It is called MECE, and a good tree of causes is the best map an analyst can draw.</p>`
    }
  ]
});
