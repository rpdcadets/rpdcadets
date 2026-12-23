/* cfile.js  |  Build v2  |  updated 2026-12-23  |  v2: names with accents the file cannot print (Tony, 12/23/26: "remove the accents from the names"; the open item of 12/17/26). Text for these PDFs now goes through wv.js Build v14's pdfPlain first: a name or address with a letter the standard font lacks prints without its accents, on the filled form (wv.js fillPdf does the same) and on the signing record page. Such a record counts as in the file, so Download all forms is complete and Clear is no longer held up by it; the signing record page and the cover say that the accents were left off. A letter with no plain form at all (another script, an emoji) still shows as a question mark, still makes the download Not complete, and still keeps Clear locked, exactly as before. Nothing else changes. Build v1 notes: v1 (new): the Cadet file block on each Cadet Records card in /admin, with the full advisor passcode only (Tony, 12/14/26: "Let's do a download all forms per cadet so when they leave the program, I can download all files as one pdf n store it on the city's servers to clear up the sites space. This way we still have the retention"; "Can we do a download all info pdf too? All the cadet info, records, join left, any notes added to their stuff into one pdf. The clear this cadet file should only delete the waiver pdfs and not their actual records. Drop the 2 year timer"; "We can include reference check answers. The online presence review is probably not going to be used in the future."; 12/15/26: "Yes and also do build 3").
   What it holds:
     1. Download cadet file: one letterhead PDF (CADET/FILE V1) with the cadet record and its change history, the status
        (active or left, the date, the reason, any reinstatement), the program notes and sergeant notes, attendance, event
        and activity hours, ride-alongs, awards, uniforms and equipment issued (only when the Quartermaster password is
        typed: that list is locked with its own password, which this page does not hold), the waiver status, and the
        reference check answers. The Online Presence Review is left out. It only reads. Works for any cadet, any time.
     2. Download all forms: one PDF (CADET/FORMS V1) with every copy the site holds for the cadet: each form signed online
        (under the cadet's own code, an earlier code, or an event), filled in the same way the PDF buttons fill it, with a
        signing record page after it (who signed, the exact time, the statement they agreed to, drawn or typed, the device),
        and each paper scan. A cover page lists what is inside, with dates and page numbers. It only reads.
     3. Clear this cadet's files from the site: only for a cadet marked as left (alumni or dismissed), only after Download
        all forms has run in the same visit and took in every copy, and only after a confirm. Nothing clears by itself.
   What Clear removes, and nothing else: the sealed signed record of each online signature (roster/wvSigs/<id>/<token>/
   forms/<form>/e, the part that holds the drawn signature and what the signer typed) and the stored PDF of each scan
   (roster/wvScans/<id>). What stays: the cadet's record, notes, hours, the tracker marks, the event grids, and the small
   status line of each signature (who signed and when), so every form still reads Filed or Signed. Each cleared scan
   stays in the list of scans marked gone, and the list keeps a one-line note per cadet (cleared), which is how wv.js
   Build v13 and wvpaper.js Build v7 show "exported and cleared" in place of a PDF button.
   Safety: a copy is removed only if it was in the file downloaded in this visit, and a record counts as in the file only
   if it is there exactly: a drawn signature that will not go in, or typed letters the PDF cannot print, keep the download
   from being complete, and Clear stays locked. The page reads the lists again right before it removes anything, refuses
   when something is on the site that the download did not hold, and leaves alone a signature that changed since.
   Everything is filed by name, so Clear refuses while any active roster row carries the cadet's name. Before the first
   removal the list of scans gets a record of what the run sets out to remove (clearing[name]); it is dropped when the
   note is saved, or when the run removed nothing. A removal that fails stops the run, the card then says a clear has not
   finished, and running it again finishes it and counts all of it. Each download has a file name of its own (date and
   time), and every box of an unfinished clear says to keep the earlier file: it is the only copy of what was removed.
   A scan that is listed with no stored file, and that no clear took out, is in no downloaded file: Clear leaves it as it is.
   COUPLING: the host object comes from admin.html (recFileHtml). Reads go through roster.js (RPDRoster) and the helpers
   wv.js exports (derive, decodeSigs, assignRoles, status, fillPdf, FORMS). Two things go straight to the database because
   roster.js has no call for them: removing one sealed record (the path above, the same one waivers.html writes), and
   reading the Quartermaster node (quartermaster/verifier and quartermaster/state, with the password scheme of
   quartermaster.html: PBKDF2 150000, header.salt/iv/tag). The rank prefixes come from RPDRoster.displayName. */
(function (global) {
  'use strict';

  const BUILD = 2;
  const FILE_LABEL = 'CADET/FILE V1', FORMS_LABEL = 'CADET/FORMS V1';
  const QM_ROOT = 'quartermaster', QM_VERIFY = 'RPD-QM-VERIFY', QM_ITER = 150000;   // as quartermaster.html keeps them
  const MEETING_HOURS = 3;   // a weekly meeting, as roster.js and awards.js count it
  const S = { host: null, idx: null, idxErr: false, done: {}, qm: '', ctx: null, busy: false, css: false, bound: false };   // done: what Download all forms took in, per cadet, this visit
  const R = () => global.RPDRoster;
  const W = () => global.RPDWv;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lc = s => String(s == null ? '' : s).trim().replace(/\s+/g, ' ').toLowerCase();
  const plural = (n, one, many) => n + ' ' + (n === 1 ? one : (many || one + 's'));
  const fileSafe = s => String(s || '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  const isIso = d => /^\d{4}-\d{2}-\d{2}$/.test(String(d || '')) && !isNaN(new Date(d + 'T12:00:00'));
  const today = () => R().waivers.today();
  // Two downloads on one day must not share a name: the second could then replace the first where it is kept.
  const stamp = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return today() + '_' + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds()); };
  const fmtIso = iso => isIso(iso) ? new Date(iso + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';
  const fmtIsoLong = iso => isIso(iso) ? new Date(iso + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '';
  const fmtMs = ms => ms ? new Date(ms).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';
  const fmtMsLong = ms => ms ? new Date(ms).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '';
  const fmtMsTime = ms => ms ? new Date(ms).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : '';
  const fmtExact = ms => ms ? new Date(ms).toLocaleString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', second: '2-digit', timeZoneName: 'short' }) : '';
  const fmtClock = t => { const m = /^(\d\d?):(\d\d)$/.exec(String(t || '')); if (!m) return String(t || ''); const h = +m[1]; return ((h + 11) % 12 + 1) + ':' + m[2] + (h >= 12 ? ' PM' : ' AM'); };
  const num = n => String(Math.round((Number(n) || 0) * 100) / 100);
  const mb = n => { const v = (Number(n) || 0) / 1048576; return (v >= 10 ? v.toFixed(0) : (v >= 0.095 ? v.toFixed(1) : v.toFixed(2))) + ' MB'; };
  const toast = m => { try { if (S.host && S.host.toast) S.host.toast(m); } catch (e) { } };
  const full = () => { try { return !!(S.host && S.host.tier() === 'full'); } catch (e) { return false; } };
  const titleOf = k => { const it = (R().waivers.ITEMS || []).find(i => i[0] === k); if (it) return it[1]; const F = W() && W().FORMS[k]; return F ? F.title : k; };
  const shortOf = k => { const F = W() && W().FORMS[k]; if (F && F.event) return F.short; const it = (R().waivers.ITEMS || []).find(i => i[0] === k); if (it) return it[2]; return F ? F.short : k; };
  const isMain = k => (R().waivers.ITEMS || []).some(i => i[0] === k);
  const liabName = t => { const f = (R().waivers.LIAB || []).find(x => x[0] === t); return f ? f[2] : ''; };
  function spanText(a, b) {   // the same count the Cadet Records card shows
    if (!isIso(a) || !isIso(b)) return '';
    const A = new Date(a + 'T00:00:00'), B = new Date(b + 'T00:00:00'); if (B < A) return '';
    let y = B.getFullYear() - A.getFullYear(), m = B.getMonth() - A.getMonth(), d = B.getDate() - A.getDate();
    if (d < 0) { m--; d += new Date(B.getFullYear(), B.getMonth(), 0).getDate(); }
    if (m < 0) { y--; m += 12; }
    return plural(y, 'year') + ', ' + plural(m, 'month') + ', ' + plural(d, 'day');
  }
  function addMonthsIso(iso, n) { if (!isIso(iso)) return ''; const d = new Date(iso + 'T12:00:00'), day = d.getDate(); d.setMonth(d.getMonth() + n); if (d.getDate() < day) d.setDate(0); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function ageOn(dob, on) { if (!isIso(dob) || !isIso(on)) return null; const b = dob.split('-').map(Number), t = on.split('-').map(Number); let a = t[0] - b[0]; if (t[1] < b[1] || (t[1] === b[1] && t[2] < b[2])) a--; return (a < 0 || a > 120) ? null : a; }
  // Attendance, hours and ride-alongs are stored under the name as it was shown (rank in front for leadership).
  function nameSet(name) { const out = new Set([lc(name)]); ((S.host && S.host.ranks) || []).forEach(r => { try { out.add(lc(R().displayName({ name: name, rank: r }))); } catch (e) { } }); return out; }

  /* ── PDF pieces: the locked GENERAL letterhead of RPD_Cadets_PDF_Reference.md, as the other /admin PDFs draw it ── */
  // Standard PDF fonts only cover WinAnsi; anything else would throw.
  /* Text a PDF made here can print is what the standard font holds (WinAnsi): the ASCII and Latin-1 letters and the few
     below. plain() swaps curly quotes, long dashes and odd spaces for their plain forms, which changes no meaning, and
     (Build v2) prints a name or address that has a letter the font lacks without its accents (wv.js pdfPlain; Tony,
     12/23/26). accentsOff() says when that happened, so the file can say so. Any letter that is still outside the font
     after that (another script, an emoji) cannot be printed: safe() puts a question mark there and counts it, and
     lossy() says so beforehand, so a file never passes as exact when it is not. The set was read from pdf-lib itself. */
  const WIN_EXTRA = '\u0152\u0153\u0160\u0161\u0178\u017D\u017E\u0192\u02C6\u02DC\u2020\u2021\u2022\u2030\u2039\u203A\u20AC\u2122';
  const UNPRINTABLE = '[^\\n\\x20-\\x7E\\u00A1-\\u00FF' + WIN_EXTRA + ']';
  const UNPRINT_ALL = new RegExp(UNPRINTABLE, 'g'), UNPRINT_ONE = new RegExp(UNPRINTABLE);
  const LOSSY = { n: 0 };   // how many letters safe() had to replace since it was last set to 0
  function plain0(s) {   // Build v2: the swaps of Build v1, under their own name
    return String(s == null ? '' : s)
      .replace(/[\u2018\u2019\u201A\u2032]/g, "'").replace(/[\u201C\u201D\u201E\u2033]/g, '"')
      .replace(/[\u2013\u2014\u2212]/g, '-').replace(/\u2026/g, '...').replace(/[\u00A0\u2000-\u200B\u202F]/g, ' ')
      .replace(/\r\n?/g, '\n').replace(/\t/g, ' ');
  }
  // Build v2: then the accents the font cannot print come off (wv.js Build v14). With an older wv.js the text is left as Build v1 left it.
  function deaccent(s, tally) { try { const w = W(); return (w && typeof w.pdfPlain === 'function') ? w.pdfPlain(s, tally) : s; } catch (e) { return s; } }
  function plain(s) { return deaccent(plain0(s)); }
  function accentsOff(s) { const t = { plain: 0, lost: 0 }; deaccent(plain0(s), t); return t.plain > 0; }
  function lossy(s) { return UNPRINT_ONE.test(plain(s)); }
  function safe(s) { return plain(s).replace(UNPRINT_ALL, () => { LOSSY.n++; return '?'; }); }
  function wrap(font, size, text, maxW) {
    const out = [];
    safe(text).split('\n').forEach(par => {
      let line = '';
      par.split(' ').forEach(word => {
        while (font.widthOfTextAtSize(word, size) > maxW) {   // a word longer than the line is broken
          let cut = word.length;
          while (cut > 1 && font.widthOfTextAtSize((line ? line + ' ' : '') + word.slice(0, cut), size) > maxW) cut--;
          if (line && cut <= 1) { out.push(line); line = ''; continue; }
          out.push((line ? line + ' ' : '') + word.slice(0, cut)); line = ''; word = word.slice(cut);
        }
        const test = line ? line + ' ' + word : word;
        if (font.widthOfTextAtSize(test, size) > maxW && line) { out.push(line); line = word; } else line = test;
      });
      out.push(line);
    });
    return out;
  }
  async function kit(PDFLib, doc, logoBytes, head) {
    const StandardFonts = PDFLib.StandardFonts, rgb = PDFLib.rgb;
    const F = await doc.embedFont(StandardFonts.Helvetica), FB = await doc.embedFont(StandardFonts.HelveticaBold), FI = await doc.embedFont(StandardFonts.HelveticaOblique);
    let logo = null; if (logoBytes) { try { logo = await doc.embedPng(logoBytes); } catch (e) { logo = null; } }
    const hex = h => rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);
    const NAVY = hex('#1B2A4A'), RED = hex('#C41E3A'), GOLD = hex('#C5A55A'), BG = hex('#7A8BA0'), INK = rgb(0.1, 0.1, 0.1), TINT = hex('#F4F6F9'), RULE = hex('#DDE2EA'), FLAG = hex('#FBEDEF');
    const PW = 612, PH = 792, L = 55, RX = PW - 55, CW = RX - L, BOTTOM = 64;
    const K = { doc: doc, F: F, FB: FB, FI: FI, NAVY: NAVY, RED: RED, GOLD: GOLD, BG: BG, INK: INK, TINT: TINT, RULE: RULE, FLAG: FLAG, L: L, R: RX, CW: CW, PW: PW, PH: PH, BOTTOM: BOTTOM,
      page: null, y: 0, own: [], at: null, head: Object.assign({ sub: '', r1: 'CONFIDENTIAL', r2: '', cont: '' }, head || {}) };
    K.text = (t, x, y, size, font, color) => { t = safe(t).replace(/\n/g, ' '); if (t) K.page.drawText(t, { x: x, y: y, size: size, font: font || F, color: color || INK }); };
    K.rtext = (t, xr, y, size, font, color) => { t = safe(t).replace(/\n/g, ' '); if (t) K.page.drawText(t, { x: xr - (font || F).widthOfTextAtSize(t, size), y: y, size: size, font: font || F, color: color || INK }); };
    K.fit = (t, font, size, maxW) => { t = safe(t).replace(/\n/g, ' '); if (font.widthOfTextAtSize(t, size) <= maxW) return t; while (t.length > 1 && font.widthOfTextAtSize(t + '...', size) > maxW) t = t.slice(0, -1); return t + '...'; };
    function header() {
      const p = K.page, top = PH - 42, tx = L + 96 + 14;
      if (logo) p.drawImage(logo, { x: L, y: (top - 36) - 48, width: 96, height: 96 });
      p.pushOperators(PDFLib.setCharacterSpacing(2.2));
      p.drawText('RICHARDSON POLICE DEPARTMENT', { x: tx, y: top - 14, size: 8.5, font: FB, color: BG });
      p.pushOperators(PDFLib.setCharacterSpacing(0));
      p.drawText('PUBLIC SAFETY CADETS', { x: tx, y: top - 40, size: 25, font: FB, color: NAVY });
      const mid = tx + (RX - tx) / 2;
      p.drawLine({ start: { x: tx, y: top - 50 }, end: { x: mid, y: top - 50 }, thickness: 1.5, color: RED });
      p.drawLine({ start: { x: mid, y: top - 50 }, end: { x: RX, y: top - 50 }, thickness: 1.5, color: NAVY });
      K.text(K.head.sub, tx, top - 64, 9, F, BG);
      if (K.head.r1) K.rtext(K.head.r1, RX, top - 64, 8, FB, BG);
      if (K.head.r2) K.rtext(K.head.r2, RX, top - 76, 8, F, BG);
      K.y = PH - 134 - 6;
    }
    // fresh: the start of a part (no "continued" line). at: when a number, the page goes in at that place (the cover, written last).
    K.newPage = fresh => {
      if (typeof K.at === 'number') { K.page = doc.insertPage(K.at, [PW, PH]); K.at++; } else K.page = doc.addPage([PW, PH]);
      K.own.push(K.page); header();
      if (!fresh && K.head.cont) { K.text(K.head.cont + ' (continued)', L, K.y, 8, FI, BG); K.y -= 16; }
    };
    K.need = h => { if (!K.page || K.y - h < BOTTOM) K.newPage(false); };
    K.section = title => { K.need(44); K.y -= 6; K.text(String(title).toUpperCase(), L, K.y, 9.5, FB, NAVY); K.page.drawLine({ start: { x: L, y: K.y - 4 }, end: { x: RX, y: K.y - 4 }, thickness: 0.5, color: GOLD }); K.y -= 17; };
    K.para = (t, o) => { o = o || {}; const size = o.size || 9, font = o.font || F, lead = o.lead || (size + 3), x = o.x || L, maxW = o.w || (RX - x); wrap(font, size, t, maxW).forEach(line => { K.need(lead); K.text(line, x, K.y, size, font, o.color || INK); K.y -= lead; }); K.y -= (o.after === undefined ? 3 : o.after); };
    K.note = t => K.para(t, { font: FI, size: 8.5, color: BG });
    // label over value, ncol across. pairs: [label, value]. An empty value reads "Not on record".
    K.kv = (pairs, ncol) => {
      ncol = ncol || 2; const gapX = 14, cw = (CW - gapX * (ncol - 1)) / ncol;
      for (let i = 0; i < pairs.length; i += ncol) {
        const row = pairs.slice(i, i + ncol);
        const blank = row.map(p => p[1] === '' || p[1] === null || p[1] === undefined);
        const lines = row.map((p, j) => wrap(F, 9.5, blank[j] ? 'Not on record' : String(p[1]), cw - 2));
        const h = 10.5 + Math.max.apply(null, lines.map(l => l.length)) * 11.5 + 5;
        K.need(h);
        row.forEach((p, j) => { const x = L + j * (cw + gapX); K.text(String(p[0]).toUpperCase(), x, K.y, 6.5, FB, BG); lines[j].forEach((t, n) => K.text(t, x, K.y - 10.5 - n * 11.5, 9.5, F, blank[j] ? BG : INK)); });
        K.y -= h;
      }
    };
    // cols: [{ t, w, r (right aligned), b (bold) }]. rows: arrays of strings, or { cells, bold, color }. A long cell wraps; a row may run over a page.
    K.table = (cols, rows, o) => {
      o = o || {}; const size = o.size || 8.5, lead = size + 2.6;
      let x = L; cols.forEach(c => { c.x = x; x += c.w; });
      const headRow = () => {
        K.need(14 + lead * 2);
        cols.forEach(c => { const t = String(c.t).toUpperCase(); if (c.r) K.rtext(t, c.x + c.w - 4, K.y, 6.5, FB, BG); else K.text(t, c.x + 3, K.y, 6.5, FB, BG); });
        K.page.drawLine({ start: { x: L, y: K.y - 4 }, end: { x: RX, y: K.y - 4 }, thickness: 0.5, color: RULE }); K.y -= 14;
      };
      headRow();
      rows.forEach((row, i) => {
        const cells = Array.isArray(row) ? row : row.cells, bold = !Array.isArray(row) && !!row.bold, color = (!Array.isArray(row) && row.color) || INK;
        const wrapped = cols.map((c, j) => wrap((bold || c.b) ? FB : F, size, cells[j] === null || cells[j] === undefined ? '' : String(cells[j]), c.w - 7));
        const n = Math.max.apply(null, wrapped.map(a => a.length).concat([1]));
        if (K.y - n * lead < BOTTOM && n * lead < 440) { K.newPage(false); headRow(); }   // a row is not split over two pages unless it is taller than a page
        for (let li = 0; li < n; li++) {
          if (K.y - lead < BOTTOM) { K.newPage(false); headRow(); }
          if (i % 2 === 1 && !o.plain) K.page.drawRectangle({ x: L, y: K.y - 3.2, width: CW, height: lead, color: TINT });
          wrapped.forEach((a, j) => { const t = a[li]; if (!t) return; const f = (bold || cols[j].b) ? FB : F; if (cols[j].r) K.rtext(t, cols[j].x + cols[j].w - 4, K.y, size, f, color); else K.text(t, cols[j].x + 3, K.y, size, f, color); });
          K.y -= lead;
        }
        K.y -= 1.5;
      });
      K.y -= 6;
    };
    // The footer goes on the pages this kit drew, numbered by where each sits in the finished file.
    K.footers = label => {
      const all = doc.getPages(), total = all.length;
      all.forEach((p, i) => {
        if (K.own.indexOf(p) < 0) return;
        K.page = p;
        p.drawLine({ start: { x: L, y: 45 }, end: { x: RX, y: 45 }, thickness: 0.5, color: GOLD });
        const addr = '200 N. Greenville Ave, Richardson, TX 75081  |  (972) 744-4801';
        p.drawText(addr, { x: (PW - F.widthOfTextAtSize(addr, 7)) / 2, y: 34, size: 7, font: F, color: BG });
        p.drawText(label, { x: L, y: 22, size: 7, font: F, color: BG });
        K.rtext('Page ' + (i + 1) + ' of ' + total, RX, 22, 7, F, BG);
      });
    };
    return K;
  }
  function save(bytes, name) {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { try { URL.revokeObjectURL(a.href); } catch (e) { } a.remove(); }, 4000);
  }

  /* ── every copy the site holds for one cadet ───────────────────────────────
     Read fresh each time (the list of scans, the cadet's codes, every event, and the signatures under each), so a download
     and the check before Clear both work from what is in the database at that moment.
     copies: one per online form per code or event: { src:'code'|'old'|'event', id, ev, k, parts:[signatures drawn on the
       form, by slot], extras:[signatures on file that the form does not use: a third parent, or the same person from a
       second device], complete, waiting }. Each signature: { slot, token, k, at, t, name, role, env }.
     scans: one per scanned copy in the list. */
  function packetOf(c) { try { return (W().packetForms ? W().packetForms(c) : (c && c.forms)) || []; } catch (e) { return (c && c.forms) || []; } }
  function addCopies(out, meta, raw, signers) {
    const Wv = W(), slots = Wv.assignRoles(signers).slots, all = [];
    signers.forEach(s => Object.keys(s.forms || {}).forEach(k => {
      const node = ((((raw || {})[s.token] || {}).forms) || {})[k] || {};
      all.push({ token: s.token, k: k, at: s.forms[k].at || 0, t: node.t || 0, name: s.forms[k].name || s.name || '', role: s.role || '', env: (typeof node.e === 'string') ? node.e : '' });
    }));
    const keys = Array.from(new Set(all.map(x => x.k)));
    const listed = Array.from(new Set((meta.listed || []).concat(keys))).filter(k => Wv.FORMS[k]);
    const st = Wv.status({ v: 1, cadet: out.name, adult: !!meta.adult, forms: listed }, signers);
    keys.forEach(k => {
      const parts = [], used = new Set();
      ['cadet', 'parent1', 'parent2'].forEach(r => { const sl = slots[r], f = sl && sl.forms[k]; if (!f) return; const hit = all.find(x => x.token === f.token && x.k === k); if (hit) { used.add(hit.token); parts.push(Object.assign({ slot: r }, hit)); } });
      const extras = all.filter(x => x.k === k && !used.has(x.token)).map(x => Object.assign({ slot: '' }, x));
      const f = st.forms[k], sigs = parts.concat(extras);
      out.copies.push({ src: meta.src, id: meta.id, ev: meta.ev || null, k: k, known: !!Wv.FORMS[k], parts: parts, extras: extras,
        complete: !!(f && f.complete), waiting: f ? f.waiting.slice() : [], at: Math.max.apply(null, sigs.map(x => x.at || 0).concat([0])) });
    });
  }
  /* Sealed records the page cannot read can be neither exported nor cleared, so they are counted (stray) and keep a
     download from being complete: under the cadet's own code, a device whose entry cannot be read at all; and on any
     device that is the cadet's, a form whose status line cannot be read. only = the devices to look at (an event id
     holds other cadets' devices too; one there whose entry cannot be read belongs to nobody this page can name). */
  function strayOf(raw, signers, only) {
    let n = 0;
    Object.keys(raw || {}).forEach(tok => {
      const forms = (raw[tok] && raw[tok].forms) || {}, sg = signers.find(x => x.token === tok);
      if (only && !sg) return;
      Object.keys(forms).forEach(k => { if (forms[k] && forms[k].e && !(sg && sg.forms && sg.forms[k])) n++; });
    });
    return n;
  }
  async function gather(name, onStep) {
    const Wv = W(), E = R().esign, step = t => { try { if (onStep) onStep(t); } catch (e) { } };
    if (!Wv || !E) throw new Error('cf:scripts');
    const out = { name: name, at: Date.now(), copies: [], scans: [], cleared: [], clearing: null, events: {}, stray: 0 };
    step('Reading the list of scans');
    const idx = await E.scanIdxGet(); if (!idx) throw new Error('cf:locked');
    S.idx = idx; S.idxErr = false;
    out.cleared = clearedOf(name); out.clearing = clearingOf(name);
    const mine = (idx.cadets || {})[name] || {};
    Object.keys(mine).forEach(k => (Array.isArray(mine[k]) ? mine[k] : []).forEach(x => { if (x && x.id) out.scans.push({ k: k, id: String(x.id), sAt: x.sAt || '', at: x.at || 0, by: x.by || '', pages: Number(x.pages) || 0, bytes: Number(x.bytes) || 0, ev: x.ev || '', gone: Number(x.gone) || 0 }); }));
    step('Reading the online signatures');
    const codes = await E.codesGet(); if (!codes) throw new Error('cf:locked');
    const srcs = [], cur = (codes.cadets || {})[name];
    if (cur && cur.code) srcs.push({ src: 'code', code: cur.code, adult: !!cur.adult, forms: cur.forms || [] });
    (codes.history || []).forEach(h => { if (h && h.cadet === name && h.code) srcs.push({ src: 'old', code: h.code, adult: !!h.adult, forms: h.forms || [] }); });
    const seen = new Set();
    for (const c of srcs) {
      const d = await Wv.derive(c.code); if (seen.has(d.id)) continue; seen.add(d.id);
      const raw = await E.sigsGet(d.id);
      const signers = await Wv.decodeSigs(raw, d.key);
      out.stray += strayOf(raw, signers, null);
      addCopies(out, { src: c.src, id: d.id, adult: c.adult, listed: c.forms }, raw, signers);
    }
    const evs = await E.eventsGet(); if (!evs) throw new Error('cf:locked');
    const list = Object.values(evs.events || {}).filter(ev => ev && ev.code && ev.key);
    for (let i = 0; i < list.length; i++) {
      const ev = list[i]; step('Reading the event signatures (' + (i + 1) + ' of ' + list.length + ')');
      const d = await Wv.derive(ev.code);
      const raw = await E.sigsGet(d.id);
      const signers = (await Wv.decodeSigs(raw, d.key)).filter(s => Wv.normName(s.cadet) === Wv.normName(name));
      out.stray += strayOf(raw, signers, signers);
      const c = (ev.cadets || {})[name] || null;
      out.events[ev.key] = { key: ev.key, title: ev.title || '', date: ev.date || '', agency: ev.agency || '', closed: !!ev.closed, listed: !!c, packet: c ? packetOf(c).slice() : [], skip: (c && c.skip) || {}, onFile: (c && c.onFile) || [], paper: ((ev.paper || {})[name]) || {} };
      if (signers.length) addCopies(out, { src: 'event', id: d.id, ev: { key: ev.key, title: ev.title || '', date: ev.date || '', agency: ev.agency || '' }, adult: !!(c && c.adult), listed: c ? packetOf(c) : [] }, raw, signers);
    }
    return out;
  }
  const sigsOf = c => c.parts.concat(c.extras);
  const envKey = (c, x) => 'e:' + c.id + ':' + x.token + ':' + x.k + ':' + (x.t || 0);
  const sigName = (id, token, k) => id + ':' + token + ':' + k;   // one signature on one form, whatever its time
  const own = (o, k) => !!o && typeof o === 'object' && Object.prototype.hasOwnProperty.call(o, k);
  const one = (n, a, b) => (n === 1 ? a : b);
  // What is on the site for the cadet right now: every sealed record still there, and every scan not yet marked gone.
  // sigs names every signature that was read, cleared or not: the note of a finished clear is counted against it.
  function liveOf(g) {
    const envs = [], scans = [], sigs = [];
    g.copies.forEach(c => sigsOf(c).forEach(x => { sigs.push(sigName(c.id, x.token, x.k)); if (x.env) envs.push({ key: envKey(c, x), id: c.id, token: x.token, k: x.k, t: x.t || 0, size: x.env.length }); }));
    g.scans.forEach(sc => { if (!sc.gone) scans.push({ key: 's:' + sc.id, id: sc.id, k: sc.k, bytes: sc.bytes }); });
    return { envs: envs, scans: scans, sigs: sigs, bytes: envs.reduce((n, x) => n + x.size, 0) + scans.reduce((n, x) => n + x.bytes, 0) };
  }
  /* What a Clear run does with what is on the site (live), given what the download of this visit found (d) and the
     record of a clear that has not finished (mark, kept in the list of scans; see clearRun):
       envs   sealed records to remove
       scans  scans to remove: their stored file was in the downloaded file
       done   scans that clear had already removed (no stored file now, and its record names them): only the list is updated
       lone   a scan listed without a stored file that no clear removed, or anything with a name this page will not act
              on. It is in no downloaded file, so it is left exactly as it is and counted nowhere. */
  function planOf(live, d, mark) {
    const miss = (d && d.missing) || new Set(), was = (mark && mark.scans && typeof mark.scans === 'object') ? mark.scans : null;
    const envs = [], scans = [], done = [], lone = [];
    live.envs.forEach(x => { if (ID_OK.test(x.id) && TOKEN_OK.test(x.token) && FORM_OK.test(x.k)) envs.push(x); else lone.push(x); });
    live.scans.forEach(sc => { if (!SCAN_OK.test(sc.id)) lone.push(sc); else if (!miss.has(sc.id)) scans.push(sc); else if (own(was, sc.id)) done.push(sc); else lone.push(sc); });
    return { envs: envs, scans: scans, done: done, lone: lone, sigs: live.sigs || [], bytes: envs.reduce((n, x) => n + x.size, 0) + scans.reduce((n, x) => n + x.bytes, 0) };
  }
  function clearingOf(name) { const c = S.idx && S.idx.clearing && typeof S.idx.clearing === 'object' && S.idx.clearing[name]; return (c && typeof c === 'object' && c.at) ? c : null; }
  // A clear that an earlier run began and a later one finished: its copies are in more than one downloaded file.
  function runsText(cl) { if (!cl || !cl.from) return ''; const a = fmtMsLong(cl.from), b = fmtMsLong(cl.at); return a === b ? ' It took more than one run, so the copies are in more than one file downloaded that day.' : ' It began on ' + a + ', so part of the copies are in the file downloaded then.'; }
  function clearedOf(name) { const c = S.idx && S.idx.cleared && S.idx.cleared[name]; return Array.isArray(c) ? c.filter(x => x && x.at) : []; }
  // The days of a cadet's clears, for a signed record (which keeps no day of its own): one day, or each day when the cadet
  // came back, left again and was cleared again. The record was taken out on one of them.
  function whenOf(list, fmt) { const d = []; (list || []).forEach(x => { [x && x.from, x && x.at].forEach(ms => { const t = ms ? fmt(ms) : ''; if (t && d.indexOf(t) < 0) d.push(t); }); }); return d; }
  // What an unfinished clear has already taken off the site, by what its record names: signatures with no sealed record now.
  function takenBy(g) { let n = 0; if (g && g.clearing) g.copies.forEach(c => sigsOf(c).forEach(x => { if (!x.env && own(g.clearing.envs, sigName(c.id, x.token, x.k))) n++; })); return n; }

  /* ── Download all forms ────────────────────────────────────────────────── */
  const SRC_TEXT = { code: "the cadet's own online code", old: 'an earlier online code' };
  const ROLE_TEXT = { cadet: 'The cadet', parent1: 'A parent or guardian', parent2: 'The second parent or guardian' };
  function copyWhere(c) { return c.src === 'event' ? 'the event "' + (c.ev.title || 'event') + '"' + (isIso(c.ev.date) ? ' (' + fmtIso(c.ev.date) + ')' : '') : SRC_TEXT[c.src]; }
  let blanks = {};
  async function blankOf(k) {
    if (!blanks[k]) { const F = W().FORMS[k]; const r = await fetch('/' + F.file + '?v=' + encodeURIComponent(F.version), { cache: 'force-cache' }); if (!r.ok) throw new Error('cf:blank'); blanks[k] = await r.arrayBuffer(); }
    return blanks[k].slice(0);
  }
  // The order of the file and of the cover: main forms in tracker order, then each event's own forms by event date.
  function formsPlan(g) {
    const items = [], mainKeys = (R().waivers.ITEMS || []).map(i => i[0]);
    const onl = c => ({ kind: 'online', c: c, k: c.k });
    const scn = sc => ({ kind: 'scan', sc: sc, k: sc.k });
    const isEvOnly = k => { const F = W().FORMS[k]; return !!(F && F.event); };
    const byNewest = (a, b) => (b.at || 0) - (a.at || 0);
    const scanOrder = (a, b) => String(b.sAt || '').localeCompare(String(a.sAt || '')) || ((b.at || 0) - (a.at || 0));
    const mainCopies = g.copies.filter(c => !isEvOnly(c.k)), mainScans = g.scans.filter(sc => !isEvOnly(sc.k) && !sc.ev);
    const keys = mainKeys.concat(Array.from(new Set(mainCopies.map(c => c.k).concat(mainScans.map(s => s.k)))).filter(k => mainKeys.indexOf(k) < 0).sort());
    keys.forEach(k => {
      mainCopies.filter(c => c.k === k).sort(byNewest).forEach(c => items.push(Object.assign(onl(c), { group: 'main' })));
      mainScans.filter(s => s.k === k).sort(scanOrder).forEach(s => items.push(Object.assign(scn(s), { group: 'main' })));
    });
    const evKeys = Array.from(new Set(g.copies.filter(c => isEvOnly(c.k) && c.ev).map(c => c.ev.key).concat(g.scans.filter(s => isEvOnly(s.k) || s.ev).map(s => s.ev || ''))));
    evKeys.sort((a, b) => String((g.events[a] || {}).date || '').localeCompare(String((g.events[b] || {}).date || '')) || String(a).localeCompare(String(b)));
    evKeys.forEach(ek => {
      const ev = g.events[ek] || { key: ek, title: ek ? 'An event no longer on the site' : 'No event recorded', date: '' };
      g.copies.filter(c => isEvOnly(c.k) && c.ev && c.ev.key === ek).sort(byNewest).forEach(c => items.push(Object.assign(onl(c), { group: 'event', ev: ev })));
      g.scans.filter(s => (isEvOnly(s.k) || s.ev) && (s.ev || '') === ek).sort(scanOrder).forEach(s => items.push(Object.assign(scn(s), { group: 'event', ev: ev })));
    });
    return items;
  }
  async function formsBuild(PDFLib, logoBytes, name, g, onStep, tracker) {
    const Wv = W(), E = R().esign, PDFDocument = PDFLib.PDFDocument, step = t => { try { if (onStep) onStep(t); } catch (e) { } };
    const doc = await PDFDocument.create();
    doc.setTitle('Signed forms on file: ' + safe(name)); doc.setAuthor('Richardson Police Department Public Safety Cadets'); doc.setSubject('Every signed form and scan the site held for this cadet when the file was made');
    const asOf = Date.now();
    const K = await kit(PDFLib, doc, logoBytes, { sub: 'Electronic Signing Record', r2: 'Made ' + fmtMsLong(asOf), cont: '' });
    const items = formsPlan(g), got = new Set(), problems = [], missing = [];
    let nOnline = 0, nScan = 0, done = 0;
    for (const it of items) {
      done++; step('Putting copy ' + done + ' of ' + items.length + ' into the file');
      it.from = doc.getPageCount() + 1; it.pages = 0; it.state = 'ok';
      if (it.kind === 'scan') {
        const sc = it.sc;
        if (sc.gone) { it.state = 'gone'; continue; }
        let bytes = null;
        try { bytes = await E.scanGet(sc.id); } catch (e) { it.state = 'bad'; problems.push('The scan of the ' + shortOf(sc.k) + ' signed ' + (fmtIso(sc.sAt) || 'on a date not recorded') + ' could not be opened.'); continue; }
        if (!bytes) { it.state = 'missing'; it.was = own(g.clearing && g.clearing.scans, sc.id); got.add('s:' + sc.id); missing.push(sc.id); continue; }   // listed, but the stored file is not there: nothing to export. Clear leaves it alone unless a clear that has not finished took it out (planOf)
        try {
          const src = await PDFDocument.load(bytes);
          (await doc.copyPages(src, src.getPageIndices())).forEach(p => doc.addPage(p));
          it.pages = src.getPageCount(); got.add('s:' + sc.id); nScan++;
        } catch (e) { it.state = 'bad'; problems.push('The scan of the ' + shortOf(sc.k) + ' signed ' + (fmtIso(sc.sAt) || 'on a date not recorded') + ' is not a PDF this page can read.'); }
        continue;
      }
      const c = it.c, sigs = sigsOf(c);
      if (!sigs.some(x => x.env)) { it.state = 'gone'; continue; }
      let bad = 0;
      for (const x of sigs) { if (!x.env) continue; try { x.rec = await E.open(x.env); } catch (e) { x.rec = null; bad++; } }
      if (bad) problems.push(plural(bad, 'signed record') + ' of the ' + shortOf(c.k) + ' signed through ' + copyWhere(c) + ' could not be opened.');
      const start = doc.getPageCount();
      let formOk = false, fillBad = false;
      if (c.known && c.parts.some(x => x.rec)) {
        try {
          const data = { cadet: name, sections: {} };
          c.parts.forEach(x => { if (!x.rec) return; const r = x.rec; data.sections[x.slot] = { name: r.name || x.name, phone: r.phone || '', phone2: r.phone2 || '', email: r.email || '', address: r.address || '', meds: r.meds || '', date: Wv.fmtDateUS(r.at || x.at), at: r.at || x.at, sig: r.sig || '' }; });
          if (c.ev) data.event = { title: c.ev.title, dateUS: Wv.fmtIsoUS(c.ev.date), agency: c.ev.agency || Wv.DEFAULT_AGENCY };
          const src = await PDFDocument.load(await Wv.fillPdf(PDFLib, c.k, await blankOf(c.k), data));
          (await doc.copyPages(src, src.getPageIndices())).forEach(p => doc.addPage(p));
          formOk = true;
        } catch (e) { fillBad = true; }
      }
      await recordPage(PDFLib, K, name, c, formOk);
      it.pages = doc.getPageCount() - start; nOnline++;
      // What the file now holds: a record that opened is in it (on the form, on the signing record page, or both), unless
      // its drawn signature would not go in or it holds letters the file cannot print. Such a record is not exact here,
      // so it counts as not in the file: the download is not complete and Clear stays locked.
      const inexact = sigs.filter(x => x.env && x.rec && x.textBad).length, noImg = sigs.filter(x => x.env && x.rec && x.imgBad).length;
      const what = 'The ' + shortOf(c.k) + ' signed through ' + copyWhere(c);
      if (fillBad) problems.push(what + ' could not be put on its form.' + ((inexact || noImg) ? '' : ' Its signing record page still holds every signature and what was typed.'));
      if (inexact) problems.push(what + ' holds letters this file cannot print. They show as a question mark, so what ' + (inexact === 1 ? 'a signer' : inexact + ' signers') + ' typed is not exact here.');
      if (noImg) problems.push(what + ': the drawn signature of ' + plural(noImg, 'signer') + ' could not be put in this file.');
      sigs.forEach(x => { if (x.env && x.rec && !x.textBad && !x.imgBad) got.add(envKey(c, x)); });
      if (bad || fillBad || inexact || noImg) it.state = 'part';
    }
    if (g.stray) problems.push(plural(g.stray, 'signed record') + ' on the site for this cadet cannot be read by this page, so ' + one(g.stray, 'it is', 'they are') + ' not in this file.');
    // the cover goes in last, at the front, once the page numbers are known
    const live = liveOf(g), missed = live.envs.concat(live.scans).filter(x => !got.has(x.key));
    const complete = !missed.length && !problems.length;
    const body = doc.getPageCount(), head = { sub: 'Signed Forms on File', r2: 'Made ' + fmtMsLong(asOf), cont: safe(name) + ', signed forms on file' };
    const o = { name: name, g: g, items: items, asOf: asOf, nOnline: nOnline, nScan: nScan, problems: problems, complete: complete, body: body, tracker: tracker || null, shift: 1 };
    // How many pages the cover takes decides every page number printed on it, so it is laid out on a scratch file until the count holds still.
    for (let i = 0; i < 5; i++) {
      const n = coverPages(await kit(PDFLib, await PDFDocument.create(), null, head), o);
      if (n === o.shift) break; o.shift = n;
    }
    Object.assign(K.head, head);
    K.at = 0; const drew = coverPages(K, o); K.at = null;
    if (drew !== o.shift || doc.getPageCount() !== body + drew) throw new Error('cf:cover');
    K.footers(FORMS_LABEL);
    const bytes = await doc.save();
    return { bytes: bytes, pages: doc.getPageCount(), nOnline: nOnline, nScan: nScan, problems: problems, complete: complete, keys: got, missing: missing, live: live, items: items.length, asOf: asOf };
  }
  // One page (more when it runs long) after each online form: who signed, when, what they agreed to, and how.
  const fmtStamp = ms => ms ? new Date(ms).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', second: '2-digit', timeZoneName: 'short' }) : '';
  async function recordPage(PDFLib, K, name, c, formOk) {
    const Wv = W(), F = Wv.FORMS[c.k];
    K.head.sub = 'Electronic Signing Record'; K.head.cont = safe(name) + ', signing record, ' + shortOf(c.k);
    K.newPage(true);
    K.text('Electronic Signing Record', K.L, K.y, 15, K.FB, K.NAVY); K.y -= 19;
    K.para((F ? F.title : c.k) + (c.ev && F && F.event ? ', for ' + (c.ev.title || 'an event') : ''), { size: 10.5, font: K.FB, lead: 13.5, after: 5 });
    const sigs = sigsOf(c), open = sigs.filter(x => x.rec), ver = Array.from(new Set(open.map(x => x.rec.formVersion).filter(Boolean)));
    K.kv([['Cadet', name], ['Signed through', copyWhere(c)],
      ['Form version signed', ver.length ? ver.join(', ') : ''], ['Status when this file was made', c.complete ? 'Every signature the form needs is on it' : ('Partly signed. Still waiting on ' + (c.waiting.map(r => Wv.roleLabel(r)).join(' and ') || 'a signature'))]], 2);
    // the statement is the same for every signer unless the wording changed between two of them
    const says = Array.from(new Set(open.map(x => String(x.rec.consent || '')))), oneSay = says.length === 1 && says[0];
    if (oneSay) K.kv([[open.length > 1 ? 'Statement each signer agreed to before signing' : 'Statement the signer agreed to before signing', says[0]]], 1);
    K.note(formOk ? 'The filled form is just before this page. This page is the record of how each signature on it was made.' : 'The form itself is not in this file. This page holds each signature and what the signer typed.');
    let n = 0;
    for (const x of sigs) {
      n++;
      const r = x.rec, label = x.slot ? ROLE_TEXT[x.slot] : 'On file, not on the form';
      K.section('Signature ' + n + ': ' + label);
      if (!x.env) { K.para('This signed record was exported and cleared from the site before this file was made, so only its status line is left: signed by ' + (x.name || 'a signer') + ' on ' + fmtMsLong(x.at) + '.', { color: K.BG }); continue; }
      if (!r) { K.para('This signed record could not be opened, so it is NOT in this file. Signed by ' + (x.name || 'a signer') + ' on ' + fmtMsLong(x.at) + '.', { color: K.RED, font: K.FB }); continue; }
      if (!x.slot) K.note(x.role === 'cadet' ? 'A second signature by the cadet from another device. The form uses the first one.' : 'A signature the form does not use: the same person from another device, or a third parent or guardian.');
      K.kv([['Name the signer typed', r.name || x.name], ['Signing as', r.role === 'cadet' ? 'The cadet' : 'A parent or guardian of ' + (r.cadet || name)], ['How the signature was made', r.sigMode === 'typed' ? 'Typed, then shown as a signature' : (r.sigMode ? 'Drawn on the screen' : '')],
        ['Signed (the signer\'s device clock)', fmtStamp(r.at || x.at)], ['Saved on the site (the database clock)', fmtStamp(x.t)], ['Agreed to sign electronically', fmtStamp(r.consentAt)]], 3);
      const typed = [['Phone typed', r.phone], ['Second phone typed', r.phone2], ['Email typed', r.email], ['Address typed', r.address]].filter(p => p[1]);
      if (typed.length) K.kv(typed, typed.length > 3 ? 4 : 3);
      if (!oneSay) K.kv([['Statement the signer agreed to before signing', r.consent || '']], 1);
      if (r.meds !== undefined && r.meds !== null && String(r.meds) !== '') K.kv([['Allergies, medical problems and medications typed', r.meds]], 1);
      // the device on the left, the signature as it was captured on the right
      if ([r.name, r.cadet, r.phone, r.phone2, r.email, r.address, r.meds].some(lossy)) {   // formsBuild counts it
        x.textBad = true;
        K.para('Some letters this signer typed cannot be printed in this file and show as a question mark. The site holds them exactly.', { size: 8.5, color: K.RED, font: K.FB, after: 3 });
      }
      else if ([r.name, r.cadet, r.phone, r.phone2, r.email, r.address, r.meds].some(accentsOff)) {   // Build v2: printed without accents the font lacks; the record still counts as in the file
        x.textPlain = true;
        K.para('This signer typed accents that this file cannot print. What they typed is printed here and on the form without them.', { size: 8.5, color: K.BG, after: 3 });
      }
      let png = null; if (r.sig) { try { png = await K.doc.embedPng(Wv.b64ToArr(String(r.sig).split(',')[1])); } catch (e) { png = null; x.imgBad = true; } }
      const leftW = K.CW - 190, ua = wrap(K.F, 8.5, r.ua || 'Not on record', leftW), sc = png ? Math.min(170 / png.width, 44 / png.height, 1) : 0, ih = png ? png.height * sc : 0;
      const h = Math.max(10.5 + ua.length * 10.5, 10.5 + ih + 4) + 6;
      K.need(h);
      K.text('DEVICE AND BROWSER, AS IT NAMED ITSELF', K.L, K.y, 6.5, K.FB, K.BG);
      ua.forEach((t, i) => K.text(t, K.L, K.y - 10.5 - i * 10.5, 8.5, K.F, r.ua ? K.INK : K.BG));
      K.text('SIGNATURE AS CAPTURED', K.R - 176, K.y, 6.5, K.FB, K.BG);
      if (png) K.page.drawImage(png, { x: K.R - 176, y: K.y - 6 - ih, width: png.width * sc, height: ih });
      else K.text(r.sig ? 'THE IMAGE COULD NOT BE PUT IN THIS FILE' : 'No image in the record', K.R - 176, K.y - 10.5, r.sig ? 7.5 : 8.5, r.sig ? K.FB : K.FI, r.sig ? K.RED : K.BG);
      K.y -= h;
    }
    K.y -= 2;
    K.note('Times are shown in the time zone of the computer that made this file. Each record was sealed when it was signed and could be opened only with the full advisor passcode.');
  }
  // The cover: what is in the file, with dates and page numbers. o.shift = how many pages the cover itself takes. Returns the pages it drew.
  function coverPages(K, o) {
    const g = o.g, name = o.name, before = K.own.length;
    const range = it => { if (!it.pages) return ''; const a = it.from + o.shift, b = a + it.pages - 1; return a === b ? String(a) : a + ' to ' + b; };
    K.newPage(true);
    K.text(K.fit(name, K.FB, 17, K.CW), K.L, K.y, 17, K.FB, K.NAVY); K.y -= 17;
    K.para('Every signed form and scanned copy the site held for this cadet on ' + fmtExact(o.asOf) + '.', { size: 9.5, after: 2 });
    K.para(plural(o.nOnline, 'form signed online', 'forms signed online') + ' and ' + plural(o.nScan, 'paper scan') + ' are in this file, ' + plural(o.body + o.shift, 'page') + ' in all with this cover.', { size: 9.5, after: 6 });
    if (!o.complete) {
      const lines = ['NOT COMPLETE. Something the site holds for this cadet is not in this file:'].concat(o.problems.length ? o.problems : ['A copy could not be put in.']);
      lines.forEach((t, i) => K.para(t, { size: 9, font: i ? K.F : K.FB, color: K.RED, after: 1 }));
      K.y -= 6;
    }
    const cls = g.cleared || [], clDays = whenOf(cls, fmtMsLong), clWhen = whenOf(cls, fmtMs).join(' or ');
    if (g.clearing) K.para('A clear started on ' + fmtMsLong(g.clearing.at) + ' has not finished. What it had already taken off the site is in the file downloaded before it, not in this one. Keep both files.', { size: 9, color: K.RED, after: 6 });
    if (lossy(name)) K.para('Letters in this cadet\'s name that this file cannot print show as a question mark.', { size: 9, color: K.RED, after: 6 });
    else if (accentsOff(name)) K.para('This cadet\'s name has accents this file cannot print, so it is printed without them.', { size: 9, after: 6 });   // Build v2
    if (clDays.length === 1) K.para('Signed forms and scans for this cadet were exported and cleared from the site on ' + clDays[0] + '. A copy listed below as exported and cleared is in ' + (cls.some(x => x.from) ? 'one of the files' : 'the file') + ' made that day, not in this one.', { size: 9, after: 6 });
    else if (clDays.length) K.para('Signed forms and scans for this cadet were exported and cleared from the site more than once: on ' + clDays.slice(0, -1).join(', ') + ' and ' + clDays[clDays.length - 1] + '. A copy listed below as exported and cleared is in the file made on one of those days, not in this one.', { size: 9, after: 6 });
    const rows = (list) => list.map(it => {
      let what = '', pages = range(it);
      if (it.kind === 'scan') {
        const sc = it.sc;
        what = 'Paper, signed ' + (fmtIso(sc.sAt) || 'on a date not recorded') + '. Scan saved ' + fmtMs(sc.at) + (sc.by ? ' by ' + sc.by : '') + '.';
        if (it.state === 'gone') { what += ' Exported and cleared from the site ' + fmtMs(sc.gone) + '.'; pages = 'not in this file'; }
        else if (it.state === 'missing') { what += it.was ? ' Already taken off the site by a clear that has not finished.' : ' The stored file is no longer in the database.'; pages = 'not in this file'; }
        else if (it.state === 'bad') { what += ' COULD NOT BE READ.'; pages = 'NOT IN THIS FILE'; }
      } else {
        const c = it.c, who = Array.from(new Set(sigsOf(c).map(x => x.name).filter(Boolean)));
        what = (c.complete ? 'Signed online ' : 'Partly signed online ') + fmtMs(c.at) + (who.length ? ' by ' + who.join(', ') : '') + ', through ' + copyWhere(c) + '.';
        if (!c.complete && c.waiting.length) what += ' Waiting on ' + c.waiting.map(r => W().roleLabel(r)).join(' and ') + '.';
        if (it.state === 'gone') {
          const open = !!g.clearing && sigsOf(c).some(x => !x.env && own(g.clearing.envs, sigName(c.id, x.token, x.k)));   // taken out by a clear whose note is not saved yet
          what += open ? ' Already taken off the site by a clear that has not finished.' : ' Exported and cleared from the site' + (clWhen ? ' ' + clWhen : '') + '.'; pages = 'not in this file';
        }
        else if (it.state === 'part') { what += ' PART OF IT COULD NOT BE READ.'; }
        else what += ' With its signing record.';
      }
      return { cells: [shortOf(it.k), what, pages], color: (it.state === 'bad' || it.state === 'part') ? K.RED : K.INK };
    });
    const cols = () => [{ t: 'Form', w: 118, b: true }, { t: 'Copy', w: 296 }, { t: 'Pages', w: 88, r: true }];
    const main = o.items.filter(it => it.group === 'main');
    K.section('Main forms');
    if (main.length) K.table(cols(), rows(main)); else K.note('No copy of a main form is on the site for this cadet.');
    const evs = []; o.items.filter(it => it.group === 'event').forEach(it => { let e = evs.find(x => x.ev === it.ev); if (!e) { e = { ev: it.ev, list: [] }; evs.push(e); } e.list.push(it); });
    evs.forEach(e => { K.section('Event: ' + (e.ev.title || 'event') + (isIso(e.ev.date) ? ', ' + fmtIsoLong(e.ev.date) : '')); K.table(cols(), rows(e.list)); });
    if (!o.items.length) K.note('Nothing is on the site for this cadet: no form signed online and no scan.');
    // the main Waiver Tracker, as it stood
    if (o.tracker) {
      const sum = R().waivers.summary(o.tracker.entries || {}, (o.tracker.rec || {}).waiverSet, (o.tracker.rec || {}).dob);
      K.section('The main Waiver Tracker when this file was made');
      K.table([{ t: 'Form', w: 150, b: true }, { t: 'Status', w: 352 }], (R().waivers.ITEMS || []).filter(i => sum.cells[i[0]] && (sum.cells[i[0]].state !== 'na' || sum.cells[i[0]].base !== 'missing')).map(i => [i[2], trackerLine(i[0], sum.cells[i[0]], sum)]));
    }
    K.note('The pages copied from the signed forms and the scans carry no page number of their own. The page numbers on this cover count from the first page of this file.');
    K.note('This file is not locked the way the copies on the site are. It holds signatures and personal details of a cadet and the cadet\'s family. Keep it on the city\'s server.');
    return K.own.length - before;
  }
  // One line for a tracker cell, in the words the tracker dialog uses.
  function trackerLine(k, st, sum) {
    let t = '';
    const liab = (k === 'liability' && st.type) ? ' (' + liabName(st.type) + ')' : '';
    const on = st.base === 'filed' ? ('Filed' + (st.fAt ? ' ' + fmtIso(st.fAt) : '') + (st.fBy ? ' by ' + st.fBy : '') + (st.legacy && !st.fAt ? ', checked off in Cadet Records before the tracker' : ''))
      : (st.base === 'received' ? ('Received ' + fmtIso(st.rAt) + (st.rBy ? ' by ' + st.rBy : '') + ', not filed yet') : 'Not on file');
    if (st.state === 'na') t = 'No longer a main form. On record: ' + on;
    else if (st.state === 'resign') t = 'Needs a new signature: the cadet turned 18 on ' + fmtIso(sum.age.b18) + '. On record: ' + on;
    else t = on;
    t += liab;
    if (st.base !== 'missing') { if (st.sAt) t += '. Date signed ' + fmtIso(st.sAt); if (st.via === 'online') t += '. Signed online'; }
    return t + '.';
  }

  /* ── Download cadet file ───────────────────────────────────────────────── */
  async function qmDecrypt(blob, password) {
    try {
      const parts = String(blob).split('.'), b = W().b64ToArr, header = b(parts[0]), ct = b(parts[1]);
      const salt = header.slice(0, 16), iv = header.slice(16, 28), tag = header.slice(28, 44);
      const joined = new Uint8Array(ct.length + 16); joined.set(ct); joined.set(tag, ct.length);
      const km = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
      const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salt, iterations: QM_ITER, hash: 'SHA-256' }, km, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: iv }, key, joined));
    } catch (e) { return null; }
  }
  // 'ok' | 'bad' (not the password) | 'none' (the Quartermaster page was never set up). Throws when the database cannot be reached.
  async function qmCheck(password) {
    const v = (await global.firebase.database().ref(QM_ROOT + '/verifier').once('value')).val();
    if (!v) return 'none';
    return (await qmDecrypt(v, password)) === QM_VERIFY ? 'ok' : 'bad';
  }
  function qmPants(s) {   // as quartermaster.html words a pants size
    if (!s) return '';
    if (s.cut === 'W') { const sz = (s.wsize !== undefined && s.wsize !== null && s.wsize !== '') ? s.wsize : ''; return ('W ' + sz + (sz !== '' ? ' ' + (s.length || 'Regular') : '')).trim(); }
    const w = (s.waist !== undefined && s.waist !== null && s.waist !== '') ? s.waist : '', i = (s.inseam !== undefined && s.inseam !== null && s.inseam !== '') ? s.inseam : '';
    return (w === '' && i === '') ? 'M' : 'M ' + w + 'x' + i;
  }
  async function qmRead(name, password) {
    const s = (await global.firebase.database().ref(QM_ROOT + '/state').once('value')).val();
    if (!s || !s.blob) return { state: 'empty' };
    const txt = await qmDecrypt(s.blob, password); if (!txt) throw new Error('cf:qm');
    const inv = JSON.parse(txt), me = (inv.people || {})[name];
    if (!me) return { state: 'noone', updatedAt: s.updatedAt || inv.updatedAt || 0 };
    const cat = (R().getCatalog ? R().getCatalog() : []).filter(i => i && i.type !== 'shared');
    const items = [], LABEL = { unit: 'Unit-issued', purchased: 'Cadet purchased' };
    const seen = new Set();
    cat.forEach(it => { seen.add(String(it.id)); const a = (me.items || {})[it.id]; if (!a || !a.status || a.status === 'none') return; items.push({ name: it.name || '(unnamed item)', status: LABEL[a.status] || a.status, size: it.type === 'letter' ? (a.size || '') : (it.type === 'custom' ? qmPants(a.pants) : '') }); });
    Object.keys(me.items || {}).forEach(id => { const a = me.items[id]; if (seen.has(String(id)) || !a || !a.status || a.status === 'none') return; items.push({ name: 'An item no longer in the catalog', status: LABEL[a.status] || a.status, size: a.size || '' }); });
    return { state: 'ok', items: items, notes: typeof me.notes === 'string' ? me.notes : '', updatedAt: s.updatedAt || inv.updatedAt || 0, updatedBy: inv.updatedBy || '' };
  }
  // Everything the file prints, read fresh. A part that cannot be read is named in D.gaps and printed as such: never left out silently.
  async function fileData(name, opt, onStep) {
    opt = opt || {}; const step = t => { try { if (onStep) onStep(t); } catch (e) { } };
    const D = { name: name, at: Date.now(), today: today(), gaps: [] };
    const who = nameSet(name), mine = n => who.has(lc(n));
    const part = async (label, fn) => { try { await fn(); } catch (e) { D.gaps.push(label); } };
    step('Reading the cadet record');
    const roster = R().get() || [];
    const sameName = roster.filter(p => p && !p.open && W().normName(p.name) === W().normName(name));
    const row = sameName.find(p => p.status !== 'alumni') || sameName[0] || null;   // an active row with the name comes first
    let ledger = null;
    await part('status', async () => { const fm = await R().former.get(); if (!fm) throw new Error('locked'); ledger = (fm.people && fm.people[name]) || null; });
    const snap = (ledger && ledger.snap) || {};
    D.ledger = ledger;
    D.person = row
      ? { on: true, rank: row.rank || '', squad: row.squad, joinDate: row.joinDate || '', title: row.title || '', note: row.note || '', status: row.status === 'alumni' ? 'alumni' : 'active', leftDate: row.status === 'alumni' ? (row.leftDate || (ledger && ledger.leftAt) || '') : '' }
      : { on: false, rank: snap.rank || '', squad: snap.squad, joinDate: snap.joinDate || '', title: snap.title || '', note: snap.note || '', status: (ledger && ledger.status === 'dismissed') ? 'dismissed' : 'unlabeled', leftDate: (ledger && ledger.leftAt) || '' };
    D.rec = JSON.parse(JSON.stringify(S.host.rec(name) || {}));
    if (!D.person.joinDate && D.rec.joinDate) D.person.joinDate = D.rec.joinDate;
    D.notes = [];
    await part('sergeant notes', async () => { const cn = await R().cadetnotes.get(); if (!cn) throw new Error('locked'); D.notes = cn.filter(x => x && x.cadet === name).sort((a, b) => (a.at || 0) - (b.at || 0)).map(x => ({ at: x.at || 0, by: x.name || '', text: x.text || '' })); });
    step('Reading attendance and hours');
    let attMap = null, evAll = null;
    D.att = null; D.events = null; D.rides = null; D.awards = null;
    await part('attendance', async () => {
      attMap = await R().attendance.get(); if (!attMap) throw new Error('locked');
      const sessions = Object.keys(attMap).map(k => attMap[k]).filter(s => s && s.date && !s.noMeeting).sort((a, b) => String(a.date).localeCompare(String(b.date)));
      const inL = l => (l || []).some(mine), meetings = []; let present = 0, excused = 0, unexcused = 0;
      sessions.forEach(s => { let st = ''; if (inL(s.present)) { st = 'Present'; present++; } else if (inL(s.excused)) { st = 'Excused'; excused++; } else if (inL(s.unexcused)) { st = 'Unexcused'; unexcused++; } if (st) meetings.push({ date: s.date, status: st }); });
      const recorded = present + excused + unexcused;
      D.att = { present: present, excused: excused, unexcused: unexcused, recorded: recorded, rate: recorded ? Math.round(present / recorded * 100) : null, meetings: meetings, hours: present * MEETING_HOURS };
    });
    await part('event and activity hours', async () => {
      evAll = await R().events.get(); if (!evAll) throw new Error('locked');
      const list = evAll.filter(e => e && mine(e.cadet)).sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')) || String(a.start || '').localeCompare(String(b.start || '')));
      D.events = { list: list.map(e => ({ date: e.date || '', event: e.event || '', start: e.start || '', end: e.end || '', hours: Number(e.hours) || 0, comments: e.comments || '' })), hours: Math.round(list.reduce((n, e) => n + (Number(e.hours) || 0), 0) * 100) / 100 };
    });
    await part('ride-alongs', async () => {
      const ra = await R().ridealongs.get(); if (!ra) throw new Error('locked');
      D.rides = ra.filter(r => r && mine(r.cadet)).sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')) || String(a.start || '').localeCompare(String(b.start || ''))).map(r => ({ date: r.date || '', officer: r.officer || '', start: r.start || '', end: r.end || '', notes: r.notes || '' }));
    });
    await part('awards', async () => {
      const A = global.RPDAwards; if (!A || !D.att || !D.events) throw new Error('awards');
      const led = (await R().awards.get()) || { v: 1, buckets: {}, people: {} };
      const roll = { meetings: D.att.meetings.map(m => ({ date: m.date, status: m.status.toLowerCase() })), events: evAll.filter(e => e && mine(e.cadet)), present: D.att.present };
      const year = +D.today.slice(0, 4);
      const res = A.compute({ p: { name: name, joinDate: D.person.joinDate, rank: D.person.rank }, roll: roll, buckets: led.buckets, ledger: led, year: year, sessionsFrom: A.sessionsFrom(attMap) });
      D.awards = { year: year, list: res.map(r => ({ name: r.name, state: A.stateLabel(r.state), line: r.line || '', detail: r.detail || '' })) };
    });
    D.qm = { state: 'skipped' };
    if (opt.qm) { step('Reading uniforms and equipment'); await part('uniforms and equipment', async () => { D.qm = await qmRead(name, opt.qm); }); if (D.gaps.indexOf('uniforms and equipment') >= 0) D.qm = { state: 'gap' }; }
    step('Reading the waiver status');
    D.wv = null;
    await part('waiver status', async () => {
      const wv = await R().waivers.get(); if (!wv) throw new Error('locked');
      const entries = (wv.cadets || {})[name] || {};
      D.wv = { entries: entries, sum: R().waivers.summary(entries, D.rec.waiverSet, D.rec.dob), g: await gather(name, onStep) };
    });
    step('Reading the reference checks');
    D.refs = null;
    await part('reference checks', async () => {
      const vault = await R().references.vaultGet(); if (!vault) throw new Error('locked');
      const done = (await R().references.doneMap()) || {};
      const out = [];
      for (const key of Object.keys(vault.apps || {})) {
        const a = vault.apps[key]; if (!a || !a.acceptedAt || lc(a.name) !== lc(name)) continue;
        for (const r of (a.refs || [])) {
          const item = { name: r.name || '', rel: r.rel || '', phone: r.phone || '', email: r.email || '', unreach: !!r.unreach, sentAt: r.sentAt || 0, doneAt: done[r.id] || 0, ans: null };
          if (done[r.id]) { item.ans = await R().references.answersGet(r.id); if (!item.ans) throw new Error('answers'); }
          out.push(item);
        }
      }
      D.refs = out;
    });
    return D;
  }
  async function fileBuild(PDFLib, logoBytes, D) {
    const doc = await PDFLib.PDFDocument.create(), name = D.name, P = D.person, rec = D.rec;
    LOSSY.n = 0;
    doc.setTitle('Cadet file: ' + safe(name)); doc.setAuthor('Richardson Police Department Public Safety Cadets');
    const K = await kit(PDFLib, doc, logoBytes, { sub: 'Cadet File', r2: 'As of ' + fmtMsLong(D.at), cont: safe(name) + ', cadet file' });
    const squads = (S.host.squads || []), sq = squads.find(x => String(x[0]) === String(P.squad));
    const STATUS = { active: 'Active', alumni: 'Alumni', dismissed: 'Dismissed', unlabeled: 'Not on the roster, not filed as alumni or dismissed' };
    const gap = label => D.gaps.indexOf(label) >= 0;
    const unread = () => K.para('This part could not be read when the file was made. Download the file again.', { color: K.RED, font: K.FB });
    K.newPage(true);
    K.text(K.fit(name, K.FB, 18, K.CW), K.L, K.y, 18, K.FB, K.NAVY); K.y -= 15;
    K.text([P.rank, sq ? sq[1] : '', STATUS[P.status]].filter(Boolean).join(', '), K.L, K.y, 9.5, K.F, K.BG); K.y -= 12;
    if (D.gaps.length) { K.para('NOT COMPLETE. These parts could not be read when the file was made: ' + D.gaps.join(', ') + '.', { color: K.RED, font: K.FB, after: 4 }); }

    K.section('Cadet record');
    const endRef = (P.status === 'active' || !isIso(P.leftDate)) ? D.today : P.leftDate, age = ageOn(rec.dob, D.today);
    K.kv([['Rank', P.rank || (P.on ? '' : 'Not recorded')], ['Squad', sq ? sq[1] : (P.on ? '' : 'Not recorded')],
      ['Date of join', fmtIsoLong(P.joinDate)], ['Probation end (six months from joining)', fmtIsoLong(addMonthsIso(P.joinDate, 6))],
      ['Time in the program', isIso(P.joinDate) ? spanText(P.joinDate, endRef) + (P.status === 'active' ? ', as of today' : (isIso(P.leftDate) ? ', to the date left' : ', as of today')) : ''], ['Status', STATUS[P.status] + (isIso(P.leftDate) && P.status !== 'active' ? ', left ' + fmtIsoLong(P.leftDate) : '')],
      ['Date of birth', fmtIsoLong(rec.dob)], ['Age today', age === null ? '' : age + ' years'],
      ['School', rec.school || ''], ['Radio number', rec.radio || ''],
      ['Shirt size', rec.shirt || ''], ['Cadet phone', rec.phone || ''],
      ['Cadet email', rec.email || ''], ['Home address', rec.address || '']], 2);
    K.kv([['Parent or guardian', [rec.parentName, rec.parentPhone, rec.parentEmail].filter(Boolean).join(', ')], ['Second parent or guardian', [rec.parent2Name, rec.parent2Phone, rec.parent2Email].filter(Boolean).join(', ')]], 2);
    K.kv([['Checked off in Cadet Records', (S.host.checks || []).map(c => c[1] + ': ' + (rec[c[0]] ? 'Yes' : 'No')).join(', ')]], 1);

    K.section('Status');
    if (gap('status')) unread();
    else {
      const L0 = D.ledger;
      if (P.status === 'active') K.para('Active, on the roster' + (P.rank ? ' as ' + P.rank : '') + '.');
      else if (P.status === 'alumni') K.para('Alumni: left in good standing' + (isIso(P.leftDate) ? ' on ' + fmtIsoLong(P.leftDate) : ', date left not set') + '.' + (P.note ? ' Listed on the Members page as "' + P.note + '".' : ''));
      else if (P.status === 'dismissed') { K.para('Dismissed' + (isIso(P.leftDate) ? ', left ' + fmtIsoLong(P.leftDate) : ', date left not set') + '. Off the roster.'); K.kv([['Reason recorded', (L0 && L0.reason) || '']], 1); }
      else K.para('This record belongs to someone who is not on the roster and was never filed as alumni or dismissed.');
      if (P.on && P.status === 'active' && L0 && L0.status === 'dismissed') K.para('Marked dismissed ' + fmtIsoLong(L0.leftAt) + ', but still on the roster: the roster save did not finish.', { color: K.RED });
      const hist = (L0 && Array.isArray(L0.history)) ? L0.history : [];
      if (hist.length) K.table([{ t: 'Date', w: 92 }, { t: 'What', w: 92, b: true }, { t: 'Reason', w: 208 }, { t: 'Recorded', w: 110 }],
        hist.map(h => [fmtIso(h.on) || '', h.action === 'alumni' ? 'Alumni' : (h.action === 'dismissed' ? 'Dismissed' : 'Reinstated'), h.reason || '', fmtMsTime(h.at)]));
      else if (P.status === 'active') K.note('No leave or reinstatement is on record.');
    }

    K.section('Notes');
    K.kv([['Program notes (the Notes box in Cadet Records)', rec.notes || '']], 1);
    if (gap('sergeant notes')) unread();
    else if (D.notes.length) K.table([{ t: 'Sergeant note, when', w: 112 }, { t: 'By', w: 100 }, { t: 'Note', w: 290 }], D.notes.map(n => [fmtMsTime(n.at), n.by, n.text]));
    else K.note('No sergeant notes on this cadet.');

    K.section('Change history');
    const hist = Array.isArray(rec.hist) ? rec.hist : [];
    if (hist.length) K.table([{ t: 'When', w: 104 }, { t: 'Field', w: 104, b: true }, { t: 'From', w: 112 }, { t: 'To', w: 112 }, { t: 'By', w: 70 }],
      hist.map(e => [fmtMsTime(e.at), (R().records && R().records.histLabel) ? R().records.histLabel(e.f) : e.f, e.from || '', e.to || '(cleared)', e.by || '']));
    else K.note('No changes recorded. The history keeps every change to the phone, email, address, and parent fields from November 9, 2026 on.');

    K.section('Attendance');
    if (gap('attendance') || !D.att) unread();
    else {
      const a = D.att;
      K.para(a.recorded ? ('Weekly meetings with this cadet marked: ' + a.recorded + '. Present ' + a.present + ', excused ' + a.excused + ', unexcused ' + a.unexcused + '. Present at ' + a.rate + '% of them. Meeting hours: ' + a.present + ' x ' + MEETING_HOURS + ' = ' + num(a.hours) + '.') : 'No weekly meeting has this cadet marked.');
      if (a.meetings.length) {
        // four across, reading down
        const per = Math.ceil(a.meetings.length / 4), rows = [];
        for (let i = 0; i < per; i++) { const r = []; for (let c = 0; c < 4; c++) { const m = a.meetings[c * per + i]; r.push(m ? fmtIso(m.date) : ''); r.push(m ? m.status : ''); } rows.push(r); }
        K.table([0, 1, 2, 3].reduce((cols, c) => cols.concat([{ t: 'Meeting', w: 66 }, { t: 'Marked', w: 59.5 }]), []), rows, { size: 8 });
      }
    }

    K.section('Event and activity hours');
    if (gap('event and activity hours') || !D.events) unread();
    else if (D.events.list.length) {
      K.table([{ t: 'Date', w: 66 }, { t: 'Event or activity', w: 150, b: true }, { t: 'Start', w: 50, r: true }, { t: 'End', w: 50, r: true }, { t: 'Hours', w: 42, r: true }, { t: 'Comments', w: 144 }],
        D.events.list.map(e => [fmtIso(e.date) || e.date, e.event, fmtClock(e.start), fmtClock(e.end), num(e.hours), e.comments]).concat([{ cells: ['', 'Total', '', '', num(D.events.hours), plural(D.events.list.length, 'entry', 'entries')], bold: true }]));
      if (D.att) K.para('Event and activity hours ' + num(D.events.hours) + ', weekly meeting hours ' + num(D.att.hours) + ', total ' + num(D.events.hours + D.att.hours) + '.');
    } else K.note('No event or activity hours are logged for this cadet.');

    K.section('Ride-alongs');
    if (gap('ride-alongs') || !D.rides) unread();
    else if (D.rides.length) {
      K.table([{ t: 'Date', w: 70 }, { t: 'Officer', w: 140, b: true }, { t: 'Start', w: 52, r: true }, { t: 'End', w: 52, r: true }, { t: 'Notes', w: 188 }], D.rides.map(r => [fmtIso(r.date) || r.date, r.officer, fmtClock(r.start), fmtClock(r.end), r.notes]));
      K.note(plural(D.rides.length, 'ride-along') + ' in the Ride-Along Log. A ride a cadet sent in on Trackers shows here once the log has been opened in /admin.');
    } else K.note('No ride-along is in the Ride-Along Log for this cadet.');

    K.section('Awards');
    if (gap('awards') || !D.awards) unread();
    else { K.table([{ t: 'Award', w: 160, b: true }, { t: 'Status', w: 84 }, { t: 'Detail', w: 258 }], D.awards.list.map(a => [a.name, a.state, [a.line && a.line !== a.state ? a.line : '', a.detail].filter(Boolean).join('. ')])); K.note('As the Cadet Awards tool works it out today, for award year ' + D.awards.year + '.'); }

    K.section('Uniforms and equipment issued');
    const q = D.qm;
    if (q.state === 'skipped') K.note('Not in this file. The Quartermaster list is locked with its own password, and it was not entered when this file was made.');
    else if (q.state === 'gap') unread();
    else if (q.state === 'empty') K.note('The Quartermaster page has nothing saved yet.');
    else if (q.state === 'noone') K.note('The Quartermaster list has no entry for this cadet.');
    else {
      if (q.items.length) K.table([{ t: 'Item', w: 250, b: true }, { t: 'Status', w: 130 }, { t: 'Size', w: 122 }], q.items.map(i => [i.name, i.status, i.size]));
      else K.note('Nothing is marked as issued to this cadet.');
      if (q.notes) K.kv([['Quartermaster notes', q.notes]], 1);
      K.note('From the Quartermaster list' + (q.updatedAt ? ', last saved ' + fmtMsTime(q.updatedAt) + (q.updatedBy ? ' by ' + q.updatedBy : '') : '') + '.');
    }

    K.section('Waiver status');
    if (gap('waiver status') || !D.wv) unread();
    else {
      const g = D.wv.g, sum = D.wv.sum, cls = g.cleared || [], clWhen = whenOf(cls, fmtMs).join(' or '), clIso = whenOf(cls, ms => fmtIso(W().dateIso(ms))).join(' or ');
      const cw = g.clearing ? '' : clWhen, ci = g.clearing ? '' : clIso;   // while a clear is unfinished a copy may have been taken out by it, so no day is named
      const copiesOf = k => {
        const on = g.copies.filter(c => c.k === k), sc = g.scans.filter(s => s.k === k && !s.ev);
        const liveOn = on.filter(c => sigsOf(c).some(x => x.env)).length, goneOn = on.length - liveOn, liveSc = sc.filter(s => !s.gone).length, goneSc = sc.length - liveSc;
        const bits = [];
        if (liveOn) bits.push(plural(liveOn, 'online copy', 'online copies')); if (liveSc) bits.push(plural(liveSc, 'scan'));
        let t = bits.join(', ');
        if (goneOn + goneSc) t += (t ? '. ' : '') + plural(goneOn + goneSc, 'copy', 'copies') + ' exported and cleared' + (ci ? ' ' + ci : '');
        return t || 'None';
      };
      K.table([{ t: 'Main form', w: 100, b: true }, { t: 'Status on the main Waiver Tracker', w: 282 }, { t: 'Copies on the site', w: 120 }],
        (R().waivers.ITEMS || []).filter(i => sum.cells[i[0]] && (sum.cells[i[0]].state !== 'na' || sum.cells[i[0]].base !== 'missing' || g.scans.some(s => s.k === i[0]))).map(i => [i[2], trackerLine(i[0], sum.cells[i[0]], sum), copiesOf(i[0])]));
      const evs = Object.keys(g.events).map(k => g.events[k]).filter(e => e.listed || g.copies.some(c => c.ev && c.ev.key === e.key) || Object.keys(e.paper).length).sort((a, b) => String(a.date).localeCompare(String(b.date)));
      if (evs.length) {
        const rows = [];
        evs.forEach(e => {
          const keys = Array.from(new Set(e.packet.concat(g.copies.filter(c => c.ev && c.ev.key === e.key).map(c => c.k)).concat(Object.keys(e.paper))));
          keys.forEach((k, i) => {
            const c = g.copies.find(x => x.ev && x.ev.key === e.key && x.k === k), pm = e.paper[k];
            let t = '';
            if (c) { const whoS = Array.from(new Set(sigsOf(c).map(x => x.name).filter(Boolean))); t = (c.complete ? 'Signed online ' : 'Partly signed online ') + fmtMs(c.at) + (whoS.length ? ' by ' + whoS.join(', ') : '') + (sigsOf(c).some(x => x.env) ? '' : ', exported and cleared' + (cw ? ' ' + cw : '')); }
            if (pm) t += (t ? '. ' : '') + 'Paper received ' + fmtMs(pm.at) + (pm.by ? ' by ' + pm.by : '') + (pm.sAt ? ', signed ' + fmtIso(pm.sAt) : '');
            if (!t) t = (e.onFile || []).indexOf(k) >= 0 ? 'Already on file on the main Waiver Tracker' : 'Not signed';
            rows.push([i === 0 ? ((e.title || 'Event') + (isIso(e.date) ? ', ' + fmtIso(e.date) : '')) : '', shortOf(k), t + '.']);
          });
          if (!keys.length) rows.push([(e.title || 'Event') + (isIso(e.date) ? ', ' + fmtIso(e.date) : ''), '', 'On the list, with nothing to sign.']);
        });
        K.table([{ t: 'Event', w: 150, b: true }, { t: 'Form', w: 112 }, { t: 'Status', w: 240 }], rows);
      } else K.note('This cadet is not on any event in the event section.');
      cls.forEach(cl => K.para('Signed forms and scans for this cadet were exported and cleared from the site on ' + fmtMsLong(cl.at) + (cl.by ? ' by ' + cl.by : '') + '. The status lines above stay; the copies are in the file downloaded that day.' + runsText(cl)));
      if (g.clearing) K.para('A clear started on ' + fmtMsLong(g.clearing.at) + ' has not finished. What it has already taken off the site is in the file downloaded before it.', { color: K.RED });
      K.note('The signed forms and the scans themselves are in the other file, Download all forms.');
    }

    K.section('Reference checks');
    if (gap('reference checks') || !D.refs) unread();
    else if (!D.refs.length) K.note('No reference check file is on the site under this cadet\'s name.');
    else {
      for (const r of D.refs) {
        K.need(60);
        K.text(K.fit(r.name || 'Reference', K.FB, 11, K.CW), K.L, K.y, 11, K.FB, K.NAVY); K.y -= 13;
        const a = r.ans, items = (a && a.items) || [];
        const relItem = items.find(x => x.k === 'rel'), rel = relItem ? (relItem.a === 'Other' && relItem.n ? relItem.n : relItem.a) : r.rel;
        K.para([rel, (a && a.phone) || r.phone, r.email].filter(Boolean).join(', ') || 'No contact details on file', { size: 9, after: 2 });
        if (!a) { K.note(r.unreach ? 'Marked unable to reach. No response.' : (r.sentAt ? 'Sent ' + fmtMs(r.sentAt) + '. No response.' : 'Never sent. No response.')); K.y -= 4; continue; }
        const flagged = items.filter(x => x.f === 2).length;
        K.para('Received ' + fmtMsLong(a._at || r.doneAt) + '. Recommendation: ' + (a.rec || 'not answered') + '. Flagged answers: ' + flagged + '.', { size: 9, font: K.FB, after: 3 });
        let sec = null, rows = [];
        const flush = () => { if (rows.length) K.table([{ t: sec || 'Question', w: 262 }, { t: 'Answer', w: 240, b: true }], rows, { size: 8.3 }); rows = []; };
        items.forEach(x => { if (x.s !== sec) { flush(); sec = x.s; } rows.push({ cells: [x.q || '', [x.a, x.n].filter(Boolean).join('. ')], color: x.f === 2 ? K.RED : K.INK }); });
        flush();
      }
    }

    K.y -= 4;
    if (LOSSY.n) K.para('Some letters in this file cannot be printed and show as a question mark. The site holds them exactly.', { size: 8.5, color: K.RED, font: K.FB });
    K.note('Not in this file: the signed forms and scans themselves (Download all forms) and the Online Presence Review. Made in /admin on ' + fmtExact(D.at) + '.');
    K.footers(FILE_LABEL);
    return await doc.save();
  }

  /* ── Clear this cadet's files ──────────────────────────────────────────── */
  /* Left = every roster row with this name is alumni, or no row has it and the former-cadets ledger says dismissed.
     Everything the site keeps is filed by NAME, so if any active row carries the name (a cadet who came back and was
     added as a new row instead of reinstated, or another cadet with the same name), the files under it are an active
     cadet's and are not cleared. Names are compared the way the event lists compare them (case and spacing ignored).
     Both lists are read from the database at that moment, never taken from the page. */
  async function leftState(name) {
    const nn = v => W().normName(v), rows = (typeof R().refresh === 'function') ? await R().refresh() : R().get();
    const mine = (rows || []).filter(p => p && !p.open && nn(p.name) === nn(name));
    if (mine.length) return mine.every(p => p.status === 'alumni') ? 'alumni' : '';
    const fm = await R().former.get(); const e = fm && fm.people && fm.people[name];
    return (e && e.status === 'dismissed') ? 'dismissed' : '';
  }
  const ID_OK = /^[a-f0-9]{16,64}$/, TOKEN_OK = /^[a-f0-9]{8,64}$/, FORM_OK = /^[a-z0-9]{2,20}$/, SCAN_OK = /^[A-Za-z0-9]{8,40}$/;   // SCAN_OK as roster.js checks a scan id
  /* Removes what the plan names, and nothing else. Three steps:
       1. The list of scans gets a record of what this run sets out to remove (clearing[name]: the scans and the
          signatures, with their sizes), before anything is removed. If that cannot be saved the run ends there and
          nothing was touched. If the run stops short later (a removal is refused, the page is closed), the record is
          still there: the card says a clear has not finished, and the run that finishes it, in this visit or a later
          one, knows what had already been taken out and counts all of it in the note.
       2. The sealed records, then the stored scans. A record is removed only if its time still matches the one that was
          downloaded. The first failure stops the run. The sealed records go first: removing one is the step this site
          has not done before, so if the database refuses it, the run stops with nothing removed at all.
       3. The list again: each scan that is out is marked gone (it stays listed, so its form does not go back to Scan
          needed). Once everything is out the one-line note is saved and the record from step 1 is dropped. A run that
          removed nothing drops the record it made, so no unfinished clear is left behind.
     For a scan an earlier run of the same clear already took out (plan.done) nothing is removed; the list is updated. */
  async function clearRun(name, plan, onStep) {
    const E = R().esign, fdb = global.firebase.database(), root = W().ROOT + '/wvSigs/';
    const doScans = plan.scans || [], doneScans = plan.done || [], doEnvs = plan.envs || [], total = doScans.length + doEnvs.length;
    const out = { scans: doneScans.map(sc => String(sc.id)), nScans: 0, envs: 0, kept: 0, bytes: 0, stopped: '', noted: false, wrote: false, had: false };
    const now = Date.now(), who = (S.host.who && S.host.who()) || 'Advisor';
    const step = () => { try { if (onStep) onStep(out.nScans + out.envs + out.kept, total); } catch (e) { } };
    const book = obj => (obj.clearing && typeof obj.clearing === 'object' && !Array.isArray(obj.clearing)) ? obj.clearing : null;
    try {
      S.idx = await E.scanIdxMutate(obj => {
        const all = book(obj) || (obj.clearing = {});
        out.had = !!(all[name] && typeof all[name] === 'object');
        const m = out.had ? all[name] : (all[name] = { at: now, by: who });
        if (!m.scans || typeof m.scans !== 'object') m.scans = {};
        if (!m.envs || typeof m.envs !== 'object') m.envs = {};
        doScans.forEach(sc => { m.scans[sc.id] = sc.bytes; });
        doEnvs.forEach(x => { m.envs[sigName(x.id, x.token, x.k)] = x.size; });
      });
    } catch (e) { out.stopped = 'start'; return out; }
    try {
      for (const x of doEnvs) {
        if (!ID_OK.test(x.id) || !TOKEN_OK.test(x.token) || !FORM_OK.test(x.k)) throw new Error('cf:name');   // planOf never hands one over; a path is not built from it either way
        const base = root + x.id + '/' + x.token + '/forms/' + x.k;
        const t = (await fdb.ref(base + '/t').once('value')).val();
        if ((Number(t) || 0) !== (x.t || 0)) { out.kept++; step(); continue; }   // signed again, or removed, since the download: not the record that was exported
        await fdb.ref(base + '/e').remove(); out.envs++; out.bytes += x.size; step();
      }
      for (const sc of doScans) {
        if (!SCAN_OK.test(sc.id)) throw new Error('cf:name');
        await E.scanRemove(sc.id); out.scans.push(String(sc.id)); out.nScans++; out.bytes += sc.bytes; step();
      }
    } catch (e) { out.stopped = 'remove'; }
    const allDone = !out.stopped && !out.kept, nothing = !out.envs && !out.nScans && !doneScans.length, sigs = plan.sigs ? new Set(plan.sigs) : null;
    try {
      S.idx = await E.scanIdxMutate(obj => {
        const mine = (obj.cadets || {})[name] || {}, gone = {}; let changed = false;
        Object.keys(mine).forEach(k => (Array.isArray(mine[k]) ? mine[k] : []).forEach(x => {
          if (!x || !x.id) return;
          if (!x.gone && out.scans.indexOf(String(x.id)) >= 0) { x.gone = now; x.was = Number(x.bytes) || 0; x.bytes = 0; changed = true; }
          if (x.gone) gone[String(x.id)] = 1;
        }));
        const all = book(obj), m = (all && all[name] && typeof all[name] === 'object') ? all[name] : null;
        const drop = () => { delete all[name]; if (!Object.keys(all).length) delete obj.clearing; changed = true; };
        if (allDone) {
          let n = { online: out.envs, scans: out.nScans, bytes: out.bytes };
          if (m) {   // the note counts what the record of this clear names and the site no longer holds
            const ek = Object.keys(m.envs || {}).filter(k => !sigs || sigs.has(k)), sk = Object.keys(m.scans || {}).filter(id => own(gone, id));
            n = { online: ek.length, scans: sk.length, bytes: ek.reduce((a, k) => a + (Number(m.envs[k]) || 0), 0) + sk.reduce((a, id) => a + (Number(m.scans[id]) || 0), 0) };
            if (out.had && m.at) n.from = Number(m.at) || 0;   // this run finished a clear an earlier run began: part of it is in the file downloaded then
            drop();
          }
          if (n.online || n.scans) {
            obj.cleared = (obj.cleared && typeof obj.cleared === 'object') ? obj.cleared : {};
            const arr = Array.isArray(obj.cleared[name]) ? obj.cleared[name] : (obj.cleared[name] = []);
            const note = { at: now, by: who, online: n.online, scans: n.scans, bytes: n.bytes }; if (n.from) note.from = n.from;
            arr.push(note); out.wrote = true; changed = true;
          }
        } else if (m && !out.had && nothing) drop();   // this run removed nothing: the record it made in step 1 goes, so nothing says a clear is unfinished
        return changed ? undefined : false;
      });
      out.noted = allDone;
    } catch (e) { out.stopped = out.stopped || 'list'; }
    return out;
  }

  /* ── the block on a Cadet Records card ─────────────────────────────────── */
  function blockHtml(p) {
    if (!S.host || !full() || !p || !p.name) return '';
    const name = p.name, left = (p.former === 'alumni' || p.former === 'dismissed') ? p.former : (p.former === 'unlabeled' ? 'unlabeled' : '');
    return '<div class="cf" data-cfile="' + esc(name) + '" data-cf-left="' + left + '">' + inner(name, left) + '</div>';
  }
  function inner(name, left) {
    const d = S.done[name];
    let h = '<div class="wv-h cf-h">Cadet file</div><div class="cf-acts">' +
      '<button type="button" class="wvt-btn" data-cf-act="file">Download cadet file</button>' +
      '<button type="button" class="wvt-btn" data-cf-act="forms">Download all forms</button>' +
      ((left === 'alumni' || left === 'dismissed') ? '<button type="button" class="wvt-btn danger" data-cf-act="clear">Clear this cadet\'s files from the site</button>' : '') + '</div>';
    const notes = [];
    notes.push('Cadet file: the record, notes, hours and waiver status in one PDF. All forms: every signed form and scan in one PDF.');
    if (left === 'alumni' || left === 'dismissed') notes.push(d && d.complete ? 'All forms downloaded at ' + esc(new Date(d.at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })) + '. Open the file and save it on the city\'s server before you clear.' : 'Clear unlocks after Download all forms has run in this visit.');
    else if (left === 'unlabeled') notes.push('File this record as alumni or dismissed to be able to clear its files.');
    h += notes.map(t => '<div class="cf-note">' + t + '</div>').join('');
    const mk = clearingOf(name);
    if (mk) h += '<div class="cf-note cf-open">A clear started on ' + esc(fmtMsLong(mk.at)) + ' has not finished. Keep the file downloaded before it: it holds what that clear removed. ' + ((left === 'alumni' || left === 'dismissed') ? 'Then run Download all forms and Clear again to finish it.' : 'It can be finished once the cadet is marked as left again.') + '</div>';
    clearedOf(name).forEach(cl => { h += '<div class="cf-note cf-cleared">Signed forms and scans exported and cleared from the site on ' + esc(fmtMsLong(cl.at)) + (cl.by ? ' by ' + esc(cl.by) : '') + ' (' + esc(plural(cl.online || 0, 'online signature')) + ', ' + esc(plural(cl.scans || 0, 'scan')) + ', ' + esc(mb(cl.bytes)) + ').' + esc(runsText(cl)) + '</div>'; });
    return h;
  }
  function fill() { document.querySelectorAll('.cf[data-cfile]').forEach(el => { el.innerHTML = inner(el.dataset.cfile, el.dataset.cfLeft || ''); }); }
  // The list of scans holds the cleared notes: one small read when Cadet Records opens.
  async function load() {
    if (!S.host || !full()) return;
    try { const idx = await R().esign.scanIdxGet(); if (idx) { S.idx = idx; S.idxErr = false; } } catch (e) { S.idxErr = true; }
    fill();
  }

  /* ── dialogs ───────────────────────────────────────────────────────────── */
  function modal() {
    let m = document.getElementById('cfModal');
    if (!m) {
      m = document.createElement('div'); m.id = 'cfModal'; m.className = 'wvt-modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
      m.innerHTML = '<div class="wvt-card cf-card"><div class="eb" id="cfWho"></div><h3 id="cfTitle"></h3><div id="cfBody"></div><div class="wvt-err" id="cfErr" role="alert"></div><div class="wvt-acts" id="cfActs"></div></div>';
      document.body.appendChild(m);
      m.addEventListener('click', e => { if (e.target === m && !S.busy) close(); });
    }
    return m;
  }
  function show(who, title, body, acts) { const m = modal(); document.getElementById('cfWho').textContent = who; document.getElementById('cfTitle').textContent = title; document.getElementById('cfBody').innerHTML = body; document.getElementById('cfErr').textContent = ''; document.getElementById('cfActs').innerHTML = acts; m.classList.add('show'); }
  function close() { const m = document.getElementById('cfModal'); if (m) m.classList.remove('show'); S.ctx = null; }
  function err(t) { const e = document.getElementById('cfErr'); if (e) e.textContent = t || ''; }
  function status(t) { const e = document.getElementById('cfStatus'); if (e) e.textContent = t || ''; }
  function busy(on) { S.busy = !!on; document.querySelectorAll('#cfActs button').forEach(b => { b.disabled = !!on; }); }
  const BTN_CLOSE = '<button type="button" class="wvt-btn" data-cf-act="close">Close</button>', BTN_CANCEL = '<button type="button" class="wvt-btn" data-cf-act="close">Cancel</button>';
  const CAUTION = '<div class="cf-warn">This file is not locked the way the site\'s copies are. It holds personal details of a cadet and the cadet\'s family. Download it on a city computer, not on a phone, and keep it on the city\'s server.</div>';
  function why(e) {
    const m = String((e && e.message) || e || '');
    if (m === 'cf:locked') return 'This needs the full advisor passcode. Close /admin, open it again, and try once more.';
    if (m === 'cf:scripts') return 'A script this page needs did not load. Reload the page and try again.';
    if (m === 'cf:cover') return 'The cover page did not come out right, so no file was saved. This should not happen: report it.';
    if (m === 'cf:blank') return 'A blank form could not be loaded from the site. Check your connection and try again.';
    return 'That did not work. Check your connection and try again.';
  }
  async function ready() {
    if (!full()) throw new Error('cf:locked');
    if (S.host.unlock && !(await S.host.unlock())) throw new Error('cf:locked');
    if (!R().references.isUnlocked() || !R().records.isUnlocked()) throw new Error('cf:locked');
    if (S.host.flush) await S.host.flush();
  }
  async function pdfLib() { if (S.host.loadPdfLib) await S.host.loadPdfLib(); if (!global.PDFLib) throw new Error('cf:scripts'); return global.PDFLib; }
  async function logoBytes() { try { return S.host.logo ? await S.host.logo() : null; } catch (e) { return null; } }

  function openFile(name) {
    S.ctx = { kind: 'file', name: name };
    show(name, 'Download cadet file',
      '<div class="st">One PDF on the letterhead: the cadet record and its change history, status, notes, attendance, hours, ride-alongs, awards, waiver status, and the reference check answers.<span class="sub">The signed forms themselves are in the other download, All forms. The Online Presence Review is left out.</span></div>' +
      '<label for="cfQm">Quartermaster password, to add uniforms and equipment issued</label><input type="password" id="cfQm" class="cf-in" autocomplete="off" value="' + esc(S.qm) + '">' +
      '<div class="wvt-date" style="margin-top:6px;color:var(--text-muted)">The Quartermaster list is locked with its own password. Leave this empty and the file says that part was not included.</div>' +
      CAUTION + '<div class="cf-status" id="cfStatus"></div>',
      BTN_CANCEL + '<button type="button" class="wvt-btn go" data-cf-act="file-go">Download</button>');
  }
  async function runFile() {
    const ctx = S.ctx; if (!ctx || ctx.kind !== 'file') return;
    const name = ctx.name, pw = (document.getElementById('cfQm') || {}).value || '';
    err(''); busy(true);
    try {
      status('Getting ready');
      await ready();
      if (pw) { const q = await qmCheck(pw); if (q === 'bad') { err('That is not the Quartermaster password. Fix it, or empty the box to leave uniforms and equipment out.'); status(''); return; } if (q === 'ok') S.qm = pw; }
      const PDFLib = await pdfLib();
      const D = await fileData(name, { qm: (pw && S.qm === pw) ? pw : '' }, status);
      status('Building the PDF');
      const bytes = await fileBuild(PDFLib, await logoBytes(), D), inexact = LOSSY.n > 0;
      const fname = fileSafe(name) + '_Cadet_File_' + stamp() + '.pdf';
      save(bytes, fname);
      S.ctx = { kind: 'done', name: name };
      show(name, 'Cadet file downloaded', '<div class="st"><b>' + esc(fname) + '</b><span class="sub">' + esc(mb(bytes.length)) + (D.gaps.length ? '' : '. Every part was read.') + '</span></div>' +
        (D.gaps.length ? '<div class="cf-warn bad">Not complete. These parts could not be read and the file says so: ' + esc(D.gaps.join(', ')) + '. Download it again.</div>' : '') +
        (inexact ? '<div class="wvt-date">Some letters could not be printed in this file and show as a question mark. The site holds them exactly.</div>' : '') +
        (D.qm.state === 'skipped' ? '<div class="wvt-date">Uniforms and equipment were left out: no Quartermaster password was entered.</div>' : ''), BTN_CLOSE);
    } catch (e) { err(why(e)); status(''); }
    finally { busy(false); }
  }
  function openForms(name) {
    S.ctx = { kind: 'forms', name: name };
    show(name, 'Download all forms',
      '<div class="st">One PDF with every copy the site holds for this cadet: each form signed online with its signing record, and each paper scan. A cover page lists what is inside.<span class="sub">It reads every event\'s signatures to find this cadet\'s, so it can take a minute.</span></div>' +
      CAUTION + '<div class="cf-status" id="cfStatus"></div>',
      BTN_CANCEL + '<button type="button" class="wvt-btn go" data-cf-act="forms-go">Download</button>');
  }
  async function runForms() {
    const ctx = S.ctx; if (!ctx || ctx.kind !== 'forms') return;
    const name = ctx.name;
    err(''); busy(true);
    try {
      status('Getting ready');
      await ready();
      const PDFLib = await pdfLib();
      blanks = {};
      const g = await gather(name, status);
      const wv = await R().waivers.get(); if (!wv) throw new Error('cf:locked');
      const out = await formsBuild(PDFLib, await logoBytes(), name, g, status, { entries: (wv.cadets || {})[name] || {}, rec: S.host.rec(name) || {} });
      const fname = fileSafe(name) + '_All_Forms_' + stamp() + '.pdf';
      save(out.bytes, fname);
      if (out.complete) S.done[name] = { at: Date.now(), keys: out.keys, missing: new Set(out.missing), complete: true, file: fname }; else delete S.done[name];
      fill();
      S.ctx = { kind: 'done', name: name };
      const nothing = !(out.nOnline + out.nScan);
      const mDone = out.missing.filter(id => own(g.clearing && g.clearing.scans, id)).length, mLone = out.missing.length - mDone;
      const taken = takenBy(g), mGone = g.clearing ? g.scans.filter(sc => sc.gone && own(g.clearing.scans, sc.id)).length : 0;   // what the unfinished clear has taken so far: signatures, and scans (marked or not yet marked in the list)
      const tail = ((taken || mDone || mGone) ? '<div class="cf-warn">A clear that has not finished already took ' + esc(plural(taken, 'online signature')) + ' and ' + esc(plural(mDone + mGone, 'scan')) + ' off the site. ' + one(taken + mDone + mGone, 'It is', 'They are') + ' in the file downloaded before that clear, not in this one. Keep both files. Then run Clear to finish it.</div>' : '') +
        (mLone ? '<div class="wvt-date">' + esc(plural(mLone, 'scan')) + ' listed for this cadet ' + one(mLone, 'has', 'have') + ' no stored file on the site, so ' + one(mLone, 'it is', 'they are') + ' not in this file.</div>' : '');
      show(name, 'All forms downloaded', '<div class="st"><b>' + esc(fname) + '</b><span class="sub">' + esc(plural(out.pages, 'page')) + ', ' + esc(mb(out.bytes.length)) + ': ' + esc(plural(out.nOnline, 'form signed online', 'forms signed online')) + ' and ' + esc(plural(out.nScan, 'paper scan')) + '.</span></div>' +
        (out.complete ? (nothing ? '<div class="wvt-date">' + (out.items ? (out.missing.length ? 'No signed form or scan is stored on the site for this cadet now, so the file is only the cover page.' : 'No signed form or scan is on the site for this cadet now: every copy was exported and cleared earlier. The file is only the cover page.') : 'Nothing is on the site for this cadet, so the file is only the cover page.') + '</div>' : '<div class="wvt-date">Every copy on the site is in the file. Open it and check it before you rely on it.</div>') + tail
          : '<div class="cf-warn bad">Not complete: ' + esc(out.problems.join(' ') || 'a copy could not be put in.') + ' The cover page says the same. Clear stays locked until a download takes in every copy.</div>'), BTN_CLOSE);
    } catch (e) { err(why(e)); status(''); }
    finally { busy(false); }
  }
  // The lines of the Clear box that say what a run will not remove, and why.
  function planLines(plan, mark, n) {
    let h = '';
    if (mark && n) h += '<div class="wvt-date">A clear started on ' + esc(fmtMsLong(mark.at)) + ' has not finished. This run finishes it. What it already removed is in the file downloaded before it: keep that file as well.</div>';
    if (plan.done.length) h += '<div class="wvt-date">' + esc(plural(plan.done.length, 'scan')) + ' ' + one(plan.done.length, 'was', 'were') + ' already taken off the site by that clear. This run marks ' + one(plan.done.length, 'it', 'them') + ' exported and cleared.</div>';
    if (plan.lone.length) h += '<div class="wvt-date">' + esc(plural(plan.lone.length, 'copy', 'copies')) + ' listed for this cadet cannot be cleared by this page: no stored file, or a name it will not act on. Clearing leaves ' + one(plan.lone.length, 'it', 'them') + ' as ' + one(plan.lone.length, 'it is', 'they are') + '.</div>';
    return h;
  }
  async function openClear(name) {
    const d = S.done[name];
    if (!d || !d.complete) {
      S.ctx = { kind: 'info', name: name };
      show(name, 'Download all forms first', '<div class="st">Clear unlocks after <b>Download all forms</b> has run in this visit and took in every copy.<span class="sub">Download the file, open it, save it on the city\'s server, then come back to this button. If the page was reloaded since the download, run the download again.</span></div>', BTN_CLOSE);
      return;
    }
    S.ctx = { kind: 'clear', name: name, plan: null, finish: false };
    show(name, 'Clear this cadet\'s files', '<div class="st">Checking what is on the site for this cadet.</div><div class="cf-status" id="cfStatus"></div>', BTN_CANCEL);
    busy(true);
    try {
      await ready();
      const left = await leftState(name);
      if (!left) { show(name, 'Not marked as left', '<div class="st">Files can be cleared only for a cadet who is marked as left: alumni, or dismissed.<span class="sub">The roster has an active row with this name, or the record has not been filed as alumni or dismissed. Files are kept by name, so they are not cleared while an active cadet carries it.</span></div>', BTN_CLOSE); return; }
      const g = await gather(name, status), live = liveOf(g), all = live.envs.concat(live.scans), mark = g.clearing;
      if (S.ctx && S.ctx.kind === 'clear' && S.ctx.name === name) {
        if (!all.length && !mark) { show(name, 'Nothing to clear', '<div class="st">No signed record and no scan is on the site for this cadet.</div>', BTN_CLOSE); return; }
        const extra = all.filter(x => !d.keys.has(x.key));
        if (extra.length || g.stray) { delete S.done[name]; fill(); show(name, 'Download all forms again', '<div class="st">Something is on the site for this cadet that is not in the file you downloaded' + (extra.length ? ' (' + esc(plural(extra.length, 'copy', 'copies')) + ' added or signed since)' : '') + '.<span class="sub">Nothing was cleared. Run Download all forms again, save the new file, then clear.</span></div>', BTN_CLOSE); return; }
        const plan = planOf(live, d, mark), n = plan.envs.length + plan.scans.length;
        if (!n && !mark) { show(name, 'Nothing to clear', '<div class="st">Nothing on the site for this cadet can be cleared.</div>' + planLines(plan, null, 0), BTN_CLOSE); return; }
        S.ctx.plan = plan; S.ctx.finish = !n;
        if (!n) show(name, 'Finish the clear',
          '<div class="st"><b>Nothing is left to remove.</b><span class="sub">A clear started on ' + esc(fmtMsLong(mark.at)) + ' took the files off the site but did not finish: the list of scans was not updated and the note was not saved. Finishing does both, and each form then reads exported and cleared. The file downloaded before that clear holds what it removed: keep it.</span></div>' +
          planLines(plan, mark, 0) + '<div class="cf-status" id="cfStatus"></div>',
          BTN_CANCEL + '<button type="button" class="wvt-btn go" data-cf-act="clear-go">Finish the clear</button>');
        else show(name, 'Clear this cadet\'s files',
          '<div class="st"><b>' + esc(plural(plan.envs.length, 'online signature')) + ' and ' + esc(plural(plan.scans.length, 'scan')) + '</b> will be removed from the site for good (' + esc(mb(plan.bytes)) + ').' +
          '<span class="sub">Only the signed forms and the scans. The cadet\'s record, notes, hours and the waiver status lines all stay, and each form then reads exported and cleared instead of showing a PDF button.</span></div>' +
          planLines(plan, mark, n) +
          '<div class="cf-warn bad">Once cleared, the file you downloaded (' + esc(d.file) + ') is the only copy. This cannot be undone.</div>' +
          '<label class="cf-check"><input type="checkbox" id="cfSaved"><span>I opened the downloaded file, checked it, and saved it on the city\'s server.</span></label>' +
          '<div class="cf-status" id="cfStatus"></div>',
          BTN_CANCEL + '<button type="button" class="wvt-btn danger" data-cf-act="clear-go">Clear the files</button>');
      }
    } catch (e) { err(why(e)); status(''); }
    finally { busy(false); }
  }
  async function runClear() {
    const ctx = S.ctx; if (!ctx || ctx.kind !== 'clear' || !ctx.plan) return;
    const name = ctx.name, d = S.done[name];
    err('');
    if (!ctx.finish) {   // a run that only finishes an earlier clear removes nothing, so it asks for neither
      const box = document.getElementById('cfSaved');
      if (!box || !box.checked) { err('Tick the box first: the downloaded file has to be opened and saved before anything is cleared.'); return; }
    }
    if (!d || !d.complete) { err('Run Download all forms again first.'); return; }
    if (!ctx.finish && !confirm('Last check: remove the signed forms and scans of ' + name + ' from the site for good? The downloaded file becomes the only copy.')) return;
    err(''); busy(true);
    let slow = null;
    try {
      await ready();
      if (!(await leftState(name))) { err('This cadet is not marked as left any more. Nothing was cleared.'); return; }
      // once more, right before removing: nothing may be on the site that the download did not hold
      status('Checking once more');
      const g = await gather(name), live = liveOf(g), all = live.envs.concat(live.scans);
      if (g.stray || all.some(x => !d.keys.has(x.key))) { delete S.done[name]; fill(); err('Something was added or signed since the download. Nothing was cleared. Run Download all forms again.'); status(''); return; }
      const plan = planOf(live, d, g.clearing);
      if (ctx.finish && (plan.envs.length + plan.scans.length)) { err('Something changed since this box was opened. Nothing was cleared. Close it and press Clear again.'); status(''); return; }
      // reading every event can take a while: the roster is asked once more, right before the first write
      if (!(await leftState(name))) { err('This cadet is not marked as left any more. Nothing was cleared.'); status(''); return; }
      // The database does not refuse a call while the connection is down: it waits. Say so instead of looking stuck.
      let last = Date.now(), line = '';
      const say = t => { line = t; last = Date.now(); status(t); };
      slow = setInterval(() => { if (Date.now() - last > 8000) status(line + (line ? '. ' : '') + 'Still waiting on the site. Leave this page open: it goes on when the connection is back. If you close the page instead, the card will say a clear has not finished, and it can be finished later.'); }, 2000);
      say('Starting');
      const out = await clearRun(name, plan, (n, of) => say('Removing ' + n + ' of ' + of));
      if (out.stopped === 'start') { fill(); err('Nothing was cleared: the list of scans could not be saved. Check the connection and try again.'); status(''); return; }
      const did = out.envs + out.nScans;
      if (!out.noted && !did && !out.kept && !out.had && !clearingOf(name)) {   // the first removal did not go through, and the record of this run is gone again: everything is as it was
        fill(); err('Nothing was removed: the first removal did not go through. Everything is as it was. Check the connection and try again. If it happens with a good connection, the database is refusing this step.'); status(''); return;
      }
      delete S.done[name];
      say('Updating the page');
      await after(name);
      S.ctx = { kind: 'done', name: name };
      const removed = esc(plural(out.envs, 'online signature')) + ' and ' + esc(plural(out.nScans, 'scan')) + ' (' + esc(mb(out.bytes)) + ')';
      const earlier = !out.had ? '' : (did ? '<div class="cf-warn">This finished a clear that an earlier run began. What that run removed is in the file downloaded before it, not in ' + esc(d.file) + '. Keep both files.</div>' : '<div class="cf-warn">The file downloaded before that clear holds what it removed. Keep it.</div>');
      if (out.noted) show(name, 'Files cleared', (did
        ? '<div class="st"><b>' + removed + '</b> removed from the site.<span class="sub">The record, notes, hours and waiver status lines are as they were. Each form now reads exported and cleared.</span></div>'
        : '<div class="st"><b>The clear is finished.</b><span class="sub">Nothing was left to remove. The list of scans is updated' + (out.wrote ? ' and the note is saved. Each form now reads exported and cleared.' : '.') + '</span></div>') + earlier, BTN_CLOSE);
      else show(name, 'Not finished', '<div class="cf-warn bad">' + removed + ' removed, then it stopped: ' +
        (out.kept ? esc(plural(out.kept, 'signature')) + ' had changed since the download (signed again, or removed) and ' + one(out.kept, 'was', 'were') + ' left alone' : (out.stopped === 'list' ? 'the list of scans could not be updated' : 'a removal did not go through (the connection dropped, or the database refused it)')) + '.</div>' +
        (did ? '<div class="cf-warn">Keep the file you downloaded (' + esc(d.file) + '). It is now the only copy of what was just removed, and the next download will not hold it.</div>' : '') +
        '<div class="wvt-date">Nothing else was touched. Run Download all forms again, then Clear, to finish.</div>', BTN_CLOSE);
    } catch (e) { err(why(e)); status(''); }
    finally { if (slow) clearInterval(slow); busy(false); }
  }
  // After a clear: this page's blocks; what the tracker panel had read of this cadet (it is read again, so nothing on the page
  // still holds a cleared record); the scan blocks and room line of wvpaper.js; the waiver cells on the cards.
  async function after(name) {
    fill();
    try { const p = W() && W().panel, Pp = global.RPDWvPaper; if (p && p.state && p.state.old) delete p.state.old[name]; if (Pp && Pp.state && Pp.state.oldAsked) delete Pp.state.oldAsked[name]; } catch (e) { }
    try { const p = W() && W().panel; if (p && p.state && p.state.ready && p.refresh) await p.refresh(); } catch (e) { }
    try { const Pp = global.RPDWvPaper; if (Pp && Pp.state && Pp.state.host) { await Pp.load(); Pp.refreshBlocks(); Pp.fillAdmin(); } } catch (e) { }
    try { if (S.host.embeds) S.host.embeds(); } catch (e) { }
  }

  function bind() {
    if (S.bound) return; S.bound = true;
    document.addEventListener('click', e => {
      const b = e.target && e.target.closest ? e.target.closest('[data-cf-act]') : null; if (!b || b.disabled) return;
      const act = b.dataset.cfAct, box = b.closest('.cf[data-cfile]'), name = box ? box.dataset.cfile : '';
      if (act === 'close') { if (!S.busy) close(); return; }
      if (S.busy) return;
      if (act === 'file' && name) { openFile(name); return; }
      if (act === 'forms' && name) { openForms(name); return; }
      if (act === 'clear' && name) { openClear(name); return; }
      if (act === 'file-go') { runFile(); return; }
      if (act === 'forms-go') { runForms(); return; }
      if (act === 'clear-go') { runClear(); return; }
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !S.busy) { const m = document.getElementById('cfModal'); if (m && m.classList.contains('show')) close(); } });
  }
  function css() {
    if (S.css) return; S.css = true;
    const s = document.createElement('style'); s.id = 'cfCss';
    s.textContent = `
.cf{margin-top:18px;border-top:1px solid var(--card-border);padding-top:12px}
.cf-h{margin:0 0 8px}
.cf-acts{display:flex;flex-wrap:wrap;gap:8px}
.cf-acts .wvt-btn{flex:1 1 180px}
.cf-note{font-size:12.5px;color:var(--text-muted);margin-top:8px;line-height:1.45}
.cf-note.cf-cleared{color:#e6c77a}
.cf-note.cf-open{color:#ffb4ab}
.cf-card .cf-in{width:100%;background:var(--input-bg);border:1px solid var(--input-border);border-radius:9px;padding:12px;color:var(--white);font-family:'Barlow',sans-serif;font-size:16px;outline:none}
.cf-card .cf-in:focus{border-color:var(--input-focus)}
.cf-warn{margin-top:14px;font-size:13px;line-height:1.5;color:#e6c77a;border:1px solid rgba(212,169,82,0.4);border-radius:10px;padding:10px 12px;background:rgba(212,169,82,0.06)}
.cf-warn.bad{color:#ffb4ab;border-color:rgba(220,38,38,0.5);background:rgba(220,38,38,0.08)}
.cf-status{min-height:18px;margin-top:12px;font-size:13px;color:#c6d0de}
.cf-card label.cf-check{display:flex;gap:10px;align-items:flex-start;margin:14px 0 0;font-family:'Barlow',sans-serif;font-size:14px;letter-spacing:0;text-transform:none;color:#d5dde9;line-height:1.45;cursor:pointer}
.cf-check input{width:20px;height:20px;flex:0 0 20px;margin-top:1px}`;
    document.head.appendChild(s);
  }
  function init(host) { S.host = host; css(); bind(); }

  global.RPDCadetFile = {
    BUILD: BUILD, init: init, load: load, blockHtml: blockHtml, fill: fill, state: S,
    parts: { gather: gather, liveOf: liveOf, planOf: planOf, formsPlan: formsPlan, formsBuild: formsBuild, fileData: fileData, fileBuild: fileBuild, clearRun: clearRun, leftState: leftState, safe: safe, wrap: wrap }   // exposed for the automated checks
  };
})(window);
