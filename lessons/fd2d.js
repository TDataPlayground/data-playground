LESSONS.push({
  id: 'fd-2-4',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '2.4 Cover everything, overlap nothing: MECE and issue trees',
  intro: `It is Monday morning, the start of your third week. Amina stops at your desk. “You have the question, and you have the finish line,” she says. “Before you go hunting for causes, draw me the map. I want to know you have not missed a whole area, and that you are not counting anything twice.” Think back to the meeting with Mr. Okafor. The Head of Logistics blamed delivery. The Marketing Manager blamed product quality. The Finance Lead blamed raised expectations. Each theory covered one corner. Nobody mentioned payments, customer service or the website. In this lesson you will learn the habit that stops you missing an entire corner: breaking a problem into parts that <b>cover everything</b> and <b>overlap nothing</b>. Then you will test it on TradeFlow’s real records, where some natural-looking splits turn out to be broken.`,
  steps: [
    {
      type: 'explain',
      title: 'Three theories, one corner each',
      body: `<p>Look again at the three confident people in the meeting. Each explanation sits in a different corner of the business:</p>
<ul>
<li><b>Delivery</b> (the Head of Logistics): drivers are overloaded.</li>
<li><b>Product</b> (the Marketing Manager): suppliers are cutting corners.</li>
<li><b>Customer expectations</b> (the Finance Lead): a campaign promised more than operations could keep.</li>
</ul>
<p>Any one of them might be right. But a theory only finds what it is already looking for. If the real cause is a failing payment step, or slow replies from customer support, none of the three theories will ever find it. The only way to avoid missing a whole area is to <b>draw the whole map first</b>, and then check each part of it.</p>`
    },
    {
      type: 'explain',
      title: 'MECE: cover everything, overlap nothing',
      body: `<p>There is a name for a good map: <b>MECE</b> (said “mee-see”). It stands for <b>Mutually Exclusive, Collectively Exhaustive</b>. In plain words:</p>
<ul>
<li><b>Mutually exclusive:</b> the parts do not overlap. Any one case belongs in <i>one</i> part only.</li>
<li><b>Collectively exhaustive:</b> together the parts cover <i>everything</i>. No case is left without a home.</li>
</ul>
<div class="callout analogy"><b>Think of a field shared among farmers.</b> If two farmers both claim the same strip, there will be a quarrel (overlap). If a strip belongs to nobody, it will go to weeds (a gap). A good division gives every strip of land to exactly one farmer.</div>
<p>Here is a MECE split for the types of complaint a customer can make:</p>
<ul>
<li><b>Product:</b> quality, wrong item, missing item</li>
<li><b>Delivery:</b> late, damaged in transit, lost</li>
<li><b>Customer service:</b> slow response, unhelpful or rude interaction</li>
<li><b>Payment:</b> wrong charge, failed refund</li>
</ul>
<p>Why does it matter? If your categories <b>overlap</b>, you will count some things twice and confuse yourself. If they leave <b>gaps</b>, you will miss a whole class of problem, and draw conclusions that look complete and are not. You do not need to say “MECE” in conversation. You just need to ask: <i>have I covered every angle, and does anything fit in two places?</i></p>`
    },
    {
      id: 'fd-2-4-c1',
      type: 'check',
      title: 'Which of these best describes the MECE principle?',
      body: `<p>Think about the farmers and the field.</p>`,
      options: [
        'Making your analysis as complex as possible so that every scenario is covered',
        'Breaking a problem into categories that do not overlap and together cover all possibilities',
        'Asking “why?” five times before reaching a conclusion',
        'Separating your assumptions from your verified findings'
      ],
      answer: 1,
      why: [
        'MECE is about structure, not complexity. A good MECE split is usually simple.',
        'Yes. Each case fits exactly one category, and every case fits some category.',
        'That describes the why-chain from Lesson 2.1, a different thinking tool.',
        'That is a separate habit (you will practise it in Lesson 2.5). MECE is about how you divide a problem.'
      ]
    },
    {
      type: 'explain',
      title: 'The golden rule: one principle at a time, and then the tree',
      body: `<p>The most common way to break MECE is to <b>mix principles</b>. Suppose someone splits problems into “Delivery problems”, “Kenya problems” and “Weekend problems”. The first splits by <i>type</i>, the second by <i>place</i>, the third by <i>time</i>. A late delivery in Kenya on a Saturday fits all three, and would be counted three times.</p>
<div class="callout tip"><b>The rule:</b> at each level of the split, use <b>one</b> principle. Common ones are: by <i>type</i> of problem, by <i>stage</i> of a process, by <i>who</i>, by <i>where</i>, by <i>when</i>. Choose one, and keep to it.</div>
<p>When you split a problem, then split each part again, you get an <b>issue tree</b>: the question at the top, branches below it, and sub-branches below those. You stop when each end point is something you can <b>test with data</b> or <b>check by asking someone</b>.</p>
<p>Here is an issue tree for TradeFlow’s cancellations. The question is <i>“Why did a bigger share of orders end as Cancelled?”</i> The first split uses one principle: the <b>stage of an order’s journey</b>.</p>
<ul>
<li><b>At ordering:</b> what customers ordered, and who they are
  <ul><li>Customers in particular countries (records can test this)</li><li>Prices or products that surprise customers (needs people to ask)</li></ul></li>
<li><b>At handling:</b> how the order is processed
  <ul><li>The role handling the order (records can test this)</li><li>Mistakes or delays in processing (needs people to ask)</li></ul></li>
<li><b>At payment:</b> how the order is paid
  <ul><li>Payment method (records can test this)</li><li>Payment approval taking too long (needs people to ask)</li></ul></li>
<li><b>At dispatch and delivery:</b> whether the parcel can be sent
  <ul><li>Whether the order ever received a delivery record (records can test this)</li><li>Courier availability (needs people to ask)</li></ul></li>
</ul>
<p>Notice where Lesson 2.1’s finding lives. The Delivery Coordinator pattern sits in the <b>handling</b> branch. The tree shows you that the other three branches have not been looked at yet, and that is useful to know before you present anything.</p>`
    },
    {
      id: 'fd-2-4-c2',
      type: 'check',
      title: 'A manager splits problems into “Delivery problems”, “Kenya problems” and “Weekend problems”. What is wrong with this split?',
      body: `<p>Think about whether one case could belong in more than one part.</p>`,
      options: [
        'Nothing is wrong. All three are important',
        'There are too few categories',
        'Delivery problems cannot happen on weekends',
        'The three categories use different principles (type, place and time), so one case can fit all three and be counted more than once'
      ],
      answer: 3,
      why: [
        'Importance is not the test. The test is whether the parts overlap or leave gaps. Here they overlap badly.',
        'More categories would not fix it. The problem is that the categories mix different ways of splitting.',
        'They can. A late delivery in Kenya on a Saturday would fit all three categories at once.',
        'Yes. Mixing principles creates overlaps. Splitting by one principle at a time (all by type, or all by place) fixes it.'
      ]
    },
    {
      type: 'explain',
      title: 'Three real tests on TradeFlow’s records',
      body: `<p>A MECE split is something you <b>test</b>, not something you declare. Here are three natural-looking splits of TradeFlow’s real data, and how each one does.</p>
<div class="callout tip"><b>Test 1: orders by the role handling them. Passes.</b> Every order has exactly one handler, and every handler has exactly one of five roles. In January to June 2026, the five groups hold 280 + 270 + 302 + 287 + 267 orders. That is 1,406, exactly all of the orders. Nothing overlaps and nothing is missing.</div>
<div class="callout watch"><b>Test 2: orders by product category. Fails: overlap.</b> TradeFlow sells in five categories. But an order can contain several items, and <b>8,624 of the 10,000 orders (86%) include items from more than one category</b>. Count the orders in each category and the five numbers add up to <b>20,981</b>, more than double the 10,000 orders there really are. Almost every order is counted in several groups. The fix is to choose a rule and state it: for example, split the <i>items</i> (each item has exactly one category), or assign each order to the category with the most value.</div>
<div class="callout watch"><b>Test 3: orders by delivery status. Fails: gap.</b> The delivery statuses (Delivered, In Transit, Delayed, Failed) cover all 9,500 deliveries. But there are 10,000 orders. <b>500 orders have no delivery record at all</b>, and every one of them is Cancelled. They fit none of the four branches. A split by delivery status would quietly leave out exactly the orders you are studying. The fix is to add a branch for “no delivery record”, or to start from the orders, not the deliveries.</div>
<p>Notice the Test 3 trap from Lesson 1.4 appearing again in a different disguise. That is not a coincidence: gaps and overlaps are how silent errors get into analysis.</p>`
    },
    {
      id: 'fd-2-4-ex1',
      type: 'exercise',
      kind: 'sort',
      title: 'Sort the complaints into the right branch',
      body: `<p>Here are eight things customers might complain about. Place each one into the branch of the tree where it belongs: <b>product</b>, <b>delivery</b>, <b>customer service</b> or <b>payment</b>.</p>`,
      buckets: ['Product', 'Delivery', 'Customer service', 'Payment'],
      items: [
        { text: 'The wrong item arrived in the parcel', bucket: 0, why: 'The problem is with what was supplied or packed. That is a product problem.' },
        { text: 'One item was missing from the parcel', bucket: 0, why: 'Something that should have been in the order was not. A product problem.' },
        { text: 'The parcel arrived five days late', bucket: 1, why: 'A problem with how and when the order moved. That is delivery.' },
        { text: 'The parcel was damaged on the way to the customer', bucket: 1, why: 'Damage in transit is a delivery problem. (Damage that was already there when the order was packed would be a product problem.)' },
        { text: 'Nobody replied to my message for three days', bucket: 2, why: 'It is about how the company talks to its customers. A customer service problem.' },
        { text: 'The support agent was rude to me', bucket: 2, why: 'A problem with an interaction with staff. Customer service.' },
        { text: 'I was charged twice for the same order', bucket: 3, why: 'Money was taken wrongly. A payment problem.' },
        { text: 'My refund never arrived', bucket: 3, why: 'A problem with returning money. A payment problem.' }
      ],
      hints: [
        'Ask: is the problem with what was supplied, with how it travelled, with how people communicated, or with how money moved?',
        'Two items belong in each branch. Notice that the damage example says “on the way”, which decides where it goes.'
      ],
      solution: `<p><b>Product:</b> the wrong item, and the missing item.<br><b>Delivery:</b> the parcel five days late, and the one damaged on the way.<br><b>Customer service:</b> no reply for three days, and the rude agent.<br><b>Payment:</b> charged twice, and the refund that never arrived.<br>One tip: the “damaged” case could fit two branches (product or delivery). A MECE tree needs a clear rule, such as “damaged in transit means delivery, damaged on arrival from the packing means product”.</p>`
    },
    {
      id: 'fd-2-4-ex2',
      type: 'exercise',
      kind: 'pick',
      title: 'Which splits are MECE?',
      body: `<p>Test each split against TradeFlow’s real records. Tick <b>every</b> split that is mutually exclusive <b>and</b> collectively exhaustive.</p>`,
      options: [
        'Split TradeFlow’s orders by the country of the customer: Ghana, Kenya, Nigeria, Rwanda and South Africa.',
        'Split complaints into “Delivery problems”, “Kenya problems” and “Weekend problems”.',
        'Split all 10,000 orders by delivery status: Delivered, In Transit, Delayed and Failed.',
        'Split the 1,406 orders from January to June 2026 by the role of the employee who handled each one.',
        'Split orders by product category, counting each order once for every category it contains.',
        'Split the 10,000 orders by payment method: Mobile Money, Card, Bank Transfer and Cash on Delivery.'
      ],
      correct: [0, 3, 5],
      why: [
        'MECE. Every order belongs to one customer, who lives in exactly one of the five countries.',
        'Not MECE. It mixes type, place and time, so one case can fit all three branches.',
        'Not MECE: a gap. The four statuses cover only 9,500 deliveries. 500 orders have no delivery record and fit no branch.',
        'MECE. Each order has exactly one handler, and 280 + 270 + 302 + 287 + 267 = 1,406, all of the orders.',
        'Not MECE: an overlap. 86% of orders include items from more than one category, so the five counts add up to 20,981 for only 10,000 orders.',
        'MECE. Each order has exactly one payment, and the four methods together account for all 10,000 orders.'
      ],
      hints: [
        'For each split, ask two questions: could one case fit two branches? And is there a case that fits none?',
        'Three splits pass. The three that fail do so because of mixed principles, a gap (the 500 orders), and an overlap (86% of orders).'
      ],
      solution: `<p>The three MECE splits: by customer country, by the role handling the order, and by payment method. The three failures: mixing type, place and time; splitting all orders by delivery status (a gap of 500 orders); and splitting orders by category while counting each order once per category (a large overlap).</p>`
    },
    {
      id: 'fd-2-4-ex3',
      type: 'exercise',
      kind: 'order',
      title: 'Put the MECE check in order',
      body: `<p>Whenever you build a split, there is a short routine for testing it. The steps are jumbled. Use the arrows to put them in the right order.</p>`,
      steps: [
        'State the one rule you are splitting by',
        'List the branches that follow from that rule',
        'Check for overlap: could any one case fit in two branches?',
        'Check for gaps: is there any case that fits in none?',
        'Fix the split, for example by adding an “other” branch or sharpening a rule, and test it again'
      ],
      why: [
        'First, choose one principle. This avoids the most common way of breaking MECE.',
        'Write down the parts that the rule produces.',
        'The overlap check: try to find a case that belongs in two places.',
        'The gap check: try to find a case that belongs nowhere.',
        'Repair whatever the checks revealed, then test again, because fixing one problem can create another.'
      ],
      hints: [
        'Start with choosing the rule, then listing the branches, then testing them, and finish with repairing.',
        'The order is: one rule, list the branches, check overlap, check gaps, then fix and re-test.'
      ],
      solution: `<p>The order is: <b>one rule</b>, <b>list the branches</b>, <b>check overlap</b>, <b>check gaps</b>, then <b>fix and re-test</b>. The two checks are the heart of it. A split that has not been tested for both overlaps and gaps has only been guessed.</p>`
    },
    {
      id: 'fd-2-4-ex4',
      type: 'exercise',
      kind: 'sort',
      title: 'Place the hypotheses on the cancellation tree',
      body: `<p>Here are eight possible reasons why more TradeFlow orders end as Cancelled. Place each one on the branch of the tree where it belongs, using the stage of the order’s journey: <b>at ordering</b>, <b>at handling</b>, <b>at payment</b>, or <b>at dispatch and delivery</b>.</p>`,
      buckets: ['At ordering', 'At handling', 'At payment', 'At dispatch and delivery'],
      items: [
        { text: 'Customers in one country change their minds more often than customers elsewhere', bucket: 0, why: 'It is about customers’ behaviour at the moment of ordering.' },
        { text: 'Some products cost more than customers expected when they placed the order', bucket: 0, why: 'A surprise at the time of ordering, before anything has been processed.' },
        { text: 'Orders handled by one team are confirmed more slowly than others', bucket: 1, why: 'It is about how the order is processed after it arrives.' },
        { text: 'Staff enter order details incorrectly, so the order has to be cancelled', bucket: 1, why: 'A processing mistake, which belongs to handling.' },
        { text: 'Customers who pay with one method are more likely to have the payment fail', bucket: 2, why: 'It is about how the order is paid.' },
        { text: 'Payments are approved so slowly that some orders time out', bucket: 2, why: 'A problem in the payment step.' },
        { text: 'No courier is available in some areas, so the parcel cannot be dispatched', bucket: 3, why: 'It is about whether the parcel can leave and reach the customer.' },
        { text: 'Couriers fail to collect parcels from the warehouse on time', bucket: 3, why: 'A problem at dispatch, so it belongs with delivery.' }
      ],
      hints: [
        'Ask: at which moment in the order’s journey does this problem happen: when it is placed, processed, paid, or sent?',
        'Two hypotheses belong at each stage. The words “enter”, “confirmed” and “handled” point to handling; “payment” and “approved” point to payment.'
      ],
      solution: `<p><b>At ordering:</b> country behaviour, and surprise prices.<br><b>At handling:</b> slower confirmation, and incorrect details.<br><b>At payment:</b> a payment method that fails, and slow approvals.<br><b>At dispatch and delivery:</b> no courier available, and couriers not collecting parcels.<br>Notice that a tree like this makes it obvious which branches the records can test (country, payment method, the role) and which need a conversation with people (slow approvals, courier availability).</p>`
    },
    {
      id: 'fd-2-4-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Build a MECE tree of causes for the complaints problem',
      body: `<p>Here is your Part 5 from the Chapter 2 mini-project, in the platform’s words. <b>Customer complaints have gone up.</b> Break the possible causes into a MECE structure.</p>
<p>Write the structure as a list: a <b>top level</b> with one organising rule, at least <b>three branches</b>, and at least <b>two sub-causes</b> under each. Then write one sentence saying how you checked for overlaps and gaps. Aim for at least 70 words.</p>`,
      placeholder: 'My rule for the top level is... Branch 1: ... (sub-causes: ... , ...)\nBranch 2: ...\nI checked for overlaps and gaps by...',
      minWords: 70,
      criteria: [
        'You stated one clear organising rule for the top level',
        'You have at least three branches that follow from that rule',
        'No case would obviously fit in two branches, or you said how you would decide between them',
        'No major class of cause is missing, or you included an “other” branch',
        'Each branch has at least two sub-causes, and you described how you checked for overlaps and gaps'
      ],
      pass: 4,
      hints: [
        'A simple rule for complaints is the type of problem the customer experienced. List the types, then think of what could sit under each.',
        'If one cause could fit two branches (like “damaged item”), write the rule that decides which branch it goes in.'
      ],
      solution: `<p>A model answer:</p>
<p><b>Rule:</b> split by the type of problem the customer experienced. <b>Product:</b> quality below expectations; wrong item; missing item. <b>Delivery:</b> late; damaged in transit; lost. <b>Customer service:</b> slow reply; unhelpful or rude interaction. <b>Payment:</b> wrong charge; failed refund. <b>Website or app:</b> checkout errors; wrong prices shown. <b>Other:</b> anything that fits none of the above, so that nothing is lost.</p>
<p><b>Check:</b> one case could fit two branches, such as a damaged item. I settle it with a rule: damaged in transit counts as delivery, and damaged when it left the warehouse counts as product. I also looked for gaps by asking what a customer could complain about that is not on this list, which is why I added the website and an “other” branch.</p>`
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>You put your tree on Amina’s desk. She looks at it for a moment, then points at the payment branch. “Nobody mentioned that in the meeting,” she says. “Good thing you drew the whole map.” Whatever turns out to be true, you now know which corners of the business have been checked, and which have not.</p>
<p>In this lesson you learned to:</p>
<ul>
<li>Explain MECE: parts that do not overlap and together cover everything</li>
<li>Split a problem using one principle at a time, and build an issue tree down to things you can test or ask about</li>
<li>Test a split for overlaps and for gaps, using real data</li>
<li>Spot the common failures: mixed principles, overlapping categories, and a branch that leaves out a group of cases</li>
</ul>
<p><b>Interview-style questions:</b></p>
<ol>
<li>What is MECE, and why would you use it?</li>
<li>How would you break down a vague problem such as “revenue is down”?</li>
<li>How do you check that your categories do not overlap and leave no gaps?</li>
<li>What do you do when a case does not fit any of your categories?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> MECE stands for Mutually Exclusive, Collectively Exhaustive. It means breaking a problem into parts that do not overlap and together cover every possibility. I use it so that I do not double-count anything and do not miss a whole class of cause.</p>
<p><b>2.</b> I would pick one principle and split. For example, revenue is the number of orders multiplied by the average value of an order, so I can ask which of the two changed. Then I split each further, for example by country, by new against returning customers, or by product. I stop when each branch can be tested with data or checked with a person.</p>
<p><b>3.</b> I test them. For overlaps, I try to find a case that fits two branches, and I check whether the counts add up to more than the total. For gaps, I check whether the counts add up to less than the total, and ask what kind of case would fit nowhere. For example, splitting orders by delivery status would leave out the orders with no delivery record.</p>
<p><b>4.</b> I treat it as a signal that the split has a gap. I either add a branch for it, such as “other” or “no record”, or sharpen the definitions. Then I test the split again, because fixing one problem can create another.</p>
</details>
<p><b>Coming next, Lesson 2.5: Know what you know.</b> Your tree has branches, and each branch holds a hypothesis. How do you keep yourself honest about which ones are verified and which are only assumed? And what are the ways that smart, careful people still fool themselves? You will meet confirmation bias, survivorship, and a famous puzzle in which a trend reverses when you split the data.</p>`
    }
  ]
});
