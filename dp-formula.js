/* dp-formula.js (v1): a small spreadsheet formula reader for Data Playground */
(function (root) {
  const REF = /(\$?)([A-Z]{1,2})(\$?)([1-9]\d*)/;
  const TOKEN = /\s*(?:("(?:[^"]|"")*")|(\d+(?:\.\d+)?)|(\$?[A-Z]{1,2}\$?[1-9]\d*)|([A-Z]+)|(<=|>=|<>|[-+*\/^&=<>(),:]))/iy;
  const fail = c => { throw { code: c }; };
  const colNum = s => [...s].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0);
  const colName = n => n > 26 ? colName(Math.floor((n - 1) / 26)) + colName((n - 1) % 26 + 1) : String.fromCharCode(64 + n);
  const num = v => { const n = typeof v === 'string' && v.trim() === '' ? (v === '' ? 0 : NaN) : Number(v); return isNaN(n) ? fail('#VALUE!') : n; };
  const literal = r => r === '' ? '' : !isNaN(Number(r)) ? Number(r) : r;
  const nums = args => args.flatMap(a => Array.isArray(a) ? a.filter(v => typeof v === 'number') : [num(a)]);
  const sum = a => a.reduce((x, y) => x + y, 0);
  const same = (a, b) => typeof a === 'string' && typeof b === 'string' ? a.toLowerCase() === b.toLowerCase() : a === b;
  const FN = {
    SUM: a => sum(nums(a)),
    AVERAGE: a => { const n = nums(a); return n.length ? sum(n) / n.length : fail('#DIV/0!'); },
    MIN: a => nums(a).length ? Math.min(...nums(a)) : 0,
    MAX: a => nums(a).length ? Math.max(...nums(a)) : 0,
    COUNT: a => a.flat().filter(v => typeof v === 'number').length,
    COUNTA: a => a.flat().filter(v => v !== '').length,
    MEDIAN: a => { const n = nums(a).sort((x, y) => x - y), m = n.length >> 1; return !n.length ? fail('#VALUE!') : n.length % 2 ? n[m] : (n[m - 1] + n[m]) / 2; },
    ROUND: a => { const f = 10 ** num(a[1] || 0), x = num(a[0]); return Math.sign(x) * Math.round(Math.abs(x) * f + 1e-9) / f; },
    TRIM: a => String(a[0]).replace(/ +/g, ' ').replace(/^ | $/g, ''),
    UPPER: a => String(a[0]).toUpperCase(), LOWER: a => String(a[0]).toLowerCase(), LEN: a => String(a[0]).length,
    PROPER: a => String(a[0]).toLowerCase().replace(/(^|[^a-z])([a-z])/g, (m, p, c) => p + c.toUpperCase()),
    CONCAT: a => String(a[0]) + String(a[1]),
    LEFT: a => String(a[0]).slice(0, a.length > 1 ? num(a[1]) : 1),
    RIGHT: a => { const s = String(a[0]); return s.slice(Math.max(0, s.length - (a.length > 1 ? num(a[1]) : 1))); },
    MID: a => String(a[0]).substr(num(a[1]) - 1, num(a[2])),
    VLOOKUP: ([key, table, col, approx = true]) => { let hit = -1; for (let i = 0; i < table.length; i += table.w) { if (!approx && same(table[i], key)) { hit = i; break; } if (approx && table[i] <= key) hit = i; } if (hit < 0) fail('#N/A'); return col >= 1 && col <= table.w ? table[hit + col - 1] : fail('#REF!'); },
    XLOOKUP: a => { const i = a[1].findIndex(v => same(v, a[0])); return i >= 0 ? a[2][i] : a.length > 3 ? a[3] : fail('#N/A'); },
    IFS: a => { for (let i = 0; i < a.length; i += 2) if (typeof a[i] === 'boolean' ? a[i] : num(a[i]) !== 0) return a[i + 1] ?? fail('#N/A'); return fail('#N/A'); },
    AND: a => a.every(v => typeof v === 'boolean' ? v : num(v) !== 0),
    OR: a => a.some(v => typeof v === 'boolean' ? v : num(v) !== 0),
    IF: a => (typeof a[0] === 'boolean' ? a[0] : num(a[0]) !== 0) ? a[1] : (a.length > 2 ? a[2] : false)
  };
  function tokens(s) {
    const out = []; TOKEN.lastIndex = 0; s = s.replace(/[“”]/g, '"').trimEnd();
    while (TOKEN.lastIndex < s.length) {
      const m = TOKEN.exec(s) || fail('#ERROR!');
      if (m[1]) out.push({ v: m[1].slice(1, -1).replace(/""/g, '"') });
      else if (m[2]) out.push({ v: Number(m[2]) });
      else if (m[3]) out.push({ ref: m[3].toUpperCase() });
      else if (m[4]) out.push({ name: m[4].toUpperCase() });
      else out.push({ op: m[5] });
    }
    return out;
  }
  function value(cells, addr, seen) {
    const raw = String(cells[addr] ?? '');
    if (raw[0] !== '=') return literal(raw);
    if (seen.has(addr)) fail('#REF!');
    seen.add(addr);
    const t = tokens(raw.slice(1)); let i = 0;
    const eat = (...ops) => t[i] && ops.includes(t[i].op) ? t[i++].op : null;
    const get = r => value(cells, r.replace(/\$/g, ''), seen);
    function range(a, b) {
      const p = a.match(REF), q = b.match(REF), out = [];
      const cs = [colNum(p[2]), colNum(q[2])].sort((x, y) => x - y), rs = [+p[4], +q[4]].sort((x, y) => x - y);
      for (let r = rs[0]; r <= rs[1]; r++) for (let c = cs[0]; c <= cs[1]; c++) out.push(get(colName(c) + r)); out.w = cs[1] - cs[0] + 1;
      return out;
    }
    function atom() {
      const k = t[i++] || fail('#ERROR!');
      if ('v' in k) return k.v;
      if (k.ref) { if (eat(':')) { const e = t[i++]; return e && e.ref ? range(k.ref, e.ref) : fail('#ERROR!'); } return get(k.ref); }
      if (k.name === 'TRUE' || k.name === 'FALSE') return k.name === 'TRUE';
      if (k.name) {
        if (!FN[k.name]) fail('#NAME?');
        if (!eat('(')) fail('#ERROR!');
        const args = [];
        if (!eat(')')) { do args.push(compare()); while (eat(',')); if (!eat(')')) fail('#ERROR!'); }
        return FN[k.name](args);
      }
      if (k.op === '(') { const v = compare(); if (!eat(')')) fail('#ERROR!'); return v; }
      fail('#ERROR!');
    }
    const one = v => Array.isArray(v) ? fail('#VALUE!') : v;
    const unary = () => eat('-') ? -num(one(unary())) : eat('+') ? unary() : atom();
    const chain = (next, ops, f) => () => { let a = next(), o; while ((o = eat(...ops))) a = f(o, one(a), one(next())); return a; };
    const power = chain(unary, ['^'], (o, a, b) => num(a) ** num(b));
    const times = chain(power, ['*', '/'], (o, a, b) => o === '*' ? num(a) * num(b) : num(b) === 0 ? fail('#DIV/0!') : num(a) / num(b));
    const plus = chain(times, ['+', '-'], (o, a, b) => o === '+' ? num(a) + num(b) : num(a) - num(b));
    const join = chain(plus, ['&'], (o, a, b) => String(a) + String(b));
    const compare = chain(join, ['=', '<>', '<', '>', '<=', '>='], (o, a, b) => {
      if (typeof a === 'string') a = a.toLowerCase();
      if (typeof b === 'string') b = b.toLowerCase();
      return o === '=' ? a === b : o === '<>' ? a !== b : o === '<' ? a < b : o === '>' ? a > b : o === '<=' ? a <= b : a >= b;
    });
    const result = one(compare());
    if (i < t.length) fail('#ERROR!');
    seen.delete(addr);
    return result;
  }
  root.DPF = {
    colNum, colName,
    evaluate(cells, addr) { try { return value(cells, addr, new Set()); } catch (e) { return e.code || '#ERROR!'; } },
    shift(formula, down, right) {
      return formula.replace(/"(?:[^"]|"")*"|\$?[A-Z]{1,2}\$?[1-9]\d*/gi, m => {
        if (m[0] === '"') return m;
        const [, cl, col, rl, row] = m.toUpperCase().match(REF);
        const c = colNum(col) + (cl ? 0 : right), r = +row + (rl ? 0 : down);
        return c < 1 || r < 1 ? '#REF!' : cl + colName(c) + rl + r;
      });
    }
  };
  /* --------------------------------------------------------------
   Date‑functions for Lesson 1.8 (Spreadsheets)
   -------------------------------------------------------------- */
FN.TODAY   = () => "31-12-2026";          // fixed report date
FN.NOW     = () => "31-12-2026";
FN.YEAR    = a => {
                const s = String(a[0]);
                const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
                return m ? m[1] : null;          // four‑digit year
             };
FN.MONTH   = a => {
                const s = String(a[0]);
                const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
                return m ? +m[2] : null;          // 1‑12
             };
FN.DAY     = a => {
                const s = String(a[0]);
                const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
                return m ? +m[3] : null;          // 1‑31
             };
FN.DATEDIF = a => {
                // a = [startDateStr, endDateStr, unitStr]
                const start = String(a[0]);
                const end   = String(a[1]);
                const unit  = String(a[2]);
                const s = start.match(/(\d{4})-(\d{2})-(\d{2})/);
                const e = end   .match(/(\d{4})-(\d{2})-(\d{2})/);
                if (!s || !e) return null;
                const startMs = new Date(s[1], s[2]-1, s[3]).getTime();
                const endMs   = new Date(e[1], e[2]-1, e[3]).getTime();
                const diffMs  = endMs - startMs;
                const diffDays = Math.floor(diffMs/(1000*60*60*24));
                switch (unit){
                  case 'd': return diffDays;
                  case 'm': return Math.floor(diffDays/30);   // approximate month
                  case 'y': return Math.floor(diffDays/365);  // approximate year
                  default:  return null;
                }
             };
})(typeof window !== 'undefined' ? window : globalThis);
