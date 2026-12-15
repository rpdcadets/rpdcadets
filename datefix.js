/* datefix.js  |  Build v1  |  updated 2026-12-14  |  One rule for every date box on the site (Tony, 12/14/26: "build ... the date fix").
   The trouble: on a computer a date box takes a typed two-digit year as written, so 12/01/26 comes back as 0026-12-01, and the
   pages saved it that way (a birthdate of 09/05/11 made a 15-year-old read as an adult; a meeting saved under the year 0026
   fell out of every report). Phones use a date picker and were never affected.
   What this file does, on any page that loads it, for every <input type="date">:
     1. While a year is still being typed (the box has focus and its year is below 1000) the page is not told about it. The
        browser reports a date after every keystroke, so a page that saves as you type used to save 0002, 0020, 0202 on the
        way to 2026, and a page that redraws on a new date threw the box away after the first digit of the year.
     2. When the box is left (focus moves, a click or tap lands somewhere else, Enter is pressed, or its form is sent) the
        year is put right and the page is told once, with the usual input and change events:
          a year below 100 is read as 20YY; in a birthdate box it is read as 19YY when 20YY would be in the future;
          a year from 100 to 1899, or past 2100, cannot be right: the box is emptied and a note by the box says so.
        A date already saved with such a year is put right the same way the first time its box is clicked into and left.
     3. RPDDateFix.scan() walks saved data and reports every date with a year that cannot be right; /admin uses it for its
        Date check list. It only reads.
   A birthdate box is one whose id, name, data-k, data-f or data-r holds "dob" or "birth", or that has autocomplete="bday",
   or data-datefix="birth". data-datefix="off" leaves a box alone.
   Loaded by admin.html, sgt.html, trackers.html, guest.html and patrol/booking/index.html. The waiver date boxes keep their
   own stricter rule in wvpaper.js (nothing before 2000); this file runs first and the two agree. */
(function (global) {
  'use strict';
  if (global.RPDDateFix) return;
  const BUILD = 1;
  const MIN_YEAR = 1900, MAX_YEAR = 2100;
  const RE = /^(\d{1,6})-(\d{2})-(\d{2})$/;                 // what a date box or a saved date holds; a short year is still a date here
  const RE_SAVED = /^(\d{1,6})-(\d{2})-(\d{2})(?:T[\d:.]*(?:Z|[+-]\d{2}:?\d{2})?)?$/;   // a saved date, with or without a time after it
  const pad = (n, w) => String(n).padStart(w, '0');
  const iso = (y, m, d) => pad(y, 4) + '-' + pad(m, 2) + '-' + pad(d, 2);
  function todayIso() { const t = new Date(); return iso(t.getFullYear(), t.getMonth() + 1, t.getDate()); }
  function exists(y, m, d) { const t = new Date(0); t.setUTCFullYear(y, m - 1, d); return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d; }

  /* What a date should be. opts.birth: a birthdate (19YY when 20YY would be in the future). opts.today: YYYY-MM-DD, for tests.
     Returns { value, changed, refused }. A value that is not a date comes back as it is. */
  function fix(value, opts) {
    const v = String(value == null ? '' : value), m = RE.exec(v);
    if (!m) return { value: v, changed: false, refused: false };
    const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
    if (y >= MIN_YEAR && y <= MAX_YEAR) return { value: v, changed: false, refused: false };
    if (y < 100) {
      let yy = 2000 + y;
      if (opts && opts.birth && iso(yy, mo, d) > (opts.today || todayIso())) yy = 1900 + y;
      if (exists(yy, mo, d)) return { value: iso(yy, mo, d), changed: true, refused: false };
    }
    return { value: '', changed: true, refused: true };
  }
  // Text that is a saved date: the pattern, with a month from 01 to 12 and a day from 01 to 31.
  function isDate(value) {
    const m = RE_SAVED.exec(String(value == null ? '' : value)); if (!m) return false;
    const mo = Number(m[2]), d = Number(m[3]); return mo >= 1 && mo <= 12 && d >= 1 && d <= 31;
  }
  // A saved date whose year cannot be right (the time after it, if any, is ignored).
  function bad(value) {
    if (!isDate(value)) return false;
    const m = RE_SAVED.exec(String(value)), y = Number(m[1]); return m[1].length < 4 || y < MIN_YEAR || y > MAX_YEAR;
  }
  /* Walks saved data. each({ path, value, key }) is called for every date with a year that cannot be right; key is true when
     the date is the name of an entry (attendance is kept under its meeting date). opts.skip(name, path) leaves a branch out.
     Returns how many dates were looked at. Nothing is changed. */
  function scan(root, each, opts) {
    const seen = new Set(); let looked = 0;
    const skip = (opts && typeof opts.skip === 'function') ? opts.skip : null;
    (function walk(node, path) {
      if (node == null) return;
      if (typeof node === 'string') { if (isDate(node)) { looked++; if (bad(node)) each({ path: path, value: node, key: false }); } return; }
      if (typeof node !== 'object' || seen.has(node)) return;
      seen.add(node);
      if (Array.isArray(node)) { node.forEach((x, i) => walk(x, path.concat(i))); return; }
      Object.keys(node).forEach(k => {
        if (skip && skip(k, path)) return;
        if (RE.test(k) && isDate(k)) { looked++; if (bad(k)) each({ path: path.concat(k), value: k, key: true }); }
        walk(node[k], path.concat(k));
      });
    })(root, []);
    return looked;
  }

  /* ── the date boxes ─────────────────────────────────────────────────────── */
  function isBox(el) {
    return !!el && el.nodeType === 1 && el.tagName === 'INPUT' && String(el.type).toLowerCase() === 'date' &&
      !el.disabled && !el.readOnly && el.getAttribute('data-datefix') !== 'off';
  }
  function isBirth(el) {
    const a = el.getAttribute('data-datefix'); if (a) return a === 'birth';
    if (/bday/i.test(el.getAttribute('autocomplete') || '')) return true;
    return [el.id, el.name, el.getAttribute('data-k'), el.getAttribute('data-f'), el.getAttribute('data-r')].some(s => /dob|birth/i.test(String(s || '')));
  }
  const midYear = el => { const m = RE.exec(String(el.value || '')); return !!m && Number(m[1]) < 1000; };

  // 1. A year still being typed is not reported to the page.
  function hold(e) {
    const el = e.target;
    if (!e.isTrusted || !isBox(el) || document.activeElement !== el || !midYear(el)) return;
    e.stopImmediatePropagation();
  }
  // 2. The box is left: put the year right and tell the page once.
  function settle(el) {
    if (!isBox(el)) return false;
    const r = fix(el.value, { birth: isBirth(el) });
    if (!r.changed) return false;
    el.value = r.value;
    if (r.refused) say(el, 'That year cannot be right. Enter the date again with all four digits of the year.');
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  }
  function elsewhere(e) {
    const a = document.activeElement;
    if (isBox(a) && e.target !== a) settle(a);
  }

  /* The note by a box whose date was refused. It floats over the page so no layout moves, takes no clicks, stays with its
     box when the page scrolls (and stays on screen when the box does not), and goes away after a few seconds, when the box
     is clicked into again, or when the box itself is gone. */
  let tip = null, tipFor = null, tipTimer = 0;
  function hush() { clearTimeout(tipTimer); if (tip && tip.parentNode) tip.parentNode.removeChild(tip); tip = null; tipFor = null; }
  function place() {
    if (!tip || !tipFor) return;
    if (!tipFor.isConnected) { hush(); return; }
    const r = tipFor.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
    const vw = document.documentElement.clientWidth || global.innerWidth, vh = global.innerHeight;
    const left = Math.min(Math.max(8, r.left), Math.max(8, vw - w - 8));
    let top = r.bottom + 6;
    if (top + h > vh - 8 && r.top - h - 6 >= 8) top = r.top - h - 6;
    top = Math.min(Math.max(8, top), Math.max(8, vh - h - 8));
    tip.style.left = Math.round(left) + 'px'; tip.style.top = Math.round(top) + 'px';
  }
  function say(el, text) {
    try {
      hush();
      const host = (el.closest && el.closest('dialog[open]')) || document.body; if (!host) return;
      tip = document.createElement('div'); tipFor = el;
      tip.className = 'datefix-note'; tip.setAttribute('role', 'alert'); tip.textContent = text;
      tip.style.cssText = 'position:fixed;z-index:2147483000;left:8px;top:8px;max-width:270px;box-sizing:border-box;padding:9px 12px;border-radius:9px;' +
        'background:#7c1d1d;color:#fff;border:1px solid rgba(255,255,255,.28);font:600 13px/1.35 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;' +
        'letter-spacing:0;text-transform:none;text-align:left;box-shadow:0 8px 22px rgba(0,0,0,.4);pointer-events:none';
      host.appendChild(tip);
      place();
      tipTimer = setTimeout(hush, 9000);
    } catch (err) { }
  }

  const cap = { capture: true }, capPassive = { capture: true, passive: true };
  global.addEventListener('input', hold, cap);
  global.addEventListener('change', hold, cap);
  global.addEventListener('focusout', e => { settle(e.target); }, cap);
  global.addEventListener('pointerdown', elsewhere, capPassive);
  global.addEventListener('mousedown', elsewhere, capPassive);
  global.addEventListener('touchstart', elsewhere, capPassive);
  global.addEventListener('keydown', e => { if (e.key === 'Enter' && isBox(e.target)) settle(e.target); }, cap);
  global.addEventListener('submit', e => { const f = e.target; if (f && f.querySelectorAll) Array.prototype.forEach.call(f.querySelectorAll('input[type="date"]'), settle); }, cap);
  global.addEventListener('focusin', e => { if (tip && e.target === tipFor) hush(); }, cap);
  global.addEventListener('scroll', place, capPassive);
  global.addEventListener('resize', place, capPassive);

  global.RPDDateFix = { BUILD: BUILD, MIN_YEAR: MIN_YEAR, MAX_YEAR: MAX_YEAR, fix: fix, bad: bad, isDate: isDate, scan: scan, isBirth: isBirth, settle: settle, today: todayIso };
})(window);
