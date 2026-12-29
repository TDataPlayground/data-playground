(function () {
  const names = ['Nigeria', 'Ghana', 'Kenya', 'South Africa', 'Rwanda'];
  const base = { O1: 'Country', O7: 'Total' };
  const P = { P1: 'Customers', P7: '=SUM(P2:P6)' }, Q = { Q1: 'Total spend', Q7: '=SUM(Q2:Q6)' }, R = { R1: 'Average spend' };
  names.forEach((n, i) => {
    const r = i + 2;
    base['O' + r] = n;
    P['P' + r] = '=COUNTIF($E$2:$E$61,O' + r + ')';
    Q['Q' + r] = '=SUMIF($E$2:$E$61,O' + r + ',$K$2:$K$61)';
    R['R' + r] = '=AVERAGEIF($E$2:$E$61,O' + r + ',$K$2:$K$61)';
  });
  const cells = (...x) => Object.assign({}, base, ...x);
  LESSONS.push({
    id: 'sh-3-1', track: 'spreadsheets', lang: 'sheet', sheet: 'tradeflow_ch6_customers_clean', tables: [],
    title: '3.1 Which markets are strongest?',
    intro: `Amina looks at your clean file. “Great. Now tell me something useful. The strategy meeting is at 3pm. Which countries are our strongest markets?” The data can be trusted. Now it has to answer.`,
    steps: [
      { type: 'explain', title: 'From rows to an answer', body: `<p>Sixty rows are not an answer. A manager needs one line per country.</p><p>A <b>summary table</b> does that, like a teacher turning sixty scripts into a result sheet by class. Each row is a group. Each column answers one question about it.</p>` },
      { type: 'explain', title: '“Strong” can mean three things', body: `<p><b>How many</b> customers? That is reach.<br><b>How much</b> did they spend in total? That is money.<br><b>How much</b> does a typical one spend? That is value per customer.</p><p>Decide which you mean before you answer. They can point to different countries.</p>` },
      { type: 'explain', title: 'The layout', body: `<p>The cleaned data is in columns A to L, rows 2 to 61. Scroll right to column <b>O</b> for your summary table. Countries are column E and spend is column K.</p><p>The data ranges are locked with $ so every row of your table reads all 60 customers.</p>` },
      { type: 'exercise', id: 'sh-3-1-ex1', title: 'Customers per country', body: `<p>In <b>P2</b>, count the customers in the country named in O2. Copy down to row 6. Check that P7 reads 60.</p>`, cells: cells({ P1: 'Customers', P7: '=SUM(P2:P6)' }), vary: { E2: 'Rwanda' }, select: 'P2', target: 'P2:P6', solution: '=COUNTIF($E$2:$E$61,O2)', hints: ['COUNTIF on the country column.', 'Lock the range, leave O2 free.'] },
      { type: 'exercise', id: 'sh-3-1-ex2', title: 'Spend per country', body: `<p>In <b>Q2</b>, total the spend for each country. Copy down to row 6. Q7 should read 12,715,700.</p>`, cells: cells(P, { Q1: 'Total spend', Q7: '=SUM(Q2:Q6)' }), vary: { E2: 'Rwanda' }, select: 'Q2', target: 'Q2:Q6', solution: '=SUMIF($E$2:$E$61,O2,$K$2:$K$61)', hints: ['Look in E, match O2, add K.', 'Both data ranges are locked.'] },
      { type: 'exercise', id: 'sh-3-1-ex3', title: 'Average spend per customer', body: `<p>In <b>R2</b>, find the average spend for each country. Copy down to row 6.</p>`, cells: cells(P, Q, { R1: 'Average spend' }), vary: { E2: 'Rwanda' }, select: 'R2', target: 'R2:R6', solution: '=AVERAGEIF($E$2:$E$61,O2,$K$2:$K$61)', hints: ['Same three parts as SUMIF.', 'Use AVERAGEIF.'] },
      { type: 'explain', title: 'A blank that matters', body: `<p>Two spend cells are empty. <code>AVERAGEIF</code> skips them, so Nigeria’s average uses 13 of its 14 customers, and Kenya’s uses 11 of 12.</p><p>So total divided by customers will not equal the average for those two. Say which you used: here it is the average of <b>known</b> spend.</p>` },
      { type: 'explain', title: 'Shares give numbers meaning', body: `<p>Is 2,824,000 a lot? Compare it with the whole.</p><p>A <b>share</b> is the part divided by the total: <code>=P2/$P$7</code>. The total is locked. A result of 0.233 means 23.3 percent. In Google Sheets, press the % button to show it that way.</p>` },
      { type: 'exercise', id: 'sh-3-1-ex4', title: 'Share of customers', body: `<p>In <b>S2</b>, work out each country’s share of customers. Copy down to row 6.</p>`, cells: cells(P, Q, R, { S1: 'Share of customers' }), vary: { E2: 'Rwanda' }, select: 'S2', target: 'S2:S6', solution: '=P2/$P$7', hints: ['Part divided by total.', 'Lock the total in P7.'] },
      { type: 'exercise', id: 'sh-3-1-ex5', title: 'Share of spend', body: `<p>In <b>T2</b>, work out each country’s share of total spend. Copy down to row 6.</p>`, cells: cells(P, Q, R, { T1: 'Share of spend' }), vary: { K2: '999999' }, select: 'T2', target: 'T2:T6', solution: '=Q2/$Q$7', hints: ['Use the spend column of your table.', 'The total is in Q7.'] },
      { type: 'check', id: 'sh-3-1-c1', body: `<p>Ghana has 20% of customers but about 10% of spend. South Africa has 20% of customers and about 41% of spend. What does this show?</p>`, options: ['South African customers in this file spend far more each', 'Ghana has fewer customers', 'Ghana is a bad market'], answer: 0, why: ['Same number of customers, very different money.', 'Both have 12.', 'Sixty customers cannot show that, and there are no cost figures.'] },
      { type: 'check', id: 'sh-3-1-c2', body: `<p>Which is the best one-line answer for Amina?</p>`, options: ['Nigeria is our strongest market', 'South Africa leads on spend with about 41%, while Nigeria has the most customers', 'All countries are similar'], answer: 1, why: ['Strongest in what?', 'It names the measure for each claim.', 'Spend differs widely.'] },
      { type: 'explain', title: 'Watch-outs', body: `<p><b>Always reconcile.</b> Customers must total 60 and spend 12,715,700.<br><b>Small groups.</b> One big spender can lift a country of 10 or 12.<br><b>Past, not promise.</b> This shows what was spent, not what a campaign will earn.</p>` },
      { type: 'explain', title: 'What you tell Amina', body: `<p>“South Africa brought the most: ₦5,167,000, about 41% of spend, from 12 of 60 customers. Nigeria has the most customers, 14. Ghana has as many customers as South Africa but about 10% of spend. These come from 60 customers, with two spends unknown.”</p>` },
      { type: 'explain', title: 'In Google Sheets', body: `<p>Put the table on a new tab named <b>Analysis</b>. To reach the data from there, name the tab first: <code>=COUNTIF(Cleaned_Data!E:E,A3)</code>. <code>E:E</code> means the whole of column E.</p>` },
      { type: 'explain', title: 'What you can do now', body: `<p>You can build a group summary, use three measures of strength, add shares, reconcile the totals and state a finding.</p>` },
      { type: 'explain', title: 'Interview questions', body: `<p><b>1. How would you compare markets?</b><br>Customers, total spend, spend per customer and shares, with the sample size.</p><p><b>2. Total or average?</b><br>Total shows where money is. Average shows what a customer is worth.</p><p><b>3. How do you check a summary?</b><br>Its totals must match the source.</p><p><b>4. What is a finding compared with an insight?</b><br>A finding states a number. An insight says why it matters to a decision.</p>` },
      { type: 'explain', title: 'Coming next', body: `<p>“Which customer segment drives the money?” Next you study Premium, Standard and Basic.</p>` }
    ]
  });
})();
