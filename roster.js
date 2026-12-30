/* roster.js  |  VERSION 47  |  updated 2026-12-29  |  Granted hours in the ride-along hours bank do not expire, and earned hours are used first (Tony, 12/29/26: "How about granted hours don't expire but they get used first", then, asked which should go first: "Yeah earned hours used first and granted don't expire"). bank.balance() now carries granted hours from one year into the next. On January 1 a cadet keeps the hours still available on December 31, up to the granted hours then counted in the bank, and nothing when the bank is at zero or under (30 available with 8 granted keeps 8; 5 available with 8 granted keeps 5). Earned hours still start over each January 1. In the figures for a year, granted is now the granted hours counted in that year's bank (the hours carried in plus the hours granted that year), and three figures are new: carried, grantedNew, and keeps (what would stay on the next January 1 as things stand). bank.balance() must be given all the hours entries and all the grants, as both pages already do. For a cadet with no granted hours from an earlier year every figure is the same as in VERSION 46, so no balance changes in 2026. Nothing that is saved changed, and no other function changed (pairs with admin.html Build v78 and ride-along.html Build v9). Prior VERSION 46 notes: How long a cadet may ride (Tony, 12/27/26, about a cadet with 60.51 hours available who was told 64.51: "I don't think it should automatically add 4 ... I think it should only add the 4 if someone needs to go negative to be able to afford a 12 hour ride along"). bank.balance().rideUpTo is now the hours available, or one full shift (bank.SHIFT, 12 hours) for a cadet who can request with fewer than that. Before, it was the hours available plus 4 for every cadet who could request. The bank still may go 4 hours under (bank.FLOOR), and now only when one full shift on fewer than 12 hours takes it there. Who can request, every balance, and everything that is saved are the same as in VERSION 45 (pairs with ride-along.html Build v7). Prior VERSION 45 notes: Ride-along certification for the request page (Tony, 12/27/26: "if they aren't ride along certified it should show the bank and then a note saying that can't submit as they are not ride along certified"). Whether a cadet is certified is the Ride-Along Certified box in Cadet Records, which the cadet passcode cannot read. So the names of the certified cadets on the active roster, and nothing else from the records, are published to roster/raCert under the shared roster key. records.get and records.save republish the list when it changed (after the read or the save, without holding it up, and never from records that could not be read), bank.certSync does it on request, bank.certGet reads it (null while there is none), and bank.isCertified(name, list) answers for one cadet. The list is never created empty: until one cadet is marked certified there is no list and the request page does not check certification. Nothing else changed: what records.get returns and what records.save writes are the same (pairs with ride-along.html Build v5 and admin.html Build v75). Prior VERSION 44 notes: The ride-along hours bank starts now instead of January 1 (Tony, 12/27/26, the evening VERSION 43 went live: "If we wanted to push this bank thing now, could we?", then "I want to enforce it to also work out kinks"). BANK_START is 2026-12-27, so the request page checks the bank from that day on. The bank still goes by the calendar year of the day it is asked for: through December 31, 2026 it counts the 2026 entries (everything logged that year, and every ride-along logged that year, also from before the rule existed, which Tony was told), and on January 1, 2027 it starts over at zero exactly as before. Only the date changed; no function changed (pairs with ride-along.html Build v4 and admin.html Build v74). Prior VERSION 43 notes: Ride-along hours bank (Tony, 12/27/26: "In 2027, the cadets will need to have hours from service hours or event hours for them to do ride alongs ... This bank of hours will hold for the entire year and clear out on the last day of the year"; then: ride-alongs do not earn but keep counting wherever they count now, weekly meetings and the Banquet do not earn, "the rest is possible", the bank drops by the ride-along hours a cadet logs after the ride, and "They can go negative 4 so that way they can complete a full 12 hour shift"). New RPDRoster.bank: START ('2027-01-01'), MIN (8), FLOOR (-4), active(todayIso), isRide(name) (the same rule as isRideAlongEvent in trackers.html), earns(name), and balance({ name, year, events, grants }), which gives earned, granted, banked, used, available, canRequest, short, and rideUpTo for one cadet in one calendar year. Advisor-granted hours live at roster/raBank under the shared roster key (bank.get, bank.mutate), so the request page can read them with the cadet passcode; the reason for each grant lives at roster/raBankNotes under the records key (bank.notesGet, bank.notesMutate), which the cadet passcode cannot open. Both nodes sit under roster/, so the Firebase rules need no change. Nothing that existed before is changed: no other function, node, or export is touched, and data written by VERSION 42 reads the same (admin.html Build v73, ride-along.html Build v3, trackers.html Build v28). Prior VERSION 42 notes: Waiver tracker: the Permission for Medical Treatment (med) is no longer one of the main forms (Tony, 12/15/26: "let's drop it, and we'll only keep those for individual events, and we'll name it as event medical consent"). The form is written for one activity, so a parent signs it for each event as the Event medical consent (wv.js Build v11), and the standing consent to emergency care is in the PSC Agreement. wvApplies returns false for a waiver listed in the new WV_RETIRED, so waivers.status gives state "na" for med for every cadet (as it already did at 18 or older) and waivers.summary counts every cadet on five waivers. Whatever was recorded for med stays in the data untouched and still reads back in status.base; nothing is rewritten and nothing is deleted. waivers.RETIRED is exported so /admin can list what cadets had on file before (admin.html Build v67). No other function changed (pairs with wv.js Build v11, wvpaper.js Build v6, admin.html Build v67, sgt.html Build v35). Prior VERSION 41 notes: Paper waivers with the date signed, and scanned copies (Tony, 12/14/26). (1) A tracker entry may carry sAt, the date the paper was signed (YYYY-MM-DD). waivers.status returns it as sAt, returns via (how the entry was made), and the Re-sign at 18 check goes by sAt when it is there; an entry without one reads exactly as before (the date received, then the filed date). waivers.validDate is exported. (2) New esign.scanIdxGet / scanIdxMutate (node roster/wvScanIdx, records key): the list of scanned paper copies per cadet and form, each with its date signed, plus the setting that lets sergeants upload. (3) New esign.scanPut / scanGet / scanRemove (node roster/wvScans/<id>): the scanned PDF itself, sealed to the reference RSA key like a signed record and stored in pieces; only the full advisor passcode opens one, and nothing reads that node except a click on a PDF button. The layout notes sit above the functions. No other function changed (pairs with wv.js Build v8, wvpaper.js Build v1, admin.html Build v61, sgt.html Build v29). Prior VERSION 40 notes: Waiver tracker: the Permission for Medical Treatment (med) is a parent's permission, so it applies to cadets under 18 only (Tony, 11/12/26). For a cadet 18 or older (birthdate on file, on or after the 18th birthday) waivers.status returns the new state "na" for med, and waivers.summary leaves an "na" waiver out of need, received, filed, and total, so an adult cadet is counted on 5 waivers and is complete at 5 filed. Whatever was recorded for med stays in the data untouched and still reads back in status.base; nothing is rewritten. A cadet with no birthdate on file is still treated as a minor, so all six apply. The other five waivers and the re-sign at 18 rule are unchanged. The pages show no cell for an "na" waiver (admin.html Build v54, sgt.html Build v27). wv.js needs no change: its paper-form list already keeps only missing or re-sign cells, so a new online code for an adult cadet no longer lists the medical form. Nothing else changed. Prior VERSION 39 notes: Cadet Records change history: records.save(obj, by) compares the contact fields of every cadet (phone, email, home address (new field, filled from the online forms through the /admin approve card), parent and second parent name, phone, email) with the copy this page last read or saved and appends { at, by, f, from, to } to that cadet's hist list (newest last, capped at 60; a change to the same field by the same person within two minutes updates the last entry instead of adding one, so slow typing in /admin is one entry). by defaults to the tier that unlocked the records (Advisor, Limited advisor, Sergeant); the online-signing approve card passes "Online: <signer>". records.HIST_FIELDS and records.histLabel(f) are exported for the card. Nothing else changed. Prior VERSION 38 notes: Event packets data layer (wv.js Build v4): esign.eventsGet / esign.eventsMutate keep roster/wvEvents under the records key, like wvCodes, so /sgt and /admin both read it: one entry per special event (its shared 8-character code, title, date, location, agency, forms, closing time, the cadets on it with the forms each still needs, paper marks). The public invite and the signatures reuse wvInvites/<id> and wvSigs/<id> through the existing esign functions. mutate re-reads the node before every write (same clobber protection as waivers). No existing function changed. Prior VERSION 37 notes: Cadet awards data layer: new RPDRoster.awards (get, mutate). Node roster/awards under the SHARED roster key, like attendance and events, so /admin (advisor) writes it and the Trackers cadet PDF (cadet passcode) can read it. Shape { v:1, buckets:{ <normalized event name>: bucket }, people:{ <cadet name>: { earned:[{key,on,year,lvl,note,by,at}], flags:{ drugTraining }, rows:[{on,pct}] } } }. The award list, buckets, and the status computation live in awards.js. mutate re-reads the node before every write (same clobber protection as waivers). No existing function changed. Prior VERSION 36 notes: esign.sigsRemove(id, token) and esign.sigsClear(id): delete one signer's subtree, or every signature under a code, so /admin can let someone start over. No other function changed. Prior VERSION 35 notes: Online waiver signing data layer: new RPDRoster.esign. codesGet/codesMutate keep roster/wvCodes (records key, so /sgt and /admin both read it): which 8-character code belongs to which cadet, when it expires, which online forms it covers, a history of replaced codes, and which parent contacts /admin has merged. inviteSet/inviteGet/inviteRemove move the public invite node roster/wvInvites/<id> (already encrypted under the code-derived key by wv.js; this file never sees the key). sigsGet reads the public roster/wvSigs/<id> subtree written by the /waivers page. open(env) unseals a signed record: the same RSA envelope and reference private key as the reference-check answers, so the full advisor passcode only. The code recipe, forms, status rules, and PDF filling live in wv.js, not here. No existing function changed. Prior VERSION 34 notes: Former cadets and the attendance join-date fix. (1) New RPDRoster.former module: an advisor-only ledger of cadets who have left (node roster/former, encrypted under the reference key, so the full advisor passcode only, like refVault and vetAdv). Shape { v:1, people:{ <name>: { status:'alumni'|'dismissed'|'reinstated', leftAt:YYYY-MM-DD, reason, at, snap:{rank,squad,joinDate,title,note}, history:[{action,on,reason,at}] } } }. /admin removes a Dismissed cadet from the shared roster and keeps them only here plus their untouched Cadet Records, waivers, hours, and notes; an Alumni cadet stays in the shared roster with status alumni and a leftDate. Reinstate puts the snapshot back on the roster. former.mutate re-reads the node before every write (same clobber protection as waivers). (2) attRollup: a meeting dated before the cadet's roster joinDate is left off that cadet's meetings list unless a status was recorded for it; present/excused/unexcused counts, rate, and streak are unchanged, only the "Not recorded" rows from before the cadet joined disappear (on /admin, /sgt, Trackers, and the cadet PDF, which all share this roll-up). No other function changed. Prior VERSION 33 notes: Online Presence Review (applicant vetting) data layer: RPDRoster.vet with get/mutate for the shared review node (roster/vet, records key: the cleared sergeant on /sgt and advisors on /admin both edit it) and advGet/advMutate for the advisor-only result (roster/vetAdv, reference key, full advisor passcode only). The form, link builder, guide, and PDF live in opr.js Build v1, loaded only by sgt.html and admin.html. No existing function changed. Prior VERSION 32 notes: FIX: VERSION 31 failed to start in the browser. The public RPDRoster object (built near the top of this file) read the waiver constants WV_ITEMS / WV_LIAB / WV_SOON_DAYS before the lines that declare them had run, which throws "Cannot access before initialization" and left RPDRoster undefined on every page. The four waiver constants now sit directly above the RPDRoster object. No logic changed. Prior v31 notes: Waiver tracker: new RPDRoster.waivers module. One encrypted node (roster/waivers, same records key, so the advisor, limited advisor, and sergeant tiers can open it and cadet tiers cannot) holds a per-cadet, per-waiver entry: Received (date + who accepted it, marked on /sgt) then Filed (marked on /admin). Existing Cadet Records checkmarks are read as Filed with no date and are never rewritten. waivers.status() also applies the turning-18 rule (re-sign each waiver once the cadet is 18; the liability release must be the adult version). waivers.mutate() re-reads the node before every write so two people marking at once do not overwrite each other. Nothing else changed. Prior v30 notes: Reference checks: new RPDRoster.references module for applicant reference questionnaires. The public /reference page encrypts each response in the reference's browser (RSA envelope, same idea as /guest) under a NEW reference key pair whose private half is wrapped ONLY under the full advisor passcode (roster/refKeyWrap), so the sergeant and limited-advisor tiers cannot open responses. Nodes: roster/refPub, refKeyWrap, refPrivWrap, refVault (advisor-only reference list), refInvites/{id} (one per emailed link, encrypted under a key derived from the link code), refAnswers/{id}, refDone/{id}. REF_SALT 'rpdcadets-reference-v1' and the derive recipe are duplicated in reference.html and must change together. No other module changed. Prior v29 notes: Task categories config: RPDRoster.taskconfig gains get/save (records key, node roster/taskConfig) holding {cats:[{id,label,color,retired}]} so the Tasks tab on /sgt can manage its own category list. Same isolation as tasks: reads and writes only roster/taskConfig. Prior v28 notes: Tasks board: RPDRoster.tasks gains get/save (records key, node roster/tasks), a flat array of {id, text, cat, cadet, assignee, due, priority, by, at, done, doneBy, doneAt} backing the new Tasks tab on /sgt. This module reads and writes ONLY roster/tasks; it never touches roster, records, requests, notes, or any other node. Prior v27 notes: Requests board: RPDRoster.requests gains get/save (records key, node roster/requests), a flat array of {id, name, text, at, done, doneAt} backing the new Requests tab on /sgt: sergeants post wants, changes, and policy proposals for the post; the advisor checks items off as they are completed and checked items sink below the open list. Prior v26 notes: Ride-Along Trackers inbox (submit cadet-tier via RSA envelope to roster/raInbox, merge records-tier into the log tagged via:'trackers', duplicate ledger at roster/raIndex, RA_SALT 'rpdcadets-ridealongs-v1' lives only in this file). Prior v25: RPDRoster.observers module for the public /guest interest form. */
/* ═══════════════════════════════════════════════════════════════════════
   RPD CADETS — SHARED ROSTER ENGINE
   One encrypted roster in Firebase, read by members, trackers, and
   quartermaster. Edited from one place (the Members page).

   HOW THE ENCRYPTION WORKS (envelope encryption):
     • A single random "roster key" encrypts the actual roster data.
     • That roster key is itself stored twice, wrapped once under the
       cadet passcode and once under the quartermaster password.
     • Members/trackers unlock with the cadet passcode; quartermaster
       unlocks with its own password. Both reach the same roster.
     • Editing only needs the cadet passcode: it re-encrypts the data
       with the roster key it already unwrapped. The quartermaster's
       wrapped key is untouched and keeps working. So adding a cadet is
       a one-passcode edit, but two passwords can still read.

   Firebase layout (all values are ciphertext):
     roster/data        → roster JSON, encrypted with the roster key
     roster/wrap/cadet  → roster key, wrapped under the cadet passcode
     roster/wrap/qm     → roster key, wrapped under the quartermaster pw
   ═══════════════════════════════════════════════════════════════════════ */

(function (global) {
  'use strict';

  // ── Firebase config (same project as the quartermaster page) ──
  const firebaseConfig = {
    apiKey:            "AIzaSyDV0vuyGg7gpPXJd2jRqZtUTeKiP3yPxhU",
    authDomain:        "rpdcadets-quartermaster.firebaseapp.com",
    databaseURL:       "https://rpdcadets-quartermaster-default-rtdb.firebaseio.com",
    projectId:         "rpdcadets-quartermaster",
    storageBucket:     "rpdcadets-quartermaster.firebasestorage.app",
    messagingSenderId: "832497600166",
    appId:             "1:832497600166:web:67895b333e07b8806c1667"
  };

  const ITERATIONS = 150000;
  const ROOT = 'roster';

  // ── Seed roster (used ONCE, only if Firebase has no roster yet) ──
  // rank: 'Captain' | 'Lt.' | 'Sgt.' | 'Cadet' | 'Probationary'
  // squad: 'leadership' | 1 | 2 | 3 | 4   (4 = Admin)
  // open: true marks an unfilled position (no person yet)
  const SEED = [
    { name: 'Captain', rank: 'Captain', squad: 'leadership', open: true },
    { name: 'Daniel Hemmi', rank: 'Lt.', squad: 'leadership', title: 'Lieutenant / XO' },

    { name: 'Jonathan Nidam', rank: 'Sgt.', squad: 1 },
    { name: 'Mariah Diaz', rank: 'Cadet', squad: 1 },
    { name: 'Khaled Khmaish', rank: 'Cadet', squad: 1 },
    { name: 'Scout StJohn', rank: 'Cadet', squad: 1 },
    { name: 'Luke Veldhuizen', rank: 'Cadet', squad: 1 },

    { name: 'Rhiannon Harris', rank: 'Sgt.', squad: 2 },
    { name: 'Taha Safi', rank: 'Cadet', squad: 2 },
    { name: 'Sebastion Ross', rank: 'Cadet', squad: 2 },
    { name: 'Eric Velazquez', rank: 'Cadet', squad: 2 },
    { name: 'Naveah Lee Spell', rank: 'Cadet', squad: 2 },

    { name: 'Dimas Fredrik', rank: 'Sgt.', squad: 3 },
    { name: 'Hunter Huffman', rank: 'Cadet', squad: 3 },
    { name: 'Atzyri Orozco', rank: 'Cadet', squad: 3 },
    { name: 'Knox Giles', rank: 'Cadet', squad: 3 },
    { name: 'Addison Wilham', rank: 'Probationary', squad: 3 },

    { name: 'Armando Rizvanovic', rank: 'Sgt.', squad: 4, title: 'Admin Sergeant' },

    // Alumni (status:'alumni' — shown only on the Members page, excluded from ops)
    { name: 'Kara Dupre', rank: 'Cadet', squad: 1, status: 'alumni' },
    { name: 'Evan Bowns', rank: 'Cadet', squad: 4, status: 'alumni' },
    { name: 'William Knowlton', rank: 'Cadet', squad: 'leadership', status: 'alumni', note: '– 2026' },
    { name: 'Matthew Zeigler', rank: 'Captain', squad: 'leadership', status: 'alumni', title: 'Cpt.', note: 'Sep 2022 – May 2025' },
    { name: 'Sarah Antosh', rank: 'Cadet', squad: 'leadership', status: 'alumni', note: 'Jul 2024 – Jan 2026' },
    { name: 'Shoham Ghose', rank: 'Cadet', squad: 'leadership', status: 'alumni', note: 'May 2023 – Dec 2024' }
  ];

  // ── Squad display metadata ──
  const SQUAD_META = {
    leadership: { label: 'Unit Leadership', color: 'gold',  badge: 'ADM' },
    1: { label: 'Squad 1', color: 'red',    badge: '1' },
    2: { label: 'Squad 2', color: 'yellow', badge: '2' },
    3: { label: 'Squad 3', color: 'blue',   badge: '3' },
    4: { label: 'Squad 4 (Admin)', color: 'green', badge: '4' }
  };

  // ── crypto helpers ──
  const enc = new TextEncoder();
  const dec = new TextDecoder();

  function b64ToArr(b64) { const bin = atob(b64); const a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return a; }
  function arrToB64(arr) { let s = ''; const a = new Uint8Array(arr); for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s); }

  // password-based (PBKDF2) — used to WRAP the roster key
  async function deriveKey(password, salt, usages) {
    const km = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' },
      km, { name: 'AES-GCM', length: 256 }, false, usages);
  }
  async function pwEncrypt(plaintext, password) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveKey(password, salt, ['encrypt']);
    const full = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(plaintext)));
    const tag = full.slice(full.length - 16), ct = full.slice(0, full.length - 16);
    const header = new Uint8Array(44); header.set(salt, 0); header.set(iv, 16); header.set(tag, 28);
    return arrToB64(header) + '.' + arrToB64(ct);
  }
  async function pwDecrypt(blob, password) {
    try {
      const [h, c] = blob.split('.');
      const header = b64ToArr(h);
      const salt = header.slice(0, 16), iv = header.slice(16, 28), tag = header.slice(28, 44);
      const ct = b64ToArr(c);
      const combined = new Uint8Array(ct.length + 16); combined.set(ct); combined.set(tag, ct.length);
      const key = await deriveKey(password, salt, ['decrypt']);
      return dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, combined));
    } catch (e) { return null; }
  }

  // raw-key (AES-GCM) — used to encrypt the actual roster DATA with the roster key
  async function keyEncrypt(plaintext, rawKeyBytes) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await crypto.subtle.importKey('raw', rawKeyBytes, { name: 'AES-GCM' }, false, ['encrypt']);
    const full = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(plaintext)));
    return arrToB64(iv) + '.' + arrToB64(full);
  }
  async function keyDecrypt(blob, rawKeyBytes) {
    const [ivB64, dataB64] = blob.split('.');
    const iv = b64ToArr(ivB64), data = b64ToArr(dataB64);
    const key = await crypto.subtle.importKey('raw', rawKeyBytes, { name: 'AES-GCM' }, false, ['decrypt']);
    return dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data));
  }

  // ── state ──
  let db = null, ref = null;
  let rosterKey = null;           // Uint8Array, the unwrapped roster key
  let cache = null;               // last decrypted array
  let role = null;                // 'cadet' | 'qm'
  const subscribers = [];

  function ensureFirebase() {
    if (db) return;
    if (typeof firebase === 'undefined') throw new Error('Firebase SDK not loaded');
    if (!firebase.apps || !firebase.apps.length) firebase.initializeApp(firebaseConfig);
    db = firebase.database();
    ref = db.ref(ROOT);
  }

  async function once(path) { const s = await db.ref(ROOT + '/' + path).once('value'); return s.exists() ? s.val() : null; }

  /* ──────────────────────────────────────────────────────────────
     connect({ passcode, role })  →  { ok, needsSetup }
     role: 'cadet' (members/trackers) or 'qm' (quartermaster)
     Returns needsSetup:true if no roster exists yet in Firebase.
     ────────────────────────────────────────────────────────────── */
  function wrapRoleName(role){ return (role === 'qm' || role === 'advisor' || role === 'ltd' || role === 'sgt') ? role : 'cadet'; }
  async function connect(opts) {
    ensureFirebase();
    role = opts.role;
    const wrapPath = 'wrap/' + wrapRoleName(role);
    const wrapped = await once(wrapPath);
    if (!wrapped) {
      // Either brand-new (no roster at all) or this role hasn't been linked.
      const dataExists = await once('data');
      return { ok: false, needsSetup: !dataExists, needsLink: !!dataExists };
    }
    const keyB64 = await pwDecrypt(wrapped, opts.passcode);
    if (!keyB64) return { ok: false, badPasscode: true };
    rosterKey = b64ToArr(keyB64);
    await refresh();
    try { await loadCatalog(); } catch (e) { catalogCache = []; }
    startListener();
    startCatalogListener();
    return { ok: true };
  }

  async function refresh() {
    const blob = await once('data');
    if (!blob) { cache = []; return cache; }
    const txt = await keyDecrypt(blob, rosterKey);
    cache = JSON.parse(txt);
    return cache;
  }

  function startListener() {
    db.ref(ROOT + '/data').on('value', async (snap) => {
      const blob = snap.val();
      if (!blob || !rosterKey) return;
      try {
        const txt = await keyDecrypt(blob, rosterKey);
        cache = JSON.parse(txt);
        subscribers.forEach(cb => { try { cb(cache); } catch (e) {} });
      } catch (e) {}
    });
  }

  /* first-time setup: generates the roster key, wraps it under BOTH
     passwords, and writes the seed. Needs both passwords once. */
  async function setup(cadetPass, qmPass, initial) {
    ensureFirebase();
    rosterKey = crypto.getRandomValues(new Uint8Array(32));
    const keyB64 = arrToB64(rosterKey);
    const data = await keyEncrypt(JSON.stringify(initial || SEED), rosterKey);
    const wrapCadet = await pwEncrypt(keyB64, cadetPass);
    const wrapQm = await pwEncrypt(keyB64, qmPass);
    await ref.set({ data, wrap: { cadet: wrapCadet, qm: wrapQm } });
    cache = (initial || SEED).slice();
    catalogCache = [];
    role = 'cadet';
    startListener();
    startCatalogListener();
    return cache;
  }

  /* link an additional role to an existing roster (e.g. first qm read,
     or granting an advisor passcode). Needs the role being linked to
     supply its password, plus a working session that holds rosterKey. */
  async function linkRole(targetRole, targetPass) {
    if (!rosterKey) throw new Error('not unlocked');
    const keyB64 = arrToB64(rosterKey);
    const wrapped = await pwEncrypt(keyB64, targetPass);
    await db.ref(ROOT + '/wrap/' + wrapRoleName(targetRole)).set(wrapped);
  }

  async function save(arr) {
    if (!rosterKey) throw new Error('not unlocked');
    cache = arr;
    const blob = await keyEncrypt(JSON.stringify(arr), rosterKey);
    await db.ref(ROOT + '/data').set(blob);
  }

  function subscribe(cb) { subscribers.push(cb); if (cache) cb(cache); }
  function get() { return cache ? cache.slice() : []; }

  /* ── Quartermaster item catalog ──
     Item definitions + on-hand counts + per-size stock breakdown.
     Stored at roster/catalog, encrypted with the same shared roster key,
     so it's editable from /admin (cadet passcode) and readable by the
     quartermaster page (qm password). No extra Firebase rules needed —
     it lives under the roster node which is already permitted. */
  let catalogCache = null;
  const catalogSubs = [];

  async function loadCatalog() {
    const blob = await once('catalog');
    if (!blob) { catalogCache = []; return catalogCache; }
    const txt = await keyDecrypt(blob, rosterKey);
    catalogCache = JSON.parse(txt);
    return catalogCache;
  }
  function startCatalogListener() {
    db.ref(ROOT + '/catalog').on('value', async (snap) => {
      const blob = snap.val();
      if (!blob || !rosterKey) return;
      try {
        const txt = await keyDecrypt(blob, rosterKey);
        catalogCache = JSON.parse(txt);
        catalogSubs.forEach(cb => { try { cb(catalogCache); } catch (e) {} });
      } catch (e) {}
    });
  }
  async function saveCatalog(arr) {
    if (!rosterKey) throw new Error('not unlocked');
    catalogCache = arr;
    const blob = await keyEncrypt(JSON.stringify(arr), rosterKey);
    await db.ref(ROOT + '/catalog').set(blob);
  }
  function subscribeCatalog(cb) { catalogSubs.push(cb); if (catalogCache) cb(catalogCache); }
  function getCatalog() { return catalogCache ? catalogCache.slice() : []; }

  // ── display helpers ──
  const RANK_ORDER = { 'Captain': 0, 'Lt.': 1, 'Sgt.': 2, 'Act. Sgt.': 3, 'Cadet': 4, 'Probationary': 5 };
  function rankRank(r) { return r in RANK_ORDER ? RANK_ORDER[r] : 6; }
  // roster sorted by rank (Captain → Lt. → Sgt. → Cadet → Probationary),
  // stable within a rank so newer entries stay at the bottom of their rank.
  function getSorted() {
    return get().map((e, i) => ({ e, i }))
      .sort((a, b) => rankRank(a.e.rank) - rankRank(b.e.rank) || a.i - b.i)
      .map(x => x.e);
  }
  function initials(name) {
    const parts = String(name).trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  function displayName(entry) {
    if (entry.open) return entry.name;
    const pfx = { 'Captain': 'Capt.', 'Lt.': 'Lt.', 'Sgt.': 'Sgt.', 'Act. Sgt.': 'Act. Sgt.' }[entry.rank];
    return pfx ? pfx + ' ' + entry.name : entry.name;
  }
  function flatNames() {
    // every active person, rank-ordered, leadership prefixed (for attendance/dropdown)
    return getSorted().filter(e => !e.open && e.status !== 'alumni').map(displayName);
  }
  const ROLE_LABEL = { 'Captain': 'Captain', 'Lt.': 'Lieutenant', 'Sgt.': 'Sergeant', 'Act. Sgt.': 'Acting Sergeant', 'Cadet': 'Cadet', 'Probationary': 'Probationary' };
  function defaultRoleLabel(rank) { return ROLE_LABEL[rank] || 'Cadet'; }
  function getAlumni() { return get().filter(e => e && e.status === 'alumni'); }
  function activeSorted() { return getSorted().filter(e => !e.open && e.status !== 'alumni'); }
  function bySquad() {
    const order = ['leadership', 1, 2, 3, 4];
    const groups = {};
    order.forEach(s => groups[s] = []);
    get().forEach(e => {
      if (e.status === 'alumni') return;            // alumni live in their own section
      const s = e.squad in groups ? e.squad : 'leadership';
      groups[s].push(e);
    });
    // keep each squad rank-ordered, stable
    order.forEach(s => groups[s] = groups[s]
      .map((e, i) => ({ e, i }))
      .sort((a, b) => rankRank(a.e.rank) - rankRank(b.e.rank) || a.i - b.i)
      .map(x => x.e));
    return order.map(s => ({ squad: s, meta: SQUAD_META[s], members: groups[s] })).filter(g => g.members.length);
  }
  function squadLead(members) {
    // a real Sgt. always holds "Led by"; an Act. Sgt. leads only when no Sgt. exists
    const sgt = members.find(m => m.rank === 'Sgt.');
    if (sgt) return sgt.name;
    const act = members.find(m => m.rank === 'Act. Sgt.');
    return act ? act.name : null;
  }
  function byRankSections() {
    const list = getSorted().filter(e => !e.open && e.status !== 'alumni');
    const sec = (title, pred) => ({ section: title, members: list.filter(pred).map(displayName) });
    const groups = [
      sec('Captain', e => e.rank === 'Captain'),
      sec('Lieutenant', e => e.rank === 'Lt.'),
      sec('Sergeants', e => e.rank === 'Sgt.'),
      sec('Acting Sergeants', e => e.rank === 'Act. Sgt.'),
      sec('Cadets', e => e.rank === 'Cadet'),
      sec('Probationary', e => e.rank === 'Probationary')
    ];
    return groups.filter(g => g.members.length);
  }

  // Waiver tracker constants. They MUST be declared before the RPDRoster object below,
  // because that object reads them the moment this file loads (v32 fix).
  const WV_ITEMS = [
    ['psc', 'Public Safety Cadets Agreement and Legal Waiver', 'PSC Agreement'],
    ['ptc', 'Police Training Center Waiver', 'Training Center'],
    ['photo', 'Photo Release', 'Photo Release'],
    ['sim', 'Simunitions Waiver', 'Simunitions'],
    ['med', 'Permission for Medical Treatment', 'Medical'],
    ['liability', 'Release of Liability', 'Liability']
  ];
  const WV_LIAB = [
    ['married', 'Release of Liability (Minors with Married Parents or Single Guardian)', 'Minor: married parents or single guardian'],
    ['divorced', 'Release of Liability (Minors with Divorced Parents)', 'Minor: divorced parents'],
    ['adult', 'Release of Liability (Adults, Cadets 18+)', 'Adult (18+)']
  ];
  const WV_LEGACY_CUTOFF = '2026-10-07';   // old checkmarks all predate the tracker
  const WV_SOON_DAYS = 60;                 // "turns 18 soon" heads-up window
  const WV_MINOR_ONLY = ['med'];           // v40: waivers that apply to cadets under 18 only (a parent's permission); see wvApplies
  const WV_RETIRED = ['med'];              // v42: waivers that are no longer part of the main set, for any cadet (see wvApplies); what was recorded stays in the data
  // v39: Cadet Records change-history fields. Declared up here, above the RPDRoster object that exports them (see the v32 note).
  const REC_HIST_FIELDS = ['phone', 'email', 'address', 'parentName', 'parentPhone', 'parentEmail', 'parent2Name', 'parent2Phone', 'parent2Email'];
  const REC_HIST_LABELS = { phone: 'Cadet phone', email: 'Cadet email', address: 'Home address', parentName: 'Parent / guardian name', parentPhone: 'Parent phone', parentEmail: 'Parent email', parent2Name: 'Second parent name', parent2Phone: 'Second parent phone', parent2Email: 'Second parent email' };
  function recHistLabel(f) { return REC_HIST_LABELS[f] || f; }

  // v43: ride-along hours bank. Declared up here, above the RPDRoster object that exports them (see the v32 note).
  const BANK_START = '2026-12-27';   // the bank applies to requests made on or after this day (v44: was 2027-01-01; Tony, 12/27/26: "I want to enforce it to also work out kinks")
  const BANK_MIN = 8;                // hours that must be available to request a ride-along
  const BANK_FLOOR = -4;             // how far under the bank may go, so a 12 hour shift fits on 8 banked hours
  const BANK_SHIFT = BANK_MIN - BANK_FLOOR;   // v46: 12, one full ride-along shift. With BANK_MIN available, one shift takes the bank to BANK_FLOOR

  global.RPDRoster = {
    connect, setup, linkRole, save, refresh, subscribe, get, getSorted, activeSorted,
    loadCatalog, saveCatalog, subscribeCatalog, getCatalog,
    getAlumni, defaultRoleLabel, rankRank, SQUAD_META, SEED,
    initials, displayName, flatNames, bySquad, squadLead, byRankSections,
    // ── Cadet Records & Ride-Along Log: separate key, advisor passcode ──
    records: {
      connect: recordsConnect, setup: recordsSetup, get: recordsGet, save: recordsSave, isUnlocked: () => !!recordsKey,
      HIST_FIELDS: REC_HIST_FIELDS, histLabel: recHistLabel, tier: () => recordsTier   // v39: change history
    },
    ridealongs: {
      get: ridealongsGet, save: ridealongsSave,
      // Trackers inbox (v26): submit is cadet-tier; merge is records-tier.
      // indexAdd/indexRemove maintain the duplicate ledger on add/edit/delete.
      submit: raInboxSubmit, merge: raInboxMerge,
      hashExists: raHashExists, indexAdd: raIndexAdd, indexRemove: raIndexRemove
    },
    sgtnotes: {
      get: sgtnotesGet, save: sgtnotesSave
    },
    cadetnotes: {
      get: cadetnotesGet, save: cadetnotesSave
    },
    // ── Waiver tracker (v31): Received on /sgt, Filed on /admin ──
    waivers: {
      get: waiversGet, save: waiversSave, mutate: waiversMutate,
      ITEMS: WV_ITEMS, LIAB: WV_LIAB, SOON_DAYS: WV_SOON_DAYS, RETIRED: WV_RETIRED,   // v42: RETIRED, the waivers that are no longer main forms
      status: wvStatus, summary: wvSummary, age: wvAge, b18: wvB18, today: wvToday, validDate: wvValidDate   // v41: validDate
    },
    requests: {
      get: requestsGet, save: requestsSave
    },
    tasks: {
      get: tasksGet, save: tasksSave
    },
    taskconfig: {
      get: taskconfigGet, save: taskconfigSave
    },
    pending: {
      get: pendingGet, save: pendingSave
    },
    access: {
      setLimited: accessSetLimited, clearLimited: accessClearLimited, hasLimited: accessHasLimited,
      setSgt: accessSetSgt, clearSgt: accessClearSgt, hasSgt: accessHasSgt
    },
    officers: {
      get: officersGet, save: officersSave
    },
    attendance: {
      get: attendanceGet, saveSession: attendanceSaveSession, saveAll: attendanceSaveAll, rollup: attRollup
    },
    // ── Uniform Standards: shared roster key, node roster/uniforms ──
    // Read by the Uniforms page (cadet passcode), written from /admin
    // (advisor passcode). Same model as the officers list.
    uniforms: {
      get: uniformsGet, save: uniformsSave
    },
    // ── Training Hub: shared roster key, node roster/training ──
    // Read by the Training page (cadet passcode), written from /admin
    // (advisor passcode). Same model as the uniforms node.
    training: {
      get: trainingGet, save: trainingSave
    },
    // Donation Tracking: separate advisor records key, node roster/donations
    donations: {
      get: donationsGet, save: donationsSave
    },
    // Event / Activity hours: shared roster key, node roster/events. The Trackers
    // page appends a record per submission (cadet passcode); /admin reads them all
    // (advisor passcode) for the Attendance & Hours roll-up. Same model as attendance.
    events: {
      get: eventsGet, add: eventsAdd, save: eventsSave
    },
    // Curated Event/Activity names (roster/eventNames), shared roster key. Managed
    // from /admin (advisor), read by the Trackers Event form (cadet) for the picker.
    eventNames: {
      get: eventNamesGet, save: eventNamesSave
    },
    // Guest Observers (public /guest form): records key required for everything
    // except hash(). ensureKeys() is a no-op after first run. See the module
    // comment above obsHash for the full encryption model and the guest.html
    // salt coupling.
    observers: {
      ensureKeys: obsEnsureKeys, get: observersGet, save: observersSave,
      remove: observersRemove, hash: obsHash
    },
    // Applicant reference checks (v30). Everything except doneMap() needs
    // unlock() with the FULL advisor passcode; the sergeant and limited tiers
    // can only see which reference ids have been completed (doneMap).
    references: {
      unlock: refUnlock, isUnlocked: () => !!refKey, rewrap: refRewrap,
      vaultGet: refVaultGet, vaultSave: refVaultSave,
      inviteCreate: refInviteCreate, inviteRemove: refInviteRemove, link: refLink,
      doneMap: refDoneMap, answersGet: refAnswersGet, answersRemove: refAnswersRemove
    },
    // Online Presence Review (v33). get/mutate: records key (sergeant tier and
    // advisors). advGet/advMutate: reference key (full advisor passcode only),
    // for the advisor's result. See the module comment above vetGet.
    vet: {
      get: vetGet, mutate: vetMutate, advGet: vetAdvGet, advMutate: vetAdvMutate,
      advIsUnlocked: () => !!refKey
    },
    // Former cadets (v34). Advisor-only ledger of who left, when, and why:
    // reference key (full advisor passcode), node roster/former. Unlock it
    // with references.unlock(passcode) first. See the module comment above
    // formerGet.
    former: {
      get: formerGet, mutate: formerMutate, isUnlocked: () => !!refKey
    },
    // Online waiver signing (v35): data layer only; wv.js holds the code recipe,
    // forms, status rules, and PDF filling. codesGet/codesMutate: records key.
    // open(env): reference key (full advisor passcode), like reference answers.
    esign: {
      codesGet: esignCodesGet, codesMutate: esignCodesMutate,
      inviteSet: esignInviteSet, inviteGet: esignInviteGet, inviteRemove: esignInviteRemove,
      sigsGet: esignSigsGet, sigsRemove: esignSigsRemove, sigsClear: esignSigsClear, open: esignOpen,
      eventsGet: esignEventsGet, eventsMutate: esignEventsMutate,   // v38: event packets (roster/wvEvents, records key)
      scanIdxGet: esignScanIdxGet, scanIdxMutate: esignScanIdxMutate, scanPut: esignScanPut, scanGet: esignScanGet, scanRemove: esignScanRemove   // v41: scanned paper copies (roster/wvScanIdx, roster/wvScans)
    },
    // Cadet awards (v37): shared roster key, node roster/awards. /admin writes the
    // event buckets and each cadet's award ledger; the Trackers cadet PDF reads
    // them. The award rules live in awards.js (RPDAwards).
    awards: {
      get: awardsGet, mutate: awardsMutate
    },
    // Ride-along hours bank (v43). The rules and the math live here, so the request page and /admin always agree.
    // get/mutate: advisor-granted hours, shared roster key (the request page reads them with the cadet passcode).
    // notesGet/notesMutate: the reason for each grant, records key (advisor tiers only). See the module comment
    // above bankActive.
    bank: {
      START: BANK_START, MIN: BANK_MIN, FLOOR: BANK_FLOOR, SHIFT: BANK_SHIFT,
      active: bankActive, isRide: bankIsRide, earns: bankEarns, balance: bankBalance,
      get: bankGet, mutate: bankMutate, notesGet: bankNotesGet, notesMutate: bankNotesMutate,
      certGet: bankCertGet, certSync: bankCertSync, isCertified: bankIsCertified   // v45: ride-along certification, see bankCertSync
    }
  };

  /* ══════════════════════════════════════════════════════════════
     CADET RECORDS  —  operational cadet details (safe tier).
     Its own random key, wrapped under the ADVISOR passcode, so the
     same passcode that opens /admin also opens records — but the
     cadet/qm passcodes cannot (they never get this key). Stored in
     the roster node (roster/records, roster/recordsWrap) so no extra
     Firebase rule is required.
     ══════════════════════════════════════════════════════════════ */
  let recordsKey = null;
  let recordsTier = 'Advisor';   // v39: which passcode unlocked the records; the default name on history entries
  let recordsLast = null;       // v39: the records object as this page last read or saved it (deep copy), the baseline for history
  async function recordsConnect(passphrase) {
    ensureFirebase();
    const wrap = await once('recordsWrap');
    let keyB64 = wrap ? await pwDecrypt(wrap, passphrase) : null; let tier = 'Advisor';
    if (!keyB64) {
      const ltdWrap = await once('recordsWrapLtd');   // limited advisor passcode
      if (ltdWrap) keyB64 = await pwDecrypt(ltdWrap, passphrase); if (keyB64) tier = 'Limited advisor';
    }
    if (!keyB64) {
      const sgtWrap = await once('recordsWrapSgt');   // sergeant read passcode
      if (sgtWrap) keyB64 = await pwDecrypt(sgtWrap, passphrase); if (keyB64) tier = 'Sergeant';
    }
    if (keyB64) { recordsKey = b64ToArr(keyB64); recordsTier = tier; return { ok: true }; }
    if (!wrap) {
      const dataExists = await once('records');
      return { ok: false, needsSetup: !dataExists, needsLink: !!dataExists };
    }
    return { ok: false, badPass: true };
  }
  // Grant/revoke a limited advisor passcode: wraps the SAME records key under it
  // (node recordsWrapLtd). Pair with linkRole('ltd', pass) so the limited passcode
  // can also read the roster (cadet names) for the Records/Ride-Along pickers.
  async function recordsGrantLtd(pass) {
    if (!recordsKey) throw new Error('records locked');
    const wrap = await pwEncrypt(arrToB64(recordsKey), pass);
    await db.ref(ROOT + '/recordsWrapLtd').set(wrap);
  }
  async function recordsRevokeLtd() { await db.ref(ROOT + '/recordsWrapLtd').remove(); }
  // Sergeant read tier: wraps the SAME records key under the sergeant passcode
  // (node recordsWrapSgt). Pair with linkRole('sgt', pass) so the /sgt page can
  // also read the roster, attendance, and events with the one passcode.
  async function recordsGrantSgt(pass) {
    if (!recordsKey) throw new Error('records locked');
    const wrap = await pwEncrypt(arrToB64(recordsKey), pass);
    await db.ref(ROOT + '/recordsWrapSgt').set(wrap);
  }
  async function recordsRevokeSgt() { await db.ref(ROOT + '/recordsWrapSgt').remove(); }
  async function recordsSetup(passphrase) {
    ensureFirebase();
    recordsKey = crypto.getRandomValues(new Uint8Array(32)); recordsTier = 'Advisor'; recordsLast = {};
    const keyB64 = arrToB64(recordsKey);
    const wrap = await pwEncrypt(keyB64, passphrase);
    const data = await keyEncrypt(JSON.stringify({}), recordsKey);
    await db.ref(ROOT + '/recordsWrap').set(wrap);
    await db.ref(ROOT + '/records').set(data);
    return { ok: true };
  }
  async function recordsGet() {
    if (!recordsKey) return null;
    const blob = await once('records');
    if (!blob) { recordsLast = {}; return {}; }
    let obj, read = false; try { obj = JSON.parse(await keyDecrypt(blob, recordsKey)); read = true; } catch (e) { obj = {}; }
    try { recordsLast = JSON.parse(JSON.stringify(obj)); } catch (e) { recordsLast = null; }
    if (read) bankCertSync(obj).catch(() => {});   // v45: keeps the certified list current. Not awaited, cannot fail this read, and never runs on records that did not decrypt
    return obj;
  }
  /* v39: change history on the contact fields. Each cadet's record carries hist: [ { at, by, f, from, to } ] (oldest first,
     at most 60). Written here on every save, so edits in /admin, approved sergeant proposals, and the online-signing approve
     card all leave the same trail. The baseline is the copy this page last read or saved. */
  function recHistApply(obj, by) {
    if (!obj || typeof obj !== 'object' || !recordsLast) return;
    const norm = v => (v == null ? '' : String(v)).trim();
    const who = by || recordsTier || 'Advisor'; const now = Date.now();
    Object.keys(obj).forEach(name => {
      const rec = obj[name]; if (!rec || typeof rec !== 'object') return;
      const prev = recordsLast[name] || {};
      REC_HIST_FIELDS.forEach(f => {
        const from = norm(prev[f]), to = norm(rec[f]); if (from === to) return;
        if (!Array.isArray(rec.hist)) rec.hist = [];
        const last = rec.hist[rec.hist.length - 1];
        if (last && last.f === f && last.by === who && now - (last.at || 0) < 120000) { last.to = to; last.at = now; if (norm(last.from) === to) rec.hist.pop(); }   // one entry while someone is still typing
        else rec.hist.push({ at: now, by: who, f, from, to });
        if (rec.hist.length > 60) rec.hist.splice(0, rec.hist.length - 60);
      });
    });
  }
  async function recordsSave(obj, by) {
    if (!recordsKey) throw new Error('records locked');
    recHistApply(obj, by);   // v39
    const data = await keyEncrypt(JSON.stringify(obj), recordsKey);
    await db.ref(ROOT + '/records').set(data);
    try { recordsLast = JSON.parse(JSON.stringify(obj)); } catch (e) { }
    bankCertSync(obj).catch(() => {});   // v45: after the save has gone through; not awaited, and it cannot fail the save
  }
  // Ride-Along Log — same advisor key as records, separate node (roster/ridealongs)
  async function ridealongsGet() {
    if (!recordsKey) return null;
    const blob = await once('ridealongs');
    if (!blob) return [];
    try { return JSON.parse(await keyDecrypt(blob, recordsKey)); } catch (e) { return []; }
  }
  async function ridealongsSave(arr) {
    if (!recordsKey) throw new Error('records locked');
    const data = await keyEncrypt(JSON.stringify(arr), recordsKey);
    await db.ref(ROOT + '/ridealongs').set(data);
  }
  /* ── Ride-Along Trackers inbox (v26) ──
     Cadets on the Trackers Event form can log a ride-along without holding the
     records key: the entry is RSA-envelope encrypted in the cadet's browser
     using the OBSERVERS public key (roster/observersPub; private key wrapped
     under the records key), written to roster/raInbox/{id}, and a duplicate
     hash is claimed at roster/raIndex/{hex} (SHA-256 of
     RA_SALT|cadet(rank-stripped,lowercased)|officer(lowercased)|date). The next
     time /admin or /sgt opens a ride-along view, merge() decrypts the inbox,
     appends new entries to roster/ridealongs (tagged via:'trackers'), silently
     drops any that already exist (same cadet+officer+date), and clears the
     inbox. Unlike OBS_SALT there is NO cross-file duplication: Trackers loads
     roster.js, so the salt and recipe live only here. The consoles MUST
     maintain roster/raIndex on add/edit/delete (indexAdd/indexRemove) so that
     deleting an entry frees the cadet to resubmit it. Reuses the observers
     RSA keypair; if those keys ever rotate, in-flight inbox entries encrypted
     under the old key become unreadable and are dropped at the next merge. */
  const RA_SALT = 'rpdcadets-ridealongs-v1';
  function raNormKey(cadet, officer, date) {
    return attStripRank(cadet).trim().toLowerCase() + '|' + String(officer == null ? '' : officer).trim().toLowerCase() + '|' + String(date == null ? '' : date).trim();
  }
  async function raHash(cadet, officer, date) {
    const d = await crypto.subtle.digest('SHA-256', enc.encode(RA_SALT + '|' + raNormKey(cadet, officer, date)));
    return Array.from(new Uint8Array(d)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  async function raHashExists(cadet, officer, date) {
    ensureFirebase();
    return !!(await once('raIndex/' + await raHash(cadet, officer, date)));
  }
  async function raIndexAdd(cadet, officer, date) {
    ensureFirebase();
    await db.ref(ROOT + '/raIndex/' + await raHash(cadet, officer, date)).set(true);
  }
  async function raIndexRemove(cadet, officer, date) {
    ensureFirebase();
    await db.ref(ROOT + '/raIndex/' + await raHash(cadet, officer, date)).remove();
  }
  // Cadet-tier submit from the Trackers Event form. Strips any leadership rank
  // prefix from the cadet name so merged entries match the raw roster names the
  // consoles use. Throws an Error with .duplicate=true if the ride is claimed.
  async function raInboxSubmit(rec) {
    ensureFirebase();
    const cadet = attStripRank(rec.cadet).trim();
    if (await raHashExists(cadet, rec.officer, rec.date)) {
      const e = new Error('duplicate'); e.duplicate = true; throw e;
    }
    const env = await obsEnvelope(JSON.stringify({
      cadet, officer: rec.officer, date: rec.date,
      start: rec.start, end: rec.end, notes: rec.notes || ''
    }));
    const id = 'rin_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    await db.ref(ROOT + '/raInbox/' + id).set({ env, at: Date.now() });
    await raIndexAdd(cadet, rec.officer, rec.date);
    return { ok: true };
  }
  // Records-tier merge, called by /admin and /sgt when a ride-along view opens.
  // Returns { all, added, dropped } where `all` is the post-merge log.
  async function raInboxMerge() {
    if (!recordsKey) throw new Error('records locked');
    ensureFirebase();
    try { await obsEnsureKeys(); } catch (e) {}   // no-op after first run; guarantees future submits can encrypt
    const all = (await ridealongsGet()) || [];
    const box = await once('raInbox');
    if (!box) return { all, added: 0, dropped: 0 };
    const seen = new Set(all.map(r => raNormKey(r.cadet, r.officer, r.date)));
    let added = 0, dropped = 0;
    const ids = Object.keys(box).sort((a, b) => ((box[a] || {}).at || 0) - ((box[b] || {}).at || 0));
    for (const id of ids) {
      let rec = null;
      try { rec = JSON.parse(await obsOpen((box[id] || {}).env)); } catch (e) { rec = null; }
      const k = rec ? raNormKey(rec.cadet, rec.officer, rec.date) : null;
      if (rec && rec.cadet && rec.officer && rec.date && !seen.has(k)) {
        seen.add(k);
        all.push({
          id: 'ra_' + Math.random().toString(36).slice(2, 9),
          cadet: rec.cadet, officer: rec.officer, date: rec.date,
          start: rec.start || '', end: rec.end || '', notes: rec.notes || '',
          via: 'trackers', at: (box[id] || {}).at || Date.now()
        });
        try { await raIndexAdd(rec.cadet, rec.officer, rec.date); } catch (e) {}
        added++;
      } else {
        dropped++;   // duplicate of an existing log row, or an unreadable envelope
      }
      try { await db.ref(ROOT + '/raInbox/' + id).remove(); } catch (e) {}
    }
    if (added) await ridealongsSave(all);
    return { all, added, dropped };
  }
  // Sergeant Notes board — same records key (advisor/ltd/sgt tiers only),
  // separate node (roster/sgtnotes). A flat array of {id, name, text, at}.
  async function sgtnotesGet() {
    if (!recordsKey) return null;
    const blob = await once('sgtnotes');
    if (!blob) return [];
    try { return JSON.parse(await keyDecrypt(blob, recordsKey)); } catch (e) { return []; }
  }
  async function sgtnotesSave(arr) {
    if (!recordsKey) throw new Error('records locked');
    const data = await keyEncrypt(JSON.stringify(arr), recordsKey);
    await db.ref(ROOT + '/sgtnotes').set(data);
  }
  // Per-cadet note lines — same records key, node roster/cadetnotes. A flat
  // array of {id, cadet, name, text, at}; each entry shows on the cadet's card
  // AND in the merged notes feed, so a delete in either place removes both.
  async function cadetnotesGet() {
    if (!recordsKey) return null;
    const blob = await once('cadetnotes');
    if (!blob) return [];
    try { return JSON.parse(await keyDecrypt(blob, recordsKey)); } catch (e) { return []; }
  }
  async function cadetnotesSave(arr) {
    if (!recordsKey) throw new Error('records locked');
    const data = await keyEncrypt(JSON.stringify(arr), recordsKey);
    await db.ref(ROOT + '/cadetnotes').set(data);
  }
  /* ── Waiver tracker (v31): same records key, node roster/waivers ──
     Shape: { v:1, cadets: { "<cadet name>": { <key>: entry } } }
       key   = psc | ptc | photo | sim | med | liability
       entry = { s:'received'|'filed'|'missing', rAt, rBy, fAt, fBy, type, prev, at }
               rAt/fAt are YYYY-MM-DD; type (liability only) = married|divorced|adult;
               prev holds the entry a re-sign replaced, so an undo can put it back.
     A cadet/key with NO entry falls back to the old Cadet Records checkmark
     (rec.waiverSet), which reads as Filed with no date. That old data is never
     rewritten here.
     v40: med (Permission for Medical Treatment) is a parent's permission and applies
     to cadets under 18 only. For a cadet 18 or older its state is 'na' (see wvApplies):
     no cell on the pages and nothing counted. The entry itself is never touched.
     v42: med is no longer a main form at all (WV_RETIRED), so its state is 'na' for every
     cadet. base still says what was recorded, which is how /admin lists what was on file.
     Unlike the other nodes, a blob that will not decrypt THROWS instead of
     reading as empty, so a bad read can never be saved back over real data. */
  // (WV_ITEMS, WV_LIAB, WV_LEGACY_CUTOFF, WV_SOON_DAYS are declared above the RPDRoster object; see the v32 note.)
  function wvIso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function wvToday() { return wvIso(new Date()); }
  function wvValidDate(iso) { return /^\d{4}-\d{2}-\d{2}$/.test(String(iso || '')) && !isNaN(new Date(iso + 'T12:00:00')); }
  // 18th birthday as YYYY-MM-DD (Feb 29 birthdays land on Mar 1 in non-leap years)
  function wvB18(dob) {
    if (!wvValidDate(dob)) return null;
    const p = dob.split('-').map(Number);
    return wvIso(new Date(p[0] + 18, p[1] - 1, p[2], 12));
  }
  function wvAddDays(iso, n) { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return wvIso(d); }
  // Age picture for one cadet: adult now, turning 18 within the heads-up window, or no birthdate.
  function wvAge(dob, today) {
    today = today || wvToday();
    const b18 = wvB18(dob);
    if (!b18) return { known: false, adult: false, soon: false, b18: null };
    const adult = today >= b18;
    return { known: true, adult, soon: !adult && b18 <= wvAddDays(today, WV_SOON_DAYS), b18 };
  }
  // v40: does this waiver apply to this cadet today? Only the waivers in WV_MINOR_ONLY can drop off. The Permission
  // for Medical Treatment is a parent's permission, and a parent cannot consent for an adult, so it stops applying on
  // the 18th birthday. No birthdate on file means the cadet is still treated as a minor.
  // v42: a waiver in WV_RETIRED applies to no one. The Permission for Medical Treatment left the main set on 12/15/26
  // (Tony): it is written for one activity, so a parent signs it for each event (the Event medical consent, wv.js), and
  // the standing consent to emergency care is in the PSC Agreement.
  function wvApplies(key, dob, today) {
    if (WV_RETIRED.indexOf(key) >= 0) return false;   // v42: no longer a main form, for any cadet
    if (WV_MINOR_ONLY.indexOf(key) < 0) return true;
    const b18 = wvB18(dob);
    return !(b18 && (today || wvToday()) >= b18);
  }
  // Effective status of one waiver for one cadet.
  //   entry  = the tracker entry (or undefined)
  //   legacy = the cadet's old rec.waiverSet (or undefined)
  // Returns { state, base, rAt, rBy, fAt, fBy, type, legacy, signedOn, sAt, via }   (v41: sAt = the date signed, '' when none was entered)
  //   base  = missing | received | filed (what is recorded)
  //   state = base, or 'resign' when the cadet is 18+ and the paper on record
  //           was signed before the birthday (or is a minor liability release),
  //           or 'na' (v40) when the waiver does not apply to this cadet: base still
  //           says what is recorded; the pages show no cell and nothing is counted
  function wvStatus(key, entry, legacy, dob, today) {
    today = today || wvToday();
    const out = { state: 'missing', base: 'missing', rAt: '', rBy: '', fAt: '', fBy: '', type: '', legacy: false, signedOn: '', sAt: '', via: '' };   // v41: sAt, via
    if (entry && entry.s) {
      out.base = (entry.s === 'received' || entry.s === 'filed') ? entry.s : 'missing';
      if (out.base !== 'missing') {
        out.rAt = entry.rAt || ''; out.rBy = entry.rBy || '';
        if (out.base === 'filed') { out.fAt = entry.fAt || ''; out.fBy = entry.fBy || ''; }
        out.type = entry.type || '';
        out.sAt = wvValidDate(entry.sAt) ? entry.sAt : ''; out.via = entry.via || '';   // v41: the date the paper was signed, when one was entered, and how the entry was made
        if (entry.src === 'legacy') out.legacy = true;   // v41: an old Cadet Records checkmark that was given its date signed when its scan was added (it has no filed date)
        out.signedOn = out.sAt || out.rAt || out.fAt || '';   // v41: the date signed comes first; without one, the date received, then the filed date, as before
      }
    } else if (legacy) {
      const on = (key === 'liability') ? !!legacy.liability : !!legacy[key];
      if (on) { out.base = 'filed'; out.legacy = true; if (key === 'liability') out.type = String(legacy.liability); }
    }
    out.state = out.base;
    if (!wvApplies(key, dob, today)) { out.state = 'na'; return out; }   // v40: Medical, cadet 18 or older
    if (out.base !== 'missing') {
      const b18 = wvB18(dob);
      if (b18 && today >= b18) {
        if (key === 'liability' && out.type) {
          if (out.type !== 'adult') out.state = 'resign';
        } else if (out.signedOn) {
          if (out.signedOn < b18) out.state = 'resign';
        } else if (b18 > WV_LEGACY_CUTOFF) {
          out.state = 'resign';     // undated old checkmark, and the cadet turned 18 after it was made
        }
      }
    }
    return out;
  }
  // Every waiver for one cadet, plus counts. need = missing + resign.
  // v40: a waiver that does not apply to this cadet (state 'na') keeps its cell here but is left out of every count,
  // so total was 5 for a cadet 18 or older (no Medical) and 6 for everyone else. v42: Medical is 'na' for every cadet, so total is 5.
  function wvSummary(cadetEntries, legacy, dob, today) {
    today = today || wvToday();
    const cells = {}; let need = 0, received = 0, filed = 0, total = 0;
    WV_ITEMS.forEach(function (it) {
      const st = wvStatus(it[0], (cadetEntries || {})[it[0]], legacy, dob, today);
      cells[it[0]] = st;
      if (st.state === 'na') return;
      total++;
      if (st.state === 'filed') filed++; else if (st.state === 'received') received++; else need++;
    });
    return { cells, need, received, filed, total, complete: filed === total, age: wvAge(dob, today) };
  }
  async function waiversGet() {
    if (!recordsKey) return null;
    const blob = await once('waivers');
    if (!blob) return { v: 1, cadets: {} };
    const obj = JSON.parse(await keyDecrypt(blob, recordsKey));   // throws on a bad read, by design
    if (!obj || typeof obj !== 'object') throw new Error('waivers unreadable');
    if (!obj.cadets || typeof obj.cadets !== 'object') obj.cadets = {};
    return obj;
  }
  async function waiversSave(obj) {
    if (!recordsKey) throw new Error('records locked');
    const data = await keyEncrypt(JSON.stringify(obj), recordsKey);
    await db.ref(ROOT + '/waivers').set(data);
  }
  // Read fresh, let fn(data) change it, save, return the saved data. fn may
  // return false to cancel the save (data is still returned).
  async function waiversMutate(fn) {
    if (!recordsKey) throw new Error('records locked');
    const obj = await waiversGet();
    const res = fn(obj);
    if (res !== false) await waiversSave(obj);
    return obj;
  }
  // Requests board: same records key, node roster/requests. A flat array of
  // {id, name, text, at, done, doneAt}: sergeants post wants, changes, and
  // policy proposals for the post; the advisor checks items off when done.
  async function requestsGet() {
    if (!recordsKey) return null;
    const blob = await once('requests');
    if (!blob) return [];
    try { return JSON.parse(await keyDecrypt(blob, recordsKey)); } catch (e) { return []; }
  }
  async function requestsSave(arr) {
    if (!recordsKey) throw new Error('records locked');
    const data = await keyEncrypt(JSON.stringify(arr), recordsKey);
    await db.ref(ROOT + '/requests').set(data);
  }
  // Tasks board (v28): same records key, node roster/tasks. A flat array of
  // {id, text, cat, cadet, assignee, due, priority, by, at, done, doneBy, doneAt}.
  // Isolated by design: these two functions are the only code that reads or
  // writes roster/tasks, and they touch nothing else.
  async function tasksGet() {
    if (!recordsKey) return null;
    const blob = await once('tasks');
    if (!blob) return [];
    try { return JSON.parse(await keyDecrypt(blob, recordsKey)); } catch (e) { return []; }
  }
  async function tasksSave(arr) {
    if (!recordsKey) throw new Error('records locked');
    const data = await keyEncrypt(JSON.stringify(arr), recordsKey);
    await db.ref(ROOT + '/tasks').set(data);
  }
  // Task categories config (v29): node roster/taskConfig, {cats:[{id,label,color,retired}]}.
  // Only the Tasks tab reads or writes this; nothing else depends on it.
  async function taskconfigGet() {
    if (!recordsKey) return null;
    const blob = await once('taskConfig');
    if (!blob) return null;
    try { return JSON.parse(await keyDecrypt(blob, recordsKey)); } catch (e) { return null; }
  }
  async function taskconfigSave(obj) {
    if (!recordsKey) throw new Error('records locked');
    const data = await keyEncrypt(JSON.stringify(obj || {}), recordsKey);
    await db.ref(ROOT + '/taskConfig').set(data);
  }

  /* ── Guest Observers — submissions from the public /guest interest form ──
     Confidentiality model: the site has no Firebase Auth, so database rules
     cannot tell a sergeant's browser from a stranger's. Instead every /guest
     submission is encrypted IN THE VISITOR'S BROWSER before upload, using an
     RSA-OAEP envelope: a fresh AES-GCM key per submission, itself encrypted
     with the observers PUBLIC key. Only the records key (advisor / limited /
     sergeant tiers) can unwrap the PRIVATE key, so nothing readable ever sits
     in the database and the public page can encrypt but never decrypt.
     Nodes (all under roster/ so the existing Firebase rules already apply):
       roster/observersPub          RSA public JWK, plaintext (safe to expose)
       roster/observersKeyWrap     RSA private JWK, keyEncrypt'd with records key
       roster/observersEntries/{id} { env: 'b64Key.b64Iv.b64Ct', at: ms }
       roster/observersIndex/{hex}  true — duplicate check, hex = SHA-256 of
                                    OBS_SALT|email(lowercased,trimmed)|dob
     IMPORTANT COUPLING: guest.html is standalone (it must not load roster.js,
     which carries cadet names in its seed) and duplicates OBS_SALT and the
     hash recipe verbatim. If either ever changes, change BOTH files together
     or the duplicate check silently stops matching old submissions. */
  const OBS_SALT = 'rpdcadets-observers-v1';
  async function obsHash(email, dob) {
    const norm = OBS_SALT + '|' + String(email || '').trim().toLowerCase() + '|' + String(dob || '').trim();
    const d = await crypto.subtle.digest('SHA-256', enc.encode(norm));
    return Array.from(new Uint8Array(d)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  let obsPrivKey = null;   // per-session cache of the imported private key
  async function obsEnsureKeys() {
    if (!recordsKey) throw new Error('records locked');
    ensureFirebase();
    const pub = await once('observersPub');
    if (pub) return { ok: true, created: false };
    const pair = await crypto.subtle.generateKey(
      { name: 'RSA-OAEP', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' },
      true, ['encrypt', 'decrypt']);
    const pubJwk = JSON.stringify(await crypto.subtle.exportKey('jwk', pair.publicKey));
    const privJwk = JSON.stringify(await crypto.subtle.exportKey('jwk', pair.privateKey));
    // keyWrap first: if the pubkey ever exists without its wrap, /guest would
    // accept submissions nobody could ever read.
    await db.ref(ROOT + '/observersKeyWrap').set(await keyEncrypt(privJwk, recordsKey));
    await db.ref(ROOT + '/observersPub').set(pubJwk);
    return { ok: true, created: true };
  }
  async function obsPriv() {
    if (obsPrivKey) return obsPrivKey;
    if (!recordsKey) throw new Error('records locked');
    const wrap = await once('observersKeyWrap');
    if (!wrap) return null;
    const jwk = JSON.parse(await keyDecrypt(wrap, recordsKey));
    obsPrivKey = await crypto.subtle.importKey('jwk', jwk, { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['decrypt']);
    return obsPrivKey;
  }
  async function obsEnvelope(plainJson) {   // encrypt with the PUBLIC key (mirrors guest.html)
    const pubTxt = await once('observersPub');
    if (!pubTxt) throw new Error('observers not initialized');
    const pubKey = await crypto.subtle.importKey('jwk', JSON.parse(pubTxt), { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt']);
    const aes = crypto.getRandomValues(new Uint8Array(32));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await crypto.subtle.importKey('raw', aes, { name: 'AES-GCM' }, false, ['encrypt']);
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(plainJson)));
    const ek = new Uint8Array(await crypto.subtle.encrypt({ name: 'RSA-OAEP' }, pubKey, aes));
    return arrToB64(ek) + '.' + arrToB64(iv) + '.' + arrToB64(ct);
  }
  async function obsOpen(env) {             // decrypt with the PRIVATE key
    const priv = await obsPriv();
    if (!priv) throw new Error('observers not initialized');
    const [ekB64, ivB64, ctB64] = String(env).split('.');
    const aes = new Uint8Array(await crypto.subtle.decrypt({ name: 'RSA-OAEP' }, priv, b64ToArr(ekB64)));
    const key = await crypto.subtle.importKey('raw', aes, { name: 'AES-GCM' }, false, ['decrypt']);
    return dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64ToArr(ivB64) }, key, b64ToArr(ctB64)));
  }
  async function observersGet() {
    if (!recordsKey) return null;
    ensureFirebase();
    const all = await once('observersEntries');
    if (!all) return [];
    const out = [];
    for (const id of Object.keys(all)) {
      const row = all[id] || {};
      try {
        const data = JSON.parse(await obsOpen(row.env));
        out.push({ id, at: row.at || 0, data, hash: await obsHash(data.email, data.dob) });
      } catch (e) {
        out.push({ id, at: row.at || 0, data: null, hash: null, broken: true });
      }
    }
    out.sort((a, b) => (b.at || 0) - (a.at || 0));
    return out;
  }
  // Re-encrypts the full record; if email or DOB changed, moves the duplicate-
  // check index entry so the old identity frees up and the new one is claimed.
  // Returns the current hash so the caller can keep its copy in sync.
  async function observersSave(id, data, oldHash) {
    if (!recordsKey) throw new Error('records locked');
    const env = await obsEnvelope(JSON.stringify(data));
    await db.ref(ROOT + '/observersEntries/' + id + '/env').set(env);
    const nh = await obsHash(data.email, data.dob);
    if (nh !== oldHash) {
      await db.ref(ROOT + '/observersIndex/' + nh).set(true);
      if (oldHash) await db.ref(ROOT + '/observersIndex/' + oldHash).remove();
    }
    return nh;
  }
  async function observersRemove(id, hash) {
    if (!recordsKey) throw new Error('records locked');
    await db.ref(ROOT + '/observersEntries/' + id).remove();
    if (hash) await db.ref(ROOT + '/observersIndex/' + hash).remove();
  }

  /* ── Applicant Reference Checks (v30) ─────────────────────────────────────
     Flow: the advisor adds a reference to an applicant in /admin, which mints
     a one-time link (rpdcadets.com/reference#CODE). The reference opens it,
     answers the questionnaire, and the public page encrypts the answers in
     their browser with the reference PUBLIC key before upload.
     Confidentiality model:
       • ADVISOR-ONLY. Sergeants and the limited advisor tier hold the records
         key, so the records key is deliberately NOT used here. A separate
         random "reference key" is wrapped under the full advisor passcode
         (refKeyWrap); it encrypts the RSA private key (refPrivWrap) and the
         reference list (refVault). No other passcode can open any of it.
       • Each link code is random (16 chars, ~79 bits). PBKDF2 turns the code
         into BOTH the invite record id and the AES key for that record, so the
         database holds only ciphertext and the code never leaves the link.
       • The applicant's name is inside the encrypted invite, never in the URL.
     Nodes (all under roster/, so the existing Firebase rules already apply):
       roster/refPub            RSA public JWK, plaintext (safe to expose)
       roster/refKeyWrap        reference key, pwEncrypt'd with the advisor passcode
       roster/refPrivWrap       RSA private JWK, keyEncrypt'd with the reference key
       roster/refVault          reference list per applicant, reference key
       roster/refInvites/{id}   { blob, at, exp }  blob = {a: applicant, r: reference}
       roster/refAnswers/{id}   { env, at }        RSA envelope of the answers
       roster/refDone/{id}      ms timestamp       "received" marker (no content)
     IMPORTANT COUPLING: reference.html is standalone (it must not load this
     file, which carries cadet names in its seed) and duplicates REF_SALT,
     REF_ITER, and the derive recipe verbatim. Change BOTH files together or
     every outstanding link stops opening.
     If the advisor passcode is ever changed, call references.rewrap(newPass)
     while still unlocked, or the stored responses become unreadable. */
  const REF_SALT = 'rpdcadets-reference-v1';
  const REF_ITER = 100000;
  const REF_ALPHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';   // no I, L, O, 0, 1
  const REF_CODE_LEN = 16;
  const REF_LINK_BASE = 'https://rpdcadets.com/reference#';
  let refKey = null;       // Uint8Array, advisor-only reference key
  let refPrivKey = null;   // per-session cache of the imported RSA private key

  // unlock(passcode, {create:false}) never writes; default creates the key set
  // on first use. Returns { ok, created } or { ok:false, badPass | notSetup }.
  async function refUnlock(passcode, opts) {
    ensureFirebase();
    const create = !(opts && opts.create === false);
    const wrap = await once('refKeyWrap');
    if (wrap) {
      const k = await pwDecrypt(wrap, passcode);
      if (!k) return { ok: false, badPass: true };
      refKey = b64ToArr(k);
      return { ok: true, created: false };
    }
    if (!create) return { ok: false, notSetup: true };
    const key = crypto.getRandomValues(new Uint8Array(32));
    const pair = await crypto.subtle.generateKey(
      { name: 'RSA-OAEP', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' },
      true, ['encrypt', 'decrypt']);
    const pubJwk = JSON.stringify(await crypto.subtle.exportKey('jwk', pair.publicKey));
    const privJwk = JSON.stringify(await crypto.subtle.exportKey('jwk', pair.privateKey));
    // Private side first: if the public key ever existed without its wraps, the
    // public page would accept responses nobody could ever read.
    await db.ref(ROOT + '/refPrivWrap').set(await keyEncrypt(privJwk, key));
    await db.ref(ROOT + '/refKeyWrap').set(await pwEncrypt(arrToB64(key), passcode));
    await db.ref(ROOT + '/refPub').set(pubJwk);
    refKey = key;
    return { ok: true, created: true };
  }
  async function refRewrap(newPasscode) {
    if (!refKey) throw new Error('references locked');
    await db.ref(ROOT + '/refKeyWrap').set(await pwEncrypt(arrToB64(refKey), newPasscode));
  }
  async function refVaultGet() {
    if (!refKey) return null;
    const blob = await once('refVault');
    if (!blob) return { v: 1, apps: {} };
    const obj = JSON.parse(await keyDecrypt(blob, refKey));
    if (!obj.apps) obj.apps = {};
    return obj;
  }
  async function refVaultSave(obj) {
    if (!refKey) throw new Error('references locked');
    await db.ref(ROOT + '/refVault').set(await keyEncrypt(JSON.stringify(obj), refKey));
  }
  function refNewCode() {
    let out = '';
    while (out.length < REF_CODE_LEN) {
      const buf = crypto.getRandomValues(new Uint8Array(32));
      for (let i = 0; i < buf.length && out.length < REF_CODE_LEN; i++) {
        if (buf[i] < 248) out += REF_ALPHA[buf[i] % 31];   // 248 = 8 * 31, no modulo bias
      }
    }
    return out;
  }
  // code -> { id (32 hex chars), key (32 bytes) }. MIRRORED in reference.html.
  async function refDerive(code) {
    const norm = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    const km = await crypto.subtle.importKey('raw', enc.encode(norm), 'PBKDF2', false, ['deriveBits']);
    const bits = new Uint8Array(await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt: enc.encode(REF_SALT), iterations: REF_ITER, hash: 'SHA-256' }, km, 384));
    const id = Array.from(bits.slice(0, 16)).map(b => b.toString(16).padStart(2, '0')).join('');
    return { id, key: bits.slice(16, 48) };
  }
  // Mints a link for one reference. info = { applicant, refName }.
  async function refInviteCreate(info, days) {
    if (!refKey) throw new Error('references locked');
    const code = refNewCode();
    const d = await refDerive(code);
    const blob = await keyEncrypt(JSON.stringify({ a: info.applicant || '', r: info.refName || '' }), d.key);
    const at = Date.now();
    const exp = at + (days || 30) * 86400000;
    await db.ref(ROOT + '/refInvites/' + d.id).set({ blob, at, exp });
    return { code, id: d.id, at, exp };
  }
  async function refInviteRemove(id) {
    ensureFirebase();
    await db.ref(ROOT + '/refInvites/' + id).remove();
  }
  function refLink(code) { return REF_LINK_BASE + code; }
  // { id: ms } for every completed reference. No key needed: it holds no content.
  async function refDoneMap() {
    ensureFirebase();
    return (await once('refDone')) || {};
  }
  async function refPriv() {
    if (refPrivKey) return refPrivKey;
    if (!refKey) throw new Error('references locked');
    const wrap = await once('refPrivWrap');
    if (!wrap) return null;
    const jwk = JSON.parse(await keyDecrypt(wrap, refKey));
    refPrivKey = await crypto.subtle.importKey('jwk', jwk, { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['decrypt']);
    return refPrivKey;
  }
  // Decrypted answers object for one reference id, or null if none on file.
  async function refAnswersGet(id) {
    if (!refKey) throw new Error('references locked');
    const row = await once('refAnswers/' + id);
    if (!row || !row.env) return null;
    const priv = await refPriv();
    if (!priv) throw new Error('references not initialized');
    const [ekB64, ivB64, ctB64] = String(row.env).split('.');
    const aes = new Uint8Array(await crypto.subtle.decrypt({ name: 'RSA-OAEP' }, priv, b64ToArr(ekB64)));
    const key = await crypto.subtle.importKey('raw', aes, { name: 'AES-GCM' }, false, ['decrypt']);
    const txt = dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64ToArr(ivB64) }, key, b64ToArr(ctB64)));
    const obj = JSON.parse(txt);
    obj._at = row.at || 0;
    return obj;
  }
  /* ── Online waiver signing (v35): see wv.js for the layout of every node ──
     roster/wvCodes   records key. { v:1, cadets:{ <cadet name>: { code, id, at, exp, forms:[...], adult, by } },
                      history:[ replaced or cancelled entries ], contacts:{ "<id>:<token>": 'added'|'skipped' } }
     roster/wvInvites/<id>  public; { blob (AES under the code key, made by wv.js), at, exp }
     roster/wvSigs/<id>     public; written by /waivers, one subtree per signer device
     Every mutate re-reads the node first (same clobber protection as waivers). */
  function esignBlank() { return { v: 1, cadets: {}, history: [], contacts: {} }; }
  async function esignCodesGet() {
    if (!recordsKey) return null;
    const blob = await once('wvCodes');
    if (!blob) return esignBlank();
    const obj = JSON.parse(await keyDecrypt(blob, recordsKey));   // throws on a bad read, by design
    if (!obj || typeof obj !== 'object') throw new Error('wvCodes unreadable');
    if (!obj.cadets || typeof obj.cadets !== 'object') obj.cadets = {};
    if (!Array.isArray(obj.history)) obj.history = [];
    if (!obj.contacts || typeof obj.contacts !== 'object') obj.contacts = {};
    return obj;
  }
  async function esignCodesMutate(fn) {
    if (!recordsKey) throw new Error('records locked');
    const obj = await esignCodesGet();
    const res = fn(obj);
    if (res === false) return obj;
    await db.ref(ROOT + '/wvCodes').set(await keyEncrypt(JSON.stringify(obj), recordsKey));
    return obj;
  }
  /* v38: event packets. roster/wvEvents, records key:
     { v:1, events:{ <key>: { key, code, id, title, date, location, agency, forms:[...], at, exp, by, closed, closedAt,
                               cadets:{ <cadet name>: { adult, forms:[...], skip:{} } }, paper:{ <cadet name>: { <formKey>: { at, by } } } } } }
     The layout and every rule live in wv.js Build v4; this file only moves the sealed node. */
  function esignEventsBlank() { return { v: 1, events: {} }; }
  async function esignEventsGet() {
    if (!recordsKey) return null;
    const blob = await once('wvEvents');
    if (!blob) return esignEventsBlank();
    const obj = JSON.parse(await keyDecrypt(blob, recordsKey));   // throws on a bad read, by design
    if (!obj || typeof obj !== 'object') throw new Error('wvEvents unreadable');
    if (!obj.events || typeof obj.events !== 'object') obj.events = {};
    return obj;
  }
  async function esignEventsMutate(fn) {
    if (!recordsKey) throw new Error('records locked');
    const obj = await esignEventsGet();
    const res = fn(obj);
    if (res === false) return obj;
    await db.ref(ROOT + '/wvEvents').set(await keyEncrypt(JSON.stringify(obj), recordsKey));
    return obj;
  }
  async function esignInviteSet(id, rec) { ensureFirebase(); await db.ref(ROOT + '/wvInvites/' + id).set(rec); }
  async function esignInviteGet(id) { ensureFirebase(); return await once('wvInvites/' + id); }
  async function esignInviteRemove(id) { ensureFirebase(); await db.ref(ROOT + '/wvInvites/' + id).remove(); }
  async function esignSigsGet(id) { ensureFirebase(); return (await once('wvSigs/' + id)) || {}; }
  // v36: start over. Removes one signer device's subtree, or everything signed under a code (the invite stays).
  async function esignSigsRemove(id, token) { ensureFirebase(); if (!id || !token) return; await db.ref(ROOT + '/wvSigs/' + id + '/' + token).remove(); }
  async function esignSigsClear(id) { ensureFirebase(); if (!id) return; await db.ref(ROOT + '/wvSigs/' + id).remove(); }
  /* v41: scanned paper copies.
     roster/wvScanIdx   records key (sergeants and advisors read it; it holds no form content):
       { v:1, cadets:{ <cadet name>: { <formKey>: [ { id, sAt, at, by, pages, bytes, ev } ] } }, cfg:{ sgtUpload:true|false } }
       sAt = the date the paper was signed (YYYY-MM-DD); at = when the scan was saved; bytes = what it takes up in the
       database; ev = the event key, for a copy of a form that belongs to one event. A copy is added or removed whole;
       nothing is ever replaced. Every mutate re-reads the node first (same clobber protection as waivers).
     roster/wvScans/<id>   the PDF, sealed to the reference RSA key (the envelope of a signed record, with the bytes
       encrypted as they are): { c:{ "0":base64, "1":base64, ... }, h:{ k:wrapped AES key, iv, n:byte length, parts, t } }
       The pieces are written first and h last, so a half-written upload never reads as a scan. Only the full advisor
       passcode opens one, and nothing reads this node except a click on a PDF button. */
  const SCAN_PART = 240000;   // bytes of ciphertext per piece (320,000 base64 characters)
  const SCAN_ID = /^[A-Za-z0-9]{8,40}$/;
  function esignScanIdxBlank() { return { v: 1, cadets: {}, cfg: {} }; }
  async function esignScanIdxGet() {
    if (!recordsKey) return null;
    const blob = await once('wvScanIdx');
    if (!blob) return esignScanIdxBlank();
    const obj = JSON.parse(await keyDecrypt(blob, recordsKey));   // throws on a bad read, by design
    if (!obj || typeof obj !== 'object') throw new Error('wvScanIdx unreadable');
    if (!obj.cadets || typeof obj.cadets !== 'object') obj.cadets = {};
    if (!obj.cfg || typeof obj.cfg !== 'object') obj.cfg = {};
    return obj;
  }
  async function esignScanIdxMutate(fn) {
    if (!recordsKey) throw new Error('records locked');
    const obj = await esignScanIdxGet();
    const res = fn(obj);
    if (res === false) return obj;
    await db.ref(ROOT + '/wvScanIdx').set(await keyEncrypt(JSON.stringify(obj), recordsKey));
    return obj;
  }
  function scanB64(u8) { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); }
  // Seals and stores one PDF. bytes = Uint8Array; onProgress(0..1) is called as the pieces go up. Returns { bytes }, the
  // characters stored. The public key does the sealing, so the page that saves a scan does not need to be able to open one.
  async function esignScanPut(id, bytes, onProgress) {
    ensureFirebase();
    if (!SCAN_ID.test(String(id || ''))) throw new Error('bad scan id');
    if (!(bytes instanceof Uint8Array) || !bytes.length) throw new Error('nothing to save');
    const pubTxt = await once('refPub');
    if (!pubTxt) throw new Error('references not initialized');
    const pub = await crypto.subtle.importKey('jwk', JSON.parse(pubTxt), { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt']);
    const aes = crypto.getRandomValues(new Uint8Array(32)), iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await crypto.subtle.importKey('raw', aes, { name: 'AES-GCM' }, false, ['encrypt']);
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes));
    const ek = new Uint8Array(await crypto.subtle.encrypt({ name: 'RSA-OAEP' }, pub, aes));
    const parts = Math.ceil(ct.length / SCAN_PART), base = ROOT + '/wvScans/' + id;
    let stored = 0;
    try {
      for (let i = 0; i < parts; i++) {
        const piece = scanB64(ct.subarray(i * SCAN_PART, Math.min(ct.length, (i + 1) * SCAN_PART)));
        await db.ref(base + '/c/' + i).set(piece); stored += piece.length;
        if (onProgress) { try { onProgress((i + 1) / (parts + 1)); } catch (e) { } }
      }
      const h = { k: arrToB64(ek), iv: arrToB64(iv), n: ct.length, parts, t: Date.now() };
      await db.ref(base + '/h').set(h); stored += h.k.length + h.iv.length + 60;
      if (onProgress) { try { onProgress(1); } catch (e) { } }
    } catch (e) {
      try { await db.ref(base).remove(); } catch (e2) { }   // leave no half-written pieces behind
      throw e;
    }
    return { bytes: stored };
  }
  // Opens one stored PDF (full advisor passcode only). Returns a Uint8Array, or null when no complete scan sits under that id.
  async function esignScanGet(id) {
    if (!refKey) throw new Error('references locked');
    if (!SCAN_ID.test(String(id || ''))) return null;
    const node = await once('wvScans/' + id);
    if (!node || !node.h || !node.c) return null;
    const h = node.h; if (!(h.n > 0) || !(h.parts > 0) || h.n > 80000000 || h.parts > 400) return null;   // not a scan this site wrote
    const priv = await refPriv();
    if (!priv) throw new Error('references not initialized');
    const ct = new Uint8Array(h.n); let at = 0;
    for (let i = 0; i < h.parts; i++) {
      const piece = node.c[i]; if (typeof piece !== 'string') throw new Error('scan incomplete');
      const a = b64ToArr(piece); if (at + a.length > ct.length) throw new Error('scan damaged');
      ct.set(a, at); at += a.length;
    }
    if (at !== ct.length) throw new Error('scan incomplete');
    const aes = new Uint8Array(await crypto.subtle.decrypt({ name: 'RSA-OAEP' }, priv, b64ToArr(h.k)));
    const key = await crypto.subtle.importKey('raw', aes, { name: 'AES-GCM' }, false, ['decrypt']);
    return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64ToArr(h.iv) }, key, ct));
  }
  async function esignScanRemove(id) { ensureFirebase(); if (!SCAN_ID.test(String(id || ''))) return; await db.ref(ROOT + '/wvScans/' + id).remove(); }
  /* ── Cadet awards (v37): shared roster key, node roster/awards ──
     { v:1, buckets:{ "<normalized event name>": 'train'|'comm'|'serv'|'crime'|'crime+drug'|'drug'|'cgPD'|'cgPF'|'cgEX'|'none' },
            people:{ "<cadet name>": { earned:[ { key, on:'YYYY-MM-DD', year, lvl, note, by, at } ],
                                       flags:{ drugTraining:'YYYY-MM-DD' }, rows:[ { on:'YYYY-MM-DD', pct } ] } } }
     Written only from /admin; read by /admin and the Trackers cadet PDF. A blob that will not
     decrypt THROWS from get() so a bad read is never saved back over real data. */
  function awardsBlank() { return { v: 1, buckets: {}, people: {} }; }
  async function awardsGet() {
    if (!rosterKey) return null;
    const blob = await once('awards');
    if (!blob) return awardsBlank();
    const obj = JSON.parse(await keyDecrypt(blob, rosterKey));   // throws on a bad read, by design
    if (!obj || typeof obj !== 'object') throw new Error('awards unreadable');
    if (!obj.buckets || typeof obj.buckets !== 'object') obj.buckets = {};
    if (!obj.people || typeof obj.people !== 'object') obj.people = {};
    return obj;
  }
  // Read fresh, let fn(obj) change it in place, save, return the saved copy.
  // fn may return false to cancel the save (the fresh copy is still returned).
  async function awardsMutate(fn) {
    if (!rosterKey) throw new Error('roster locked');
    const obj = await awardsGet();
    const res = fn(obj);
    if (res === false) return obj;
    await db.ref(ROOT + '/awards').set(await keyEncrypt(JSON.stringify(obj), rosterKey));
    return obj;
  }
  // Unseals one signed record (RSA-OAEP envelope to refPub, same format as the reference answers).
  async function esignOpen(env) {
    if (!refKey) throw new Error('references locked');
    const priv = await refPriv();
    if (!priv) throw new Error('references not initialized');
    const [ekB64, ivB64, ctB64] = String(env).split('.');
    const aes = new Uint8Array(await crypto.subtle.decrypt({ name: 'RSA-OAEP' }, priv, b64ToArr(ekB64)));
    const key = await crypto.subtle.importKey('raw', aes, { name: 'AES-GCM' }, false, ['decrypt']);
    return JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64ToArr(ivB64) }, key, b64ToArr(ctB64))));
  }
  // Removes everything stored for one reference id (answers, marker, link).
  async function refAnswersRemove(id) {
    ensureFirebase();
    await db.ref(ROOT + '/refAnswers/' + id).remove();
    await db.ref(ROOT + '/refDone/' + id).remove();
    await db.ref(ROOT + '/refInvites/' + id).remove();
  }

  /* ── Online Presence Review (v33) ──────────────────────────────────────
     Standardized social media / online presence check on cadet applicants,
     filled in by the one sergeant cleared for background checks (on /sgt)
     and by advisors (on /admin). Two nodes:
       roster/vet      records key. { v, cfg:{ sgt, gen, devices:{id:{at,ua}} },
                       apps:{ <observerId>: review } }. The sergeant tier holds
                       the records key, so the cleared sergeant can read and
                       write it; cfg.sgt is the name stamped on every edit from
                       /sgt, cfg.gen and cfg.devices back the hidden unlock on
                       /sgt (Reset unlocks on /admin bumps gen and clears them).
       roster/vetAdv   reference key (full advisor passcode). { v, apps:{
                       <observerId>: { result, resultAt, resultBy, note, shots } } }.
                       The advisor's overall result; never readable on /sgt.
     Every write re-reads the node first and applies a mutation to the fresh
     copy (same clobber protection as waivers). Review contents (fields, link
     list, guide) are defined in opr.js, not here. */
  function vetBlank() { return { v: 1, cfg: { sgt: '', gen: 0, devices: {} }, apps: {} }; }
  async function vetGet() {
    if (!recordsKey) return null;
    const blob = await once('vet');
    if (!blob) return vetBlank();
    const obj = JSON.parse(await keyDecrypt(blob, recordsKey));   // throws on a bad read, by design
    if (!obj.cfg) obj.cfg = { sgt: '', gen: 0, devices: {} };
    if (!obj.cfg.devices) obj.cfg.devices = {};
    if (!obj.apps) obj.apps = {};
    return obj;
  }
  async function vetSave(obj) {
    if (!recordsKey) throw new Error('records locked');
    const data = await keyEncrypt(JSON.stringify(obj), recordsKey);
    await db.ref(ROOT + '/vet').set(data);
  }
  // fn(obj) edits the fresh copy in place; return false from fn to skip the save.
  async function vetMutate(fn) {
    if (!recordsKey) throw new Error('records locked');
    const obj = await vetGet();
    const res = fn(obj);
    if (res === false) return obj;
    await vetSave(obj);
    return obj;
  }
  async function vetAdvGet() {
    if (!refKey) return null;
    const blob = await once('vetAdv');
    if (!blob) return { v: 1, apps: {} };
    const obj = JSON.parse(await keyDecrypt(blob, refKey));
    if (!obj.apps) obj.apps = {};
    return obj;
  }
  async function vetAdvMutate(fn) {
    if (!refKey) throw new Error('references locked');
    const obj = await vetAdvGet();
    const res = fn(obj);
    if (res === false) return obj;
    await db.ref(ROOT + '/vetAdv').set(await keyEncrypt(JSON.stringify(obj), refKey));
    return obj;
  }

  /* ── Former cadets ledger (v34): reference key, node roster/former ──
     Shape: { v:1, people: { "<cadet name>": entry } }
       entry = { status:'alumni'|'dismissed'|'reinstated', leftAt:'YYYY-MM-DD',
                 reason:'', at:<ms>, snap:{ rank, squad, joinDate, title, note },
                 history:[ { action:'alumni'|'dismissed'|'reinstated', on:'YYYY-MM-DD', reason:'', at:<ms> } ] }
     Only /admin with the full advisor passcode can read or write it (the same
     key that guards reference answers and the advisor's vetting result), so a
     dismissal and its reason never reach the sergeant or limited tiers. The
     cadet's own Cadet Records entry, waivers, notes, and hours are left where
     they are, keyed by name as before. A blob that will not decrypt THROWS so
     a bad read can never be saved back over real data. */
  function formerBlank() { return { v: 1, people: {} }; }
  async function formerGet() {
    if (!refKey) return null;
    const blob = await once('former');
    if (!blob) return formerBlank();
    const obj = JSON.parse(await keyDecrypt(blob, refKey));   // throws on a bad read, by design
    if (!obj || typeof obj !== 'object') throw new Error('former unreadable');
    if (!obj.people || typeof obj.people !== 'object') obj.people = {};
    return obj;
  }
  // Read fresh, let fn(obj) change it in place, save, return the saved copy.
  // fn may return false to cancel the save (the fresh copy is still returned).
  async function formerMutate(fn) {
    if (!refKey) throw new Error('references locked');
    const obj = await formerGet();
    const res = fn(obj);
    if (res === false) return obj;
    await db.ref(ROOT + '/former').set(await keyEncrypt(JSON.stringify(obj), refKey));
    return obj;
  }

  // Pending proposal queue — same records key, node roster/pending. The /sgt
  // page appends proposals; /admin approves (applies + removes) or rejects
  // (removes). Nothing in a proposal is live until approved.
  async function pendingGet() {
    if (!recordsKey) return null;
    const blob = await once('pending');
    if (!blob) return [];
    try { return JSON.parse(await keyDecrypt(blob, recordsKey)); } catch (e) { return []; }
  }
  async function pendingSave(arr) {
    if (!recordsKey) throw new Error('records locked');
    const data = await keyEncrypt(JSON.stringify(arr), recordsKey);
    await db.ref(ROOT + '/pending').set(data);
  }
  // Approved officers list — wrapped under the SHARED roster key (like the
  // roster itself), so cadet-facing pages (e.g. the ride-along request form)
  // can read it with the cadet passcode. Written from /admin (advisor has the
  // roster key too). Node: roster/officers.
  async function officersGet() {
    if (!rosterKey) return null;
    const blob = await once('officers');
    if (!blob) return [];
    try { return JSON.parse(await keyDecrypt(blob, rosterKey)); } catch (e) { return []; }
  }
  async function officersSave(arr) {
    if (!rosterKey) throw new Error('roster locked');
    const data = await keyEncrypt(JSON.stringify(arr), rosterKey);
    await db.ref(ROOT + '/officers').set(data);
  }
  // Weekly Attendance log — encrypted under the SHARED roster key (same model
  // as the officers list), so the Trackers page (cadet passcode) can WRITE a
  // session and /admin (advisor passcode) can READ them all. Lives under the
  // already-permitted roster node (roster/attendance), so no extra Firebase
  // rule is required. Stored as an object keyed by meeting date:
  //   { 'YYYY-MM-DD': { date, dateFmt, submittedBy, roster,
  //                     present:[], excused:[], unexcused:[], ts }, ... }
  async function attendanceGet() {
    if (!rosterKey) return null;
    const blob = await once('attendance');
    if (!blob) return {};
    try { return JSON.parse(await keyDecrypt(blob, rosterKey)); } catch (e) { return {}; }
  }
  async function attendanceSaveSession(session) {
    if (!rosterKey) throw new Error('roster locked');
    const all = (await attendanceGet()) || {};
    all[session.date] = session;                 // re-submitting a date overwrites it
    const data = await keyEncrypt(JSON.stringify(all), rosterKey);
    await db.ref(ROOT + '/attendance').set(data);
    return all;
  }
  // Overwrite the whole attendance map — used by /admin to correct a session's
  // date (re-key) or delete a session outright.
  async function attendanceSaveAll(map) {
    if (!rosterKey) throw new Error('roster locked');
    const data = await keyEncrypt(JSON.stringify(map || {}), rosterKey);
    await db.ref(ROOT + '/attendance').set(data);
    return map;
  }

  // Uniform Standards — encrypted under the SHARED roster key, node
  // roster/uniforms. The Uniforms page reads it with the cadet passcode;
  // /admin writes it with the advisor passcode (advisor holds the roster
  // key too). Lives under the already-permitted roster node, so no extra
  // Firebase rule is required. Returns null when nothing has been saved
  // yet, so the page can fall back to its built-in default.
  async function uniformsGet() {
    if (!rosterKey) return null;
    const blob = await once('uniforms');
    if (!blob) return null;
    try { return JSON.parse(await keyDecrypt(blob, rosterKey)); } catch (e) { return null; }
  }
  async function uniformsSave(obj) {
    if (!rosterKey) throw new Error('roster locked');
    const data = await keyEncrypt(JSON.stringify(obj), rosterKey);
    await db.ref(ROOT + '/uniforms').set(data);
  }

  // Training Hub — encrypted under the SHARED roster key, node roster/training.
  // The Training page reads it with the cadet passcode and renders the weekly
  // schedule; /admin writes it with the advisor passcode (advisor holds the
  // roster key too). Lives under the already-permitted roster node, so no extra
  // Firebase rule is required. Returns null when nothing has been saved yet, so
  // the page can fall back to its built-in schedule.
  async function trainingGet() {
    if (!rosterKey) return null;
    const blob = await once('training');
    if (!blob) return null;
    try { return JSON.parse(await keyDecrypt(blob, rosterKey)); } catch (e) { return null; }
  }
  async function trainingSave(obj) {
    if (!rosterKey) throw new Error('roster locked');
    const data = await keyEncrypt(JSON.stringify(obj), rosterKey);
    await db.ref(ROOT + '/training').set(data);
  }
  // Donation Tracking, encrypted under the ADVISOR records key, node
  // roster/donations. Same key as Cadet Records and Ride-Along, so the advisor
  // passcode opens all three; the cadet/qm passcodes never get this key. Lives
  // under the already-permitted roster node, so no extra Firebase rule is
  // required. Returns null when nothing has been saved yet.
  async function donationsGet() {
    if (!recordsKey) return null;
    const blob = await once('donations');
    if (!blob) return null;
    try { return JSON.parse(await keyDecrypt(blob, recordsKey)); } catch (e) { return null; }
  }
  async function donationsSave(obj) {
    if (!recordsKey) throw new Error('records locked');
    const data = await keyEncrypt(JSON.stringify(obj), recordsKey);
    await db.ref(ROOT + '/donations').set(data);
  }
  // Event / Activity hours (roster/events), encrypted under the SHARED roster key
  // like attendance and officers, so the Trackers page (cadet passcode) can append
  // and /admin (advisor passcode) can read. Stored as an array of records:
  //   { id, cadet, date:'YYYY-MM-DD', event, start:'HH:MM', end:'HH:MM', hours, comments, ts }
  async function eventsGet() {
    if (!rosterKey) return null;
    const blob = await once('events');
    if (!blob) return [];
    try { return JSON.parse(await keyDecrypt(blob, rosterKey)); } catch (e) { return []; }
  }
  async function eventsAdd(rec) {
    if (!rosterKey) throw new Error('roster locked');
    const all = (await eventsGet()) || [];
    rec.id = rec.id || ('ev_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
    all.push(rec);
    const data = await keyEncrypt(JSON.stringify(all), rosterKey);
    await db.ref(ROOT + '/events').set(data);
    return all;
  }
  async function eventsSave(arr) {
    if (!rosterKey) throw new Error('roster locked');
    const data = await keyEncrypt(JSON.stringify(arr), rosterKey);
    await db.ref(ROOT + '/events').set(data);
  }
  // Curated Event/Activity name list (roster/eventNames), shared roster key.
  // Returns null when unset so /admin can seed it. Cadet Trackers reads it to
  // build the Event Name picker; /admin writes it from the Event Names manager.
  async function eventNamesGet() {
    if (!rosterKey) return null;
    const blob = await once('eventNames');
    if (!blob) return null;
    try { return JSON.parse(await keyDecrypt(blob, rosterKey)); } catch (e) { return null; }
  }
  async function eventNamesSave(arr) {
    if (!rosterKey) throw new Error('roster locked');
    const data = await keyEncrypt(JSON.stringify(arr), rosterKey);
    await db.ref(ROOT + '/eventNames').set(data);
  }
  // ── Attendance + hours roll-up (shared by /admin and the Trackers "Current
  //    Attendance" tab so both show identical numbers). Pure over the passed data.
  //    Weekly meeting = 3 hours. Names are matched prefix-insensitively: attendance
  //    and event records store displayName() (rank-prefixed for leadership) while the
  //    roster key is the raw name, so stripping the prefix on both sides keeps
  //    leadership counted. If a NEW rank prefix is added to displayName(), extend
  //    attStripRank's regex here (single source of truth for this logic).
  const ATT_WEEKLY_HOURS = 3;
  function attStripRank(n){ return String(n==null?'':n).replace(/^(Act\. Sgt\.|Capt\.|Captain|Lt\.|Sgt\.)\s+/,'').trim(); }
  function attInList(list, name){ const t = attStripRank(name); return (list||[]).some(x => attStripRank(x) === t); }
  function attInRange(d, from, to){ d=d||''; if(from && d<from) return false; if(to && d>to) return false; return true; }
  function attRollup(opts){
    opts = opts || {};
    const attData = opts.attData || {};
    const from = opts.from || '', to = opts.to || '';
    const sessions = Object.values(attData).sort((a,b)=>(a.date||'').localeCompare(b.date||'')).filter(s=>attInRange(s.date, from, to) && !s.noMeeting);
    const events = (opts.events||[]).filter(e=>attInRange(e.date, from, to));
    const cadets = activeSorted();
    return cadets.map(p => {
      const name = p.name;
      const joined = String(p.joinDate || '');   // v34: meetings before this date are not "Not recorded"
      let present=0, excused=0, unexcused=0, lastPresent=null, streak=0, streakBroken=false;
      const meetings = [];
      sessions.forEach(s => {
        let status='none';
        if(attInList(s.present,name)) { present++; lastPresent=s.date; status='present'; }
        else if(attInList(s.excused,name)) { excused++; status='excused'; }
        else if(attInList(s.unexcused,name)) { unexcused++; status='unexcused'; }
        // v34: a meeting held before the cadet joined is left off the list when
        // nothing was recorded for them; a recorded status always shows.
        if(status==='none' && joined && String(s.date||'') < joined) return;
        meetings.push({ date:s.date, status });
      });
      for(let i=sessions.length-1;i>=0 && !streakBroken;i--){
        const s=sessions[i];
        if(attInList(s.present,name)) streakBroken=true;
        else if(attInList(s.excused,name)||attInList(s.unexcused,name)) streak++;
      }
      const myEvents = events.filter(e=>attStripRank(e.cadet)===attStripRank(name)).slice().sort((a,b)=>(a.date||'').localeCompare(b.date||''));
      const eventHours = Math.round(myEvents.reduce((a,e)=>a+(Number(e.hours)||0),0)*100)/100;
      const weeklyHours = present*ATT_WEEKLY_HOURS;
      const recorded = present+excused+unexcused;
      const rate = recorded ? Math.round((present/recorded)*100) : null;
      const watch = unexcused>=2 || (rate!==null && recorded>=3 && rate<60) || streak>=2;
      return { p, name, present, excused, unexcused, recorded, rate, lastPresent, streak, watch,
               meetings, events:myEvents, weeklyHours, eventHours,
               totalHours: Math.round((weeklyHours+eventHours)*100)/100 };
    });
  }
  /* ── Ride-along hours bank (v43, start date moved up in v44; Tony, 12/27/26) ──
     From BANK_START on a cadet earns ride-along time hour for hour (first planned for 2027; it started 12/27/2026
     at Tony's word, so the last days of December 2026 run on the 2026 entries). Every hours entry (roster/events, what the Trackers
     Event form saves) banks its hours, except a ride-along itself and the Banquet. Weekly meetings do not bank:
     they are attendance, not hours entries. Ride-along hours logged afterward are taken back out. A request needs
     BANK_MIN hours available, and the bank may go down to BANK_FLOOR so a 12 hour shift fits on 8 banked hours.
     A cadet who can request may ride as many hours as are available, or one full shift (BANK_SHIFT) when fewer
     than that are available; that second case is the only one where the bank goes under zero (v46; Tony,
     12/27/26: "it should only add the 4 if someone needs to go negative to be able to afford a 12 hour ride
     along". Until v46 every cadet who could request was shown the hours available plus 4).
     Earned and used hours go by the year asked for, so that part of the bank starts over each January 1 with
     nothing to clear. Granted hours do not expire (v47; Tony, 12/29/26: "earned hours used first and granted
     don't expire"). A year's rides come out of that year's earned hours first, so on January 1 a cadet keeps the
     hours still available on December 31, up to the granted hours then counted in the bank, and nothing when the
     bank is at zero or under: 30 available with 8 granted keeps 8; 5 available with 8 granted keeps 5. Kept hours
     count as granted hours in the new year, and the same rule applies again at the end of it. Nothing is stored
     for this: it is worked out from the hours entries and the grants each time, so removing a grant or fixing an
     old entry corrects every later year by itself.
     Ride-along entries are untouched by any of this: they count for hours, awards, and reports as before.
       roster/raBank       { v:1, grants:[ { id, cadet, hours, date:'YYYY-MM-DD' } ] }   shared roster key
       roster/raBankNotes  { v:1, notes:{ "<grant id>": { note, by, at } } }             records key
     A grant is hours an advisor adds to one cadet's bank for special circumstances. It counts in the bank only:
     never in hours totals, awards, or reports. Its reason is kept under the records key, so it cannot be read
     with the cadet passcode. A blob that will not decrypt THROWS from get() so a bad read is never saved back
     over real data, and so the request page can tell "nothing granted" from "could not read".
     bankIsRide is the same rule as isRideAlongEvent in trackers.html (change both together). */
  function bankActive(todayIso) { return String(todayIso || '') >= BANK_START; }
  function bankIsRide(name) { const n = String(name == null ? '' : name).toLowerCase().replace(/[^a-z0-9]/g, ''); return n.includes('ridealong') && !n.includes('academy'); }
  function bankEarns(name) { return !bankIsRide(name) && !/(^|[^a-z])banquet([^a-z]|$)/.test(String(name == null ? '' : name).toLowerCase()); }
  // The bank for one cadet in one calendar year. Pure over what is passed in:
  //   bankBalance({ name, year, events:[hours entries], grants:[advisor grants] })
  // Names are matched the way the hours roll-up matches them (the rank prefix is ignored).
  // v47: pass ALL the hours entries and ALL the grants, not one year of them. Granted hours do not expire, so the
  // years before the one asked for decide how many granted hours are carried in (see the module comment above).
  //   earned, used   that year's hours entries, as before
  //   carried        granted hours kept from earlier years
  //   grantedNew     hours granted with a date in that year
  //   granted        carried + grantedNew: the granted hours counted in that year's bank
  //   banked         earned + granted, and available is banked - used, as before
  //   keeps          the granted hours that stay on the next January 1 as things stand: the hours available,
  //                  no more than granted and no less than zero
  function bankBalance(opts) {
    opts = opts || {};
    const me = attStripRank(opts.name), yr = String(opts.year == null ? '' : opts.year);
    const r2 = n => Math.round(n * 100) / 100;
    const sums = Object.create(null);   // this cadet's hours by year: { 'YYYY': { earned, used, other, granted } }
    const at = y => sums[y] || (sums[y] = { earned: 0, used: 0, other: 0, granted: 0 });
    (opts.events || []).forEach(e => {
      if (!e || !me || attStripRank(e.cadet) !== me) return;
      const h = Number(e.hours) || 0, s = at(String(e.date || '').slice(0, 4));
      if (bankIsRide(e.event)) s.used += h; else if (bankEarns(e.event)) s.earned += h; else s.other += h;
    });
    (opts.grants || []).forEach(g => { if (g && me && attStripRank(g.cadet) === me) at(String(g.date || '').slice(0, 4)).granted += Number(g.hours) || 0; });
    // Granted hours kept from the years before this one, oldest year first. A year can keep no more than the granted
    // hours counted in it, so until a year holds a grant nothing is kept, and years without grants (or entries with
    // a mistyped year) change nothing here.
    let carried = 0;
    Object.keys(sums).filter(y => /^\d{4}$/.test(y) && y < yr).sort().forEach(y => {
      const p = sums[y], pool = r2(carried + r2(p.granted));
      carried = r2(Math.min(pool, Math.max(0, r2(r2(p.earned) + pool - r2(p.used)))));
    });
    const s = sums[yr] || { earned: 0, used: 0, other: 0, granted: 0 };
    const earned = r2(s.earned), used = r2(s.used), grantedNew = r2(s.granted), granted = r2(carried + grantedNew);
    const banked = r2(earned + granted), available = r2(banked - used), canRequest = available >= BANK_MIN;
    return { year: yr, earned, granted, grantedNew, carried, keeps: r2(Math.min(granted, Math.max(0, available))),
             banked, used, available, notBanked: r2(s.other), min: BANK_MIN, floor: BANK_FLOOR,
             canRequest, short: canRequest ? 0 : r2(BANK_MIN - available), rideUpTo: canRequest ? r2(Math.max(available, BANK_SHIFT)) : 0 };   // v46: was available - BANK_FLOOR
  }
  function bankBlank() { return { v: 1, grants: [] }; }
  async function bankGet() {
    if (!rosterKey) return null;
    const blob = await once('raBank');
    if (!blob) return bankBlank();
    const obj = JSON.parse(await keyDecrypt(blob, rosterKey));   // throws on a bad read, by design
    if (!obj || typeof obj !== 'object') throw new Error('bank unreadable');
    if (!Array.isArray(obj.grants)) obj.grants = [];
    return obj;
  }
  // Read fresh, let fn(obj) change it in place, save, return the saved copy.
  // fn may return false to cancel the save (the fresh copy is still returned).
  async function bankMutate(fn) {
    if (!rosterKey) throw new Error('roster locked');
    const obj = await bankGet();
    if (fn(obj) === false) return obj;
    await db.ref(ROOT + '/raBank').set(await keyEncrypt(JSON.stringify(obj), rosterKey));
    return obj;
  }
  function bankNotesBlank() { return { v: 1, notes: {} }; }
  async function bankNotesGet() {
    if (!recordsKey) return null;
    const blob = await once('raBankNotes');
    if (!blob) return bankNotesBlank();
    const obj = JSON.parse(await keyDecrypt(blob, recordsKey));   // throws on a bad read, by design
    if (!obj || typeof obj !== 'object') throw new Error('bank notes unreadable');
    if (!obj.notes || typeof obj.notes !== 'object') obj.notes = {};
    return obj;
  }
  async function bankNotesMutate(fn) {
    if (!recordsKey) throw new Error('records locked');
    const obj = await bankNotesGet();
    if (fn(obj) === false) return obj;
    await db.ref(ROOT + '/raBankNotes').set(await keyEncrypt(JSON.stringify(obj), recordsKey));
    return obj;
  }
  /* ── Ride-along certification for the request page (v45; Tony, 12/27/26: "if they aren't ride along certified it
     should show the bank and then a note saying that can't submit as they are not ride along certified") ──
     Whether a cadet is certified is the Ride-Along Certified box in Cadet Records (rec.rideAlong), which only the
     advisor tiers can read. The request page works with the cadet passcode, so the names of the certified cadets who
     are on the active roster, and nothing else from the records, are published under the shared roster key:
       roster/raCert  { v:1, at, names:[ "<roster name>", ... ] }
     recordsGet and recordsSave republish it whenever the list changed, so it follows the box from every page that
     holds the records key (/admin, /sgt), and bankCertSync() can be called to do it at once. It is never created
     empty: until one cadet is marked certified there is no list, and the request page does not check certification
     (bankCertGet gives null). A list that exists and cannot be read THROWS from bankCertGet, so the request page can
     tell "no list yet" from "could not read". Like roster/raBank it sits under roster/, so no rules change. */
  function bankCertNames(records) {
    const out = [];
    activeSorted().forEach(p => { const r = records && records[p.name]; if (r && typeof r === 'object' && r.rideAlong) out.push(String(p.name)); });
    return out.sort();
  }
  async function bankCertGet() {
    if (!rosterKey) return null;
    const blob = await once('raCert');
    if (!blob) return null;
    const obj = JSON.parse(await keyDecrypt(blob, rosterKey));   // throws on a bad read, by design
    if (!obj || typeof obj !== 'object' || !Array.isArray(obj.names)) throw new Error('certified list unreadable');
    return obj;
  }
  // true or false once a list is published; null while there is none (certification is not checked then).
  // Names are matched the way the hours roll-up matches them (the rank prefix is ignored).
  function bankIsCertified(name, cert) {
    if (!cert || !Array.isArray(cert.names)) return null;
    const me = attStripRank(name);
    return !!me && cert.names.some(n => attStripRank(n) === me);
  }
  // Publishes the list from the records given, or from a fresh read of them. Resolves { names, changed, published }.
  // Needs the records key and the roster. It always compares with what is published at that moment (another console
  // may have changed it) and writes only when the list differs.
  async function bankCertSync(records) {
    if (!recordsKey || !rosterKey || !cache) return { names: [], changed: false, published: false };
    if (!records) {
      const rblob = await once('records');
      if (!rblob) return { names: [], changed: false, published: false };
      records = JSON.parse(await keyDecrypt(rblob, recordsKey));   // records that do not decrypt throw: nothing is published from them
    }
    if (!records || typeof records !== 'object') throw new Error('records unreadable');
    const names = bankCertNames(records), sig = JSON.stringify(names);   // taken now, before anything is awaited, so it is the records as read or as just saved
    const blob = await once('raCert');   // a failed read throws from here, and nothing is written
    let cur = null;
    if (blob) { try { const o = JSON.parse(await keyDecrypt(blob, rosterKey)); if (o && Array.isArray(o.names)) cur = o; } catch (e) { cur = null; } }
    if (!blob && !names.length) return { names, changed: false, published: false };   // never created empty
    if (cur && JSON.stringify(cur.names.map(String).sort()) === sig) return { names, changed: false, published: true };
    await db.ref(ROOT + '/raCert').set(await keyEncrypt(JSON.stringify({ v: 1, at: Date.now(), names }), rosterKey));
    return { names, changed: true, published: true };
  }
  // ── Limited advisor access: one extra passcode that opens ONLY Cadet Records,
  //    Ride-Along, and Donations. It gets the same roster + records keys (so those
  //    tools work), and /admin hides every other tool for it. UI-scoped, not a hard
  //    cryptographic wall, which is all that's needed here (advisors, not attackers).
  async function accessSetLimited(pass) {
    if (!rosterKey) throw new Error('not unlocked');
    if (!recordsKey) throw new Error('records locked');
    await linkRole('ltd', pass);
    await recordsGrantLtd(pass);
  }
  async function accessClearLimited() {
    await db.ref(ROOT + '/wrap/ltd').remove();
    await recordsRevokeLtd();
  }
  async function accessHasLimited() { return !!(await once('wrap/ltd')); }
  // ── Sergeant read access: one passcode that opens ONLY the /sgt page
  //    (read-only Cadet Records, Ride-Along Log, Current Attendance). It gets
  //    the same roster + records keys so those views can decrypt; the /sgt page
  //    never writes. UI-scoped, same model as the limited advisor tier.
  async function accessSetSgt(pass) {
    if (!rosterKey) throw new Error('not unlocked');
    if (!recordsKey) throw new Error('records locked');
    await linkRole('sgt', pass);
    await recordsGrantSgt(pass);
  }
  async function accessClearSgt() {
    await db.ref(ROOT + '/wrap/sgt').remove();
    await recordsRevokeSgt();
  }
  async function accessHasSgt() { return !!(await once('wrap/sgt')); }
})(window);
