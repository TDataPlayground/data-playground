LESSONS.push({
  id: 'fd-4-4',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '4.4 Communicate and support the decision: Stages 6 and 7',
  intro: `It is Thursday of your sixth week at TradeFlow. The analysis is done and the interpretations are written. Amina looks at the pile: tables for every country, delivery shares, category figures, a list of data quality findings. <i>“You have forty findings,”</i> she says. <i>“Mr. Okafor will give you twenty minutes before the board meeting. Which of them does he walk in with?”</i> (The conversation is <b>imagined</b>, but the numbers are real.) This is the stage where good analysis most often goes to waste. The best work in the world is worth nothing if the person who must act on it cannot understand it, or if nobody checks afterwards whether anything happened. This lesson covers the last two stages of the lifecycle, and then the five places where the whole chain tends to break.`,
  steps: [
    {
      type: 'explain',
      title: 'Stage 6: be the translator',
      body: `<p>You have spent days inside the data. Mr. Okafor has not. Your job is to be a <b>translator</b>: to carry the most important truths from the language of data into the language of decisions.</p>
<p>That means <b>leading with the insight, not the method</b>. A board does not need to hear how you attached each order’s country or why you left undated deliveries out of an average. It needs to hear what matters. Compare two openings for the same report.</p>
<div class="callout watch"><b>Opening A (the analyst’s way):</b> <i>“First I extracted the five tables, then I joined payments to customers to attach a country to each order, then I calculated totals for two 12-month periods…”</i></div>
<div class="callout analogy"><b>Opening B (the translator’s way):</b> <i>“TradeFlow’s revenue is flat, down 0.6% to 450.00M. But two markets are moving in opposite directions: Kenya is growing fast while its deliveries are slipping, and Nigeria has fallen sharply for reasons we do not yet understand.”</i></div>
<p>Opening B gives the board the story in two sentences. The method is still there, in the appendix, for anyone who asks.</p>
<p>Three more habits make a translator trustworthy.</p>
<ul>
<li><b>Say how sure you are.</b> “The data shows” is a fact. “The data suggests” points that way. “I believe, but would need more data” is a hunch worth testing. Do not mix them up.</li>
<li><b>Know your audience.</b> What does each person need to act? Not every table you built.</li>
<li><b>Choose the format on purpose.</b> A deck, a memo and a dashboard serve different readers.</li>
</ul>
<table class="mini">
<tr><th>Reader</th><th>What they need</th><th>A good format</th></tr>
<tr><td>Mr. Okafor and the board</td><td>The story, the decisions, and how solid it is</td><td>A deck of no more than ten slides, with the three key insights first</td></tr>
<tr><td>Amina, your manager</td><td>The method, the caveats and the open questions</td><td>A short memo with the audit flags</td></tr>
<tr><td>The Head of Logistics</td><td>The Kenya delay detail: which weeks, which regions</td><td>A focused table, and a conversation</td></tr>
<tr><td>The Finance Lead</td><td>The revenue definition, and the 897 orders that are Cancelled or Returned but marked Paid (141,520,209.85)</td><td>A short note with the three revenue totals from Lesson 3.3</td></tr>
</table>`
    },
    {
      id: 'fd-4-4-ex1',
      type: 'exercise',
      kind: 'sort',
      title: 'What goes up front, what supports it, and what stays out of the way?',
      body: `<p>You are building the board deck. Sort each item by where it belongs. <b>Lead with it</b> is a headline insight. <b>Support it</b> is evidence or a caveat that backs the headline. <b>Appendix</b> is for those who ask. All figures are real.</p>`,
      buckets: ['Lead with it', 'Support it', 'Appendix or leave out'],
      items: [
        { text: 'Revenue is flat, down 0.6%, but Kenya is growing while Nigeria is falling', bucket: 0, why: 'This is the whole story in a sentence. It goes first.' },
        { text: 'Kenya’s Delayed share has risen fastest, which suggests growth may be outpacing delivery capacity', bucket: 0, why: 'A key insight with a clear decision attached, so it goes up front, worded with the right level of certainty.' },
        { text: 'Nigeria’s revenue is down 16.2% in the latest half-year and we do not yet know why', bucket: 0, why: 'The board needs to know about the biggest fall, and that its cause is still open.' },
        { text: 'The table of revenue by country for both 12-month periods', bucket: 1, why: 'The evidence behind the headline. It supports, and does not lead.' },
        { text: 'The Delayed share by country, with the number of deliveries behind each', bucket: 1, why: 'The evidence for the Kenya insight, including how small the numbers are.' },
        { text: '897 Cancelled or Returned orders still show Paid, worth 141,520,209.85, so the report uses gross revenue and says so', bucket: 1, why: 'A caveat the reader must see, kept short, next to the numbers it affects.' },
        { text: 'Electronics fell 4.4%, the biggest money change of any category', bucket: 1, why: 'A real finding that backs up the story, but secondary to the three headlines.' },
        { text: 'The full list of data quality findings, including the 50 emails in capital letters', bucket: 2, why: 'Interesting to Amina, irrelevant to the board. Keep it in the appendix.' },
        { text: 'Which table each number came from, and how country was attached to each order', bucket: 2, why: 'Method belongs in the appendix, ready for anyone who asks.' },
        { text: 'Kenya’s gross payments for each of the last 12 months', bucket: 2, why: 'Too detailed for the board. The month-to-month swings are noise, which is exactly why the report compares periods.' }
      ],
      hints: [
        'Ask: would the board act differently if they only saw this? If yes, lead. If it backs up a lead, support. If it is method or minor detail, appendix.',
        'Three items lead, four support, and three go to the appendix.'
      ],
      solution: `<p><b>Lead with it:</b> flat revenue with Kenya up and Nigeria down; Kenya’s rising delays; Nigeria’s unexplained fall.<br><b>Support it:</b> the revenue-by-country table, the delivery shares with their counts, the 897-order caveat, and the Electronics fall.<br><b>Appendix:</b> the full data quality list, the table-and-method notes, and the monthly Kenya figures.</p>`
    },
    {
      id: 'fd-4-4-c1',
      type: 'check',
      title: 'An analyst builds a 45-page report with every finding. The CEO flips through it and says he has no time to read it before the board meeting. Which breakdown point is this?',
      body: `<p>Think about who the report was really written for.</p>`,
      options: [
        'Stage 1: the question was never clearly defined',
        'Stage 3: the data was not cleaned properly',
        'Stage 5: the findings were reported without interpretation',
        'Stage 6: the communication was designed for the analyst, not the audience'
      ],
      answer: 3,
      why: [
        'Nothing in the scenario says the question was unclear. The failure is in how the work was delivered.',
        'The problem is not the data. A perfectly clean 45-page report would still be unreadable to a busy CEO.',
        'The report may well contain interpretations. The issue is that the reader cannot find them in 45 pages.',
        'Yes. A report this long shows everything the analyst did, not what the CEO needs. The key insight is buried, and nobody reads to page 31.'
      ]
    },
    {
      id: 'fd-4-4-ex2',
      type: 'exercise',
      kind: 'sort',
      title: 'How sure are you? Shows, suggests, or needs more data',
      body: `<p>Sort each statement by the level of certainty it should be written with. <b>The data shows</b> means it is a plain fact in the records. <b>The data suggests</b> means the numbers point that way but other explanations exist. <b>I believe it, but would need more data</b> means a hunch that must be tested. All figures are real.</p>`,
      buckets: ['The data shows', 'The data suggests', 'I believe it, but would need more data'],
      items: [
        { text: 'Total gross payments were 450.00M in the last 12 months, down 0.6% on the 12 before', bucket: 0, why: 'A calculation straight from the records. A plain fact, given the stated definition.' },
        { text: 'Kenya’s Delayed share rose from 5.9% to 9.7% of deliveries', bucket: 0, why: 'A calculation from the records. It is the cause that is uncertain, not the number.' },
        { text: 'Kenya’s growth may be outpacing its delivery capacity', bucket: 1, why: 'Two real findings point this way, but the records cannot show capacity. It suggests, it does not show.' },
        { text: 'A 60-day window may be the wrong yardstick for TradeFlow’s second-order rate', bucket: 1, why: 'The 169-day typical gap points this way, but no benchmark exists to confirm it.' },
        { text: 'Nigeria’s fall may come from fewer active customers, but we would need order counts by customer to confirm', bucket: 2, why: 'A hunch with no supporting analysis yet. It needs more data before anyone leans on it.' },
        { text: 'The 897 Cancelled or Returned orders marked Paid may be refunds recorded in another system', bucket: 2, why: 'Plausible, but nothing in the records tests it. Only the payment team can confirm.' }
      ],
      hints: [
        'Ask: is it a number from the records (shows), a pattern that points somewhere but has other explanations (suggests), or a guess that no analysis has yet tested (needs more data)?',
        'Each level has exactly two statements.'
      ],
      solution: `<p><b>The data shows:</b> the 450.00M total, and the Kenya Delayed share rise.<br><b>The data suggests:</b> Kenya’s growth outpacing delivery capacity, and the 60-day window being the wrong yardstick.<br><b>I believe it, but would need more data:</b> Nigeria’s fall coming from fewer active customers, and the 897 payments being refunds recorded elsewhere.</p>`
    },
    {
      type: 'explain',
      title: 'Stage 7: the work ends with a decision, not a presentation',
      body: `<p>Most books stop at the presentation. But analysis does not end when you present. It ends when someone makes a decision, and acts on it, because of what you found.</p>
<p>Sometimes that is immediate. Mr. Okafor hears the Kenya insight and says: <i>“Look into extra delivery capacity for Kenya before the peak season.”</i> Sometimes it is slower: leadership needs time, asks questions you did not expect, or pushes back. And sometimes a decision is made from your work plus three other sources, so you never know how much weight yours carried. All of that is normal.</p>
<p>Three duties belong to Stage 7.</p>
<ol>
<li><b>Stay available.</b> Answer questions before, during and after the meeting. Prepare backup analysis for the questions you can predict, such as “is Nigeria’s fall fewer orders or smaller orders?”</li>
<li><b>Stay objective.</b> Your role is to support the decision, not to make it, and not to hope for a particular outcome. The moment you want the data to confirm a conclusion, you have lost the thing that makes you valuable.</li>
<li><b>Follow through.</b> Track what happened. If the board funds Kenyan delivery capacity, did the Delayed share come down? The baseline is already in your report: <b>9.7% (26 of 267 deliveries)</b> in January to June 2026. Without a baseline, you can never tell whether a decision worked.</li>
</ol>
<div class="callout tip"><b>Closing the loop.</b> A good habit: book a short debrief with Amina for the week after the meeting. Two questions: <i>What was decided?</i> and <i>What should we measure from here?</i> Over time, this teaches you which kinds of findings lead to real change, and which get lost in the noise.</div>`
    },
    {
      id: 'fd-4-4-ex3',
      type: 'exercise',
      kind: 'pick',
      title: 'Handling push-back',
      body: `<p>At the board meeting, a director says: <i>“Nigeria’s drop is surely just a data glitch.”</i> Tick <b>every</b> response a careful analyst would make.</p>`,
      options: [
        'Defend the finding loudly, and insist the director is wrong',
        'Show the evidence: the same fall appears in both comparisons, 8.3% over 12 months and 16.2% over the latest half-year',
        'Agree that it may be a glitch, and drop Nigeria from the report',
        'Say what is known and what is not: the fall is in the data, its cause is not, and offer to check what lies behind it',
        'Offer to test whether a data problem could explain it, and report back, since that cannot be ruled out from the numbers alone',
        'Promise the board that Nigeria will recover next quarter'
      ],
      correct: [1, 3, 4],
      why: [
        'Wrong. Defensiveness turns a discussion about evidence into an argument about people. Respond with evidence, not heat.',
        'Right. Two separate comparisons show the same direction, which a one-off glitch would struggle to do. This is evidence, calmly offered.',
        'Wrong. Dropping a real, large finding because someone doubts it is surrender, not honesty.',
        'Right. This is honest about certainty: the number is solid, the explanation is open, and you offer a way to find out.',
        'Right. A data problem really cannot be ruled out from the numbers alone, so saying so and offering to check is both honest and useful.',
        'Wrong. Nothing in the data supports a forecast of recovery. A promise like that gives the board false confidence.'
      ],
      hints: [
        'A careful analyst answers push-back with evidence, honesty about what is known, and an offer to check. She does not argue, surrender or promise.',
        'Three responses are good: show the evidence, separate known from unknown, and offer to test for a data problem.'
      ],
      solution: `<p>Good: show that the fall appears in both comparisons (8.3% and 16.2%); say that the fall is in the data but the cause is not known; and offer to test whether a data problem could explain it. Not good: arguing loudly, dropping the finding, or promising a recovery that nothing supports.</p>`
    },
    {
      type: 'explain',
      title: 'Where analyses break down: five breakdown points',
      body: `<p>Knowing the stages is half the skill. Knowing where they usually fail is the other half. These five breakdown points cover most of what goes wrong.</p>
<table class="mini">
<tr><th>Breakdown point</th><th>What it looks like</th><th>The habit that prevents it</th></tr>
<tr><td><b>1. Stage 1 is rushed</b></td><td>The question is vague and nobody pushed back. The analysis answers the wrong question perfectly. (The most common and most costly.)</td><td>Write the questions down and confirm them before touching data</td></tr>
<tr><td><b>2. Data problems found in Stage 4</b></td><td>Stages 2 and 3 were skipped. Halfway through the calculations you find that 1,239 deliveries have no date, and you start again</td><td>Check and prepare the data first. Pause when you feel sure it is fine</td></tr>
<tr><td><b>3. Findings without interpretation</b></td><td>A table of numbers is presented and the audience is left to work out the meaning. The meeting ends with no decision</td><td>Attach a “so what?” to every finding</td></tr>
<tr><td><b>4. Designed for the analyst, not the audience</b></td><td>A 45-page report, full of jargon, with the key insight on page 31</td><td>Lead with the insight, keep method in the appendix, know your reader</td></tr>
<tr><td><b>5. No follow-up</b></td><td>A decision is implied, then everyone moves on. Nobody checks what happened, so nobody learns</td><td>Book the debrief, record a baseline, track the outcome</td></tr>
</table>
<p>When you feel the urge to skip Stage 2 because the data is “probably fine”, or to send the deck without checking that the main insight is on the first slide, pause. These pauses are what make an analyst’s work reliable.</p>`
    },
    {
      id: 'fd-4-4-c2',
      type: 'check',
      title: 'An analyst presents a table of delivery shares by country. The room studies it in silence, and the meeting ends without any decision. Which breakdown point is it?',
      body: `<p>The numbers were correct and the table was neat. What was missing?</p>`,
      options: [
        'Breakdown point 1: the question was rushed',
        'Breakdown point 3: findings were reported without interpretation',
        'Breakdown point 5: nobody followed up after the meeting',
        'Breakdown point 2: data problems were found in the middle of the analysis'
      ],
      answer: 1,
      why: [
        'Nothing suggests the question was wrong. The analysis answered it. The failure comes after.',
        'Yes. A table says what happened, and leaves the room to work out what it means. Without a “so what?” attached, there is nothing to decide.',
        'Follow-up comes after a decision. Here, the meeting ended before any decision was reached, so the failure is earlier.',
        'There is no sign of data problems. The numbers were correct. The trouble was the missing meaning.'
      ]
    },
    {
      id: 'fd-4-4-ex4',
      type: 'exercise',
      kind: 'sort',
      title: 'Which breakdown point is it?',
      body: `<p>Sort each scenario under the breakdown point it illustrates. The scenarios are <b>imagined</b>, and the figures are real.</p>`,
      buckets: ['1 Stage 1 rushed', '2 Data problems found late', '3 No interpretation', '4 Designed for the analyst', '5 No follow-up'],
      items: [
        { text: 'The CEO asked about “the whole picture”, and the analyst spent three days on a revenue report while he needed the delivery story', bucket: 0, why: 'The question was never confirmed. The analysis answered the wrong one.' },
        { text: 'An analyst was asked to “look at the orders”, started calculating at once, and never wrote the questions down', bucket: 0, why: 'No clear question, so no way to know when the work is done or right.' },
        { text: 'Halfway through the delivery-time average, the analyst finds that 1,239 deliveries have no delivery date and has to start over', bucket: 1, why: 'A gap that Stage 2 would have found in minutes was found in Stage 4.' },
        { text: 'The analyst builds a country chart, then discovers the orders table carries no country and the chart must be rebuilt', bucket: 1, why: 'The missing link between tables should have been spotted when mapping questions to data.' },
        { text: 'A slide shows Kenya’s Delayed share at 9.7% and says nothing about what it means', bucket: 2, why: 'A finding with no “so what?”, left for the audience to decode.' },
        { text: 'The analyst emails a table of revenue by country, and the director replies: “So what should we do?”', bucket: 2, why: 'The question from the reader is the sign that the interpretation is missing.' },
        { text: 'A report is full of jargon like “gross payments attributed by customer region”, and the CEO cannot follow it', bucket: 3, why: 'The language belongs to the analyst, not to the reader.' },
        { text: 'The main insight sits on page 31 of a 45-page document', bucket: 3, why: 'The report is organised by how the work was done, not by what the reader needs.' },
        { text: 'The board funds more Kenyan delivery capacity, and nobody ever checks whether the Delayed share came down', bucket: 4, why: 'No baseline and no tracking. The organisation never learns if the decision worked.' },
        { text: 'After a successful presentation, the analyst moves straight on to the next project and never asks what was decided', bucket: 4, why: 'The loop is never closed, so the analyst cannot learn what makes work effective.' }
      ],
      hints: [
        'Ask where in the chain it went wrong: the question, the data, the meaning, the way it was delivered, or what happened afterwards?',
        'Each breakdown point has exactly two scenarios.'
      ],
      solution: `<p><b>1:</b> the three-day revenue report that missed the delivery need, and the never-written questions.<br><b>2:</b> the 1,239 undated deliveries found halfway through, and the missing country on orders.<br><b>3:</b> the 9.7% slide with no meaning, and the “so what should we do?” reply.<br><b>4:</b> the jargon-filled report, and the insight on page 31.<br><b>5:</b> the funded Kenya capacity nobody tracked, and the analyst who never asked what was decided.</p>`
    },
    {
      id: 'fd-4-4-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Which breakdown point does the most damage?',
      body: `<p>The five breakdown points do not hurt equally. Choose the <b>one</b> you think is the most damaging, not just to an analyst’s work, but to the <b>quality of decisions an organisation makes</b>. Defend your choice. Say what happens when it occurs, give an example (you may use TradeFlow), and say why you rank it above at least one of the others. Aim for at least 100 words.</p>`,
      placeholder: 'I think breakdown point ... is the most damaging because ... For example, at TradeFlow ... I rank it above ... because ...',
      minWords: 100,
      criteria: [
        'You named one specific breakdown point and stayed with it',
        'You explained what happens to the organisation’s decisions when it occurs, not only to the analyst',
        'You gave a concrete example, such as a TradeFlow scenario with realistic detail',
        'You compared it with at least one other breakdown point and said why it ranks higher',
        'Your argument is reasoned and not just an opinion, for example by following the chain of consequences from that stage forward'
      ],
      pass: 4,
      hints: [
        'There is no single correct answer. Strong arguments follow the consequences: what does the organisation do next, if this breakdown happens?',
        'Many people choose point 1, because every later stage is built on the question. Others choose point 3, because a finding with no meaning changes nothing. Both can be defended.'
      ],
      solution: `<p>A model answer, defending breakdown point 1:</p>
<p>I think breakdown point 1, a rushed Stage 1, is the most damaging, because it corrupts every later stage without anyone noticing. When the question is wrong, the data work is accurate, the analysis is accurate, and the report is clear, yet all of it answers something nobody needed. The organisation then makes a decision on the wrong evidence, and feels confident because the work looked rigorous. At TradeFlow, if an analyst spent three days on a revenue report when the CEO needed the delivery picture, the board might conclude that all is well, and miss that Kenya’s deliveries are slipping while it grows. I rank it above breakdown point 4, a report written for the analyst, because a badly communicated report is at least visible: the CEO notices he cannot read it, and asks for another. A wrong question produces a polished answer that nobody has any reason to doubt. Point 1 is cheap to prevent, with a ten-minute confirmation, and extremely expensive to cure.</p>`
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>Back with Amina. When she asks which findings Mr. Okafor takes into the board meeting, you answer in a sentence: <i>“Three: revenue is flat but two markets are moving in opposite directions, Kenya’s growth looks to be outpacing its delivery capacity, and Nigeria’s fall needs explaining. The tables go behind them as evidence, the method goes in the appendix, and I will book a debrief with you for the week after the meeting. I have recorded Kenya’s 9.7% Delayed share as the baseline, so we can see whether any decision works.”</i> That one sentence covers Stage 6 and Stage 7.</p>
<p>In this lesson you learned to:</p>
<ul>
<li>Lead with the insight, and keep the method in the appendix</li>
<li>Match the format to the reader: deck, memo, table or dashboard</li>
<li>Word each finding at the right level: shows, suggests, or needs more data</li>
<li>Stay available, stay objective, and follow through with a baseline and a debrief</li>
<li>Recognise the five breakdown points, and the habit that prevents each</li>
</ul>
<p><b>Interview-style questions:</b></p>
<ol>
<li>Tell me about a time your analysis led to a real decision or change.</li>
<li>What do you do after you have presented your findings?</li>
<li>How do you present complex findings to a non-technical executive?</li>
<li>Why is the follow-up stage so often skipped, and what is lost when it is?</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> I structure it around the decision. “The business question was whether the board should worry about delivery as we grow. I found that one market was growing fastest while its delays were rising fastest. I presented it as a suggestion, not a certainty, and the decision was to ask logistics to review capacity before the next peak.” I always end on what changed, because the impact is what makes the story worth telling.</p>
<p><b>2.</b> I stay available for questions, I prepare backup analysis for the ones I can predict, and I try to learn what was decided. I record a baseline for the measure the decision is meant to move, and I book a debrief to see what happened. That closes the loop, and it teaches me which findings turn into action.</p>
<p><b>3.</b> I lead with the headline in plain words, support it with two or three pieces of evidence, state how sure I am, and say what I recommend. I keep method and detail in an appendix. I avoid jargon, and I check that the single most important insight is on the first page.</p>
<p><b>4.</b> Because the presentation feels like the finish line, and because following up means admitting that nobody may have acted. What is lost is learning: without tracking what happened, neither the analyst nor the organisation finds out whether the decision worked, and the same mistakes can be repeated.</p>
</details>
<p><b>Coming next, Lesson 4.5: the capstone.</b> You now hold all seven stages, and the five places they break. In the final lesson of Part 1 you will write the complete analytics lifecycle plan for TradeFlow’s board report: all seven stages, in one document. It is the most ambitious piece of work in the foundations track, and it belongs in your portfolio.</p>`
    }
  ]
});
