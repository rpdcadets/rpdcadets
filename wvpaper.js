/* wvpaper.js  |  Build v1  |  updated 2026-12-14  |  Paper waivers on /admin and /sgt: scanned copies, the list of every copy on file, and the upload dialog (Tony, 12/14/26). Loaded after roster.js and wv.js by admin.html and sgt.html only; the signing page (/waivers) never loads it.
   What it holds:
     1. The scan list (RPDRoster.esign.scanIdxGet, node roster/wvScanIdx): which scanned copies exist for each cadet and form.
     2. The "Copies on file" block shown in a tracker cell dialog and in an event cell dialog: every online copy (from wv.js)
        on top, every paper scan under it, each with its date signed and, in /admin, its own PDF button. Adding a copy
        never replaces another one.
     3. The upload dialog: the date signed (required), then photos or a scanner PDF. Each page is shrunk in the browser to
        print quality (long side 2200 px, about 200 dpi on a letter page, in color, paper turned white, JPEG quality 70),
        shown before saving, and the pages are stored as one sealed PDF (RPDRoster.esign.scanPut).
     4. The line in /admin that says how much room the scans take, with the switch that lets sergeants add scans.
   Rules: a sergeant can never open a scan (it is sealed to the full advisor passcode) and can only add one when the
   advisor has turned that on. A scan is removed only by an advisor, one at a time, after a confirm.
   COUPLING: the host object is the one each page passes to RPDWv.panel.init; wv.js hands it on to init() here and calls
   load() with every refresh of the tracker. The scanner PDF reader is pdf.js 3.11.174 (legacy build), self-hosted under
   /vendor/pdfjs-3.11.174/ and loaded only when a PDF is picked. pdf-lib comes from the page's own loader. */
(function (global) {
  'use strict';
  const BUILD = 1;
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
  function canUpload() { return !!(S.host && (S.host.admin || (S.idx && S.idx.cfg && S.idx.cfg.sgtUpload === true))); }
  function canOpen() { try { return !!(S.host && S.host.admin && R().references.isUnlocked()); } catch (e) { return false; } }
  function totals() {
    let files = 0, pages = 0, bytes = 0;
    Object.values((S.idx || {}).cadets || {}).forEach(c => Object.values(c || {}).forEach(arr => (Array.isArray(arr) ? arr : []).forEach(x => { if (!x || !x.id) return; files++; pages += Number(x.pages) || 0; bytes += Number(x.bytes) || 0; })));
    return { files, pages, bytes };
  }

  /* ── "Copies on file" block ────────────────────────────────────────────────
     ctx = { name, key, ev, evOnly, paper, sAt, quiet }
       ev     = the event key when the block sits in an event cell dialog ('' on the main tracker)
       evOnly = true for a form that belongs to that one event (Garland ISD waiver, the event's medical consent)
       paper  = the paper is on file right now (so a missing scan reads "Scan needed")
       sAt    = the date signed on record for that paper, offered as the starting date in the upload dialog
       quiet  = show nothing while there is no copy to list (a form that is not on file) */
  function onlineCopies(ctx) {
    try { const p = W() && W().panel; return (p && p.copies) ? (p.copies(ctx.name, ctx.key, ctx.evOnly ? ctx.ev : '') || []) : []; } catch (e) { return []; }
  }
  function blockHtml(ctx) {
    ctx = { name: ctx.name, key: ctx.key, ev: ctx.ev || '', evOnly: !!ctx.evOnly, paper: !!ctx.paper, sAt: validDate(ctx.sAt) ? ctx.sAt : '', quiet: !!ctx.quiet };
    const scans = list(ctx.name, ctx.key, ctx.evOnly ? ctx.ev : undefined);
    const online = onlineCopies(ctx);
    const admin = !!(S.host && S.host.admin);
    const rows = [];
    online.forEach((c, i) => {
      const who = (c.by || []).length ? ' by ' + c.by.map(esc).join(', ') : '';
      const where = c.src === 'event' ? ', through ' + esc(c.title || 'an event') : (c.src === 'old' ? ', under an earlier code' : '');
      const text = c.complete ? `<b>Signed online ${esc(fmtMs(c.at))}</b>${who}${where}`
        : `<b>Partly signed online</b>${who}${where}. Waiting on ${esc((c.waiting || []).join(' and '))}`;
      rows.push(`<div class="wvp-row"><span class="wvp-t">${text}</span>${admin ? `<button type="button" class="wvp-btn" data-wvp-act="opdf" data-wvp-i="${i}">PDF${c.complete ? '' : ' (partial)'}</button>` : ''}</div>`);
    });
    scans.forEach(sc => {
      const bits = [plural(Number(sc.pages) || 1, 'page'), mb(sc.bytes), 'saved ' + fmtMs(sc.at) + (sc.by ? ' by ' + sc.by : '')];
      rows.push(`<div class="wvp-row"><span class="wvp-t"><b>Paper, signed ${esc(fmtIso(sc.sAt) || 'date not recorded')}</b><span class="wvp-sub">${esc(bits.join(' · '))}</span></span>${admin ? `<button type="button" class="wvp-btn" data-wvp-act="pdf" data-wvp-id="${esc(sc.id)}">PDF</button><button type="button" class="wvp-btn danger" data-wvp-act="remove" data-wvp-id="${esc(sc.id)}">Remove</button>` : ''}</div>`);
    });
    let note = '';
    if (!S.idx) note = `<div class="wvp-note">${S.err ? 'Could not read the list of scans right now.' : 'Reading the list of scans.'}</div>`;
    else if (ctx.paper && !scans.length) note = '<div class="wvp-need">Scan needed. The paper is on file, with no scanned copy saved yet.</div>';
    else if (!rows.length) note = '<div class="wvp-note">No copy is saved on the site yet.</div>';
    let add = '';
    if (S.idx) add = canUpload() ? `<button type="button" class="wvp-btn go" data-wvp-act="add">${scans.length ? 'Add another scan' : 'Add a scan'}</button>` : (admin ? '' : '<span class="wvp-note">An advisor adds the scan.</span>');
    if (!ctx.evOnly && !S.oldAsked[ctx.name]) setTimeout(() => hydrateOld(ctx.name), 0);   // older online copies, read once per cadet
    if (ctx.quiet && !rows.length) return `<div class="wvp" hidden data-wvp-ctx="${esc(JSON.stringify(ctx))}"></div>`;
    return `<div class="wvp" data-wvp-ctx="${esc(JSON.stringify(ctx))}"><div class="wvp-h">Copies on file</div>${rows.join('')}${note}${add ? `<div class="wvp-acts">${add}</div>` : ''}</div>`;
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
    const bytes = await R().esign.scanGet(id);
    if (!bytes) { toast('That scan is not in the database any more.'); return; }
    dl(bytes, fileSafe(ctx.name) + '_' + fileSafe(formShort(ctx.key)) + '_paper' + (sc && sc.sAt ? '_signed_' + sc.sAt : '') + '.pdf');
  }
  async function removeScan(id, ctx) {
    if (!(S.host && S.host.admin)) return;
    const sc = list(ctx.name, ctx.key).find(x => x.id === id); if (!sc) return;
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
    }
    return m;
  }
  function openUpload(ctx) {
    if (!canUpload()) { toast('An advisor adds the scan.'); return; }
    closeUpload(true);
    const needName = !(S.host.admin || (S.host.who && S.host.who()));
    S.up = { ctx, pages: [], docs: [], busy: false, needName };
    const m = modalEl(), t = today();
    m.innerHTML = `<div class="wvp-card">
      <div class="wvp-eb">${esc(ctx.name)}</div><h3>Scan of the ${esc(formTitle(ctx.key))}</h3>
      <label for="wvpSigned">Date signed</label><input type="date" id="wvpSigned" max="${t}" value="${esc(ctx.sAt || '')}">
      <div class="wvp-hint">The date written by the signatures on the paper, not today's date.</div>
      ${needName ? '<label for="wvpBy">Your name</label><input type="text" id="wvpBy" maxlength="60" autocomplete="name">' : ''}
      <label>Pages</label>
      <div class="wvp-pages" id="wvpPages"></div>
      <label class="wvp-btn wvp-pick"><input type="file" accept="image/*,application/pdf" multiple hidden>Add photos or a PDF</label>
      <div class="wvp-hint">One photo for each page: lay it flat, fill the frame, good light, straight on. A PDF from a scanner or copier works too. Every page is saved at print quality with the paper turned white.</div>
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
    m.querySelectorAll('button, input').forEach(b => { b.disabled = !!on; });
    const pick = m.querySelector('.wvp-pick'); if (pick) pick.classList.toggle('off', !!on);
    if (!on) { const save = m.querySelector('[data-wvp-act="save"]'); if (save) save.disabled = !up.pages.length; }
  }
  function renderPages() {
    const up = S.up, host = upEl('wvpPages'); if (!up || !host) return;
    const onSite = n => n * 4 / 3;   // what a page takes up once it is sealed and stored
    const total = up.pages.reduce((n, p) => n + onSite(p.blob.size), 0);
    host.innerHTML = up.pages.length
      ? up.pages.map((p, i) => `<figure class="wvp-pg"><button type="button" class="wvp-thumb" data-wvp-act="zoom" data-wvp-i="${i}" aria-label="Look at page ${i + 1}"><img src="${p.url}" alt="Page ${i + 1}"></button><figcaption><b>Page ${i + 1}</b><span>${esc(mb(onSite(p.blob.size)))}</span><button type="button" class="wvp-btn" data-wvp-act="rot" data-wvp-i="${i}">Turn</button><button type="button" class="wvp-btn danger" data-wvp-act="del" data-wvp-i="${i}">Remove</button></figcaption></figure>`).join('') + `<div class="wvp-sum">${esc(plural(up.pages.length, 'page'))}, about ${esc(mb(total))} on the site. Tap a page to look at it before saving.</div>`
      : '<div class="wvp-hint">No pages yet.</div>';
    const save = document.querySelector('#wvpModal [data-wvp-act="save"]'); if (save && !up.busy) save.disabled = !up.pages.length;
  }
  async function addFiles(files) {
    const up = S.up; if (!up || up.busy || !files.length) return;
    setErr(''); setBusy(true);
    try {
      for (const file of files) {
        if (S.up !== up) return;
        if (up.pages.length >= MAX_PAGES) { setErr('A scan holds up to ' + MAX_PAGES + ' pages.'); break; }
        if (file.size > MAX_FILE) { setErr(file.name + ' is too large to read here.'); continue; }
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
    try { const next = await makePage(p.src, (p.rot + 1) % 4); try { URL.revokeObjectURL(p.url); } catch (e) { } if (S.up === up) up.pages[i] = next; }
    catch (e) { if (S.up === up) setErr(problem(e)); }
    if (S.up === up) { setStatus(''); setBusy(false); renderPages(); }
  }
  function dropPage(i) { const up = S.up; if (!up || up.busy || !up.pages[i]) return; try { URL.revokeObjectURL(up.pages[i].url); } catch (e) { } up.pages.splice(i, 1); renderPages(); }
  function zoomPage(i) { const up = S.up, z = upEl('wvpZoom'); if (!up || !z || !up.pages[i]) return; z.querySelector('img').src = up.pages[i].url; z.classList.add('show'); }
  async function saveScan() {
    const up = S.up; if (!up || up.busy) return;
    const ctx = up.ctx, t = today();
    const sAt = String((upEl('wvpSigned') || {}).value || '').trim();
    if (!validDate(sAt)) { setErr('Enter the date signed.'); return; }
    if (sAt > t) { setErr('The date signed cannot be in the future.'); return; }
    let by = (S.host.who ? S.host.who() : '') || (S.host.admin ? 'Advisor' : '');
    if (up.needName) { by = String((upEl('wvpBy') || {}).value || '').trim().replace(/\s+/g, ' '); if (!by) { setErr('Enter your name.'); return; } }
    if (!up.pages.length) { setErr('Add at least one page.'); return; }
    setErr(''); setBusy(true);
    const id = newId(); let stored = false;
    try {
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
      toast('Scan saved: ' + plural(n, 'page') + ', ' + mb(put.bytes));
    } catch (e) {
      if (stored) { try { await R().esign.scanRemove(id); } catch (e2) { } }   // the list never got it: take the pieces back out
      if (S.up === up) { setStatus(''); setErr(/wvp:|references/.test(String(e && e.message)) ? problem(e) : 'Could not save the scan. Check the connection and try again.'); setBusy(false); }
    }
  }
  /* A scan of a main form carries the date the paper was signed, and the tracker's Re-sign at 18 check goes by that date.
     Paper on the tracker with no date signed takes it from the scan; one that has a date keeps the later of the two (an
     older copy added for the record never ages the form). An old Cadet Records checkmark becomes a tracker entry, still
     Filed, now with its date signed. An entry that came from online signing is left as it is: the scan is one more copy. */
  async function trackerDate(ctx, sAt) {
    if (ctx.evOnly || !isTrackerKey(ctx.key)) return;
    const Wv = R().waivers, rec = (S.host.rec ? S.host.rec(ctx.name) : null) || {};
    await Wv.mutate(d => {
      const ce = d.cadets[ctx.name] || {}; const e = ce[ctx.key];
      if (e && (e.s === 'received' || e.s === 'filed')) {
        if (e.via === 'online') return false;
        if (e.sAt && e.sAt >= sAt) return false;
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
      Object.values((E.data || {}).events || {}).forEach(ev => Object.keys(ev.paper || {}).forEach(name => Object.keys(ev.paper[name] || {}).forEach(k => { if (ET[k] || !ev.paper[name][k]) return; if (!list(name, k, ev.key).length) n++; })));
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
        if (act === 'zoom') { zoomPage(i); return; }
        if (act === 'sgt') { b.disabled = true; try { await toggleSgt(); } finally { b.disabled = false; } return; }
        const ctx = ctxOf(b); if (!ctx) return;
        if (act === 'add') { openUpload(ctx); return; }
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
.wvt-cell .scan,.wve-cell .scan{display:block;font-size:11px;color:var(--gold-light);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}`;
    document.head.appendChild(s);
  }

  global.RPDWvPaper = {
    BUILD, init, load, list, count, canUpload, canOpen, totals, blockHtml, refreshBlocks, openUpload, closeUpload, fillAdmin, adminLineHtml, scansNeeded, dropEvent, state: S,
    pipeline: { renderImage, whiten, rotate, toJpeg, makePage, buildPdf, LONG_SIDE, JPEG_Q }   // exposed for the automated checks
  };
})(window);
