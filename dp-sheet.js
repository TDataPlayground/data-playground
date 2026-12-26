/* dp-sheet.js (v1): spreadsheet grid for lessons with lang: 'sheet'. Needs dp-formula.js. */
(function () {
  const CSS = `.sh-bar{display:flex;gap:6px;margin:8px 0}.sh-bar b{min-width:44px;padding:8px 4px}
.sh-bar input{flex:1;min-width:0;font:14px monospace;padding:8px}
.sh-wrap{overflow:auto;max-height:340px;border:1px solid #2a4c80}
.sh-wrap table{border-collapse:collapse;font-size:13px}
.sh-wrap th,.sh-wrap td{border:1px solid #2a4c80;padding:4px 8px;white-space:nowrap;min-width:60px;height:18px}
.sh-wrap th{position:sticky;top:0;background:#112b52}.sh-wrap td.num{text-align:right}
.sh-wrap td.sel{outline:2px solid #f5b301;outline-offset:-2px}`;
  const show = v => typeof v === 'number' ? String(Math.round(v * 1e6) / 1e6) : typeof v === 'boolean' ? String(v).toUpperCase() : v;
  const same = (a, b) => typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) < 1e-6 : a === b;
  const split = a => { const m = a.match(/^([A-Z]+)(\d+)$/); return [DPF.colNum(m[1]), +m[2]]; };

  function build(el, s, rows) {
    const base = {};
    rows.forEach((r, i) => r.forEach((v, j) => { base[DPF.colName(j + 1) + (i + 1)] = v; }));
    Object.assign(base, s.cells || {});
    let cells = { ...base }, sel = s.select || 'A1';
    const spots = Object.keys(base).concat((s.target || sel).split(':'), sel).map(split);
    const cols = Math.max(...spots.map(p => p[0])) + 1, last = Math.max(rows.length, ...spots.map(p => p[1]));
    const ex = s.type === 'exercise', hints = s.hints || [];
    el.innerHTML = '<div class="tag">' + (ex ? 'Your turn' : 'Try it') + '</div>' + (s.title ? '<h3>' + escHtml(s.title) + '</h3>' : '') +
      '<div class="body">' + s.body + '</div><div class="sh-bar"><b></b><input spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Formula bar"></div>' +
      '<div class="btns"><button class="enter">Enter</button><button class="fill alt">Copy down</button><button class="reset alt">Reset</button>' +
      (ex ? '<button class="check">Check my answer</button><button class="hintBtn alt">Hint</button><button class="solBtn alt">Show solution</button>' : '') +
      '</div><div class="feedback"></div><div class="hintBox" style="display:none"></div><pre class="solBox" style="display:none"></pre><div class="sh-wrap"></div>';
    const q = x => el.querySelector(x), input = q('input'), wrap = q('.sh-wrap');
    let h = '<table><tr><th></th>';
    for (let c = 1; c <= cols; c++) h += '<th>' + DPF.colName(c) + '</th>';
    for (let r = 1; r <= last; r++) {
      h += '</tr><tr><th style="position:static">' + r + '</th>';
      for (let c = 1; c <= cols; c++) h += '<td data-a="' + DPF.colName(c) + r + '"></td>';
    }
    wrap.innerHTML = h + '</tr></table>';
    const tds = [...wrap.querySelectorAll('td')];
    const paint = () => tds.forEach(td => {
      const v = DPF.evaluate(cells, td.dataset.a);
      td.textContent = show(v);
      td.className = (typeof v === 'number' ? 'num' : '') + (td.dataset.a === sel ? ' sel' : '');
    });
    const pick = a => { sel = a; q('.sh-bar b').textContent = a; input.value = cells[a] ?? ''; paint(); };
    const commit = () => { cells[sel] = input.value.trim(); paint(); };
    const say = (ok, msg) => { const f = q('.feedback'); f.className = 'feedback ' + (ok ? 'ok' : 'err'); f.textContent = msg; };
    wrap.addEventListener('click', e => { if (e.target.dataset.a) pick(e.target.dataset.a); });
    input.addEventListener('keydown', e => { if (e.key === 'Enter') commit(); });
    q('.enter').addEventListener('click', commit);
    q('.reset').addEventListener('click', () => { cells = { ...base }; say(true, ''); pick(s.select || 'A1'); });
    q('.fill').addEventListener('click', () => {
      commit();
      const [c, r] = split(sel);
      const end = s.target && s.target.includes(':') ? split(s.target.split(':')[1])[1] : rows.length;
      if (!cells[sel] || r >= end) return say(false, 'Select a filled cell above the last data row, then copy down.');
      for (let n = r + 1; n <= end; n++) cells[DPF.colName(c) + n] = cells[sel][0] === '=' ? DPF.shift(cells[sel], n - r, 0) : cells[sel];
      say(true, 'Copied down to row ' + end + '.');
      paint();
    });
    if (ex) {
      const solved = () => { el.classList.add('solved'); q('.tag').textContent = 'Your turn · Solved ✓'; };
      if (progress[s.id]) solved();
      q('.check').addEventListener('click', () => {
        commit();
        const [a, b] = s.target.split(':'), [c, r] = split(a), end = b ? split(b)[1] : r;
        const answer = { ...base };
        for (let n = r; n <= end; n++) answer[DPF.colName(c) + n] = DPF.shift(s.solution, n - r, 0);
        for (let n = r; n <= end; n++) {
          const at = DPF.colName(c) + n;
          if (String(cells[at] || '')[0] !== '=') return say(false, at + ' needs a formula. A formula starts with =.');
          const got = DPF.evaluate(cells, at);
          if (!same(got, DPF.evaluate(answer, at))) return say(false, at + ' shows ' + (show(got) === '' ? 'nothing' : show(got)) + ', which is not right yet. Click it and check which cells its formula uses.');
          if (!same(DPF.evaluate({ ...cells, ...s.vary }, at), DPF.evaluate({ ...answer, ...s.vary }, at))) return say(false, at + ' looks right, but your formula is not taking it from the correct cells.');
        }
        say(true, 'Correct! Nicely done.');
        progress[s.id] = true; saveProgress(); solved(); updateProgress();
      });
      let n = 0;
      q('.hintBtn').addEventListener('click', () => {
        n = Math.min(n + 1, hints.length);
        q('.hintBox').style.display = 'block';
        q('.hintBox').textContent = hints.slice(0, n).join(' ');
      });
      q('.solBox').textContent = s.solution;
      q('.solBtn').addEventListener('click', () => { const b = q('.solBox'); b.style.display = b.style.display === 'none' ? 'block' : 'none'; });
    }
    pick(sel);
  }

  window.sheetEnhance = async function (lesson) {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const cards = document.querySelectorAll('#steps .step');
    const res = await fetch('data/' + lesson.sheet + '.csv');
    if (!res.ok) return setStatus('Could not load data/' + lesson.sheet + '.csv', true);
    const rows = parseCSV((await res.text()).replace(/^\uFEFF/, ''));
    lesson.steps.forEach((s, i) => { if ((s.type === 'try' || s.type === 'exercise') && cards[i]) build(cards[i], s, rows); });
  };
})();
