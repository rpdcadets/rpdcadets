/* wvpaper.js  |  Build v8  |  updated 2026-12-23  |  v8: the count of paper forms that still need a scan (scansNeeded, the Scanned copies line in /admin) leaves out an event that was deleted and kept (wv.js Build v14: Delete no longer deletes anything that was signed; a deleted event that holds a signature, a paper mark or a scan stays in the data marked gone, off the list). Its paper marks and scans are untouched and still open from Deleted events in /admin; the line simply stops asking for scans for an event that is off the list. dropEvent is no longer called by wv.js (nothing deletes an event's scans any more); it stays here unused. Nothing else changes. Build v7 notes: v7: a copy that was exported and cleared reads that way (cfile.js Build v1 in /admin: Clear this cadet's files; Tony, 12/14/26: "The clear this cadet file should only delete the waiver pdfs and not their actual records"). A cleared scan stays in the list of scans marked gone (with the day), so its form does not go back to Scan needed; its row in Copies on file says Exported and cleared and has no PDF or Remove button, and it no longer counts in the room used. The list also keeps one note per cadet (cleared: when, by whom, how many); cleared(name) gives the last one, clearedWhen(name) its day (each day, if there was more than one clear), and wv.js Build v13 uses it for the date. An online copy whose sealed records are gone (gone, from wv.js) says the same in place of its PDF button. Nothing here removes anything. Build v6 notes: v6: for a form that is no longer a main form (roster.js VERSION 42: the Permission for Medical Treatment; Tony, 12/15/26). (1) blockHtml takes ro: the Copies on file block lists what is on file, with its PDF buttons, and offers no way to add a scan; admin.html Build v67 uses it for the box that shows what a cadet had on file before. (2) In Combined file on the main Waiver Tracker such a form is listed as "no longer a main form" for every cadet and cannot take pages; before, Medical read "not needed at 18 or older" for an adult only. With an older roster.js (no waivers.RETIRED) both read as before. Nothing else changes. Build v5 notes: v5: one line, for wv.js Build v10 (the event link as the catch-all; Tony, 12/15/26). A cadet's list on an event is now the packet's own forms plus the main forms the catch-all added, which wv.js keeps in c.extra, so evChoices reads the whole list through RPDWv.packetForms. Without this the Photo Release that the catch-all put on a cadet's list would be missing from the picker of an event box, and a scan saved from its own box would not mark it received on paper. With an older wv.js (no packetForms) it reads c.forms, as before. Build v4 notes: v4: Combined file on the main Waiver Tracker takes a form that still says Missing (Tony, 12/14/26: asked whether Save in Combined file should mark the Missing forms too, "Yes"). Until now such a form was listed as "not on file yet" and could not be chosen, so it had to be marked in its own box first. Now it can be chosen, and Save marks it filed (received, for a sergeant) with the date signed entered for it, before its scan is stored, so a failed save leaves it marked with Scan needed and never a scan with no mark. The page does the marking through host.markForm (admin.html Build v65, sgt.html Build v33), which writes the same entry as its own Mark filed or Mark received; the Release of Liability asks which version was turned in (host.liabChoices; one choice, or the version the family chose online, is preselected). A form flagged Re-sign at 18 takes its pages as before, and its date signed moves to the later date, which clears the flag for every form but the Release of Liability (that flag goes by the version). So (Tony, 12/14/26: "Build the liability and we'll push") a Release of Liability on Re-sign at 18 gets its own picker in the row: Adult marks it filed as the adult release, with the earlier entry kept under it; An older copy only saves the scan and leaves the flag. Nothing is chosen for it ahead of time. On a page without host.markForm (an older page still open) nothing changes. The event picker is as it was. The tracker keeps every date signed (Tony, 12/14/26: "Keep the older date as well so we don't get confused on when things were signed if we need to go backwards"): when a scan with a later date signed moves the date on a tracker entry, the older date stays on the entry in sWas (earlier dates signed, oldest first), where it used to be written over; the pages do the same when they mark a form over an entry (wvEarlier). The Copies on file block of a main form lists each earlier date that has no scan of its own. A date with a year before 2000 is a typing slip and is not kept. The one new thing stored is that optional sWas list on a tracker entry. Build v3 notes: v3: Add a scan is always in sight, and the form picker works on an event (Tony, 12/14/26: "I saw date signed and marked received but I didn't see add a scan so I closed out. Maybe put add a scan at the bottom as an option"; and from the Garland event: "I can only pick the first file Garland ISD. I need to be able to pick a different file"). (1) The Copies on file block shows on a form that is not on file yet. On the main tracker its button reads Mark filed and add a scan (Mark received and add a scan for a sergeant): it runs the open dialog's own mark through host.markFirst, with that dialog's checks, and opens the upload once the form is on file. On an event it reads Add a scan, and the upload marks the form received on paper when it saves (ctx.mark from wv.js Build v9, through RPDWv.panel.events.paper). (2) Combined file is offered from an event cell too and lists that cadet's forms on the event; a form not marked yet can be chosen and is marked received on paper with its date signed, before its scan is stored, so a failed save leaves it marked with Scan needed and never a scan with no mark. A form signed online in full only gets the extra copy. A main form the cadet does not need on the event follows its own tracker cell. Nothing stored changes shape. Build v2 notes (12/14/26): v2: one file that holds several of a cadet's forms (Tony, 12/14/26: "I currently have a PDF for some cadets with all the paper forms filled combined into one file"). (1) The upload dialog opened from a main Waiver Tracker cell has two settings, One form and Combined file (Tony's word for it). With Combined file the file is picked once, a form is chosen under each page (or the page is left out), every form gets its own date signed, and one Save stores one scan per form, each exactly as a single upload stores it. A form takes pages only where its own cell offers Add a scan (so not one that is still Missing), a saved form leaves the dialog with its pages so a second try after a failed save cannot store it twice, and the 12-page limit stays (Tony: 12 is the most his files run). (2) With One form, a file of more than 2 pages gets a line pointing at the other setting, and saving more than 4 pages under one main form asks first. (3) Date boxes: a browser on a computer takes a typed two-digit year as the year 26, and the tracker then shows 12/01/26 either way; when a waiver date box on these pages loses focus with such a year it becomes 20YY, and a year from 100 to 1999 is emptied with a note (the boxes are listed under COUPLING). Nothing stored changes shape. Build v1 notes (12/14/26): Paper waivers on /admin and /sgt: scanned copies, the list of every copy on file, and the upload dialog (Tony, 12/14/26). Loaded after roster.js and wv.js by admin.html and sgt.html only; the signing page (/waivers) never loads it.
   What it holds:
     1. The scan list (RPDRoster.esign.scanIdxGet, node roster/wvScanIdx): which scanned copies exist for each cadet and form.
     2. The "Copies on file" block shown in a tracker cell dialog and in an event cell dialog: every online copy (from wv.js)
        on top, every paper scan under it, each with its date signed and, in /admin, its own PDF button. Adding a copy
        never replaces another one.
     3. The upload dialog: the date signed (required), then photos or a scanner PDF. Each page is shrunk in the browser to
        print quality (long side 2200 px, about 200 dpi on a letter page, in color, paper turned white, JPEG quality 70),
        shown before saving, and the pages are stored as one sealed PDF (RPDRoster.esign.scanPut).
        (v2) Set to Combined file, the same dialog puts a form picker under each page and a date box per
        form, and stores one sealed PDF per form.
     4. The line in /admin that says how much room the scans take, with the switch that lets sergeants add scans.
   Rules: a sergeant can never open a scan (it is sealed to the full advisor passcode) and can only add one when the
   advisor has turned that on. A scan is removed only by an advisor, one at a time, after a confirm.
   COUPLING: the host object is the one each page passes to RPDWv.panel.init; wv.js hands it on to init() here and calls
   load() with every refresh of the tracker. The scanner PDF reader is pdf.js 3.11.174 (legacy build), self-hosted under
   /vendor/pdfjs-3.11.174/ and loaded only when a PDF is picked. pdf-lib comes from the page's own loader.
   (v2) The date boxes whose typed two-digit year is put right live in other files too: wvtSignedAt, wvtFiledAt and
   wvtRecvAt belong to the tracker cell dialog in admin.html and sgt.html; wvePSigned (event cell dialog), wveDate and
   wveCloses (new event form) belong to wv.js. */
(function (global) {
  'use strict';
  const BUILD = 8;
  const PDFJS = '/vendor/pdfjs-3.11.174/';
  const PDFLIB = 'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js';
  const LONG_SIDE = 2200;          // pixels on the long side of a saved page (11 in at 200 dpi)
  const JPEG_Q = 0.70;
  const LO = 0.30, HI = 0.88;      // paper to white: anything within 12 percent of the paper goes white, ink stays dark
  const MAX_PAGES = 12, MAX_FILE = 60 * 1024 * 1024;
  const LIMIT_MB = 1024;           // the database's stored-data limit on the free plan, for the room line in /admin
  const S = { host: null, idx: null, err: false, up: null, bound: false, css: false, oldAsked: {} };

  const R = () => global.RPDRoster;
  const W = () => global.RPDWv;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = () => R().waivers.today();
  const validDate = iso => /^\d{4}-\d{2}-\d{2}$/.test(String(iso || '')) && !isNaN(new Date(iso + 'T12:00:00'));
  /* v2: a date box on a computer takes a typed two-digit year as written, so 12/01/26 comes back as 0026-12-01. A year
     below 100 is read as 20YY; a year from 100 to 1999 cannot be right for a waiver and comes back empty. */
  const DATE_BOXES = '#wvtSignedAt, #wvtFiledAt, #wvtRecvAt, #wvePSigned, #wveDate, #wveCloses, #wvpSigned, #wvpAll, input[data-wvp-date]';
  function fixYear(iso) {
    const v = String(iso || ''), m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v); if (!m) return v;
    const y = Number(m[1]);
    if (y < 100) return '20' + String(y).padStart(2, '0') + '-' + m[2] + '-' + m[3];
    return y < 2000 ? '' : v;
  }
  const fmtIso = iso => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '')); return m ? (m[2] + '/' + m[3] + '/' + m[1].slice(2)) : ''; };   // 12/02/26, the way the tracker writes its dates
  const fmtMs = ms => ms ? new Date(ms).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';
  const mb = n => { const v = (Number(n) || 0) / 1048576; return (v >= 10 ? v.toFixed(0) : (v >= 0.095 ? v.toFixed(1) : v.toFixed(2))) + ' MB'; };
  const plural = (n, one, many) => n + ' ' + (n === 1 ? one : (many || one + 's'));
  const fileSafe = s => String(s || '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  const toast = m => { try { if (S.host && S.host.toast) S.host.toast(m); } catch (e) { } };
  const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(12))).map(x => x.toString(16).padStart(2, '0')).join('');
  const isTrackerKey = key => (R().waivers.ITEMS || []).some(i => i[0] === key);
  function formTitle(key) { const it = (R().waivers.ITEMS || []).find(i => i[0] === key); if (it) return it[1]; const F = W() && W().FORMS[key]; return F ? F.title : key; }
  function formShort(key) { const it = (R().waivers.ITEMS || []).find(i => i[0] === key); if (it) return it[2]; const F = W() && W().FORMS[key]; return F ? F.short : key; }

  /* ── the scan list ─────────────────────────────────────────────────────── */
  function init(host) { S.host = host; css(); bind(); }
  // Reads the list of scans. Returns true when what it holds changed, so the page can redraw its cells.
  async function load() {
    const before = JSON.stringify(S.idx);
    try { S.idx = (await R().esign.scanIdxGet()) || S.idx; S.err = false; }
    catch (e) { S.err = true; }
    fillAdmin();
    return JSON.stringify(S.idx) !== before;
  }
  // The scans for one cadet and form, newest date signed first. ev: leave undefined for a main form (every scan of it);
  // pass the event key for a form that belongs to one event.
  function list(name, key, ev) {
    const arr = (((S.idx || {}).cadets || {})[name] || {})[key];
    if (!Array.isArray(arr)) return [];
    return arr.filter(x => x && x.id && (ev === undefined || ev === null || (x.ev || '') === ev))
      .sort((a, b) => String(b.sAt || '').localeCompare(String(a.sAt || '')) || ((b.at || 0) - (a.at || 0)));
  }
  function count(name, key, ev) { return S.idx ? list(name, key, ev).length : -1; }   // -1: the list has not been read yet
  // v7: a scan that was exported and cleared (cfile.js in /admin) stays listed, marked gone with the day, so the form it belongs to does not
  // go back to Scan needed; its stored file is no longer there. cleared(name): the cadet's last note of that kind, or null.
  // clearedWhen(name): the day of it, for a signed record (which keeps no day of its own). A cadet who came back and left
  // again can have more than one note, and a clear that took more than one run has the day it began (from) and the day
  // it finished; then each day is named, since the record was taken out on one of them. While a clear is unfinished
  // (clearing[name]) no day is named: a record may have been taken out by it.
  function cleared(name) { const c = ((S.idx || {}).cleared || {})[name]; const a = Array.isArray(c) ? c.filter(x => x && x.at) : []; return a.length ? a[a.length - 1] : null; }
  function clearedWhen(name) { const I = S.idx || {}; if (I.clearing && I.clearing[name]) return ''; const c = (I.cleared || {})[name]; const d = []; (Array.isArray(c) ? c : []).forEach(x => { [x && x.from, x && x.at].forEach(ms => { const t = ms ? fmtMs(ms) : ''; if (t && d.indexOf(t) < 0) d.push(t); }); }); return d.join(' or '); }
  function canUpload() { return !!(S.host && (S.host.admin || (S.idx && S.idx.cfg && S.idx.cfg.sgtUpload === true))); }
  function canOpen() { try { return !!(S.host && S.host.admin && R().references.isUnlocked()); } catch (e) { return false; } }
  function totals() {
    let files = 0, pages = 0, bytes = 0;
    Object.values((S.idx || {}).cadets || {}).forEach(c => Object.values(c || {}).forEach(arr => (Array.isArray(arr) ? arr : []).forEach(x => { if (!x || !x.id || x.gone) return; files++; pages += Number(x.pages) || 0; bytes += Number(x.bytes) || 0; })));   // v7: a cleared scan takes no room
    return { files, pages, bytes };
  }

  /* ── "Copies on file" block ────────────────────────────────────────────────
     ctx = { name, key, ev, evOnly, paper, sAt, quiet }
       ev     = the event key when the block sits in an event cell dialog ('' on the main tracker)
       evOnly = true for a form that belongs to that one event (Garland ISD waiver, the event's medical consent)
       paper  = the paper is on file right now (so a missing scan reads "Scan needed")
       sAt    = the date signed on record for that paper, offered as the starting date in the upload dialog
       quiet  = show nothing while there is no copy to list (a form that is not on file)
       ro     = v6: list what is on file and offer no way to add (a form that is no longer a main form) */
  function onlineCopies(ctx) {
    try { const p = W() && W().panel; return (p && p.copies) ? (p.copies(ctx.name, ctx.key, ctx.evOnly ? ctx.ev : '') || []) : []; } catch (e) { return []; }
  }
  function blockHtml(ctx) {
    ctx = { name: ctx.name, key: ctx.key, ev: ctx.ev || '', evOnly: !!ctx.evOnly, paper: !!ctx.paper, sAt: validDate(ctx.sAt) ? ctx.sAt : '', quiet: !!ctx.quiet, mark: !!ctx.mark, part: !!ctx.part, ro: !!ctx.ro };   // v3: mark, part (event forms, from wv.js); v6: ro
    const scans = list(ctx.name, ctx.key, ctx.evOnly ? ctx.ev : undefined);
    const online = onlineCopies(ctx);
    const admin = !!(S.host && S.host.admin);
    const rows = [];
    online.forEach((c, i) => {
      const who = (c.by || []).length ? ' by ' + c.by.map(esc).join(', ') : '';
      const where = c.src === 'event' ? ', through ' + esc(c.title || 'an event') : (c.src === 'old' ? ', under an earlier code' : '');
      const text = c.complete ? `<b>Signed online ${esc(fmtMs(c.at))}</b>${who}${where}`
        : `<b>Partly signed online</b>${who}${where}. Waiting on ${esc((c.waiting || []).join(' and '))}`;
      const cl = c.gone ? clearedWhen(ctx.name) : '';   // v7
      const goneLine = c.gone ? `<span class="wvp-sub">${esc('Exported and cleared' + (cl ? ' ' + cl : '') + (c.gone === 'all' ? '' : ', in part') + '. It is in the file downloaded then.')}</span>` : '';
      rows.push(`<div class="wvp-row"><span class="wvp-t">${text}${goneLine}</span>${(admin && c.gone !== 'all') ? `<button type="button" class="wvp-btn" data-wvp-act="opdf" data-wvp-i="${i}">PDF${c.complete ? '' : ' (partial)'}</button>` : ''}</div>`);
    });
    scans.forEach(sc => {
      if (sc.gone) {   // v7: exported and cleared; the line stays as the record of it
        rows.push(`<div class="wvp-row"><span class="wvp-t"><b>Paper, signed ${esc(fmtIso(sc.sAt) || 'date not recorded')}</b><span class="wvp-sub">${esc(['Exported and cleared ' + fmtMs(sc.gone), plural(Number(sc.pages) || 1, 'page'), 'saved ' + fmtMs(sc.at) + (sc.by ? ' by ' + sc.by : '')].join(' · '))}</span></span></div>`);
        return;
      }
      const bits = [plural(Number(sc.pages) || 1, 'page'), mb(sc.bytes), 'saved ' + fmtMs(sc.at) + (sc.by ? ' by ' + sc.by : '')];
      rows.push(`<div class="wvp-row"><span class="wvp-t"><b>Paper, signed ${esc(fmtIso(sc.sAt) || 'date not recorded')}</b><span class="wvp-sub">${esc(bits.join(' · '))}</span></span>${admin ? `<button type="button" class="wvp-btn" data-wvp-act="pdf" data-wvp-id="${esc(sc.id)}">PDF</button><button type="button" class="wvp-btn danger" data-wvp-act="remove" data-wvp-id="${esc(sc.id)}">Remove</button>` : ''}</div>`);
    });
    // v4: every earlier date signed the tracker holds for this form's paper; one with a scan of that date is already listed above
    if (!ctx.ev && isTrackerKey(ctx.key)) earlierDates(ctx.name, ctx.key).filter(d => !scans.some(sc => sc.sAt === d)).reverse().forEach(d => {
      rows.push(`<div class="wvp-row"><span class="wvp-t"><b>Paper, signed ${esc(fmtIso(d))}</b><span class="wvp-sub">An earlier date signed for this form. No scan of that one is saved.</span></span></div>`);
    });
    let note = '';
    if (!S.idx) note = `<div class="wvp-note">${S.err ? 'Could not read the list of scans right now.' : 'Reading the list of scans.'}</div>`;
    else if (ctx.paper && !scans.length) note = '<div class="wvp-need">Scan needed. The paper is on file, with no scanned copy saved yet.</div>';
    else if (!rows.length) note = '<div class="wvp-note">No copy is saved on the site yet.</div>';
    let add = '';
    if (S.idx && !ctx.ro) add = canUpload() ? `<button type="button" class="wvp-btn go" data-wvp-act="add">${scans.length ? 'Add another scan' : 'Add a scan'}</button>` : (admin ? '' : '<span class="wvp-note">An advisor adds the scan.</span>');
    if (!ctx.evOnly && !S.oldAsked[ctx.name]) setTimeout(() => hydrateOld(ctx.name), 0);   // older online copies, read once per cadet
    /* v3 (Tony, 12/14/26: he marked a form, saw no Add a scan, and closed the box): the block shows on a form that is not on
       file yet too, so the place to add a scan is always in sight. On the main tracker (quiet) the button marks the form
       with the open dialog's own Mark filed or Mark received first, then opens the upload. On an event (mark) the upload
       itself marks the form received on paper when it saves. */
    let tail = '';
    if (ctx.quiet && !rows.length) {
      if (!(S.idx && canUpload() && S.host.markFirst)) return `<div class="wvp" hidden data-wvp-ctx="${esc(JSON.stringify(ctx))}"></div>`;
      add = `<button type="button" class="wvp-btn go" data-wvp-act="markadd">${admin ? 'Mark filed and add a scan' : 'Mark received and add a scan'}</button>`;
      tail = '<div class="wvp-note">It uses the date signed entered above. The scan can also be added later.</div>';
    } else if (ctx.mark && S.idx && canUpload()) {
      tail = `<div class="wvp-note">Adding a scan also marks it received on paper${ctx.part ? ', so do it only when every signature is on the paper' : ''}.</div>`;
    }
    return `<div class="wvp" data-wvp-ctx="${esc(JSON.stringify(ctx))}"><div class="wvp-h">Copies on file</div>${rows.join('')}${note}${add ? `<div class="wvp-acts">${add}</div>` : ''}${tail}</div>`;
  }
  function ctxOf(el) { const box = el && el.closest ? el.closest('.wvp') : null; if (!box) return null; try { return JSON.parse(box.dataset.wvpCtx); } catch (e) { return null; } }
  function refreshBlocks() { document.querySelectorAll('.wvp[data-wvp-ctx]').forEach(el => { let ctx = null; try { ctx = JSON.parse(el.dataset.wvpCtx); } catch (e) { } if (ctx) el.outerHTML = blockHtml(ctx); }); }
  // Signatures made under a cadet's earlier codes stay in the database; wv.js reads them once and the block lists them.
  async function hydrateOld(name) {
    if (S.oldAsked[name]) return; S.oldAsked[name] = true;
    try { const p = W() && W().panel; if (p && p.loadOld && await p.loadOld(name)) refreshBlocks(); } catch (e) { }
  }
  // After a copy is added or removed: the tracker rows, the event grid, the open dialog and the room line all follow.
  async function afterChange(ctx) {
    try { if (S.host && S.host.rerender) await S.host.rerender(); } catch (e) { }
    try { const ev = W() && W().panel && W().panel.events; if (ev && ev.fill) ev.fill(); if (ev && ev.reopen) ev.reopen(); } catch (e) { }
    try { if (S.host && S.host.reopen && !ctx.ev) S.host.reopen(ctx.name, ctx.key); } catch (e) { }
    refreshBlocks(); fillAdmin();
  }

  /* ── open, remove ──────────────────────────────────────────────────────── */
  function dl(bytes, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); }
  async function openScan(id, ctx) {
    if (!canOpen()) { toast('Opening a scan needs the full advisor passcode.'); return; }
    const sc = list(ctx.name, ctx.key).find(x => x.id === id);
    if (sc && sc.gone) { toast('That scan was exported and cleared ' + fmtMs(sc.gone) + '.'); return; }   // v7
    const bytes = await R().esign.scanGet(id);
    if (!bytes) { toast('That scan is not in the database any more.'); return; }
    dl(bytes, fileSafe(ctx.name) + '_' + fileSafe(formShort(ctx.key)) + '_paper' + (sc && sc.sAt ? '_signed_' + sc.sAt : '') + '.pdf');
  }
  async function removeScan(id, ctx) {
    if (!(S.host && S.host.admin)) return;
    const sc = list(ctx.name, ctx.key).find(x => x.id === id); if (!sc || sc.gone) return;   // v7: a cleared scan has no file to remove, and its line stays
    if (!confirm('Remove this scan of the ' + formShort(ctx.key) + ' for ' + ctx.name + ' (signed ' + (fmtIso(sc.sAt) || 'date not recorded') + ')? It is deleted from the site for good. The paper mark on the tracker stays.')) return;
    S.idx = await R().esign.scanIdxMutate(obj => {
      const c = (obj.cadets || {})[ctx.name]; const arr = c && c[ctx.key]; if (!Array.isArray(arr)) return false;
      const next = arr.filter(x => !(x && x.id === id)); if (next.length === arr.length) return false;
      if (next.length) c[ctx.key] = next; else delete c[ctx.key];
      if (!Object.keys(c).length) delete obj.cadets[ctx.name];
    });
    try { await R().esign.scanRemove(id); } catch (e) { }   // the list no longer points at it either way
    await afterChange(ctx); toast('Scan removed');
  }

  // An event is being deleted for good (wv.js, advisor only): the scans saved for that event's own forms go with it.
  // Scans of main forms (Simunitions, PSC Agreement) belong to the cadet and stay.
  async function dropEvent(evKey) {
    if (!(S.host && S.host.admin) || !evKey) return 0;
    const ids = [];
    S.idx = await R().esign.scanIdxMutate(obj => {
      Object.keys(obj.cadets || {}).forEach(name => { const c = obj.cadets[name] || {}; Object.keys(c).forEach(k => {
        if (!Array.isArray(c[k])) return;
        const keep = c[k].filter(x => { const hit = x && x.id && x.ev === evKey; if (hit) ids.push(x.id); return !hit; });
        if (keep.length) c[k] = keep; else delete c[k];
      }); if (!Object.keys(c).length) delete obj.cadets[name]; });
      return ids.length ? undefined : false;
    });
    for (const id of ids) { try { await R().esign.scanRemove(id); } catch (e) { } }
    fillAdmin();
    return ids.length;
  }

  /* ── page pipeline: photo or PDF page -> print-quality JPEG ────────────── */
  function mk(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function drop(c) { try { if (c) { c.width = 0; c.height = 0; } } catch (e) { } }   // hand a finished canvas's memory back right away (phones hold on to it otherwise)
  async function decodeImage(file) {
    if (global.createImageBitmap) {
      try { return await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) { }
      try { return await createImageBitmap(file); } catch (e) { }
    }
    return await new Promise((res, rej) => { const img = new Image(), url = URL.createObjectURL(file); img.onload = () => { URL.revokeObjectURL(url); res(img); }; img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('wvp:image')); }; img.src = url; });
  }
  async function renderImage(file) {
    let bmp; try { bmp = await decodeImage(file); } catch (e) { throw new Error('wvp:image'); }
    const bw = bmp.width || bmp.naturalWidth, bh = bmp.height || bmp.naturalHeight;
    if (!bw || !bh) throw new Error('wvp:image');
    const sc = Math.min(1, LONG_SIDE / Math.max(bw, bh));
    const c = mk(Math.max(1, Math.round(bw * sc)), Math.max(1, Math.round(bh * sc))), g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.drawImage(bmp, 0, 0, c.width, c.height);
    try { if (bmp.close) bmp.close(); } catch (e) { }
    return c;
  }
  let pdfJsP = null;
  function loadPdfJs() {
    if (global.pdfjsLib) return Promise.resolve();
    if (!pdfJsP) pdfJsP = new Promise((res, rej) => {
      const s = document.createElement('script'); s.src = PDFJS + 'pdf.min.js';
      s.onload = () => { try { global.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js'; res(); } catch (e) { pdfJsP = null; rej(new Error('wvp:pdfreader')); } };
      s.onerror = () => { pdfJsP = null; rej(new Error('wvp:pdfreader')); };
      document.head.appendChild(s);
    });
    return pdfJsP;
  }
  async function openPdf(file) {
    await loadPdfJs();
    const data = new Uint8Array(await file.arrayBuffer());
    try { return await global.pdfjsLib.getDocument({ data, isEvalSupported: false }).promise; }
    catch (e) { throw new Error(e && e.name === 'PasswordException' ? 'wvp:pdflocked' : 'wvp:pdf'); }
  }
  async function renderPdfPage(doc, n) {
    const page = await doc.getPage(n);
    const base = page.getViewport({ scale: 1 });
    const scale = Math.min(200 / 72, LONG_SIDE / Math.max(base.width, base.height));
    const vp = page.getViewport({ scale });
    const c = mk(Math.max(1, Math.round(vp.width)), Math.max(1, Math.round(vp.height))), g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    await page.render({ canvasContext: g, viewport: vp }).promise;
    try { page.cleanup(); } catch (e) { }
    return c;
  }
  function rotate(c, quarter) {   // quarter turns clockwise
    const q = ((quarter % 4) + 4) % 4; if (!q) return c;
    const out = (q % 2) ? mk(c.height, c.width) : mk(c.width, c.height), g = out.getContext('2d');
    g.translate(out.width / 2, out.height / 2); g.rotate(q * Math.PI / 2); g.drawImage(c, -c.width / 2, -c.height / 2);
    return out;
  }
  /* Paper to white, in color. For each color channel: estimate the paper's brightness around every point (shrink the page
     by 8, take the brightest value in a 9 by 9 neighborhood, smooth it), divide the page by that estimate, and stretch so
     anything within 12 percent of the paper is white while ink keeps its darkness and its color. The estimate never drops
     below 55 percent of the page's own paper level, so a large dark area (a logo, a photo) stays dark instead of being
     read as paper. Uneven light and the tint of indoor light go out with the estimate. */
  function whiten(c) {
    const w = c.width, h = c.height, g = c.getContext('2d', { willReadFrequently: true });
    const sw = Math.max(1, Math.round(w / 8)), sh = Math.max(1, Math.round(h / 8));
    const sc = mk(sw, sh), sg = sc.getContext('2d', { willReadFrequently: true });
    sg.imageSmoothingEnabled = true; sg.imageSmoothingQuality = 'high'; sg.drawImage(c, 0, 0, sw, sh);
    const sd = sg.getImageData(0, 0, sw, sh), px = sd.data, n = sw * sh;
    const ch = new Float32Array(n), tmp = new Float32Array(n);
    for (let k = 0; k < 3; k++) {
      const hist = new Uint32Array(256);
      for (let i = 0; i < n; i++) { const v = px[i * 4 + k]; ch[i] = v; hist[v]++; }
      let acc = 0, p95 = 255; for (let v = 0; v < 256; v++) { acc += hist[v]; if (acc >= n * 0.95) { p95 = v; break; } }
      const floor = 0.55 * p95;
      maxFilter(ch, tmp, sw, sh, 4); gauss(ch, tmp, sw, sh, 6);
      for (let i = 0; i < n; i++) px[i * 4 + k] = Math.max(floor, ch[i]);
    }
    for (let i = 0; i < n; i++) px[i * 4 + 3] = 255;
    sg.putImageData(sd, 0, 0);
    const bc = mk(w, h), bg = bc.getContext('2d', { willReadFrequently: true });
    bg.imageSmoothingEnabled = true; bg.imageSmoothingQuality = 'low'; bg.drawImage(sc, 0, 0, w, h);
    const B = bg.getImageData(0, 0, w, h).data, img = g.getImageData(0, 0, w, h), D = img.data, span = HI - LO;
    for (let i = 0; i < D.length; i += 4) {
      for (let k = 0; k < 3; k++) { const v = (D[i + k] / (B[i + k] + 1) - LO) / span; D[i + k] = v <= 0 ? 0 : (v >= 1 ? 255 : (v * 255 + 0.5) | 0); }
      D[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    drop(sc); drop(bc);
    return c;
  }
  function maxFilter(a, t, w, h, r) {   // brightest value within r in each direction, rows then columns
    for (let y = 0; y < h; y++) { const o = y * w; for (let x = 0; x < w; x++) { let m = 0; const x0 = Math.max(0, x - r), x1 = Math.min(w - 1, x + r); for (let i = x0; i <= x1; i++) { const v = a[o + i]; if (v > m) m = v; } t[o + x] = m; } }
    for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) { let m = 0; const y0 = Math.max(0, y - r), y1 = Math.min(h - 1, y + r); for (let i = y0; i <= y1; i++) { const v = t[i * w + x]; if (v > m) m = v; } a[y * w + x] = m; }
  }
  function gauss(a, t, w, h, sigma) {   // smooth, edges held
    const r = Math.ceil(sigma * 3), k = new Float32Array(2 * r + 1); let sum = 0;
    for (let i = -r; i <= r; i++) { k[i + r] = Math.exp(-(i * i) / (2 * sigma * sigma)); sum += k[i + r]; }
    for (let i = 0; i < k.length; i++) k[i] /= sum;
    for (let y = 0; y < h; y++) { const o = y * w; for (let x = 0; x < w; x++) { let v = 0; for (let i = -r; i <= r; i++) { const xx = x + i < 0 ? 0 : (x + i >= w ? w - 1 : x + i); v += a[o + xx] * k[i + r]; } t[o + x] = v; } }
    for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) { let v = 0; for (let i = -r; i <= r; i++) { const yy = y + i < 0 ? 0 : (y + i >= h ? h - 1 : y + i); v += t[yy * w + x] * k[i + r]; } a[y * w + x] = v; }
  }
  function toJpeg(c) { return new Promise((res, rej) => { try { c.toBlob(b => b ? res(b) : rej(new Error('wvp:encode')), 'image/jpeg', JPEG_Q); } catch (e) { rej(new Error('wvp:encode')); } }); }
  // One finished page from its source ({ kind:'img', file } or { kind:'pdf', doc, n }) and a rotation in quarter turns.
  async function makePage(src, rot) {
    const base = src.kind === 'pdf' ? await renderPdfPage(src.doc, src.n) : await renderImage(src.file);
    const c = whiten(rotate(base, rot || 0));
    const blob = await toJpeg(c);
    const page = { src, rot: rot || 0, blob, url: URL.createObjectURL(blob), w: c.width, h: c.height };
    if (base !== c) drop(base);
    drop(c);
    return page;
  }
  function loadPdfLib() {
    if (global.PDFLib) return Promise.resolve();
    if (S.host && S.host.loadPdfLib) return S.host.loadPdfLib();
    return new Promise((res, rej) => { const s = document.createElement('script'); s.src = PDFLIB; s.onload = () => res(); s.onerror = () => rej(new Error('wvp:pdflib')); document.head.appendChild(s); });
  }
  // The pages as one PDF: each on a letter page (turned sideways for a wide page), filled edge to edge without stretching.
  async function buildPdf(pages, meta) {
    await loadPdfLib();
    const doc = await global.PDFLib.PDFDocument.create();
    doc.setTitle(meta.title || 'Scanned waiver'); doc.setAuthor('Richardson Police Department Public Safety Cadets');
    doc.setSubject('Scanned paper copy' + (meta.sAt ? ', signed ' + meta.sAt : '')); doc.setCreator('rpdcadets.com waiver tracker');
    for (const p of pages) {
      const jpg = await doc.embedJpg(new Uint8Array(await p.blob.arrayBuffer()));
      const wide = p.w > p.h, PW = wide ? 792 : 612, PH = wide ? 612 : 792;
      const sc = Math.min(PW / p.w, PH / p.h), w = p.w * sc, h = p.h * sc;
      doc.addPage([PW, PH]).drawImage(jpg, { x: (PW - w) / 2, y: (PH - h) / 2, width: w, height: h });
    }
    return await doc.save();
  }
  function problem(e) {
    const m = String(e && e.message || e);
    if (m === 'wvp:image') return 'That photo could not be read here. Use a JPG or PNG, or take the photo from this page.';
    if (m === 'wvp:pdflocked') return 'That PDF is locked with a password. Save an unlocked copy and pick it again.';
    if (m === 'wvp:pdf') return 'That PDF could not be read.';
    if (m === 'wvp:pdfreader') return 'The PDF reader did not load. Check the connection and try again, or use photos.';
    if (m === 'wvp:pdflib') return 'The PDF builder did not load. Check the connection and try again.';
    if (m === 'wvp:encode') return 'This browser could not save the page as a picture. Try again.';
    if (m.indexOf('wvp:off:') === 0) return 'This form cannot take a scan right now (' + m.slice(8) + ').';   // v3
    if (m === 'wvp:markdate') return 'Check its date signed.';   // v4: from host.markForm
    if (m === 'wvp:marktype') return 'Pick which Release of Liability was turned in.';
    if (m === 'wvp:markwho') return 'Enter your name.';
    if (/references not initialized/.test(m)) return 'Scans cannot be sealed until an advisor has opened the Waiver Tracker in /admin once.';
    return 'That did not work: ' + m;
  }

  /* ── upload dialog ─────────────────────────────────────────────────────── */
  function modalEl() {
    let m = document.getElementById('wvpModal');
    if (!m) {
      m = document.createElement('div'); m.id = 'wvpModal'; m.className = 'wvp-modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
      document.body.appendChild(m);
      m.addEventListener('change', e => { const inp = e.target; if (inp && inp.matches && inp.matches('input[type=file]')) { const files = Array.from(inp.files || []); inp.value = ''; addFiles(files); } });
      const onField = e => {   // v2: the form chosen under a page, and the dates per form
        const el = e.target, up = S.up; if (!up || !el || !el.matches) return;
        if (el.matches('select[data-wvp-form]')) {
          if (e.type !== 'change') return;
          const p = up.pages[Number(el.dataset.wvpForm)]; if (!p) return;
          p.key = el.value; el.classList.toggle('todo', !p.key); setErr(''); renderDates();
        } else if (el.matches('select[data-wvp-liab]')) {   // v4: which Release of Liability was turned in
          if (e.type !== 'change') return;
          up.liab = el.value; el.classList.toggle('todo', !up.liab); setErr('');
        } else if (el.matches('input[data-wvp-date]')) {
          up.dates[el.dataset.wvpDate] = el.value; up.auto[el.dataset.wvpDate] = false;
        } else if (el.id === 'wvpAll') {
          up.all = el.value;
          manyForms().forEach(f => { if (!(up.auto[f.key] || !up.dates[f.key])) return; up.dates[f.key] = up.all; up.auto[f.key] = true; const box = m.querySelector('input[data-wvp-date="' + f.key + '"]'); if (box) box.value = up.all; });
        }
      };
      m.addEventListener('change', onField); m.addEventListener('input', onField);
    }
    return m;
  }
  function openUpload(ctx) {
    if (!canUpload()) { toast('An advisor adds the scan.'); return; }
    closeUpload(true);
    const needName = !(S.host.admin || (S.host.who && S.host.who()));
    // v2: sorting one file into several forms is offered from a main tracker cell; v3: from an event cell too, when that cadet has more than one form there that can take pages
    const canMulti = ctx.ev ? evChoices(ctx.name, ctx.ev).filter(f => !f.off).length > 1 : isTrackerKey(ctx.key);
    S.up = { ctx, pages: [], docs: [], busy: false, needName, canMulti, multi: false, dates: {}, auto: {}, all: '' };
    const m = modalEl(), t = today();
    m.innerHTML = `<div class="wvp-card">
      <div class="wvp-eb">${esc(ctx.name)}</div><h3 id="wvpTitle">Scan of the ${esc(formTitle(ctx.key))}</h3>
      ${canMulti ? '<div class="wvp-seg" role="group" aria-label="What is in the file"><button type="button" class="wvp-btn on" data-wvp-act="mode" data-wvp-m="one" aria-pressed="true">One form</button><button type="button" class="wvp-btn" data-wvp-act="mode" data-wvp-m="many" aria-pressed="false">Combined file</button></div><div class="wvp-hint" id="wvpModeHint" hidden>A combined file holds more than one form. Pick it once. Under each page, choose the form it belongs to. Each form is saved as its own scan, with its own date signed.' + ((!ctx.ev && canMark()) ? ' A form that still says Missing is marked ' + markWord(ctx) + ' when its pages are saved.' : '') + '</div>' : ''}
      <div id="wvpOne"><label for="wvpSigned">Date signed</label><input type="date" id="wvpSigned" max="${t}" value="${esc(ctx.sAt || '')}">
      <div class="wvp-hint">The date written by the signatures on the paper, not today's date.</div>${ctx.mark ? '<div class="wvp-need" id="wvpMarkNote">Saving also marks it received on paper' + (ctx.part ? '. Do that only when every signature is on the paper' : '') + '.</div>' : ''}</div>
      ${needName ? '<label for="wvpBy">Your name</label><input type="text" id="wvpBy" maxlength="60" autocomplete="name">' : ''}
      <label>Pages</label>
      <div class="wvp-pages" id="wvpPages"></div>
      <label class="wvp-btn wvp-pick"><input type="file" accept="image/*,application/pdf" multiple hidden>Add photos or a PDF</label>
      <div class="wvp-hint">One photo for each page: lay it flat, fill the frame, good light, straight on. A PDF from a scanner or copier works too. Every page is saved at print quality with the paper turned white.</div>
      <div id="wvpMany" hidden></div>
      <div class="wvp-status" id="wvpStatus" role="status"></div><div class="wvp-err" id="wvpErr" role="alert"></div>
      <div class="wvp-acts"><button type="button" class="wvp-btn" data-wvp-act="cancel">Cancel</button><button type="button" class="wvp-btn go" data-wvp-act="save" disabled>Save scan</button></div>
    </div><div class="wvp-zoom" id="wvpZoom" data-wvp-act="unzoom"><img alt="Page preview"></div>`;
    m.classList.add('show'); renderPages();
  }
  function closeUpload(silent) {
    const up = S.up; if (!up) return;
    if (up.busy && !silent) return;
    up.pages.forEach(p => { try { URL.revokeObjectURL(p.url); } catch (e) { } });
    up.docs.forEach(d => { try { d.destroy(); } catch (e) { } });
    S.up = null;
    const m = document.getElementById('wvpModal'); if (m) { m.classList.remove('show'); m.innerHTML = ''; }
  }
  const upEl = id => document.getElementById(id);
  function setStatus(t) { const el = upEl('wvpStatus'); if (el) el.textContent = t || ''; }
  function setErr(t) { const el = upEl('wvpErr'); if (el) el.textContent = t || ''; }
  function setBusy(on) {
    const up = S.up; if (!up) return; up.busy = !!on;
    const m = document.getElementById('wvpModal'); if (!m) return;
    m.querySelectorAll('button, input, select').forEach(b => { b.disabled = !!on; });
    const pick = m.querySelector('.wvp-pick'); if (pick) pick.classList.toggle('off', !!on);
    if (!on) { const save = m.querySelector('[data-wvp-act="save"]'); if (save) save.disabled = !up.pages.length; }
  }
  function renderPages() {
    const up = S.up, host = upEl('wvpPages'); if (!up || !host) return;
    const onSite = n => n * 4 / 3;   // what a page takes up once it is sealed and stored
    const total = up.pages.reduce((n, p) => n + onSite(p.blob.size), 0);
    // v2: a combined file (several forms in one file): a picker under each page; one form: a pointer to that setting when the file is long
    const multi = !!up.multi, forms = multi ? choicesFor(up.ctx) : [];
    host.classList.toggle('multi', multi);
    const pick = (p, i) => multi ? `<select class="wvp-sel${p.key ? '' : ' todo'}" data-wvp-form="${i}" aria-label="Form for page ${i + 1}"><option value="">Which form?</option>${forms.map(f => `<option value="${esc(f.key)}"${p.key === f.key ? ' selected' : ''}${f.off ? ' disabled' : ''}>${esc(f.label + (f.off ? ' (' + f.why + ')' : ''))}</option>`).join('')}<option value="-"${p.key === '-' ? ' selected' : ''}>Leave this page out</option></select>` : '';
    const more = (up.canMulti && !multi && up.pages.length > 2) ? '<div class="wvp-more">More than one form in this file? Tap Combined file, above, so each form gets its own pages.</div>' : '';
    host.innerHTML = up.pages.length
      ? up.pages.map((p, i) => `<figure class="wvp-pg"><button type="button" class="wvp-thumb" data-wvp-act="zoom" data-wvp-i="${i}" aria-label="Look at page ${i + 1}"><img src="${p.url}" alt="Page ${i + 1}"></button><figcaption><b>Page ${i + 1}</b><span>${esc(mb(onSite(p.blob.size)))}</span><button type="button" class="wvp-btn" data-wvp-act="rot" data-wvp-i="${i}">Turn</button><button type="button" class="wvp-btn danger" data-wvp-act="del" data-wvp-i="${i}">Remove</button>${pick(p, i)}</figcaption></figure>`).join('') + `<div class="wvp-sum">${esc(plural(up.pages.length, 'page'))}, about ${esc(mb(total))} on the site. Tap a page to look at it before saving.</div>` + more
      : '<div class="wvp-hint">No pages yet.</div>';
    const save = document.querySelector('#wvpModal [data-wvp-act="save"]'); if (save && !up.busy) save.disabled = !up.pages.length;
    renderDates();
  }
  /* ── v2: one file, several forms ───────────────────────────────────────────
     The forms a page of this cadet's file can go under: the main forms in tracker order. Medical for a cadet 18 or older
     is listed as not needed. v6: a form that is no longer a main form (roster.js VERSION 42: Medical) is listed that way for
     every cadet and cannot take pages.
     v4: a form that still says Missing can be chosen when the page can mark it (host.markForm): saving its pages marks
     it filed (received, for a sergeant) with its date signed (mark). part: some of it was signed online, so the paper
     must carry every signature. liab: the Release of Liability row carries a version picker. none: nothing of it is on
     file at all, which is what the event picker goes by. On a page that cannot mark, a form with nothing on file is
     listed but cannot be chosen, as before (it is marked on the tracker first).
     re18: the Release of Liability is on Re-sign at 18 (the version on file is not the adult one). A new scan moves the
     date signed, which clears that flag for every other form, but this flag goes by the version, so its row asks:
     Adult (Save marks it as the adult release) or an older copy (Save stores the scan and leaves the flag).
     resign: the form is on Re-sign at 18; the row of any other form says that a date signed at 18 or older puts it back
     to Filed and that the earlier date is kept. */
  function canMark() { return !!(S.host && typeof S.host.markForm === 'function' && typeof S.host.liabChoices === 'function'); }
  // How this page marks a form: received on paper (an event), filed (an advisor), received (a sergeant).
  function markWord(ctx) { return (ctx && ctx.ev) ? 'received on paper' : ((S.host && S.host.admin) ? 'filed' : 'received'); }
  // The Release of Liability versions this cadet can turn in, and the one to start on: the only one there is, or the
  // one the family chose when signing online (the same rule as the tracker dialog's own picker).
  function liabOptions(name) {
    let ch = []; try { ch = (S.host.liabChoices(name) || []).filter(c => c && c[0]); } catch (e) { ch = []; }
    let pre = ch.length === 1 ? ch[0][0] : '';
    if (!pre) { try { const p = W() && W().panel, on = (p && p.liabFor) ? p.liabFor(name) : null; if (on && on.type && on.how === 'chosen' && ch.some(c => c[0] === on.type)) pre = on.type; } catch (e) { } }
    return { ch, pre };
  }
  function formChoices(name) {
    let sum = null; try { sum = S.host.sum(name); } catch (e) { }
    const marks = canMark();
    return (R().waivers.ITEMS || []).map(it => {
      const key = it[0], st = (sum && sum.cells && sum.cells[key]) || null;
      if (!st) return null;
      if (st.state === 'na') return { key, label: it[2], off: true, why: ((R().waivers.RETIRED || []).indexOf(key) >= 0) ? 'no longer a main form' : (key === 'med' ? 'not needed at 18 or older' : 'does not apply') };   // v6: a retired form says so
      const online = onlineCopies({ name, key, ev: '', evOnly: false });
      const none = st.state === 'missing' && !list(name, key).length && !online.length;
      const mark = st.state === 'missing' && marks && (key !== 'liability' || liabOptions(name).ch.length > 0);   // v4
      const off = none && !mark;
      const re18 = key === 'liability' && st.state === 'resign' && marks && liabOptions(name).ch.length > 0;
      return { key, label: it[2], off, why: off ? 'not on file yet' : '', none, mark, part: mark && online.some(c => c && !c.complete), liab: (mark && key === 'liability') || re18, re18, resign: st.state === 'resign' };
    }).filter(Boolean);
  }
  // The date signed the tracker already holds for the paper of this form ('' when it has none, or the form was signed online).
  function onFileDate(name, key) { try { const e = S.host.entry ? S.host.entry(name, key) : null; return (e && e.via !== 'online' && validDate(e.sAt)) ? e.sAt : ''; } catch (e) { return ''; } }
  function manyForms() { const up = S.up; return up ? choicesFor(up.ctx).filter(f => up.pages.some(p => p.key === f.key)) : []; }
  /* ── v3: the same picker on an event ───────────────────────────────────────
     Opened from an event cell, the picker lists that cadet's forms on the event, in the event's order. A form in the
     cadet's packet that is not marked on paper and not signed online in full can be chosen: saving its pages marks it
     received on paper (mark). A form signed online in full takes its pages as one more copy. A main form (Simunitions,
     PSC Agreement) the cadet does not need on this event follows its own tracker cell, and its scan goes with the main form.
     A sergeant cannot mark on a closed event, so those forms cannot be chosen there. */
  function evInfo(name, evKey) {
    try {
      const p = W() && W().panel, E = p && p.events && p.events.state, ev = (E && E.data && E.data.events) ? E.data.events[evKey] : null;
      if (!ev) return null;
      return { ev, c: (ev.cadets || {})[name] || {}, st: (E.st && E.st[evKey] && E.st[evKey].cadets && E.st[evKey].cadets[name]) || null,
        open: !ev.closed || !!(S.host && S.host.admin), canMark: typeof p.events.paper === 'function' };
    } catch (e) { return null; }
  }
  function evChoices(name, evKey) {
    const x = evInfo(name, evKey); if (!x) return [];
    const F = W().FORMS || {}, ET = W().EVENT_TRACKER || {}, pk = (typeof W().packetForms === 'function') ? W().packetForms(x.c) : (x.c.forms || []), on = x.ev.forms || [];   // v5: the whole list, catch-all forms included (wv.js Build v10)
    return on.concat(pk.filter(k => !on.includes(k))).filter(k => F[k]).map(k => {
      const f = (x.st && x.st.forms) ? x.st.forms[k] : null, paper = ((x.ev.paper || {})[name] || {})[k];
      const signedAny = !!(f && Object.keys(f.signed || {}).length), done = !!(f && f.complete), evOnly = !ET[k];
      const o = { key: k, label: F[k].short, evOnly, off: false, why: '', mark: false, part: false };
      if (!pk.includes(k) && !signedAny && !paper) {
        if (evOnly) { o.off = true; o.why = 'not needed for this cadet'; return o; }
        const main = formChoices(name).find(z => z.key === ET[k]);
        if (!main || main.off || main.none) { o.off = true; o.why = !main ? 'not needed for this cadet' : (main.off ? main.why : 'not on file yet'); }   // v4: main.none, so this picker is as it was
        return o;
      }
      if (!paper && !done) {
        if (!x.open) { o.off = true; o.why = 'this event is closed'; }
        else if (!x.canMark) { o.off = true; o.why = 'reload the page first'; }
        else { o.mark = true; o.part = signedAny; }
      }
      return o;
    });
  }
  function choicesFor(ctx) { return ctx.ev ? evChoices(ctx.name, ctx.ev) : formChoices(ctx.name); }
  // The date a form's box starts with: the date signed on its paper mark (event), else the one the tracker holds.
  function startDate(ctx, f) {
    if (ctx.ev) { const x = evInfo(ctx.name, ctx.ev), p = x ? ((x.ev.paper || {})[ctx.name] || {})[f.key] : null; if (p && validDate(p.sAt)) return p.sAt; if (f.evOnly) return ''; }
    return onFileDate(ctx.name, f.key);
  }
  function pagesOf(key) { const out = []; (S.up ? S.up.pages : []).forEach((p, i) => { if (p.key === key) out.push(i + 1); }); return out; }
  function setMode(many) {
    const up = S.up; if (!up || up.busy || !up.canMulti || !!up.multi === !!many) return;
    up.multi = !!many; setErr(''); drawMode(); renderPages();
  }
  function drawMode() {
    const up = S.up, m = document.getElementById('wvpModal'); if (!up || !m) return;
    m.querySelectorAll('[data-wvp-act="mode"]').forEach(b => { const on = (b.dataset.wvpM === 'many') === !!up.multi; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    const ttl = upEl('wvpTitle'); if (ttl) ttl.textContent = up.multi ? 'Scan of a combined file' : 'Scan of the ' + formTitle(up.ctx.key);
    const hint = upEl('wvpModeHint'); if (hint) hint.hidden = !up.multi;
    const one = upEl('wvpOne'); if (one) one.hidden = !!up.multi;
    const card = m.querySelector('.wvp-card'); if (card) card.classList.toggle('wide', !!up.multi);
    const save = m.querySelector('[data-wvp-act="save"]'); if (save) save.textContent = up.multi ? 'Save scans' : 'Save scan';
  }
  // The dates, one box per form that has a page. A box starts with the date signed the tracker already holds for that
  // paper; otherwise with the one typed under "All signed the same day", which keeps filling the boxes nobody typed in.
  function renderDates() {
    const up = S.up, host = upEl('wvpMany'); if (!up || !host) return;
    if (!up.multi) { host.hidden = true; host.innerHTML = ''; return; }
    const t = today(), name = up.ctx.name, forms = manyForms();
    forms.forEach(f => { if (up.dates[f.key] !== undefined) return; const d = startDate(up.ctx, f); up.dates[f.key] = d || up.all || ''; up.auto[f.key] = !d; });
    const todo = up.pages.filter(p => !p.key).length, out = up.pages.filter(p => p.key === '-').length;
    const tally = [todo ? plural(todo, 'page') + (todo === 1 ? ' still needs' : ' still need') + ' a form' : '', out ? plural(out, 'page') + (out === 1 ? ' is' : ' are') + ' left out' : ''].filter(Boolean).join('. ');
    const rows = forms.map(f => {
      const n = pagesOf(f.key), had = list(name, f.key, (up.ctx.ev && f.evOnly) ? up.ctx.ev : undefined).filter(x => !x.gone).length;   // v7: a cleared scan is not one already saved
      const sub = (n.length === 1 ? 'Page ' : 'Pages ') + n.join(', ') + (had ? '. ' + plural(had, 'scan') + ' already saved for this form' : '')
        + (f.mark ? '. Saving marks it ' + markWord(up.ctx) + (f.part ? ' (only when every signature is on the paper)' : '') : '')   // v3; v4: filed or received on the main tracker
        + (f.re18 ? '. On Re-sign at 18 now' : (f.resign ? '. On Re-sign at 18 now. A date signed at 18 or older puts it back to Filed, and the earlier date is kept' : ''));   // v4: the tracker goes by the date signed (trackerDate)
      let liab = '';   // v4: the Release of Liability is marked with its version
      if (f.liab) {
        // Missing: the versions this cadet can turn in. On Re-sign at 18: the same, each saying it marks the form, and an older copy, which does not; nothing is chosen ahead of time there.
        const lo = liabOptions(name), word = markWord(up.ctx);
        const opts = lo.ch.map(c => [c[0], (c[2] || c[1] || c[0]) + (f.re18 ? ': marks it ' + word : '')]).concat(f.re18 ? [['old', 'An older copy: stays on Re-sign at 18']] : []);
        if (up.liab === undefined || up.liabFor !== (f.re18 ? 're18' : 'new') || !opts.some(o => o[0] === up.liab)) up.liab = f.re18 ? '' : lo.pre;
        up.liabFor = f.re18 ? 're18' : 'new';
        liab = `<select class="wvp-sel${up.liab ? '' : ' todo'}" data-wvp-liab aria-label="Which Release of Liability this is"><option value="">${f.re18 ? 'Which release is this?' : 'Which release was turned in?'}</option>${opts.map(o => `<option value="${esc(o[0])}"${up.liab === o[0] ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select>`;
      }
      return `<div class="wvp-drow"><span class="wvp-dt"><b>${esc(f.label)}</b><span class="wvp-sub">${esc(sub)}</span></span><input type="date" data-wvp-date="${esc(f.key)}" max="${t}" value="${esc(up.dates[f.key] || '')}" aria-label="Date signed, ${esc(f.label)}">${liab}</div>`;
    }).join('');
    host.innerHTML = '<label>Date signed, for each form</label>' + (forms.length
      ? '<div class="wvp-hint">The date written by the signatures on each form, not today\'s date.</div>'
        + (forms.length > 1 ? `<div class="wvp-drow wvp-all"><span class="wvp-dt">All signed the same day? Enter it once and it fills the blank ones.</span><input type="date" id="wvpAll" max="${t}" value="${esc(up.all || '')}" aria-label="Date signed, every form"></div>` : '') + rows
      : '<div class="wvp-hint">Choose a form under each page. Each form you choose is listed here with a box for its date.</div>')
      + (tally ? `<div class="wvp-hint" id="wvpTally">${esc(tally)}.</div>` : '');
    host.hidden = false;
    if (up.busy) host.querySelectorAll('input, select').forEach(i => { i.disabled = true; });
  }
  async function addFiles(files) {
    const up = S.up; if (!up || up.busy || !files.length) return;
    setErr(''); setBusy(true);
    try {
      for (const file of files) {
        if (S.up !== up) return;
        if (up.pages.length >= MAX_PAGES) { setErr('A scan holds up to ' + MAX_PAGES + ' pages.'); break; }
        if (file.size > MAX_FILE) { setErr(file.name + ' is too large to read here (over ' + Math.round(MAX_FILE / 1048576) + ' MB). Scan it again at 300 dpi, or split it into smaller files.'); continue; }   // v2: says what to do
        if (/pdf$/i.test(file.type || '') || /\.pdf$/i.test(file.name || '')) {
          setStatus('Opening ' + file.name);
          const doc = await openPdf(file); up.docs.push(doc);
          for (let n = 1; n <= doc.numPages; n++) {
            if (S.up !== up) return;
            if (up.pages.length >= MAX_PAGES) { setErr('A scan holds up to ' + MAX_PAGES + ' pages. The rest of ' + file.name + ' was left out.'); break; }
            setStatus('Preparing page ' + n + ' of ' + doc.numPages);
            up.pages.push(await makePage({ kind: 'pdf', doc, n }, 0)); renderPages(); setBusy(true);
          }
        } else {
          setStatus('Preparing ' + (file.name || 'the photo'));
          up.pages.push(await makePage({ kind: 'img', file }, 0)); renderPages(); setBusy(true);
        }
      }
    } catch (e) { if (S.up === up) setErr(problem(e)); }
    if (S.up === up) { setStatus(''); setBusy(false); renderPages(); }
  }
  async function turnPage(i) {
    const up = S.up; const p = up && up.pages[i]; if (!p || up.busy) return;
    setErr(''); setBusy(true); setStatus('Turning page ' + (i + 1));
    try { const next = await makePage(p.src, (p.rot + 1) % 4); next.key = p.key; try { URL.revokeObjectURL(p.url); } catch (e) { } if (S.up === up) up.pages[i] = next; }
    catch (e) { if (S.up === up) setErr(problem(e)); }
    if (S.up === up) { setStatus(''); setBusy(false); renderPages(); }
  }
  function dropPage(i) { const up = S.up; if (!up || up.busy || !up.pages[i]) return; try { URL.revokeObjectURL(up.pages[i].url); } catch (e) { } up.pages.splice(i, 1); setErr(''); renderPages(); }
  function zoomPage(i) { const up = S.up, z = upEl('wvpZoom'); if (!up || !z || !up.pages[i]) return; z.querySelector('img').src = up.pages[i].url; z.classList.add('show'); }
  async function saveScan() {
    const up = S.up; if (!up || up.busy) return;
    if (up.multi) return saveMany();   // v2: a combined file
    const ctx = up.ctx, t = today();
    const typed = String((upEl('wvpSigned') || {}).value || '').trim(), sAt = fixYear(typed);   // v2: a typed two-digit year is read as 20YY
    if (typed && !sAt) { setErr('Check the year in the date signed.'); return; }
    if (!validDate(sAt)) { setErr('Enter the date signed.'); return; }
    if (sAt > t) { setErr('The date signed cannot be in the future.'); return; }
    let by = (S.host.who ? S.host.who() : '') || (S.host.admin ? 'Advisor' : '');
    if (up.needName) { by = String((upEl('wvpBy') || {}).value || '').trim().replace(/\s+/g, ' '); if (!by) { setErr('Enter your name.'); return; } }
    if (!up.pages.length) { setErr('Add at least one page.'); return; }
    // v2: a main form runs one or two pages, so a long file under one form is usually a file that holds several forms
    if (up.canMulti && up.pages.length > 4 && !confirm('Save all ' + up.pages.length + ' pages as the ' + formTitle(ctx.key) + '? If this file holds other forms too, cancel and tap Combined file.')) return;
    setErr(''); setBusy(true);
    const id = newId(); let stored = false, marked = false;
    try {
      // v3: on an event, a form that is not marked yet is marked received on paper first (the same mark its box makes), so a
      // save that fails afterwards leaves it marked with Scan needed and never a scan with no mark
      if (ctx.ev) {
        const f = evChoices(ctx.name, ctx.ev).find(z => z.key === ctx.key);
        if (f && f.off) throw new Error('wvp:off:' + f.why);
        if (f && f.mark) { setStatus('Marking it received on paper'); await W().panel.events.paper(ctx.ev, ctx.name, ctx.key, { sAt, by }); marked = true; }
      }
      setStatus('Building the PDF');
      const pdf = await buildPdf(up.pages, { title: formTitle(ctx.key) + ': ' + ctx.name, sAt });
      setStatus('Saving');
      const put = await R().esign.scanPut(id, pdf, f => setStatus('Saving ' + Math.round(f * 100) + '%'));
      stored = true;
      const rec = { id, sAt, at: Date.now(), by, pages: up.pages.length, bytes: put.bytes };
      if (ctx.evOnly && ctx.ev) rec.ev = ctx.ev;
      S.idx = await R().esign.scanIdxMutate(obj => { const c = obj.cadets[ctx.name] || (obj.cadets[ctx.name] = {}); (Array.isArray(c[ctx.key]) ? c[ctx.key] : (c[ctx.key] = [])).push(rec); });
      stored = false;
      try { await trackerDate(ctx, sAt); } catch (e) { }
      const n = up.pages.length;
      closeUpload(true);
      await afterChange(ctx);
      toast('Scan saved: ' + plural(n, 'page') + ', ' + mb(put.bytes) + (marked ? '. Marked received on paper' : ''));
    } catch (e) {
      if (stored) { try { await R().esign.scanRemove(id); } catch (e2) { } }   // the list never got it: take the pieces back out
      if (S.up === up) { setStatus(''); setErr(/wvp:|references/.test(String(e && e.message)) ? problem(e) : 'Could not save the scan. Check the connection and try again.'); setBusy(false); }
    }
  }
  /* v2: one scan per form, in tracker order, each stored the way a single upload stores it (the PDF, the list, then the
     tracker's date signed). A form that saved leaves the dialog with its pages, so when a later one fails, tapping Save
     again stores only what is left and nothing is stored twice. */
  async function saveMany() {
    const up = S.up; if (!up || up.busy) return;
    const ctx = up.ctx, name = ctx.name, t = today();
    if (!up.pages.length) { setErr('Add at least one page.'); return; }
    const blank = up.pages.findIndex(p => !p.key);
    if (blank >= 0) { setErr('Choose a form for page ' + (blank + 1) + ', or leave it out.'); return; }
    const forms = manyForms();
    if (!forms.length) { setErr('Every page is left out. Choose a form for at least one page.'); return; }
    const jobs = [];
    for (const f of forms) {
      if (f.off) { setErr(f.label + ' cannot take pages (' + f.why + '). Leave its pages out.'); return; }
      const box = document.querySelector('#wvpModal input[data-wvp-date="' + f.key + '"]');
      const typed = String(box ? box.value : (up.dates[f.key] || '')).trim(), sAt = fixYear(typed);
      if (typed && !sAt) { setErr('Check the year in the date signed for ' + f.label + '.'); return; }
      if (!validDate(sAt)) { setErr('Enter the date signed for ' + f.label + '.'); return; }
      if (sAt > t) { setErr('The date signed for ' + f.label + ' cannot be in the future.'); return; }
      let type = '';   // v4
      if (f.liab) { const sel = document.querySelector('#wvpModal select[data-wvp-liab]'); type = String(sel ? sel.value : (up.liab || '')); if (!type) { setErr(f.re18 ? 'Choose Adult or an older copy for the Release of Liability.' : 'Pick which Release of Liability was turned in.'); return; } }
      jobs.push({ f, sAt, type });
    }
    let by = (S.host.who ? S.host.who() : '') || (S.host.admin ? 'Advisor' : '');
    if (up.needName) { by = String((upEl('wvpBy') || {}).value || '').trim().replace(/\s+/g, ' '); if (!by) { setErr('Enter your name.'); return; } }
    setErr(''); setBusy(true);
    const done = []; let bytes = 0, count = 0, failed = null, marks = 0;
    for (let i = 0; i < jobs.length; i++) {
      const f = jobs[i].f, sAt = jobs[i].sAt, pgs = up.pages.filter(p => p.key === f.key);
      const lbl = f.label + (jobs.length > 1 ? ' (' + (i + 1) + ' of ' + jobs.length + ')' : '');
      const id = newId(); let stored = false, marked = false;
      try {
        if (f.mark && ctx.ev) { setStatus('Marking received on paper: ' + lbl); await W().panel.events.paper(ctx.ev, name, f.key, { sAt, by }); }   // v3: mark first, as in saveScan
        else if (f.mark || (f.re18 && jobs[i].type !== 'old')) {   // v4: a main form that still says Missing, or a Release of Liability on Re-sign at 18 turned in as the adult release, marked by the page itself (false: someone else marked it in the meantime, so these pages are one more copy)
          setStatus('Marking ' + markWord(ctx) + ': ' + lbl);
          marked = (await S.host.markForm(name, f.key, { sAt, type: jobs[i].type, by })) === true; if (marked) marks++;
        }
        setStatus('Building the PDF: ' + lbl);
        const pdf = await buildPdf(pgs, { title: formTitle(f.key) + ': ' + name, sAt });
        setStatus('Saving ' + lbl);
        const put = await R().esign.scanPut(id, pdf, fr => setStatus('Saving ' + lbl + ' ' + Math.round(fr * 100) + '%'));
        stored = true;
        const rec = { id, sAt, at: Date.now(), by, pages: pgs.length, bytes: put.bytes };
        if (f.evOnly && ctx.ev) rec.ev = ctx.ev;   // v3: a form that belongs to this one event
        S.idx = await R().esign.scanIdxMutate(obj => { const c = obj.cadets[name] || (obj.cadets[name] = {}); (Array.isArray(c[f.key]) ? c[f.key] : (c[f.key] = [])).push(rec); });
        stored = false;
        try { await trackerDate({ name, key: f.key, evOnly: !!f.evOnly }, sAt); } catch (e) { }
        done.push(f.label); bytes += put.bytes; count += pgs.length;
        pgs.forEach(p => { try { URL.revokeObjectURL(p.url); } catch (e) { } });
        up.pages = up.pages.filter(p => p.key !== f.key); delete up.dates[f.key]; delete up.auto[f.key];
      } catch (e) {
        if (stored) { try { await R().esign.scanRemove(id); } catch (e2) { } }   // the list never got it: take the pieces back out
        failed = { label: f.label, e, marked }; break;
      }
    }
    if (!failed) {
      closeUpload(true);
      await afterChange(ctx);
      toast('Saved ' + plural(done.length, 'scan') + ': ' + plural(count, 'page') + ', ' + mb(bytes) + (marks ? '. ' + plural(marks, 'form') + ' marked ' + markWord(ctx) : ''));
      return;
    }
    if (done.length) { try { await afterChange(ctx); } catch (e) { } }
    if (S.up !== up) return;
    setStatus(''); setBusy(false); renderPages();
    const why = /wvp:|references/.test(String(failed.e && failed.e.message)) ? problem(failed.e) : 'Check the connection and tap Save scans again.';
    setErr((done.length ? 'Saved: ' + done.join(', ') + '. ' : '') + failed.label + ' did not save. ' + why + (failed.marked ? ' It is marked ' + markWord(ctx) + ', with its scan still needed.' : '') + (done.length ? ' The ones already saved will not be saved twice.' : ''));
  }
  /* A scan of a main form carries the date the paper was signed, and the tracker's Re-sign at 18 check goes by that date.
     Paper on the tracker with no date signed takes it from the scan; one that has a date keeps the later of the two (an
     older copy added for the record never ages the form). An old Cadet Records checkmark becomes a tracker entry, still
     Filed, now with its date signed. An entry that came from online signing is left as it is: the scan is one more copy. */
  /* v4: the tracker never forgets a date signed. When a later date replaces the one on an entry, the older one goes into
     sWas (earlier dates signed, oldest first). A date with a year before 2000 was a typing slip, not a signing date, and
     is not kept. earlierDates gathers them for one form: the ones on the entry, and the ones of the paper entries kept
     under it (prev), without the date now on record. A date from online signing stays with its online copy. */
  function keepEarlier(e, old) {
    if (!validDate(old) || old < '2000-01-01') return;
    const was = Array.isArray(e.sWas) ? e.sWas.filter(d => validDate(d)) : [];
    if (was.indexOf(old) < 0) was.push(old);
    e.sWas = was.sort();
  }
  function earlierDates(name, key) {
    let e = null; try { e = S.host.entry ? S.host.entry(name, key) : null; } catch (x) { e = null; }
    if (!e || (e.s !== 'received' && e.s !== 'filed')) return [];
    const out = [], add = d => { if (validDate(d) && d >= '2000-01-01' && out.indexOf(d) < 0) out.push(d); };
    let x = e, n = 0;
    while (x && n++ < 6) { (Array.isArray(x.sWas) ? x.sWas : []).forEach(add); if (x !== e && (x.s === 'received' || x.s === 'filed') && x.via !== 'online') add(x.sAt); x = x.prev; }
    const cur = (e.via !== 'online' && validDate(e.sAt)) ? e.sAt : '';
    return out.filter(d => d !== cur).sort();
  }
  async function trackerDate(ctx, sAt) {
    if (ctx.evOnly || !isTrackerKey(ctx.key)) return;
    const Wv = R().waivers, rec = (S.host.rec ? S.host.rec(ctx.name) : null) || {};
    await Wv.mutate(d => {
      const ce = d.cadets[ctx.name] || {}; const e = ce[ctx.key];
      if (e && (e.s === 'received' || e.s === 'filed')) {
        if (e.via === 'online') return false;
        if (e.sAt && e.sAt >= sAt) return false;
        keepEarlier(e, e.sAt);   // v4: the older date signed stays on the entry
        e.sAt = sAt; d.cadets[ctx.name] = ce; return;
      }
      if (e && e.s) return false;   // marked missing on purpose: a scan alone does not put the form back on file
      const st = Wv.status(ctx.key, undefined, rec.waiverSet, rec.dob);
      if (!st.legacy) return false;
      const ne = { s: 'filed', sAt, at: Date.now(), src: 'legacy' };
      if (ctx.key === 'liability' && st.type) ne.type = st.type;
      ce[ctx.key] = ne; d.cadets[ctx.name] = ce;
    });
  }

  /* ── /admin: room taken, sergeant switch ───────────────────────────────── */
  function scansNeeded() {
    let n = 0;
    try {
      R().activeSorted().forEach(p => { const sum = S.host.sum(p.name); if (!sum) return; Object.keys(sum.cells).forEach(k => { const st = sum.cells[k]; if ((st.state === 'received' || st.state === 'filed') && st.via !== 'online' && !list(p.name, k).length) n++; }); });
      const E = W().panel.events.state; const ET = W().EVENT_TRACKER || {};
      Object.values((E.data || {}).events || {}).forEach(ev => { if (!ev || ev.gone) return; Object.keys(ev.paper || {}).forEach(name => Object.keys(ev.paper[name] || {}).forEach(k => { if (ET[k] || !ev.paper[name][k]) return; if (!list(name, k, ev.key).length) n++; })); });   // v8: not an event that was deleted and kept
    } catch (e) { }
    return n;
  }
  function adminLineHtml() {
    if (!(S.host && S.host.admin)) return '';
    if (!S.idx) return S.err ? '<div class="wvp-admin"><span class="wvo-l">Scanned copies</span><span class="wvp-note">Could not read the list of scans right now.</span></div>' : '';
    const t = totals(), on = !!(S.idx.cfg && S.idx.cfg.sgtUpload === true), need = scansNeeded();
    const pct = t.bytes / 1048576 / LIMIT_MB * 100;
    const room = t.files ? `${esc(plural(t.files, 'scan'))}, ${esc(plural(t.pages, 'page'))}, ${esc(mb(t.bytes))} of the database's 1 GB (${pct < 0.1 ? 'under 0.1' : pct.toFixed(1)}%)` : 'None saved yet';
    return `<div class="wvp-admin"><span class="wvo-l">Scanned copies</span><span class="wvp-t">${room}.${need ? ' ' + esc(plural(need, 'paper form')) + ' on file still ' + (need === 1 ? 'needs' : 'need') + ' a scan.' : ''}</span><span class="wvp-sw">Sergeants can add scans: <b>${on ? 'On' : 'Off'}</b></span><button type="button" class="wvp-btn" data-wvp-act="sgt">${on ? 'Turn off' : 'Turn on'}</button></div>`;
  }
  function fillAdmin() { const el = document.getElementById('wvpAdmin'); if (el) el.innerHTML = adminLineHtml(); }
  async function toggleSgt() {
    if (!(S.host && S.host.admin) || !S.idx) return;
    const on = !!(S.idx.cfg && S.idx.cfg.sgtUpload === true);
    if (!confirm(on ? 'Turn off scan uploads for sergeants? Only advisors will be able to add a scan.' : 'Let sergeants add scans from /sgt? A sergeant can save a scan but can never open one; only /admin opens them.')) return;
    S.idx = await R().esign.scanIdxMutate(obj => { obj.cfg = obj.cfg || {}; obj.cfg.sgtUpload = !on; });
    fillAdmin(); toast(on ? 'Sergeant uploads turned off' : 'Sergeant uploads turned on');
  }

  /* ── clicks ────────────────────────────────────────────────────────────── */
  function bind() {
    if (S.bound) return; S.bound = true;
    document.addEventListener('click', async e => {
      const b = e.target && e.target.closest ? e.target.closest('[data-wvp-act]') : null; if (!b) return;
      const act = b.dataset.wvpAct, i = Number(b.dataset.wvpI);
      try {
        if (act === 'unzoom') { b.classList.remove('show'); return; }
        if (act === 'cancel') { closeUpload(); return; }
        if (act === 'save') { await saveScan(); return; }
        if (act === 'rot') { await turnPage(i); return; }
        if (act === 'del') { dropPage(i); return; }
        if (act === 'mode') { setMode(b.dataset.wvpM === 'many'); return; }   // v2
        if (act === 'zoom') { zoomPage(i); return; }
        if (act === 'sgt') { b.disabled = true; try { await toggleSgt(); } finally { b.disabled = false; } return; }
        const ctx = ctxOf(b); if (!ctx) return;
        if (act === 'add') {
          if (ctx.ev) { const box = document.getElementById('wvePSigned'), v = box ? fixYear(box.value) : ''; if (validDate(v) && v <= today()) ctx.sAt = v; }   // v3: the date already typed in the event box
          openUpload(ctx); return;
        }
        if (act === 'markadd') {   // v3: the open dialog's own Mark filed (or Mark received), then the upload
          if (!(S.host && S.host.markFirst)) return;
          b.disabled = true;
          try { await S.host.markFirst(); } finally { b.disabled = false; }
          const e = S.host.entry ? S.host.entry(ctx.name, ctx.key) : null;
          if (!e || (e.s !== 'received' && e.s !== 'filed')) return;   // not marked: the dialog has said why
          openUpload({ name: ctx.name, key: ctx.key, ev: '', evOnly: false, paper: true, sAt: validDate(e.sAt) ? e.sAt : '', quiet: false, mark: false, part: false });
          return;
        }
        if (act === 'pdf') { b.disabled = true; try { await openScan(b.dataset.wvpId, ctx); } finally { b.disabled = false; } return; }
        if (act === 'remove') { b.disabled = true; try { await removeScan(b.dataset.wvpId, ctx); } finally { b.disabled = false; } return; }
        if (act === 'opdf') {
          const c = onlineCopies(ctx)[i]; if (!c) return;
          b.disabled = true; try { await W().panel.copyPdf(c, ctx.name, ctx.key); } finally { b.disabled = false; }
          return;
        }
      } catch (err) { toast(problem(err)); }
    });
    document.addEventListener('keydown', e => { if (e.key !== 'Escape' || !S.up) return; const z = upEl('wvpZoom'); if (z && z.classList.contains('show')) { z.classList.remove('show'); return; } closeUpload(); });
    // v2: a waiver date box that is left holding a typed two-digit year (see fixYear). The box loses focus before the
    // button that reads it gets its click, so the dialog that owns the box reads the year already put right.
    document.addEventListener('focusout', e => {
      const el = e.target; if (!el || !el.matches || !el.matches(DATE_BOXES)) return;
      const v = String(el.value || ''), f = fixYear(v); if (f === v) return;
      el.value = f;
      if (!f) toast('Check the year in that date and enter it again with all four digits.');
      // Setting the value here can keep the browser from sending the box's own change event, so both are sent on: this
      // dialog keeps its own copy of the dates, and the new event form in wv.js fills its closing day from the event date.
      el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    // Enter inside a form sends it without the box losing focus (the new event form in wv.js), so the same is done first there.
    document.addEventListener('submit', e => {
      const form = e.target; if (!form || !form.querySelectorAll) return;
      form.querySelectorAll(DATE_BOXES).forEach(el => { const v = String(el.value || ''), f = fixYear(v); if (f !== v) el.value = f; });
    }, true);
  }

  function css() {
    if (S.css) return; S.css = true;
    const s = document.createElement('style'); s.id = 'wvpCss';
    s.textContent = `
.wvp{margin-top:14px;border-top:1px solid var(--card-border);padding-top:12px}
.wvp-h{font-family:'Barlow Condensed',sans-serif;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:var(--gold);margin-bottom:6px}
.wvp-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.06);font-size:13.5px;line-height:1.4;color:#d5dde9}
.wvp-row:last-of-type{border-bottom:0}
.wvp-t{flex:1;min-width:160px}.wvp-t b{color:#fff}
.wvp-sub{display:block;color:var(--text-muted);font-size:12px}
.wvp-note{display:block;color:var(--text-muted);font-size:12.5px;line-height:1.45;margin-top:6px}
.wvp-need{color:var(--gold-light);font-size:13px;line-height:1.45;margin-top:8px}
.wvp-acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.wvp-btn{display:inline-block;background:rgba(255,255,255,0.03);border:1px solid var(--card-border);color:#c6d0de;border-radius:9px;padding:9px 13px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;cursor:pointer;text-align:center}
.wvp-btn:hover{color:#fff;border-color:rgba(255,255,255,0.22)}
.wvp-btn:disabled,.wvp-pick.off{opacity:.5;cursor:wait}
.wvp-btn.go{background:rgba(39,174,96,0.16);border-color:rgba(39,174,96,0.7);color:#b8f1cf}
.wvp-btn.danger{color:#f8a3a3}
.wvp-modal{display:none;position:fixed;inset:0;background:rgba(6,11,22,0.9);z-index:1800;align-items:center;justify-content:center;padding:18px}
.wvp-modal.show{display:flex}
.wvp-card{background:#141d33;border:1px solid rgba(212,169,82,0.35);border-radius:16px;padding:22px 20px 18px;max-width:520px;width:100%;max-height:92vh;overflow:auto;color:#c6d0de;font-size:14px}
.wvp-eb{font-family:'Barlow Condensed',sans-serif;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:var(--gold);margin-bottom:4px}
.wvp-card h3{font-family:'Bebas Neue',sans-serif;font-size:24px;letter-spacing:1.2px;line-height:1.1;color:#fff;margin:0 0 4px}
.wvp-card label{display:block;font-family:'Barlow Condensed',sans-serif;font-size:11px;letter-spacing:1px;text-transform:uppercase;color:var(--text-muted);margin:14px 0 6px}
.wvp-card label.wvp-pick{display:inline-block;margin:10px 0 0;color:#b8f1cf;background:rgba(39,174,96,0.16);border-color:rgba(39,174,96,0.7);font-size:12.5px;padding:12px 16px}
.wvp-card input[type=date],.wvp-card input[type=text]{width:100%;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.12);border-radius:9px;padding:12px;color:#fff;font-family:'Barlow',sans-serif;font-size:16px;outline:none;color-scheme:dark}
.wvp-card input:focus{border-color:var(--gold)}
.wvp-hint{color:var(--text-muted);font-size:12.5px;line-height:1.45;margin-top:6px}
.wvp-pages{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:10px}
.wvp-pages>.wvp-hint,.wvp-sum{grid-column:1/-1}
.wvp-sum{color:#d5dde9;font-size:12.5px}
.wvp-pg{margin:0;border:1px solid var(--card-border);border-radius:10px;padding:6px;background:rgba(255,255,255,0.02)}
.wvp-thumb{display:block;width:100%;padding:0;border:0;background:#fff;border-radius:6px;overflow:hidden;cursor:zoom-in}
.wvp-thumb img{display:block;width:100%;height:150px;object-fit:contain;background:#fff}
.wvp-pg figcaption{display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px;margin-top:6px;font-size:12px;color:var(--text-muted)}
.wvp-pg figcaption b{color:#fff;font-weight:600}
.wvp-pg figcaption span{flex:1}
.wvp-pg .wvp-btn{padding:6px 9px;font-size:11px}
.wvp-status{min-height:18px;margin-top:10px;font-size:13px;color:var(--gold-light)}
.wvp-err{min-height:18px;font-size:13px;color:#ff9a8f}
.wvp-card>.wvp-acts .wvp-btn{flex:1;min-width:120px;padding:14px 12px}
.wvp-zoom{display:none;position:fixed;inset:0;z-index:1810;background:rgba(6,11,22,0.96);overflow:auto;padding:12px;cursor:zoom-out;text-align:center}
.wvp-zoom.show{display:block}
.wvp-zoom img{max-width:none;width:min(1100px,200%);background:#fff}
.wvp-admin{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;border:1px solid var(--card-border);border-radius:12px;padding:10px 12px;margin-bottom:12px;font-size:13px;color:#d5dde9}
.wvp-admin .wvp-t{flex:1 1 240px;min-width:0}
.wvp-admin .wvp-sw{flex:none}
.wvt-cell .scan,.wve-cell .scan{display:block;font-size:11px;color:var(--gold-light);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.wvp-seg{display:flex;gap:8px;margin-top:14px}
.wvp-seg .wvp-btn{flex:1;padding:11px 8px;line-height:1.25}
.wvp-seg .wvp-btn.on{background:rgba(212,169,82,0.16);border-color:var(--gold);color:#fff}
.wvp-card.wide{max-width:760px}
.wvp-sel{flex:1 1 100%;width:100%;min-width:0;margin-top:4px;background:#0f1729;border:1px solid rgba(255,255,255,0.18);border-radius:8px;padding:9px 8px;color:#fff;font-family:'Barlow',sans-serif;font-size:16px;color-scheme:dark}
.wvp-sel.todo{border-color:var(--gold)}
.wvp-sel:disabled{opacity:.5}
.wvp-pages.multi{grid-template-columns:repeat(auto-fill,minmax(250px,1fr))}
.wvp-pages.multi .wvp-pg{display:grid;grid-template-columns:92px 1fr;gap:8px;align-items:start}
.wvp-pages.multi .wvp-thumb img{height:119px}
.wvp-pages.multi .wvp-pg figcaption{margin-top:0}
.wvp-more{grid-column:1/-1;color:var(--gold-light);font-size:13px;line-height:1.45}
.wvp-drow{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.06)}
.wvp-drow:last-of-type{border-bottom:0}
.wvp-dt{flex:1 1 150px;min-width:0;color:#d5dde9;font-size:13.5px;line-height:1.4}
.wvp-dt b{color:#fff}
.wvp-all .wvp-dt{flex-basis:100%;color:var(--text-muted);font-size:12.5px}
.wvp-card .wvp-drow input[type=date]{flex:0 1 190px;width:auto;min-width:150px;padding:10px}`;
    document.head.appendChild(s);
  }

  global.RPDWvPaper = {
    BUILD, init, load, list, count, cleared, clearedWhen, canUpload, canOpen, totals, blockHtml, refreshBlocks, openUpload, closeUpload, fillAdmin, adminLineHtml, scansNeeded, dropEvent, formChoices, evChoices, liabOptions, earlierDates, fixYear, state: S,
    pipeline: { renderImage, whiten, rotate, toJpeg, makePage, buildPdf, LONG_SIDE, JPEG_Q }   // exposed for the automated checks
  };
})(window);
