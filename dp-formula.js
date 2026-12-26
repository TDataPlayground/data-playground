/* dp-formula.js (v1): a small spreadsheet formula reader for Data Playground */
(function (root) {
  const REF = /(\$?)([A-Z]{1,2})(\$?)([1-9]\d*)/;
  const TOKEN = /\s*(?:("(?:[^"]|"")*")|(\d+(?:\.\d+)?)|(\$?[A-Z]{1,2}\$?[1-9]\d*)|([A-Z]+)|(<=|>=|<>|[-+*\/^&=<>(),:]))/iy;
  const fail = c => { throw { code: c }; };
  const colNum = s => [...s].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0);
  const colName = n => n > 26 ? colName(Math.floor((n - 1) / 26)) + colName((n - 1) % 26 + 1) : String.fromCharCode(64 + n);
  const isDate = v => /^\d{4}-\d\d-\d\d$/.test(v);
  const part = (v, i) => isDate(v) ? Number(v.split('-')[i]) : fail('#VALUE!');
  const stamp = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString(); };
  const num = v => { if (isDate(v)) return (Date.parse(v) - Date.UTC(1899, 11, 30)) / 864e5; const n = typeof v === 'string' && v.trim() === '' ? (v === '' ? 0 : NaN) : Number(v); return isNaN(n) ? fail('#VALUE!') : n; };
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
    TODAY: () => stamp().slice(0, 10), NOW: () => stamp().slice(0, 16).replace('T', ' '),
    YEAR: a => part(a[0], 0), MONTH: a => part(a[0], 1), DAY: a => part(a[0], 2),
    DATEDIF: ([s, e, u]) => { const days = num(e) - num(s); if (days < 0) fail('#NUM!'); if (String(u).toUpperCase() === 'D') return days; const m = (part(e, 0) - part(s, 0)) * 12 + part(e, 1) - part(s, 1) - (part(e, 2) < part(s, 2) ? 1 : 0); return String(u).toUpperCase() === 'M' ? m : String(u).toUpperCase() === 'Y' ? Math.floor(m / 12) : fail('#NUM!'); },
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
    // Conditional totals (lesson 1.9)
  const meets = (v, c) => {
    const [, op = '=', t] = String(c).match(/^(<=|>=|<>|<|>|=)?(.*)$/);
    const isNum = t !== '' && !isNaN(Number(t));
    if (isNum && typeof v !== 'number') return op === '<>';
    const a = isNum ? v : String(v).toLowerCase(), b = isNum ? Number(t) : t.toLowerCase();
    return op === '=' ? a === b : op === '<>' ? a !== b : op === '>' ? a > b : op === '<' ? a < b : op === '>=' ? a >= b : a <= b;
  };
  const where = p => p[0].map((_, i) => i).filter(i => p.every((r, j) => j % 2 === 1 || meets(r[i], p[j + 1])));
  const picked = (vals, rows) => rows.map(i => vals[i]).filter(v => typeof v === 'number');
  const mean = n => n.length ? sum(n) / n.length : fail('#DIV/0!');
  Object.assign(FN, {
    COUNTIF: a => where(a).length,
    COUNTIFS: a => where(a).length,
    SUMIF: ([r, c, s = r]) => sum(picked(s, where([r, c]))),
    SUMIFS: ([s, ...p]) => sum(picked(s, where(p))),
    AVERAGEIF: ([r, c, s = r]) => mean(picked(s, where([r, c]))),
    AVERAGEIFS: ([s, ...p]) => mean(picked(s, where(p)))
  });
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
})(typeof window !== 'undefined' ? window : globalThis);
