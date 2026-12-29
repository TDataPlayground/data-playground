(function () {
  const base = { O1: 'Segment', O2: 'Premium', O3: 'Standard', O4: 'Basic', O5: 'Total' };
  const P = { P1: 'Customers', P5: '=SUM(P2:P4)' }, Q = { Q1: 'Total spend', Q5: '=SUM(Q2:Q4)' }, R = { R1: 'Share of customers' };
  for (let r = 2; r <= 4; r++) {
    P['P' + r] = '=COUNTIF($L$2:$L$61,O' + r + ')';
    Q['Q' + r] = '=SUMIF($L$2:$L$61,O' + r + ',$K$2:$K$61)';
    R['R' + r] = '=P' + r + '/$P$5';
  }
  const S = { S1: 'Share of spend', S2: '=Q2/$Q$5', S3: '=Q3/$Q$5', S4: '=Q4/$Q$5' };
  const cells = (...x) => Object.assign({}, base, ...x);
  LESSONS.push({
    id: 'sh-3-2', track: 'spreadsheets', lang: 'sheet', sheet: 'tradeflow_ch6_customers_clean', tables: [],
    title: '3.2 Segments: who drives the money?',
    intro: `The Marketing Manager has one budget. “Premium, Standard, Basic. Which group matters most to our revenue?” Your answer may decide where the money goes.`,
    steps: [
      { type: 'explain', title: 'What a segment is', body: `<p>A trader knows she has a few people who buy by the carton and many who buy one item. She does not treat them alike.</p><p>A <b>segment</b> is a group of customers who share a label or a behaviour. Here the file labels each one Premium, Standard or Basic, in column L.</p>` },
      { type: 'explain', title: 'Two shares, side by side', body: `<p>For each segment, ask two questions.</p><p><b>What share of customers</b> is it?<br><b>What share of spend</b> does it bring?</p><p>If the shares match, the group spends like everyone else. If the spend share is far larger, a few people carry much of the revenue. The <b>gap</b> is the finding.</p>` },
      { type: 'exercise', id: 'sh-3-2-ex1', title: 'Customers per segment', body: `<p>In <b>P2</b>, count the customers in each segment. Copy down to row 4. P5 should read 60.</p>`, cells: cells({ P1: 'Customers', P5: '=SUM(P2:P4)' }), vary: { L2: 'Basic' }, select: 'P2', target: 'P2:P4', solution: '=COUNTIF($L$2:$L$61,O2)', hints: ['The segment is in column L.', 'Lock the data range.'] },
      { type: 'exercise', id: 'sh-3-2-ex2', title: 'Spend per segment', body: `<p>In <b>Q2</b>, total the spend for each segment. Copy down to row 4.</p>`, cells: cells(P, { Q1: 'Total spend', Q5: '=SUM(Q2:Q4)' }), vary: { L2: 'Basic' }, select: 'Q2', target: 'Q2:Q4', solution: '=SUMIF($L$2:$L$61,O2,$K$2:$K$61)', hints: ['SUMIF: look in L, add K.', 'Match the name in O2.'] },
      { type: 'exercise', id: 'sh-3-2-ex3', title: 'Share of customers', body: `<p>In <b>R2</b>, divide each segment’s customers by the total. Copy down to row 4.</p>`, cells: cells(P, Q, { R1: 'Share of customers' }), vary: { L2: 'Basic' }, select: 'R2', target: 'R2:R4', solution: '=P2/$P$5', hints: ['The total is in P5.', 'Lock it.'] },
      { type: 'exercise', id: 'sh-3-2-ex4', title: 'Share of spend', body: `<p>In <b>S2</b>, work out each segment’s share of all spend. Copy down to row 4. Then compare columns R and S.</p>`, cells: cells(P, Q, R, { S1: 'Share of spend' }), vary: { K2: '999999' }, select: 'S2', target: 'S2:S4', solution: '=Q2/$Q$5', hints: ['Spend divided by total spend.', 'Lock Q5.'] },
      { type: 'check', id: 'sh-3-2-c1', body: `<p>Premium is about 23% of customers and 60% of spend. What is the clearest reading?</p>`, options: ['Most customers are Premium', 'A small group brings most of the spend', 'Premium prices are too high'], answer: 1, why: ['23% is under a quarter.', 'Fewer than one in four customers bring about three in five naira.', 'Nothing here is about prices.'] },
      { type: 'explain', title: 'An index: one number for the gap', body: `<p>Divide the share of spend by the share of customers. About <code>0.60 / 0.23 = 2.6</code>.</p><p>Above 1 means the group spends more than its size suggests. Below 1 means less. Basic is about <code>0.08 / 0.30 = 0.26</code>.</p>` },
      { type: 'exercise', id: 'sh-3-2-ex5', title: 'Build the index', body: `<p>In <b>T2</b>, divide share of spend by share of customers for each segment. Copy down to row 4.</p>`, cells: cells(P, Q, R, S, { T1: 'Spend index' }), vary: { K2: '999999' }, select: 'T2', target: 'T2:T4', solution: '=S2/R2', hints: ['Both shares are in your table.', 'Both move with the row, so no $ is needed.'] },
      { type: 'explain', title: 'Ask how the label was given', body: `<p>If TradeFlow calls a customer Premium <i>because</i> they spent a lot, then “Premium customers spend a lot” is true by definition and tells you little.</p><p>Here the ranges overlap: the smallest Premium spend is below the largest Standard spend. So spend alone does not set the label. Still, ask the owner how it is assigned before building a strategy on it.</p>` },
      { type: 'check', id: 'sh-3-2-c2', body: `<p>“So we should move the whole budget to Premium.” What is missing from this argument?</p>`, options: ['Nothing', 'The cost of keeping or winning customers, and how they respond to campaigns', 'A bigger font'], answer: 1, why: ['Past spend is not the return on a campaign.', 'Money should follow expected gain, which this file cannot show.', 'Presentation does not supply evidence.'] },
      { type: 'explain', title: 'Watch-outs', body: `<p><b>Shares must total 1.</b> Check both columns.<br><b>Concentration is a risk.</b> If much revenue rests on 14 people, losing two hurts.<br><b>Averages hide range.</b> Look at the smallest and largest in each segment.</p>` },
      { type: 'explain', title: 'What you tell the Marketing Manager', body: `<p>“Premium customers are 14 of 60, about 23%, and bring about 60% of spend, ₦7,649,000. Basic are 30% of customers and about 8%. I suggest protecting Premium first, and testing whether Standard customers can be moved up. We should check how segments are assigned and what campaigns cost.”</p>` },
      { type: 'explain', title: 'What you can do now', body: `<p>You can compare customer share with spend share, build an index, question a label and give advice with its limits.</p>` },
      { type: 'explain', title: 'Interview questions', body: `<p><b>1. Why compare two shares?</b><br>To see whether a group contributes more or less than its size.</p><p><b>2. What is revenue concentration?</b><br>A large part of revenue coming from few customers.</p><p><b>3. What would you check about segments?</b><br>The rule that assigns them, to avoid circular findings.</p><p><b>4. Finding to recommendation: what is needed?</b><br>Costs, likely response and the risk if you are wrong.</p>` },
      { type: 'explain', title: 'Coming next', body: `<p>“Which age group should our campaign target?” The column you engineered now earns its place.</p>` }
    ]
  });
})();
