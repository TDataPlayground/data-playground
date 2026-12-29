(function () {
  const E = (cell, word) => 'EXACT(' + cell + ',"' + word + '")';
  const tests = [
    ['=AND(COUNTA(A2:A62)=60,COUNTIF(A2:A62,"TF-C008")=1)', 'Duplicate: you need 60 records with TF-C008 once. Delete row 34.'],
    ['=AND(' + [E('E7','Nigeria'), E('E8','Nigeria'), E('E42','Nigeria'), E('E43','Ghana'), E('E55','South Africa')] + ')', 'Countries are not all clean. Check NG, GH, SA and the capitals.'],
    ['=AND(' + [E('F10','Lagos'), E('F13','Accra'), E('F48','Accra')] + ')', 'Cities still have capital or space problems.'],
    ['=AND(' + [E('L27','Premium'), E('L28','Basic'), E('L46','Premium'), E('L54','Standard')] + ')', 'Segments still have typos or odd capitals.'],
    ['=AND(' + [E('H12','Female'), E('H13','Male'), E('H52','Male'), E('H53','Female'), E('B22','Rotimi Adebayo')] + ')', 'Check gender, and the name with extra spaces in row 22.'],
    ['=AND(COUNTIF(G2:G61,"<18")+COUNTIF(G2:G61,">100")=0,COUNTBLANK(G2:G61)=6)', 'Ages: clear the three impossible values, leaving 6 empty.'],
    ['=COUNTIF(K2:K61,"<0")=0', 'A negative spend remains. Clear it.'],
    ['=AND(I35="2023-10-15",I36="2023-10-23")', 'Two dates still need the year-month-day form.'],
    ['=SUM(K2:K61)=12715700', 'Total spend should be 12,715,700. Check the two amounts stored as text.']
  ];
  LESSONS.push({
    id: 'sh-2-7', track: 'spreadsheets', lang: 'sheet', sheet: 'tradeflow_ch6_customers_messy', tables: [],
    title: '2.7 Capstone: clean it and prove it',
    intro: `Friday. Marketing plans its campaign this afternoon. Amina says, “They need to trust this data. Give me the clean file and a short account of what you changed. Give them a reason to believe it.” This is your whole Module 2 in one job.`,
    steps: [
      { type: 'explain', title: 'The process', body: `<p>Work in this order, like a cook who washes before cutting:</p><p>1. Keep the raw copy.<br>2. Audit and record the “before” figures.<br>3. Remove duplicates.<br>4. Make text consistent.<br>5. Deal with missing and impossible values.<br>6. Fix numbers and dates.<br>7. Validate.<br>8. Write what you did.</p>` },
      { type: 'exercise', id: 'sh-2-7-ex1', title: 'Before: records', body: `<p>In <b>O2</b>, count the records in the messy file, rows 2 to 62.</p>`, cells: { O1: 'Before' }, vary: { A62: '' }, select: 'O2', target: 'O2', solution: '=COUNTA(A2:A62)', hints: ['Count the IDs.', 'COUNTA.'] },
      { type: 'exercise', id: 'sh-2-7-ex2', title: 'Before: total spend', body: `<p>In O2, total column K as it stands. You know this figure is wrong. Record it anyway, so you can show the change.</p>`, cells: { O1: 'Spend before' }, vary: { K2: '1' }, select: 'O2', target: 'O2', solution: '=SUM(K2:K62)', hints: ['A plain SUM.', 'Rows 2 to 62.'] },
      { type: 'exercise', id: 'sh-2-7-ex3', title: 'Before: impossible ages', body: `<p>In O2, count ages under 18 or over 100, in one formula.</p>`, cells: { O1: 'Bad ages' }, vary: { G2: '5' }, select: 'O2', target: 'O2', solution: '=COUNTIF(G2:G62,"<18")+COUNTIF(G2:G62,">100")', hints: ['Two COUNTIFs.', 'Add them together.'] },
      { type: 'exercise', id: 'sh-2-7-ex4', title: 'Clean the whole file', body: `<p>Now do all of it in this one grid: duplicate, country, city, segment, gender, names, ages, negative spend, text amounts and dates. Delete the duplicate at <b>row 34</b> first, so row numbers stay steady while you work.</p><p>Edit cells by hand, or use helper columns and <b>Copy as values</b>. Press <b>Check my answer</b> as often as you like: it names the next problem. Your work is lost if you leave the page, so finish in one sitting.</p>`, tools: true, select: 'A34', tests, hints: ['Use Lessons 2.2 to 2.5 in that order.', 'After deleting row 34, look at rows 7, 8, 42, 43 and 55 for country; 10, 13 and 48 for city; 27, 28, 46 and 54 for segment.', 'Gender: rows 12, 13, 52, 53. Name: 22. Ages: 17, 39, 58. Spend: 20, 37, 56, 59. Dates: 35 and 36.'] },
      { type: 'explain', title: 'The cleaning report', body: `<p>One page, four parts:</p><p><b>Overview.</b> 61 rows received, 60 customers after cleaning, 12 columns.<br><b>Changes.</b> Column, problem, number of cells, fix.<br><b>Still open.</b> 2 emails, 3 phones, 6 ages and 2 spends unknown, with who should follow up.<br><b>Sign-off.</b> Which checks passed, and what the data can and cannot support.</p>` },
      { type: 'check', id: 'sh-2-7-c1', body: `<p>Which line belongs in a good report?</p>`, options: ['I cleaned the data', 'Cleared 3 ages outside 18 to 100 (0, 7, 999); originals kept in Raw_Data', 'The data is now perfect'], answer: 1, why: ['It cannot be checked.', 'What changed, how many, by what rule, and where the original is.', 'No dataset can be proved perfect.'] },
      { type: 'check', id: 'sh-2-7-c2', body: `<p>Nigeria’s total rises after cleaning. A manager asks why. What is the best answer?</p>`, options: ['The formula was improved', 'Records under “NG” are now counted with Nigeria, and here is the before and after', 'Cleaning usually raises totals'], answer: 1, why: ['It does not explain the change.', 'A specific cause with evidence.', 'It can raise or lower them.'] },
      { type: 'check', id: 'sh-2-7-c3', body: `<p>Marketing wants to email everyone tomorrow. What should you flag?</p>`, options: ['2 customers have no email address', 'Nothing, the data is clean', '6 ages are unknown'], answer: 0, why: ['It directly affects what they plan to do.', 'Clean does not mean complete.', 'True, but it does not stop an email.'] },
      { type: 'explain', title: 'Build it for your portfolio', body: `<p>In Google Sheets, make three tabs: <b>Raw_Data</b>, <b>Cleaned_Data</b> and <b>Cleaning_Report</b>. Show the before and after figures side by side. An employer can then see how you think, not only your answer.</p>` },
      { type: 'explain', title: 'What you can do now', body: `<p>You have finished <b>Module 2</b>. You can take a messy file, clean it by a repeatable process, prove the result and explain it honestly.</p>` },
      { type: 'explain', title: 'Interview questions', body: `<p><b>1. Describe your cleaning process.</b><br>Preserve, audit, deduplicate, standardise, handle gaps and impossible values, convert types, validate, document.</p><p><b>2. How do you show cleaning mattered?</b><br>Before and after figures with the cause of each change.</p><p><b>3. What goes in a cleaning report?</b><br>Changes, counts, rules, open issues and checks.</p><p><b>4. When is data clean enough?</b><br>When it passes the checks that matter for the question, with limits stated.</p>` },
      { type: 'explain', title: 'Coming next', body: `<p>Amina reads your report and says, “Great. Now tell me something useful.” Module 3 is analysis.</p>` }
    ]
  });
})();
