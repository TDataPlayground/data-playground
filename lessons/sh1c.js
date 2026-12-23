LESSONS.push({
  id: 'sh-1-3', track: 'spreadsheets', lang: 'sheet', sheet: 'tradeflow_ch5_sample', tables: [],
  title: '1.3 Cell references: what moves and what stays',
  intro: 'Amina wants a fee worked out for all 30 orders in your sample. You could type 30 formulas. Or you could write one and copy it down.',
  steps: [
    { type: 'explain', title: 'Two kinds of directions', body: '<p>“Walk two blocks from where you stand” depends on where you start. “Go to 15 Broad Street” never changes.</p><p>A <b>relative</b> reference such as <code>F2</code> is the first kind. Copy it one row down and it becomes <code>F3</code>. An <b>absolute</b> reference such as <code>$I$1</code> is the second kind. The dollar signs lock the column and the row.</p>' },
    { type: 'try', title: 'Watch a formula move', body: '<p>Click <b>H2</b>. Press <b>Copy down</b>, then click H3 and H4 and read the formula bar.</p>', cells: { H1: 'Amount copy', H2: '=F2' }, select: 'H2' },
    { type: 'check', id: 'sh-1-3-c1', body: '<p>You copy <code>=F2*$I$1</code> from row 2 to row 3. What does row 3 hold?</p>', options: ['=F2*$I$1', '=F3*$I$1', '=F3*$I$2'], answer: 1, why: ['F2 has no dollar signs, so it moves down with the formula.', 'F2 moves to F3, while $I$1 stays locked.', '$I$1 is locked, so it cannot become $I$2.'] },
    { type: 'exercise', id: 'sh-1-3-ex1', title: 'A delivery fee for every order', body: '<p>In <b>H2</b>, work out 10% of the order amount in F2. Copy it down to row 31.</p>', cells: { H1: 'Fee (10%)' }, select: 'H2', target: 'H2:H31', solution: '=F2*0.1', hints: ['Start with = and point at the amount.', '10% is the same as 0.1.'] },
    { type: 'exercise', id: 'sh-1-3-ex2', title: 'VAT from one rate cell', body: '<p>The VAT rate is in <b>I1</b>. In H2, work out the VAT on F2 using that cell, then copy it down to row 31.</p>', cells: { H1: 'VAT', I1: '0.075' }, vary: { I1: '0.2' }, select: 'H2', target: 'H2:H31', solution: '=F2*$I$1', hints: ['The amount should move down. The rate should not.', 'Put dollar signs on both parts of I1.'] }
  ]
});
