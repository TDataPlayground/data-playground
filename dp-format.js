/* dp-format.js (v1): formatting practice for sheet steps that have tool: 'format'. Load after dp-sheet.js. */
(function () {
  const grid = window.sheetEnhance;
  const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  const FORMATS = {
    plain: v => v,
    naira: v => v !== '' && !isNaN(v) ? '₦' + Number(v).toLocaleString('en-US') : v,
    date: v => { const m = v.match(/^(\d{4})-(\d\d)-(\d\d)$/); return m ? Number(m[3]) + ' ' + MONTHS[m[2] - 1] + ' ' + m[1] : v; }
  };
  const NAMES = { plain: 'Plain', naira: 'Currency (₦)', date: 'Date (3 Jan 2024)' };

  function build(el, s, rows) {
    let st;
    const ex = s.type === 'exercise', letters = rows[0].map((_, i) => String.fromCharCode(65 + i));
    const opts = list => list.map(([v, t]) => '<option value="' + v + '">' + t + '</option>').join('');
    const cols = opts(letters.map((l, i) => [l, l + ': ' + escHtml(rows[0][i])]));
    el.innerHTML = '<div class="tag">' + (ex ? 'Your turn' : 'Try it') + '</div><h3>' + escHtml(s.title) + '</h3><div class="body">' + s.body + '</div>' +
      '<div class="btns"><button class="bold alt">Bold headings</button><button class="freeze alt">Freeze row 1</button><button class="reset alt">Reset</button></div>' +
      '<div class="btns">Column <select class="fc">' + cols + '</select> <select class="ff">' + opts(Object.entries(NAMES)) + '</select><button class="apply">Apply format</button></div>' +
      '<div class="btns">In column <select class="hc">' + cols + '</select> highlight cells equal to <input class="ht" size="10" aria-label="Text to highlight"><button class="hi">Highlight</button></div>' +
      (ex ? '<div class="btns"><button class="check">Check my answer</button><button class="hintBtn alt">Hint</button></div>' : '') +
      '<div class="feedback"></div><div class="hintBox" style="display:none"></div><div class="sh-wrap"></div>';
    const q = x => el.querySelector(x);
    const say = (ok, msg) => { const f = q('.feedback'); f.className = 'feedback ' + (ok ? 'ok' : 'err'); f.textContent = msg; };
    function paint() {
      q('.sh-wrap').innerHTML = '<table><tr><th></th>' + letters.map(l => '<th>' + l + '</th>').join('') + '</tr>' + rows.map((r, i) =>
        '<tr><th style="position:static">' + (i + 1) + '</th>' + r.map((v, j) => {
          const c = letters[j], head = i === 0;
          const hit = !head && st.hi[c] !== undefined && v.toLowerCase() === st.hi[c];
          const css = (head && st.bold ? 'font-weight:bold;background:#1d3f6e;' : '') + (hit ? 'background:#8b2e2e;' : '') + (head && st.freeze ? 'position:sticky;top:26px;background:#1d3f6e;' : '');
          const text = head ? v : FORMATS[st.fmt[c] || 'plain'](v);
          return '<td class="' + (!head && v !== '' && !isNaN(v) ? 'num' : '') + '" style="' + css + '">' + escHtml(text) + '</td>';
        }).join('') + '</tr>').join('') + '</table>';
    }
    const reset = () => { st = { bold: false, freeze: false, fmt: {}, hi: {} }; say(true, ''); paint(); };
    q('.reset').addEventListener('click', reset);
    q('.bold').addEventListener('click', () => { st.bold = !st.bold; paint(); });
    q('.freeze').addEventListener('click', () => { st.freeze = !st.freeze; paint(); say(true, st.freeze ? 'Row 1 is frozen. Scroll down and watch it stay.' : 'Row 1 is no longer frozen.'); });
    q('.apply').addEventListener('click', () => { st.fmt[q('.fc').value] = q('.ff').value; say(true, ''); paint(); });
    q('.hi').addEventListener('click', () => {
      const t = q('.ht').value.trim().toLowerCase();
      if (t) st.hi[q('.hc').value] = t; else delete st.hi[q('.hc').value];
      say(true, ''); paint();
    });
    if (ex) {
      const solved = () => { el.classList.add('solved'); q('.tag').textContent = 'Your turn · Solved ✓'; };
      if (progress[s.id]) solved();
      q('.check').addEventListener('click', () => {
        const g = s.goal, wrong = [];
        if (g.bold && !st.bold) wrong.push('the headings are not bold yet');
        if (g.freeze && !st.freeze) wrong.push('row 1 is not frozen yet');
        for (const c in g.fmt || {}) if (st.fmt[c] !== g.fmt[c]) wrong.push('column ' + c + ' does not have the right format');
        for (const c in g.hi || {}) if (st.hi[c] !== g.hi[c].toLowerCase()) wrong.push('the highlight in column ' + c + ' is not right');
        if (wrong.length) return say(false, 'Not yet: ' + wrong.join(', ') + '.');
        say(true, 'Correct! Nicely done.');
        progress[s.id] = true; saveProgress(); solved(); updateProgress();
      });
      let n = 0;
      q('.hintBtn').addEventListener('click', () => { n = Math.min(n + 1, s.hints.length); q('.hintBox').style.display = 'block'; q('.hintBox').textContent = s.hints.slice(0, n).join(' '); });
    }
    reset();
  }

  window.sheetEnhance = async function (lesson) {
    await grid(lesson);
    if (!lesson.steps.some(s => s.tool === 'format')) return;
    const cards = document.querySelectorAll('#steps .step');
    const res = await fetch('data/' + lesson.sheet + '.csv');
    const rows = parseCSV((await res.text()).replace(/^\uFEFF/, ''));
    lesson.steps.forEach((s, i) => { if (s.tool === 'format' && cards[i]) build(cards[i], s, rows); });
  };
})();
