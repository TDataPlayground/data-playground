(function () {
  const names = ['18-24', '25-34', '35-44', '45-54', '55+', 'Unknown'];
  const base = { N1: 'Age group', O1: 'Group', O8: 'Total' };
  for (let r = 2; r <= 61; r++) base['N' + r] = '=IFS(G' + r + '="","Unknown",G' + r + '<18,"Under 18",G' + r + '<=24,"18-24",G' + r + '<=34,"25-34",G' + r + '<=44,"35-44",G' + r + '<=54,"45-54",TRUE,"55+")';
  const P = { P1: 'Customers', P8: '=SUM(P2:P7)' }, Q = { Q1: 'Total spend', Q8: '=SUM(Q2:Q7)' }, R = { R1: 'Average spend' }, S = { S1: 'Share of customers' };
  names.forEach((n, i) => {
    const r = i + 2;
    base['O' + r] = n;
    P['P' + r] = '=COUNTIF($N$2:$N$61,O' + r + ')';
    Q['Q' + r] = '=SUMIF($N$2:$N$61,O' + r + ',$K$2:$K$61)';
    R['R' + r] = '=AVERAGEIF($N$2:$N$61,O' + r + ',$K$2:$K$61)';
    S['S' + r] = '=P' + r + '/$P$8';
  });
  const cells = (...x) => Object.assign({}, base, ...x);
  LESSONS.push({
    id: 'sh-3-3', track: 'spreadsheets', lang: 'sheet', sheet: 'tradeflow_ch6_customers_clean', tables: [],
    title: '3.3 Age groups: volume is not value',
    intro: `Marketing is ready to print. “Our biggest age group is 25 to 34, so that is our target. Right?” It sounds obvious. Check before they spend the money.`,
    steps: [
      { type: 'explain', title: 'Two different winners', body: `<p>A food seller has many students buying small plates and a few offices ordering for twenty. The students are the biggest <b>crowd</b>. The offices may bring the most <b>money</b>.</p><p><b>Volume</b> means how many. <b>Value</b> means how much. A campaign plan needs both.</p>` },
      { type: 'explain', title: 'The layout', body: `<p>Column <b>N</b> holds each customer’s age group, built the way you did in Lesson 2.6. Your summary table starts at column <b>O</b>.</p><p>Keep the <b>Unknown</b> row. Without it the table would not add up to 60.</p>` },
      { type: 'exercise', id: 'sh-3-3-ex1', title: 'Customers per group', body: `<p>In <b>P2</b>, count the customers in each age group. Copy down to row 7. P8 should read 60.</p>`, cells: cells({ P1: 'Customers', P8: '=SUM(P2:P7)' }), vary: { G2: '' }, select: 'P2', target: 'P2:P7', solution: '=COUNTIF($N$2:$N$61,O2)', hints: ['The age group is in column N.', 'Lock the range.'] },
      { type: 'exercise', id: 'sh-3-3-ex2', title: 'Spend per group', body: `<p>In <b>Q2</b>, total the spend for each group. Copy down to row 7.</p>`, cells: cells(P, { Q1: 'Total spend', Q8: '=SUM(Q2:Q7)' }), vary: { G2: '' }, select: 'Q2', target: 'Q2:Q7', solution: '=SUMIF($N$2:$N$61,O2,$K$2:$K$61)', hints: ['Match N, add K.', 'SUMIF.'] },
      { type: 'exercise', id: 'sh-3-3-ex3', title: 'Average spend', body: `<p>In <b>R2</b>, find the average spend in each group. Copy down to row 7.</p>`, cells: cells(P, Q, { R1: 'Average spend' }), vary: { G2: '' }, select: 'R2', target: 'R2:R7', solution: '=AVERAGEIF($N$2:$N$61,O2,$K$2:$K$61)', hints: ['AVERAGEIF has the same shape as SUMIF.', 'Lock both data ranges.'] },
      { type: 'check', id: 'sh-3-3-c1', body: `<p>The 55+ group has the highest average, ₦723,000. It contains one customer. What do you do?</p>`, options: ['Target everyone over 55', 'Report it with the count and draw no conclusion from one person', 'Delete the customer'], answer: 1, why: ['One person is not a pattern.', 'The count shows how little the average can tell you.', 'The record is real.'] },
      { type: 'exercise', id: 'sh-3-3-ex4', title: 'Share of customers', body: `<p>In <b>S2</b>, work out each group’s share of customers. Copy down to row 7.</p>`, cells: cells(P, Q, R, { S1: 'Share of customers' }), vary: { G2: '' }, select: 'S2', target: 'S2:S7', solution: '=P2/$P$8', hints: ['Group count divided by the total.', 'The total is in P8.'] },
      { type: 'exercise', id: 'sh-3-3-ex5', title: 'Share of spend', body: `<p>In <b>T2</b>, work out each group’s share of spend. Copy down to row 7. Compare with column S.</p>`, cells: cells(P, Q, R, S, { T1: 'Share of spend' }), vary: { K2: '999999' }, select: 'T2', target: 'T2:T7', solution: '=Q2/$Q$8', hints: ['Group spend divided by total spend.', 'Lock Q8.'] },
      { type: 'explain', title: 'What the table says', body: `<p><b>25-34</b>: 45% of customers, about 22% of spend.<br><b>35-44</b>: 33% of customers, about 43% of spend, the most money.<br><b>45-54</b>: 8% of customers, about 27% of spend, only 5 people.</p><p>So the biggest group is not the most valuable one.</p>` },
      { type: 'check', id: 'sh-3-3-c2', body: `<p>Which advice to Marketing is best supported?</p>`, options: ['Target only 25-34, the biggest group', 'Consider 35-44 for value and 25-34 for reach, and test before spending heavily', 'Ignore age completely'], answer: 1, why: ['It overlooks where most money came from.', 'It matches each group to a goal and admits what is untested.', 'The groups differ, so age is worth examining.'] },
      { type: 'explain', title: 'Watch-outs', body: `<p><b>Small groups.</b> Always show the count beside an average.<br><b>Unknown.</b> 6 customers have no usable age.<br><b>Age is not the cause.</b> Older customers spending more here does not show that age makes them spend.</p>` },
      { type: 'explain', title: 'What you tell Marketing', body: `<p>“The 25 to 34 group is our largest, 27 of 60 customers, but 35 to 44 brought the most spend, about 43%. For reach, use 25 to 34. For value, start with 35 to 44. The older groups are too small to judge.”</p>` },
      { type: 'explain', title: 'What you can do now', body: `<p>You can separate volume from value, respect small groups and match a finding to a goal.</p>` },
      { type: 'explain', title: 'Interview questions', body: `<p><b>1. Largest segment or most valuable?</b><br>Largest is by count, most valuable by spend. I report both.</p><p><b>2. Why show sample size?</b><br>Averages from a few records are unstable.</p><p><b>3. Correlation or cause?</b><br>A pattern between two things does not prove one produces the other.</p><p><b>4. What would you test next?</b><br>A small campaign to each group, comparing response and cost.</p>` },
      { type: 'explain', title: 'Coming next', body: `<p>“How many Premium customers are in Nigeria?” Next you look at two things at once.</p>` }
    ]
  });
})();
