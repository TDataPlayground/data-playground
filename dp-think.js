/* dp-think.js (v2)
   Thinking exercises for lessons that set  lang: 'thinking'.
   No SQL or Python engine is started for these lessons.

   An exercise is still { type: 'exercise', id: '<lesson>-exN', ... } so progress,
   the progress bar and the manifest counts work exactly as before. The extra field
   `kind` decides how it looks and how it is checked:

   kind: 'sort'    buckets: ['Group A', 'Group B']   items: [{ text, bucket: 0, why }]
   kind: 'order'   steps: ['first', 'second', ...] (in the CORRECT order)   why: [optional note per step]
   kind: 'pick'    options: ['...']   correct: [indexes]   why: ['note per option']
   kind: 'rubric'  minWords: 25   criteria: ['point 1', ...]   pass: 3   (written answer, self-checked)

   Every kind also has:  hints: ['nudge', 'stronger nudge']   solution: 'HTML shown by Show answer'

   v2: written (rubric) answers are saved in this browser (localStorage key dp_think_answers) and
   restored next time. A rubric exercise may also set
   showEarlier: [{ id: 'fd-1-5-ex5', label: 'Your Lesson 1.5 framing document' }, ...]
   to show the learner's earlier saved answers above the answer box, with a button to copy them in.
*/
(function () {
  'use strict';

  const CSS = `
    .think { margin: 10px 0 6px; }
    .th-row { display: flex; gap: 10px; align-items: center; background: #0b1d3a; border: 1px solid #1f3a66; border-radius: 8px; padding: 9px 12px; margin: 7px 0; flex-wrap: wrap; }
    .th-row.ok { border-color: #81c784; }
    .th-row.bad { border-color: #ff7b7b; }
    .th-row .txt { flex: 1 1 260px; color: #e6f1ff; font-size: 0.95rem; }
    .th-row select { background: #112b52; color: #e6f1ff; border: 1px solid #2a4c80; border-radius: 6px; padding: 7px; font-size: 0.9rem; flex: 0 1 230px; }
    .th-row button.mv { margin: 0; padding: 4px 11px; }
    .th-num { color: #f5b301; font-weight: bold; min-width: 22px; }
    .th-row label { display: flex; gap: 10px; align-items: flex-start; cursor: pointer; flex: 1 1 100%; color: #e6f1ff; font-size: 0.95rem; }
    .th-row input[type=checkbox] { margin-top: 4px; transform: scale(1.2); }
    .th-why { flex: 1 1 100%; font-size: 0.86rem; color: #cfd8e3; border-top: 1px dashed #2a4c80; padding-top: 6px; }
    textarea.th-write { font-family: inherit; font-size: 0.97rem; line-height: 1.5; min-height: 130px; }
    .th-count { font-size: 0.8rem; color: #7f93b0; margin: -2px 0 6px; }
    .th-model { background: #0b1d3a; border-left: 4px solid #81c784; border-radius: 6px; padding: 10px 14px; margin: 8px 0; color: #cfd8e3; font-size: 0.94rem; }
    .th-model p { margin: 0 0 10px; }
    .th-crit { margin: 8px 0; }
    .th-earlier { background: #0b1d3a; border: 1px solid #1f3a66; border-radius: 8px; padding: 8px 12px; margin: 10px 0; }
    .th-earlier summary { cursor: pointer; color: #4fc3f7; font-weight: bold; font-size: 0.93rem; }
    .th-saved { white-space: normal; background: #08162d; border-left: 4px solid #4fc3f7; border-radius: 6px; padding: 8px 12px; margin: 6px 0 10px; color: #cfd8e3; font-size: 0.9rem; line-height: 1.5; }
  `;

  function addStyle() {
    if (document.getElementById('dpThinkStyle')) return;
    const st = document.createElement('style');
    st.id = 'dpThinkStyle';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  const esc = t => escHtml(String(t));

  // Written answers are kept in this browser only. Every call is wrapped, so a blocked or full
  // localStorage never breaks a lesson.
  const STORE_KEY = 'dp_think_answers';
  function loadAnswers() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveAnswer(id, text) {
    try {
      const all = loadAnswers();
      if (text && text.trim()) all[id] = text; else delete all[id];
      localStorage.setItem(STORE_KEY, JSON.stringify(all));
    } catch (e) { /* ignore */ }
  }

  // Same shuffle every time for the same exercise id, so a learner sees a stable layout.
  function seeded(n, seed) {
    let h = 0;
    for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
    const idx = [];
    for (let i = 0; i < n; i++) idx.push(i);
    for (let i = n - 1; i > 0; i--) {
      h = (h * 1103515245 + 12345) >>> 0;
      const j = h % (i + 1);
      const t = idx[i]; idx[i] = idx[j]; idx[j] = t;
    }
    return idx;
  }

  function wordCount(t) {
    const m = (t || '').trim().match(/\S+/g);
    return m ? m.length : 0;
  }

  function markSolved(el, s) {
    progress[s.id] = true;
    saveProgress();
    el.classList.add('solved');
    const tag = el.querySelector('.tag');
    if (tag) tag.textContent = 'Your turn \u00b7 Solved \u2713';
    updateProgress();
  }

  function feedback(el, ok, html) {
    const fb = el.querySelector('.feedback');
    fb.className = 'feedback ' + (ok === null ? '' : ok ? 'ok' : 'err');
    fb.innerHTML = html;
  }

  function whyBox(row, html) {
    let w = row.querySelector('.th-why');
    if (!html) { if (w) w.remove(); return; }
    if (!w) { w = document.createElement('div'); w.className = 'th-why'; row.appendChild(w); }
    w.innerHTML = html;
  }

  function showModel(el, s, show) {
    const mb = el.querySelector('.th-model');
    mb.innerHTML = '<p><b>' + (s.kind === 'rubric' ? 'Model answer' : 'Answer and explanation') + '</b></p>' + (s.solution || '');
    mb.style.display = show ? 'block' : 'none';
  }

  /* ---------- sort ---------- */
  function initSort(el, s) {
    const host = el.querySelector('.think');
    const rows = seeded(s.items.length, s.id).map(function (idx) {
      const it = s.items[idx];
      const row = document.createElement('div');
      row.className = 'th-row';
      row.innerHTML = '<div class="txt">' + esc(it.text) + '</div><select><option value="">Choose a group...</option>' +
        s.buckets.map((b, bi) => '<option value="' + bi + '">' + esc(b) + '</option>').join('') + '</select>';
      host.appendChild(row);
      return { idx: idx, row: row, sel: row.querySelector('select') };
    });
    return function check() {
      if (rows.some(r => r.sel.value === '')) { feedback(el, false, 'Place every item in a group first, then check.'); return; }
      let good = 0;
      rows.forEach(function (r) {
        const ok = Number(r.sel.value) === s.items[r.idx].bucket;
        if (ok) good++;
        r.row.className = 'th-row ' + (ok ? 'ok' : 'bad');
      });
      const all = good === rows.length;
      rows.forEach(r => whyBox(r.row, (all || r.row.classList.contains('bad')) ? s.items[r.idx].why : ''));
      if (all) { feedback(el, true, 'Correct! Every item is in the right group.'); markSolved(el, s); }
      else feedback(el, false, good + ' of ' + rows.length + ' are in the right group. Read the note under each red row, then change your choices.');
    };
  }

  /* ---------- order ---------- */
  function initOrder(el, s) {
    const host = el.querySelector('.think');
    const n = s.steps.length;
    let state = seeded(n, s.id);
    if (state.every((v, i) => v === i)) state = state.slice(1).concat(state[0]);
    const box = document.createElement('div');
    host.appendChild(box);
    let marks = null;
    let showWhy = false;
    function render() {
      box.innerHTML = '';
      state.forEach(function (stepIdx, pos) {
        const row = document.createElement('div');
        row.className = 'th-row' + (marks ? (marks[pos] ? ' ok' : ' bad') : '');
        row.innerHTML = '<span class="th-num">' + (pos + 1) + '</span><div class="txt">' + esc(s.steps[stepIdx]) + '</div>' +
          '<button class="mv alt" data-d="-1" title="Move up">\u25B2</button><button class="mv alt" data-d="1" title="Move down">\u25BC</button>';
        row.querySelectorAll('button.mv').forEach(function (b) {
          const d = Number(b.dataset.d);
          b.disabled = pos + d < 0 || pos + d >= n;
          b.addEventListener('click', function () {
            const t = state[pos]; state[pos] = state[pos + d]; state[pos + d] = t;
            marks = null; showWhy = false;
            feedback(el, null, '');
            render();
          });
        });
        if (showWhy && s.why && s.why[stepIdx]) whyBox(row, s.why[stepIdx]);
        box.appendChild(row);
      });
    }
    render();
    return function check() {
      marks = state.map((v, i) => v === i);
      const good = marks.filter(Boolean).length;
      const all = good === n;
      showWhy = all;
      render();
      if (all) { feedback(el, true, 'Correct! That is the right order.'); markSolved(el, s); }
      else feedback(el, false, good + ' of ' + n + ' steps are in the right place. Green ones are placed correctly, red ones are not. Move the red ones and check again.');
    };
  }

  /* ---------- pick ---------- */
  function initPick(el, s) {
    const host = el.querySelector('.think');
    const rows = s.options.map(function (o, i) {
      const row = document.createElement('div');
      row.className = 'th-row';
      row.innerHTML = '<label><input type="checkbox" value="' + i + '"><span>' + esc(o) + '</span></label>';
      host.appendChild(row);
      return { row: row, cb: row.querySelector('input') };
    });
    return function check() {
      const chosen = rows.map(r => r.cb.checked);
      if (!chosen.some(Boolean)) { feedback(el, false, 'Tick at least one option first. There may be more than one right answer.'); return; }
      const right = new Set(s.correct);
      let rightPicked = 0, wrongPicked = 0;
      rows.forEach(function (r, i) {
        r.row.className = 'th-row';
        if (chosen[i]) {
          if (right.has(i)) { rightPicked++; r.row.classList.add('ok'); }
          else { wrongPicked++; r.row.classList.add('bad'); }
        }
      });
      const missing = s.correct.length - rightPicked;
      const all = wrongPicked === 0 && missing === 0;
      rows.forEach((r, i) => whyBox(r.row, (all || r.row.classList.contains('bad')) && s.why ? s.why[i] : ''));
      if (all) { feedback(el, true, 'Correct! You found every right answer and nothing extra.'); markSolved(el, s); return; }
      const parts = [];
      if (wrongPicked) parts.push(wrongPicked + (wrongPicked === 1 ? ' of your ticks does' : ' of your ticks do') + ' not belong (red)');
      if (missing) parts.push('you are still missing ' + missing + (missing === 1 ? ' right answer' : ' right answers'));
      feedback(el, false, 'Not quite: ' + parts.join(', and ') + '. Read the note under each red row, then adjust.');
    };
  }

  /* ---------- rubric (written answer, self-checked) ---------- */
  function initRubric(el, s) {
    const host = el.querySelector('.think');
    const need = s.minWords || 20;
    const crit = s.criteria || [];
    const pass = s.pass || Math.max(1, Math.ceil(crit.length * 0.7));
    const ta = document.createElement('textarea');
    ta.className = 'th-write';
    ta.spellcheck = true;
    ta.placeholder = s.placeholder || 'Write your answer here, in your own words...';
    const count = document.createElement('div');
    count.className = 'th-count';
    count.textContent = '0 words (aim for at least ' + need + ')';
    const savedText = loadAnswers()[s.id];
    if (savedText) { ta.value = savedText; count.textContent = wordCount(savedText) + ' words (aim for at least ' + need + ')'; }
    ta.addEventListener('input', function () {
      count.textContent = wordCount(ta.value) + ' words (aim for at least ' + need + ')';
      saveAnswer(s.id, ta.value);
    });
    host.appendChild(ta);
    host.appendChild(count);
    const critBox = document.createElement('div');
    critBox.className = 'th-crit';
    host.appendChild(critBox);
    const btn = el.querySelector('.check');
    btn.textContent = 'Compare with the model answer';
    let revealed = false;
    return function check() {
      if (!revealed) {
        const w = wordCount(ta.value);
        if (w < need) { feedback(el, false, 'Write at least ' + need + ' words of your own answer first. The thinking on paper is the exercise. You have ' + w + ' so far.'); return; }
        revealed = true;
        showModel(el, s, true);
        critBox.innerHTML = '<p><b>Now mark yourself, honestly.</b> Tick every point your own answer already covered:</p>' +
          crit.map(c => '<div class="th-row"><label><input type="checkbox"><span>' + esc(c) + '</span></label></div>').join('');
        btn.textContent = 'Mark my answer';
        feedback(el, null, 'Compare your answer with the model answer above, tick what you really covered, then press Mark my answer. You can also improve your answer first.');
        return;
      }
      const ticks = critBox.querySelectorAll('input:checked').length;
      if (ticks >= pass) { feedback(el, true, 'Well done. You covered ' + ticks + ' of ' + crit.length + ' points. Keep your answer; it is worth reading again before an interview.'); markSolved(el, s); }
      else feedback(el, false, 'You ticked ' + ticks + ' of ' + crit.length + ', and this exercise needs at least ' + pass + '. Reread the model answer, improve your own answer above, then tick honestly.');
    };
  }

  // Shows the learner's earlier saved answers (see showEarlier), with a button to copy them in.
  function fillEarlier(el, s) {
    const box = el.querySelector('.th-earlier-body');
    if (!box) return;
    const answers = loadAnswers();
    let any = false, html = '';
    s.showEarlier.forEach(function (it) {
      const t = answers[it.id];
      html += '<p><b>' + esc(it.label) + '</b></p>';
      if (t && t.trim()) { any = true; html += '<div class="th-saved">' + esc(t).replace(/\n/g, '<br>') + '</div>'; }
      else html += '<p><i>Not written yet. You can write this part fresh below.</i></p>';
    });
    if (any) html += '<button class="alt th-copy">Copy these into my answer box</button>';
    box.innerHTML = html;
    const btn = box.querySelector('.th-copy');
    if (btn) btn.addEventListener('click', function () {
      const ta = el.querySelector('textarea.th-write');
      if (!ta) return;
      let text = ta.value ? ta.value.trim() + '\n\n' : '';
      s.showEarlier.forEach(function (it) {
        const t = answers[it.id];
        if (t && t.trim()) text += it.label + ':\n' + t.trim() + '\n\n';
      });
      ta.value = text.trim();
      ta.dispatchEvent(new Event('input', { bubbles: true }));
    });
  }

  const KINDS = { sort: initSort, order: initOrder, pick: initPick, rubric: initRubric };

  function build(el, s) {
    const init = KINDS[s.kind];
    if (!init) {
      el.innerHTML = '<div class="tag">Your turn</div><div class="feedback err">This exercise has an unknown kind: ' + esc(s.kind) + '</div>';
      return;
    }
    const hints = s.hints || (s.hint ? [s.hint] : []);
    let h = '<div class="tag">Your turn</div>';
    if (s.title) h += '<h3>' + esc(s.title) + '</h3>';
    h += '<div class="body">' + s.body + '</div>';
    if (s.showEarlier && s.showEarlier.length) h += '<details class="th-earlier"><summary>Your earlier answers, saved in this browser</summary><div class="th-earlier-body"></div></details>';
    h += '<div class="think"></div>';
    h += '<div class="btns"><button class="check">Check my answer</button>';
    if (hints.length) h += '<button class="hintBtn alt">Hint</button>';
    h += '<button class="solBtn alt">Show answer</button></div>';
    h += '<div class="feedback"></div><div class="hintBox" style="display:none"></div><div class="th-model" style="display:none"></div>';
    el.className = 'step exercise' + (progress[s.id] ? ' solved' : '');
    el.innerHTML = h;
    if (progress[s.id]) el.querySelector('.tag').textContent = 'Your turn \u00b7 Solved \u2713';

    const check = init(el, s);
    if (s.showEarlier && s.showEarlier.length) fillEarlier(el, s);
    el.querySelector('.check').addEventListener('click', check);

    const hb = el.querySelector('.hintBox');
    const hbtn = el.querySelector('.hintBtn');
    if (hbtn) {
      let shown = 0;
      hbtn.addEventListener('click', function () {
        if (shown >= hints.length) return;
        shown++;
        hb.style.display = 'block';
        hb.innerHTML = hints.slice(0, shown).map((t, i) => '<div><b>Hint ' + (i + 1) + ':</b> ' + esc(t) + '</div>').join('');
        if (shown >= hints.length) { hbtn.textContent = 'No more hints'; hbtn.disabled = true; }
        else hbtn.textContent = 'Another hint (' + shown + '/' + hints.length + ')';
      });
    }
    let open = false;
    el.querySelector('.solBtn').addEventListener('click', function () {
      open = !open;
      showModel(el, s, open);
    });
  }

  // Called by lessons.html right after a lesson is drawn.
  window.thinkEnhance = function (lesson) {
    addStyle();
    const cards = document.querySelectorAll('#steps .step');
    lesson.steps.forEach(function (s, i) {
      if (s.type === 'exercise' && s.kind && cards[i]) build(cards[i], s);
    });
  };
})();
