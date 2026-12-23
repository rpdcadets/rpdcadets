/* wv.js  |  Build v14  |  updated 2026-12-23  |  v14: three things (Tony, 12/23/26). (1) Delete event no longer deletes anything that was signed ("We need to fix the waiver issue so deleting an event doesn't delete the signed signatures"; 12/14/26: previously filled forms are never deleted). An event with an online signature, a paper mark or a scan on it is taken off the list and kept whole: its entry gets gone (the time) and goneBy, and nothing else is written, so every tracker mark made from it keeps its signed copy, the Copies on file blocks and Download all forms (cfile.js) still find its forms, and its code stays closed. /admin shows Deleted events at the foot of the event section, with Show and, on each one, Put back (takes gone off; the event is a closed event again). /sgt never shows a deleted event. An event that holds nothing (evHolds: no signature, read again right then; no paper mark; no scan) is removed for good, as before, and that is the only case in which an entry is removed. Delete never calls sigsClear or RPDWvPaper.dropEvent any more. (2) Text a PDF made here can print ("remove the accents from the names"): pdfPlain and pdfText, in the block above fillPdf. fillPdf brings everything typed to what the standard font holds before it goes on the form: a name or address with a letter the font lacks prints without its accents, a letter with no plain form prints as a question mark, and text whose every letter is in the font prints as typed. So the PDF buttons, All PDFs, the family's Your copy and Download all forms no longer fail on a name typed with such letters. fillPdf.last tells the caller how many letters were printed plain (plain) or as a question mark (lost), and the PDF buttons say so when any were lost. The Print still missing list goes through pdfPlain too. (3) capWords, which capitalizes the street and city a signer types, treats a letter with an accent as part of its word (a word with one was getting a capital letter after the accent); text without accents comes out exactly as before. (4) New exports: pdfPlain, pdfText. Nothing stored changes shape except the two new fields on a deleted event. Pairs with waivers.html Build v16, cfile.js Build v2, wvpaper.js Build v8. Build v13 notes: v13: a signed record that was exported and cleared reads that way (cfile.js Build v1 in /admin: Clear this cadet's files removes the sealed record of each online signature, forms/<form>/e, and leaves its status line; Tony, 12/14/26: "The clear this cadet file should only delete the waiver pdfs and not their actual records"). status() marks each signature whose sealed record is gone (gone). On a tracker row and on an event row the PDF button of a form whose signatures are all gone gives way to the words exported and cleared, with the date from the list of scans (RPDWvPaper.clearedWhen); pCopies passes gone to the Copies on file block (wvpaper.js Build v7); All PDFs for an event form leaves those copies out and says how many; the paper mark of an event form whose scan was exported and cleared stays, and the page says why. Nothing is written by any of it, and the signing page does not use it. Build v12 notes: v12: the main Waiver Tracker and the event lists keep each other current, on every event (Tony, 12/15/26: he saved a cadet's scanned Simunitions release on the main tracker and the event still asked for it until he marked it received on paper there; "Events and main should communicate and auto do what the other does"). (1) One rule for every event, whenever it was made: a main form that is good on the main Waiver Tracker, signed online or on paper (an old Cadet Records checkmark included) and not due for the re-sign at 18, is not asked for on the event. evCadetForms no longer looks at rules; an event made before Build v8 had kept the 11/09/26 rule, under which only a form signed online was left off. evSync stamps rules: 2 on an open event that lacks it, so a page still running Build v8 to v11 works out the same list and does not put the form back. Nothing signed, marked or scanned is touched: a form with a signature or a paper mark on the event stays on the cadet's list, as before. (2) A form that stays on a cadet's list only because someone began signing it there, while the tracker has it on file, is kept in c.onFile (evPacketNow): it no longer holds up Complete (evTally, eventProgress, the Print still missing list), its cell reads Already on file, and /waivers shows it as already on file and stops asking for the missing signature (eventCadetInvite passes onFile; waivers.html Build v14). The signatures made there stay. onFile joins the packet fingerprint only when there is one, so a packet without it reads exactly as before. (3) Cells: a main form left off because the tracker has it reads Already on file (it read Not needed), with main Waiver Tracker or signed online under it, in the green of a paper mark. Not needed stays for the event medical consent of a cadet 18 or older. (4) The event section says when it is behind the tracker. The lists are still worked out when the tracker is opened or Refresh is tapped, because that is when the page reads the newest signatures (an independent review of this build showed that working them out in between, from signatures read earlier, could take a signed form off a list and set two open pages writing over each other, so that was taken out before release). What is new: every redraw of the event section checks, from what the page already holds and with no reads or writes, whether any cadet's list would come out different today (evDrift). When it would, and the page's copy of the tracker has changed since the lists were last worked out (evBehind), a line at the top of the event section offers Update the events (the same full Refresh), and the cell of a form the tracker now has says so. (5) The notes under Simunitions and PSC Agreement on the New event form and the Forms editor state the one rule. Build v11 notes: v11: the medical consent is an event form only, under the name Event medical consent (Tony, 12/15/26: "let's drop it, and we'll only keep those for individual events, and we'll name it as event medical consent"). (1) The Permission for Medical Treatment is no longer a main form (roster.js VERSION 42 gives it state "na" for every cadet), so it leaves PAPER and PAPER_KEYS: no paper list carries it, on a cadet's own code or on an event, and a list stored before this build that still names it is read without it (eventCadetInvite, evCadetForms and the finish screen of /waivers all keep only keys that PAPER has). The two filters that left it off when the packet had the event's own medical consent are gone with it. (2) The event form medtrip is named for what it is: short "Event medical consent", title "Event Medical Consent (Parent Permission / Consent to Medical Treatment)", the paper's own title kept in the parentheses. Its wording, its PDF, its version, who signs it and the 18 or older rule are unchanged, so every signature already made stays valid and rebuilds as before. Nothing else changes. Build v10 notes: v10: the event link is the catch-all, and a form completed online files itself (Tony, 12/15/26: "While a cadet and parent is doing event signatures, the waiver database should notice hey Addison is missing a photo release, let's go ahead and include that"; "Missing photo release would hold up complete as well since that's a main form"; "I agree paper forms should not hold up complete"; "Yes for auto file online forms"). (1) Catch-all: on every event whose code still works, a cadet's packet also takes each main form that can be signed online (ONLINE_KEYS: PSC Agreement, Photo Release, Simunitions) and that the main Waiver Tracker shows Missing or due for the re-sign at 18, whether or not the form is ticked on the event (evCadetForms, evNeedsMain). Such a form is kept in c.extra, beside c.forms, and every reader takes the two together (evPk, exported as packetForms): it counts toward Complete like any form of the packet, it is dropped again while unsigned once the tracker has the form, and once anyone has signed it, it moves into c.forms and never leaves. c.forms alone stays exactly what a page still running the older wv.js works out, so such a page (a browser tab left open since before this build) finds nothing to change and does not take the extra forms back off. The Photo Release joins EVENT_TRACKER, so an event signature marks the tracker, Clear signatures takes that mark back, and a paper mark made on the event reaches the tracker, as for the other two. Only a page that can read Cadet Records decides this, only for a cadet on the active roster, and an event whose code has expired keeps the list it had. A cell of such a form that a cadet does not need reads Not needed, already on file (evWhy); the New event form, the Forms editor and the line at the top of the event section say what the link now does. (2) Paper forms: the packet also carries the paper forms the tracker shows Missing or due for the re-sign at 18 (c.paper: Training Center, Release of Liability, and the Permission for Medical Treatment unless the packet has the event's own medical consent, which is the same form). eventCadetInvite passes them on, so the finish screen of /waivers lists them under Still needed on paper and a parent is asked which Release of Liability applies, exactly as under a cadet's own code. They never hold up Complete. evPacketKey adds the list only when there is one, so a packet with nothing owed reads as before. liabFor also looks at the answers given under event codes. (3) Auto-file: pMerge and evMerge write the tracker entry as Filed (fAt = the day the last signature came in, fBy 'Online signing', auto:1). pAutoFile, run after them on every load, does the same for what is already on the tracker as Received from online signing; it leaves a mark an advisor un-filed (noAuto, set by admin.html Build v66) and a mark made by a test signer. A form completed when the cadet was already 18, without the cadet's own signature made at 18 or older (a Simunitions release a parent signed alone, under a packet or code made while the cadet was a minor), does not file itself: it is marked Received, as before this build, with look:1 (pNeedsLook; pLooksOdd for marks already on the tracker). Clear and Clear signatures take a mark that filed itself back like a Received one; a mark an advisor filed by hand stays, as before. (4) After an independent review the same night: a cadet who is 18 by Cadet Records on a packet that stays on the minor rules gets no catch-all forms and no paper list (evPacketNow); an event whose code no longer works gains nothing and drops what the tracker now has; and evLoad runs evSync once more when evMerge marked something, so a form signed on one event comes off the cadet's list on another in the same load. BUILD is exported. Build v9 notes: v9: Add a scan is always in sight in the event cell dialog (Tony, 12/14/26: he saw the date signed and Mark received, saw no Add a scan, and closed the box). (1) The Copies on file block from wvpaper.js now shows for a form that can still be marked on paper, not only once it is marked or signed; its ctx carries mark (the form is not marked and not signed online in full) and part (partly signed online), and wvpaper.js Build v3 marks such a form received on paper when it saves a scan for it. (2) events.paper (the paper mark, unchanged) is exported for that, and for the form picker wvpaper.js now offers on an event. Nothing the signing page uses changes; waivers.html only loads this file under its new number. Build v8 notes: v8: paper with the date signed, the copies on file, and the rule for which forms a new event lists (Tony, 12/14/26). (1) Event cells open a dialog instead of a confirm: it says where the form stands, takes the paper mark with the date signed (required; the mark is { at, by, sAt }), and holds the Copies on file block from wvpaper.js. A paper copy can be recorded beside a form that was signed online; neither replaces the other, and the grid keeps the online line on top. A cell with a paper mark and no scan reads Scan needed. A paper Simunitions release or PSC Agreement still goes on the tracker as Received, now with the date signed, and taking the mark off takes that entry back while it is only Received. (2) Events made from this build on carry rules: 2. On those, a tracker form (Simunitions, PSC Agreement) is listed only for cadets who still need it: one that is good on the main Waiver Tracker either way, signed online or on paper, and not due for the re-sign at 18, is skipped with the reason onfile. Events made before this build keep the earlier rule (skipped only when signed online). A form marked as signed on paper stays in the cadet's packet like a signed one. (3) panel.copies(name, key, eventKey) lists every online copy of a form (the cadet's code, event packets, and earlier codes, read once per cadet by panel.loadOld), panel.copyPdf builds the PDF of one, and pPdf takes the status of an earlier code. (4) The panel hands its host to wvpaper.js and reads the scan list with every refresh; host.redraw, when the page gives one, redraws the tracker cells after it changes. (5) Deleting an event for good also removes the scans saved for that event's own forms. /waivers needs none of this and loads no new file. Build v7 notes: v7: paper marks on an event reach the signing page (Tony, 12/14/26: each cadet on the /waivers event list shows Complete or Incomplete, and a form turned in on paper counts). (1) The public event invite now carries, for each cadet, the forms marked as signed on paper (onPaper: the form keys only, never who took the paper or when), and the invite's fingerprint includes them, so a mark made before this build is written out the first time /admin or /sgt loads the events. A cadet with no paper mark reads exactly as before. (2) Marking or unmarking paper on the event grid rewrites the invite right away, so the signing page sees it the next time its list opens; if that write fails the next load of the events heals it. (3) eventCadetInvite passes onPaper along, and the new eventProgress(invite, signers) gives the signing page, for each cadet, the forms still to sign online, who is still needed, and whether the cadet is done: every form in the packet fully signed online or marked paper, the same rule as the tally on the event card. Nothing on /admin or /sgt looks or counts differently: status(), the grid, the tally, the tracker marks, and the PDFs are unchanged. Build v6 notes: v6: (1) The medical consent (medtrip) is for cadets under 18 only: a cadet 18 or older skips it (the cutoff was 21), because a parent cannot consent for an adult and the PSC Agreement already carries the cadet's own consent to emergency medical care. (2) The PSC Agreement (psc) can ride in an event packet like the Simunitions release: every cadet signs it again except those whose tracker entry came from online signing and is still good (not due for the re-sign at 18), and the event signature marks the tracker Received "Online: name" over any paper copy (EVENT_TRACKER is now sim and psc). (3) Packets reconcile themselves every time /admin or /sgt loads the events (evSync): each cadet's packet becomes what the rules say today (the forms on the event, the tracker, the cadet's age) under one hard rule, a form that already has a signature from that family never leaves the packet, so nothing already signed is hidden or lost. A cadet who has turned 18 moves to the adult packet only if the family has not started signing; a cadet the records now show as a minor always gets the minor packet, and a cadet whose birthdate cannot be seen keeps the age calls already made. Skipped when the tracker or Cadet Records cannot be read. The panel reads its status from the sealed entry, and the public invite is rewritten from it whenever the two differ (which also heals an invite a failed write left stale). (4) Admin: a Forms button on each open event edits which forms are on it, so the PSC Agreement can be added to an event already out. The grid shows a column for every form on the event or in any cadet's packet. (5) Approve card: when a cadet has no parent on file and two different parents signed, the first goes to the parent slot and the second to the second parent slot (they were both offered the first slot), and a second, different value for the same field starts unticked so it cannot silently replace the first. Update records now honors the ticks and the replace-a-parent choice: the handler looked the card up with closest('[data-wvocadet]'), which matched the button itself, so in Build v5 every listed item was written even when unticked and the replace choice was ignored. Every line on the card now carries its own field and value and the card carries the signed records it was built from, so only what is on screen is written or marked reviewed. Clear signatures (on a cadet code or an event) also removes the reviewed marks of the signatures it deletes, so what the family enters when signing again is offered (a phone keeps its signer token, so the second signing used to look already reviewed). (6) Clear signatures re-runs the packet rules for the event right away. (7) Tracker merges: a signature the tracker already holds from the same cadet code is not written again (a cadet who signed online as a minor and then turned 18 had it rewritten on every load), and an event's signature goes over the tracker only when it is the newer of the two, so a later paper re-sign at 18 or a later online signature stays. (8) Phone numbers are compared by their digits and written as 972-555-0101 (fmtPhone, samePhone): a number typed without dashes is no longer offered as a change on the approve card. (9) Home addresses: helpers for the four boxes on waivers.html Build v7 (addrParts, joinAddress, splitAddress, stateAbbr, zipOk); on the approve card the same address typed another way is not a change (addrKey), a street-only address that is the start of the one on file is not a change, and any other street-only address starts unticked. Build v5 notes: v5 (Tony's first live run of the Garland event): (1) capName(): names are saved and printed with the first letter of every word capitalized, however the family typed them (waivers.html Build v6 applies it before saving; the approve card applies it to names going into Cadet Records). (2) Test entries: a signer or cadet whose name has a word starting with "test", or a phone number with the 555 area code or 555-555-5555, is a test. Test signers show "(test)" in every status line, never mark the tracker Received, and never reach the Cadet Records card, so Tony can run a form through with a test family without touching real records. (3) The "New parent contacts" card is now "Cadet Records: changes from online signing": every sealed record from every code (onboarding and event packets) is read once on /admin and any value that differs from Cadet Records becomes a line to approve, checked by default: cadet phone, email, home address (new field), parent or second parent name, phone, email (the parent matched by name, or put into an empty slot; a third name gets a chooser), and the medical consent's address. Update records writes the checked values with records.save(obj, "Online: name") so roster.js VERSION 39 keeps the old values in the cadet's change history; Skip leaves the record alone. Records with nothing new are marked reviewed quietly. Build v4 notes: v4: event packets. One shared code per special event (first use: Active Shooter Simunitions Training at Garland ISD, 12/17/2026): /admin creates the event (title, date, location, forms, cadets from the active roster, closing day), every family enters the same code on /waivers, picks the cadet, and signs. Two new forms: gisd (the Garland ISD Training Center waiver, a flat PDF: the cadet signs its own lines and for a minor a parent or guardian signs an added line beneath; agency prefilled) and medtrip (Parent Permission / Consent to Medical Treatment, per trip: activity and date from the event, allergies / medical / medications box, address, two phone numbers; a parent signs for every cadet under 21). The Simunitions release (sim) can ride in the packet too: every cadet signs it again except those whose tracker entry already came from online signing, and the new online signature marks the tracker Received "Online: name" over any paper copy (the old entry kept under prev). A cadet who signs sim through their own code meanwhile is dropped from the packet (evSync). Event section (panel.events) on the Waiver Tracker (/admin) and the Waivers tab (/sgt): code, Copy link, Share, QR, per-cadet grid with Signed / Waiting / Paper / Not needed cells, paper marks by tap (both panels), Still missing filter; admin only: New event, Cadets (edit the list), PDF per cadet, All PDFs merged per form, Print still missing (letterhead PDF, CADET/EVENTWV V1), Clear signatures per cadet, Close / Reopen / Delete. decodeSigs now carries reg.cadet; eventStatus() groups signers by cadet and reuses status(). Needs roster.js VERSION 38 (esign.eventsGet/eventsMutate, node roster/wvEvents). The onboarding block names a Simunitions release signed through an event packet instead of showing it as waiting. Build v3 notes: v3: which paper Release of Liability version the family needs now comes from the online signing. waivers.html v3 asks every parent or guardian of a minor cadet which version applies (required, on the name screen) and stores the answer on their signing record (meta.liab); a tap on the finish screen updates it. status() returns liab: the latest parent answer (how: chosen), else, for families who signed before the question existed, the version the second-parent answer suggests (how: inferred), else adult for an adult cadet. panel.liabFor(name) hands it to the tracker dialogs on /admin and /sgt, which preselect a chosen version and say who chose it (an inferred one is only suggested, never preselected); the tracker row block names it while the paper release is still missing. Build v2 notes: v2: the /admin block lists who has signed, with Clear per person and Clear all, so someone who messed up can start over with the same code; clearing deletes those signatures and flips every tracker cell that had been auto-marked Received from them back to Missing (a cell already Filed is left alone and named in the toast). Build v1 notes: Online waiver signing (e-sign), shared by /waivers (public, no roster.js),
   /sgt, and /admin. Holds everything the three pages must agree on: the code recipe, the three online forms (wording,
   who signs, PDF field maps), the signature status rules, the envelope format, the PDF filling, and the panel block that
   /sgt and /admin show on each tracker row (code, status, Copy link, Share, QR, admin PDFs and contact merge).
   COUPLING: WV_SALT, WV_ITER, and derive() here are the only copy; /waivers, /sgt, and /admin all load this file, and
   roster.js holds none of it (roster.js only moves the sealed nodes). The code is the key: 8 characters from the same
   alphabet as the reference codes, PBKDF2 to a node id plus an AES key; nothing about a cadet is readable without it,
   and the signed records themselves are sealed to the reference RSA key, so only the full advisor passcode opens them.
   Firebase layout (all under roster/, written by the public page without any passcode):
     wvInvites/<id>  { blob:AES(code){ v, cadet, adult, forms, paper, parent:{name,phone,email}, cadetPhone, at, exp }, at, exp }
                     forms = the online forms still missing when the code was made; paper = the paper forms still missing
                     (PTC Release, Release of Liability; before Build v11 also Medical), listed on the finish screen with downloads.
     wvSigs/<id>/<token>  one subtree per signer device:
        reg   { s:AES(code){ role:'cadet'|'parent', name, at, ua }, t }
        meta  { s:AES(code){ second:true|false, at, liab:'married'|'divorced', liabAt, liabHow:'asked'|'tapped' }, t }
              (parents only; second: does a second parent also sign; liab: which Release of Liability version applies, v3)
        forms/<formKey>  { s:AES(code){ at, name, role }, e:RSA envelope to refPub { the full signed record }, t }
     wvCodes  records key, kept by roster.js (RPDRoster.esign): which code belongs to which cadet, plus contact merges.
   The signed record (inside e): { v, form, formVersion, id, token, role, cadet, name, phone, email, address, at,
     consent, consentAt, ua, sig:'data:image/png;base64,...', sigMode:'drawn'|'typed', second } */
(function (global) {
  'use strict';
  const WV_SALT = 'rpdcadets-waivers-v1';
  const WV_ITER = 100000;
  const WV_ALPHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';   // no I, L, O, 0, 1 (same as the reference codes)
  const WV_CODE_LEN = 8;
  const LINK_BASE = 'https://rpdcadets.com/waivers#';
  const ROOT = 'roster';
  const ONLINE_KEYS = ['psc', 'photo', 'sim'];
  const DAYS = 30;
  // Build v4: event packets. gisd and medtrip exist only inside an event code; sim is shared with the onboarding set.
  const EVENT_KEYS = ['gisd', 'medtrip', 'sim', 'psc'];   // Build v6: the PSC Agreement can ride in an event packet
  const EVENT_TRACKER = { sim: 'sim', psc: 'psc', photo: 'photo' };   // event forms that are also tracker waivers: the event signature overrides paper (v10: the Photo Release, which reaches an event through the catch-all)
  const BUILD = 14;
  const AUTO_BY = 'Online signing';   // v10: fBy of a tracker entry that filed itself when the last online signature came in
  const EV_CATCH_NOTE = 'A main form a cadet still owes that can be signed online (PSC Agreement, Photo Release, Simunitions) is added to that cadet\'s list by itself, on every event.';   // v10
  const DEFAULT_AGENCY = 'Richardson Police Department Public Safety Cadets';
  const GISD_LOCATION = 'Garland ISD Training Center, 1821 Old Gate Lane, Garland, TX 75042';
  const CONSENT = 'I agree to sign these forms electronically. My electronic signature has the same force and effect as my handwritten signature, and I can download a copy of what I sign.';
  const enc = new TextEncoder(), dec = new TextDecoder();

  /* ── forms ─────────────────────────────────────────────────────────────── */
  const FORMS = {
    psc: {
      key: 'psc', title: 'Public Safety Cadets Agreement and Legal Waiver', short: 'PSC Agreement',
      file: 'Public_Safety_Cadets_Agreement_and_Legal_Waiver.pdf', version: '2026-10-28',
      roles: (adult, second) => adult ? ['cadet'] : ['cadet', 'parent1'],
      fields: { cadet: ['name'], parent: ['name', 'phone', 'email'] },
      html: `
<h4>Agreement and Legal Waiver</h4>
<p>I declare that all statements on this enrollment form and attachments are true and complete to the best of my knowledge. I understand that false, misleading, or incomplete information shall be cause for disqualification or termination from the Public Safety Cadets program (hereinafter "Cadets Program"). I understand that my participation in the Cadets Program is voluntary and at an "at will" status; and that the sponsoring agency/organization, acting through its Cadets Program Unit, is free to discharge me without cause and I am free to discontinue participation in the program at any time. I understand the importance of providing accurate medical information, I certify that all information provided is accurate, and I acknowledge that there are no undisclosed physical limitations that would prevent me from participating in all aspects of the Cadets Program. I understand that participation in the Cadets Program involves the risk of personal injury, including death, due to the physical, mental, and emotional challenges of the Cadet Program activities. I agree that approved Mentors and program volunteers may provide transport during Cadets Program activities. I also understand that in the event of serious illness or injury, reasonable efforts will be made to contact the parent or guardian, if listed below.</p>
<h4>Agreement Assuming Risk of Injury or Damage, Waiver and Release of Claims</h4>
<p>With appreciation of the dangers and risks associated with the Cadets Program, I hereby release, acquit and forever discharge the Public Safety Cadets, the partnering agency/organization and its officers, agencies, and employees of and from any and all rights, claims, demands, actions, causes of action, damages, costs, losses of services, compensation, and debts, including attorney's fees (collectively "claims") which I may have against the Cadets Program, whether known or unknown, which result from, arise from, or are related in any way to my participation in the Cadets Program or any activities or events related thereto. I hereby agree to hold harmless Public Safety Cadets and the partnering agency/organization from and against any and all claims which result from, arise from, or are related in any way to my participation in the Cadets Program excluding only claims that are attributable to the gross negligence or willful misconduct of Public Safety Cadets and/or the partnering agency/organization.</p>
<p>Should I require emergency medical care while participating in the Cadet Program, I hereby give sponsoring agency/organization personnel my permission to use their judgment in obtaining care for me and I give permission to the medical care provider selected by the Cadet Program personnel to render medical care deemed necessary and appropriate. Such consent includes any x-ray examination, anesthetic, medical or surgical diagnostic or treatment and/or hospital service that may be rendered. I understand that Public Safety Cadets or the sponsoring agency/organization is not obligated to provide medical treatment and that any cost incurred for treatment provided which is not covered by insurance shall be my sole responsibility. I warrant that I understand the content of the foregoing authorization and release. My signature, hereon, is my own free act and it is my intention to be legally bound hereby.</p>
<h4>Waiver for Consent for Photographs</h4>
<p>I do hereby consent to being photographed, by professional and/or amateur photographers, while participating in any detail, event, function, or activity related to the Cadets Program. I also give my consent for the Public Safety Cadets and/or the partnering agency/organization, including any Division or unit therein to use my name, likeness, image, appearance, and biographical information ("Image"), in, on or in connection with any photographs, pictures, digital images, websites programs, printed materials and any and all media, whether now known or hereafter developed, throughout the world at any time, for the legitimate purposes of Public Safety Cadets. I hereby expressly waive all claims for royalties or other compensation related to any such use of my Image or related information and release Public Safety Cadets and the partnering agency/organization from any and all liability which may arise as a result of being photographed while participating in the Cadets Program, and for the subsequent use and display of the Image. I understand that this consent/waiver and release will remain in effect until such time that it is revoked, in writing, by me. Public Safety Cadets and the sponsoring agency/organization retains the right to use the aforementioned Image for the purposes stated herein, whether or not I continue to be involved in the Cadets Program, absent my written revocation of consent.</p>
<p>I understand that Public Safety Cadets shall have no obligation to use the Image, and that all creative decisions regarding the use of the Image shall be at the sole discretion of Public Safety Cadet's or the sponsoring agency/organization.</p>
<p>By signing below, all Cadet Applicants, Parents, Guardians, Partnering Agency/Organization Unit Mentors have read, understand, and agree to all conditions listed herein.</p>
<p>I acknowledge and agree that this Release &amp; Waiver is binding upon me, my heirs, assigns and legal representatives:</p>
<p class="wv-minor">If participant is a minor child, I, as his/her parent/legal guardian, agree on his/her behalf.</p>`
    },
    photo: {
      key: 'photo', title: 'Photo and Video Release', short: 'Photo Release',
      file: 'Photo_Video_Release.pdf', version: '2026-10-28',
      roles: (adult, second) => adult ? ['cadet'] : (second ? ['cadet', 'parent1', 'parent2'] : ['cadet', 'parent1']),
      fields: { cadet: ['name', 'phone', 'address'], parent: ['name', 'phone', 'email', 'address'] },
      html: `
<p>The Richardson Police Department may take photographs and videos of Cadets and those participating in our Richardson Police Department Public Safety Cadets program. These photos and videos are used for promotion of the program to the public. The Photo Release below is used to give permission for us to do this.</p>
<h4>Cadet</h4>
<p>I, <span class="wv-blank" data-blank="cadet">the cadet named above</span>, hereby authorize and consent to the use of my visual image by the City of Richardson and the Richardson Police Department Public Safety Cadets for appropriate purposes, including but not limited to: still photography, videotape, electronic and print publications, websites, and artificial intelligence (AI)-generated or AI-edited content, including the use of my likeness in AI-generated images, videos, or other media. I give this consent, irrevocably, with no claim for payment.</p>
<h4>Parent or legal guardian</h4>
<p class="wv-minor">If the person named above is under 18 years old, his or her parent or legal guardian must sign below.</p>
<p>I, <span class="wv-blank" data-blank="parent">the parent or guardian signing</span>, Parent/Guardian of <span class="wv-blank" data-blank="cadet">the cadet named above</span>, hereby authorize and consent to the use of his/her visual image by the City of Richardson and the Richardson Police Department Public Safety Cadets for appropriate purposes, including but not limited to: still photography, videotape, electronic and print publications, websites, and artificial intelligence (AI)-generated or AI-edited content, including the use of his/her likeness in AI-generated images, videos, or other media. I give this consent, irrevocably, with no claim for payment.</p>
<p class="wv-minor">If the parents are divorced, the signature of the other parent is also required unless sole legal custody has been granted to one parent.</p>`
    },
    sim: {
      key: 'sim', title: 'Non-Lethal Training Firearm (Simunitions) Release of Liability', short: 'Simunitions',
      file: 'Simunitions_NLTF_Waiver.pdf', version: '2026-10-28',
      roles: (adult, second) => adult ? ['cadet'] : (second ? ['parent1', 'parent2'] : ['parent1']),
      fields: { cadet: ['name'], parent: ['name', 'phone', 'email'] },
      html: `
<p>This Release applies to all of the Cadet's participation in Non-Lethal Training Firearm (NLTF) / Simunitions force-on-force scenario training, wherever and whenever it is conducted and regardless of location or facility, supervised by qualified instructors and range safety officers. I understand this training involves the discharge of non-lethal marking cartridges and carries inherent risks, including personal injury, welts, bruising, eye or skin injury, and in rare cases serious injury or death. I agree to use all required protective equipment, including approved eye and full-face protection, to follow instructor and range safety officer direction, and I understand no live firearms or ammunition are permitted in the training area.</p>
<p>With appreciation of these risks, and in consideration of the privilege of participation, I release, acquit, forever discharge, and covenant not to sue Public Safety Cadets, the Richardson Police Department, the City of Richardson, the partnering agency/organization, and the owner or operator of any facility or property where the training is conducted, and their officials, officers, agents, and employees, in both their public and private capacities (the "Released Parties"), from any and all claims, demands, causes of action, damages, costs, losses, and expenses, including attorney's fees, for personal injury, property damage, or death, whether known or unknown, arising in any way from this training, including any wrongful death claim pursuant to TEX. CIV. PRAC. &amp; REM. CODE ANN. ch. 71, et. seq. (Vernon 1986) and any survival action pursuant to TEX. CIV. PRAC. &amp; REM. CODE ANN. sec. 71.021 (Vernon 1986), excepting only claims attributable to the gross negligence or willful misconduct of the Released Parties.</p>
<p>I assume all risk of participation and agree to hold harmless, defend, and indemnify the Released Parties from all such claims. This Release does not waive the City of Richardson's governmental immunity or any other defense available under law. I represent that I am of sound mind, have read and understand this Release, and agree to its terms, which bind me, my heirs, assigns, and legal representatives.</p>
<h4>Section A: adult cadet (18 years and older)</h4>
<p class="wv-minor">Complete if the Cadet is 18 or older and signs for themselves.</p>
<h4>Section B: minor cadet (under 18), parent or legal guardian</h4>
<p class="wv-minor">One parent/guardian signs; a second signs only if parents are unmarried or divorced with shared rights.</p>`
    },
    /* Build v4: event packet forms. gisd and medtrip are only ever carried by an event code (see EVENT_KEYS); sim above is
       reused by events too, so a Simunitions release signed through an event is the same form as the onboarding one. */
    gisd: {
      key: 'gisd', title: 'Garland ISD Training Center Waiver', short: 'Garland ISD waiver',
      file: 'Garland_ISD_Training_Center_Waiver.pdf', version: '2026-11-09', event: true,
      roles: (adult, second) => adult ? ['cadet'] : ['cadet', 'parent1'],
      fields: { cadet: ['name'], parent: ['name'] },
      html: `
<h4>Acknowledgment, Release and Hold Harmless Agreement for Use of Garland ISD Training Center Facilities</h4>
<p>In order to participate in training utilizing the Garland ISD Training Center located at 1821 Old Gate Lane, City of Garland, Dallas County, Texas 75042, I, <span class="wv-blank" data-blank="cadet">the cadet named above</span>, agree and understand that I VOLUNTARILY AND WILLINGLY ASSUME THE RISK OF PERSONAL INJURY AND LOSS OF PROPERTY THAT MAY OCCUR AS A RESULT OF PARTICIPATING IN SUCH TRAINING.</p>
<p>I further agree to indemnify, defend, and hold harmless the Garland Independent School District, their officers, agents, employees, affiliates, successors and assigns from and against any and all losses, liabilities, damages, claims, fines, causes of action deficiencies, costs and expenses (including reasonable attorneys' fees and other litigation expenses) based upon, arising out of, or otherwise related to such training.</p>
<p>I further agree to release the Garland Independent School District from any and all liabilities, damages, claims, fines, causes of action, including but not limited to negligence, gross negligence, deficiencies, costs and expenses based upon, arising out of or otherwise related to my participation in such training, including but not limited to personal injury or the loss of any property I may use or bring to the training.</p>
<p>Agency name: <span class="wv-blank" data-blank="agency">Richardson Police Department Public Safety Cadets</span></p>
<p class="wv-minor">If the participant is under 18, a parent or legal guardian also signs this agreement on the participant's behalf.</p>`
    },
    medtrip: {
      key: 'medtrip', title: 'Event Medical Consent (Parent Permission / Consent to Medical Treatment)', short: 'Event medical consent',   // v11: named for what it is, signed for one event (Tony, 12/15/26); the paper's own title stays in the parentheses
      file: 'Parent_Permission_Medical_Consent.pdf', version: '2026-11-09', event: true,
      roles: (adult, second) => ['parent1'],
      fields: { cadet: ['name'], parent: ['name', 'phone', 'phone2', 'address', 'meds'] },
      html: `
<p class="wv-minor">For Cadets and guests under 21 years of age participating in a Public Safety Cadets trip or activity. A parent or legal guardian signs.</p>
<p><span class="wv-blank" data-blank="cadet">the cadet named above</span> has my permission to participate in <span class="wv-blank" data-blank="activity">the activity</span> on <span class="wv-blank" data-blank="date">the date</span>.</p>
<p>I know of no health or fitness restriction(s) that preclude his or her participation. In the event of illness or injury occurring to my son or daughter while involved in this activity, I consent to x-ray examination, anesthesia, medical, or surgical diagnostic procedures or treatment that is considered necessary in the best judgment of the attending physician and performed by or under the supervision of a member of the medical staff of the hospital furnishing medical services. It is understood that in the event of a serious illness or injury, reasonable efforts to reach me will be attempted.</p>
<p>In the event that I (we) cannot be contacted and the said participant shall, by reason of accident, illness or injury, require any character of medical treatment or surgery, including any and all diagnostic procedures or drugs related thereto, this instrument will authorize the Public Safety Cadets Executive Advisor, any Public Safety Cadets Associate Advisor or any sworn police officer of the Richardson Police Department, Richardson, Texas to consent to the medical treatment of said participant and to do each and every act necessary to provide for said medical treatment.</p>
<p class="wv-minor">Below this form you will list any and all allergies, medical problems, and medications used by the participant, your address, and the phone numbers where you can be reached during the time of this activity.</p>`
    }
  };
  const ROLE_LABEL = { cadet: 'the cadet', parent1: 'a parent or guardian', parent2: 'the second parent or guardian' };
  // Forms that stay on paper. The finish screen on /waivers lists the ones the tracker shows missing, with a download
  // for each, so a family that never got the paper copy can print it, have it notarized where needed, and hand it in.
  const PAPER = {
    ptc: { key: 'ptc', title: 'Police Training Center Waiver', file: 'PTC_Release_of_Liability.pdf', notary: true, who: 'The cadet and a parent or guardian sign in front of a notary.' },
    liability: { key: 'liability', title: 'Release of Liability', notary: true, who: 'Signed in front of a notary.',
      versions: [
        { id: 'adult', label: 'Adult cadet (18 or older)', file: 'Release_of_Liability_Adult.pdf' },
        { id: 'married', label: 'Minor cadet: married parents or a single guardian', file: 'Release_of_Liability_Minor_MarriedParents.pdf' },
        { id: 'divorced', label: 'Minor cadet: divorced parents', file: 'Release_of_Liability_Minor_DivorcedParents.pdf' }
      ] }
  };   // v11: the Permission for Medical Treatment is no longer a main form (roster.js VERSION 42), so no paper list carries it; a list stored before this build that still names it is read without it
  const PAPER_KEYS = ['ptc', 'liability'];

  /* ── codes and keys ────────────────────────────────────────────────────── */
  function normalizeCode(code) { return String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function formatCode(code) { const n = normalizeCode(code); return n.length === 8 ? n.slice(0, 4) + '-' + n.slice(4) : n; }
  function newCode() {
    let out = '';
    while (out.length < WV_CODE_LEN) {
      const buf = crypto.getRandomValues(new Uint8Array(32));
      for (let i = 0; i < buf.length && out.length < WV_CODE_LEN; i++) if (buf[i] < 248) out += WV_ALPHA[buf[i] % 31];
    }
    return out;
  }
  // code -> { id (32 hex chars), key (32 bytes) }
  async function derive(code) {
    const km = await crypto.subtle.importKey('raw', enc.encode(normalizeCode(code)), 'PBKDF2', false, ['deriveBits']);
    const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode(WV_SALT), iterations: WV_ITER, hash: 'SHA-256' }, km, 384));
    return { id: Array.from(bits.slice(0, 16)).map(b => b.toString(16).padStart(2, '0')).join(''), key: bits.slice(16, 48) };
  }
  function link(code) { return LINK_BASE + formatCode(code); }
  function b64ToArr(b64) { const bin = atob(b64); const a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return a; }
  function arrToB64(arr) { let s = ''; const a = new Uint8Array(arr); for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s); }
  // 'ivB64.ctB64', AES-GCM, raw 32-byte key: the same blob format roster.js uses everywhere
  async function keyEncrypt(plaintext, rawKeyBytes) {
    const key = await crypto.subtle.importKey('raw', rawKeyBytes, { name: 'AES-GCM' }, false, ['encrypt']);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(plaintext)));
    return arrToB64(iv) + '.' + arrToB64(ct);
  }
  async function keyDecrypt(blob, rawKeyBytes) {
    const [ivB64, dataB64] = String(blob).split('.');
    const key = await crypto.subtle.importKey('raw', rawKeyBytes, { name: 'AES-GCM' }, false, ['decrypt']);
    return dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64ToArr(ivB64) }, key, b64ToArr(dataB64)));
  }
  // RSA-OAEP envelope to the reference public key: a fresh AES key per record, sealed so only the full advisor passcode opens it
  async function envelope(plainJson, pubJwkTxt) {
    const pubKey = await crypto.subtle.importKey('jwk', JSON.parse(pubJwkTxt), { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt']);
    const aes = crypto.getRandomValues(new Uint8Array(32)), iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await crypto.subtle.importKey('raw', aes, { name: 'AES-GCM' }, false, ['encrypt']);
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(plainJson)));
    const ek = new Uint8Array(await crypto.subtle.encrypt({ name: 'RSA-OAEP' }, pubKey, aes));
    return arrToB64(ek) + '.' + arrToB64(iv) + '.' + arrToB64(ct);
  }
  function newToken() { const b = crypto.getRandomValues(new Uint8Array(12)); return Array.from(b).map(x => x.toString(16).padStart(2, '0')).join(''); }

  /* ── signer status ─────────────────────────────────────────────────────── */
  function normName(n) { return String(n || '').trim().replace(/\s+/g, ' ').toLowerCase(); }
  // Build v5: names are kept and printed with each word capitalized, however they were typed (the rest of each word stays as typed, so McDonald survives)
  function capName(s) {
    return String(s || '').trim().replace(/\s+/g, ' ').split(' ').map(word => word.split(/([\-'\u2019.])/).map(part => {
      if (!part || /^[\-'\u2019.]$/.test(part)) return part;
      if (part.length > 1 && part === part.toUpperCase() && part !== part.toLowerCase()) part = part.toLowerCase();   // ALL CAPS becomes Title case
      return part.charAt(0).toUpperCase() + part.slice(1);
    }).join('')).join(' ');
  }
  // Build v5: test entries. A name with a word starting "test" (Test Parent, tst testparent, Avery Testcase) or a 555 area code / 555-555-5555
  // phone number marks a test signer: shown as (test), never marks the tracker, never reaches the Cadet Records card.
  function isTestName(s) { return /(^|[^a-z])test/i.test(String(s || '')); }
  function isTestPhone(p) { let d = String(p || '').replace(/\D/g, ''); if (d.length === 11 && d[0] === '1') d = d.slice(1); return d.length >= 7 && (d.slice(0, 3) === '555' || d === '5555555555'); }
  /* Build v6: phone numbers are compared by their digits and kept as 972-555-0101 however they were typed, so 9725550101,
     (972) 555-0101 and 972.555.0101 are one number, not three. Anything that is not a plain 10-digit number (an extension,
     another country) is kept as typed. */
  function phoneKey(p) { let d = String(p || '').replace(/\D/g, ''); if (d.length === 11 && d[0] === '1') d = d.slice(1); return d; }
  function fmtPhone(p) {
    const raw = String(p || '').trim().replace(/\s+/g, ' '); const d = phoneKey(raw);
    return (d.length === 10 && /^[\d\s().+\-]+$/.test(raw)) ? d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6) : raw;
  }
  function samePhone(a, b) { const x = phoneKey(a), y = phoneKey(b); return (x || y) ? x === y : String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase(); }
  /* Build v6: a home address is asked for as street, city, state and ZIP (waivers.html) and kept as one line,
     "123 Main St, Richardson, TX 75081". */
  const US_STATES = { alabama: 'AL', alaska: 'AK', arizona: 'AZ', arkansas: 'AR', california: 'CA', colorado: 'CO', connecticut: 'CT', delaware: 'DE', 'district of columbia': 'DC', florida: 'FL', georgia: 'GA', hawaii: 'HI', idaho: 'ID', illinois: 'IL', indiana: 'IN', iowa: 'IA', kansas: 'KS', kentucky: 'KY', louisiana: 'LA', maine: 'ME', maryland: 'MD', massachusetts: 'MA', michigan: 'MI', minnesota: 'MN', mississippi: 'MS', missouri: 'MO', montana: 'MT', nebraska: 'NE', nevada: 'NV', 'new hampshire': 'NH', 'new jersey': 'NJ', 'new mexico': 'NM', 'new york': 'NY', 'north carolina': 'NC', 'north dakota': 'ND', ohio: 'OH', oklahoma: 'OK', oregon: 'OR', pennsylvania: 'PA', 'rhode island': 'RI', 'south carolina': 'SC', 'south dakota': 'SD', tennessee: 'TN', texas: 'TX', utah: 'UT', vermont: 'VT', virginia: 'VA', washington: 'WA', 'west virginia': 'WV', wisconsin: 'WI', wyoming: 'WY', 'puerto rico': 'PR', guam: 'GU', 'virgin islands': 'VI', 'american samoa': 'AS', 'northern mariana islands': 'MP' };
  const US_ABBR = new Set(Object.values(US_STATES).concat(['AA', 'AE', 'AP']));   // the states, DC, the territories, and the military codes
  // tx, Tx., Texas -> TX; '' when it is not a state
  function stateAbbr(s) { const v = String(s || '').trim().replace(/\./g, '').replace(/\s+/g, ' ').toLowerCase(); if (!v) return ''; if (v.length === 2) return US_ABBR.has(v.toUpperCase()) ? v.toUpperCase() : ''; return US_STATES[v] || ''; }
  function zipOk(z) { return /^\d{5}(-\d{4})?$/.test(String(z || '').trim()); }
  // Words typed all in lower case get a capital first letter (directions and PO in full capitals); anything typed with a capital
  // or a digit in it stays as typed (NE, 4B, McKinney).
  const CAP_UP = { n: 'N', s: 'S', e: 'E', w: 'W', ne: 'NE', nw: 'NW', se: 'SE', sw: 'SW', po: 'PO' };
  // v14: a word is a run of letters of any alphabet, so a letter with an accent no longer splits it (a street typed nino with the tilde came out Nin~O, capital O; found while testing accents, 12/23/26). Plain English text comes out exactly as before.
  function capWords(s) { return String(s || '').trim().replace(/\s+/g, ' ').replace(/[\p{L}\p{M}0-9'.]+/gu, w => /^\p{Ll}[\p{Ll}\p{M}']*\.?$/u.test(w) ? (CAP_UP[w.replace(/\./g, '')] || (w.charAt(0).toUpperCase() + w.slice(1))) : w); }
  /* The four boxes, cleaned. People type the whole address in the first box out of habit, so a street that already ends with
     the same ZIP, state or city has that tail taken off (the state and city only when the ZIP was there too or a comma sets
     them apart, so "100 Richardson Dr" in Richardson keeps its street name). */
  function addrParts(street, city, state, zip) {
    const tidy = v => String(v || '').trim().replace(/\s+/g, ' ').replace(/^[\s,]+|[\s,]+$/g, '');
    const re = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    let s = tidy(street); const c = tidy(city), z = String(zip || '').trim(); const st = stateAbbr(state) || tidy(state).toUpperCase();
    let cut = false, m;
    if (/^\d{5}/.test(z)) { m = new RegExp('[\\s,]+' + re(z.slice(0, 5)) + '(-\\d{4})?$').exec(s); if (m) { s = s.slice(0, m.index); cut = true; } }
    if (st) { const full = Object.keys(US_STATES).find(k => US_STATES[k] === st) || ''; m = new RegExp('([\\s,]+)(' + re(st) + (full ? '|' + re(full) : '') + ')\\.?$', 'i').exec(s); if (m && (cut || /,/.test(m[1]))) { s = s.slice(0, m.index); cut = true; } }
    if (c) { m = new RegExp('([\\s,]+)' + re(c) + '$', 'i').exec(s); if (m && (cut || /,/.test(m[1]))) s = s.slice(0, m.index); }
    s = tidy(s); if (cut && (s.toLowerCase() === c.toLowerCase() || s.toUpperCase() === st)) s = '';   // the street box held nothing but the tail
    return { street: capWords(s), city: capWords(c), state: st, zip: z };
  }
  function joinAddress(street, city, state, zip) { const p = addrParts(street, city, state, zip); return [p.street, p.city, [p.state, p.zip].filter(Boolean).join(' ')].filter(Boolean).join(', '); }
  // "123 Main St, Richardson, TX 75081" back into its four parts; null when it is not in that shape
  function splitAddress(a) {
    const m = /^(.*?),\s*([^,]+?),?\s+([A-Za-z]{2}|[A-Za-z][A-Za-z ]+?)\.?,?\s+(\d{5}(?:-\d{4})?)$/.exec(String(a || '').trim()); if (!m) return null;
    const st = stateAbbr(m[3]); return st ? { street: m[1].trim(), city: m[2].trim(), state: st, zip: m[4] } : null;
  }
  // Complete enough for a record: it ends with a ZIP code. A street-only entry ("123 Main St") is not.
  function addrComplete(a) { return /(^|[\s,])\d{5}(-\d{4})?$/.test(String(a || '').trim()); }
  // Two spellings of one address compare equal: case, punctuation and spacing are ignored, the usual words count the same as
  // their abbreviations (Street and St, North and N, Apartment and Apt, Texas and TX), and a ZIP+4 counts as its ZIP.
  const ADDR_WORDS = { street: 'st', avenue: 'ave', av: 'ave', drive: 'dr', lane: 'ln', road: 'rd', court: 'ct', circle: 'cir', boulevard: 'blvd', place: 'pl', trail: 'trl', parkway: 'pkwy', highway: 'hwy', terrace: 'ter', square: 'sq', north: 'n', south: 's', east: 'e', west: 'w', northeast: 'ne', northwest: 'nw', southeast: 'se', southwest: 'sw', apartment: 'apt', suite: 'ste', texas: 'tx' };
  function addrKey(a) { return String(a || '').toLowerCase().replace(/[.,#]/g, ' ').replace(/\s+/g, ' ').trim().replace(/(\d{5})-\d{4}$/, '$1').split(' ').map(w => ADDR_WORDS[w] || w).join(' '); }
  function nameTag(n) { return esc(n) + (isTestName(n) ? ' (test)' : ''); }
  // raw = the wvSigs/<id> node; returns one entry per signer device with the code-key stubs decoded
  async function decodeSigs(raw, key) {
    const out = [];
    for (const token of Object.keys(raw || {})) {
      const node = raw[token] || {}; let reg = null, meta = null; const forms = {};
      try { if (node.reg && node.reg.s) reg = JSON.parse(await keyDecrypt(node.reg.s, key)); } catch (e) { }
      try { if (node.meta && node.meta.s) meta = JSON.parse(await keyDecrypt(node.meta.s, key)); } catch (e) { }
      for (const k of Object.keys(node.forms || {})) {
        try { const st = JSON.parse(await keyDecrypt(node.forms[k].s, key)); st.t = node.forms[k].t || 0; st.hasEnv = !!node.forms[k].e; forms[k] = st; } catch (e) { }
      }
      if (!reg) continue;
      out.push({ token, role: reg.role, name: reg.name || '', cadet: reg.cadet || '', test: isTestName(reg.name) || isTestName(reg.cadet), at: reg.at || 0, t: (node.reg && node.reg.t) || 0, meta, forms });   // v4: cadet names the cadet on an event code; v5: test flag
    }
    return out.sort((a, b) => (a.at || 0) - (b.at || 0));
  }
  // Roles: the first cadet signer is the cadet; parent signers are grouped by name so a parent who continues on another
  // phone stays one person; the first parent name is parent1, the next is parent2. Same-role devices pool their forms.
  function assignRoles(signers) {
    const slots = { cadet: null, parent1: null, parent2: null };
    const merge = (slot, s) => {
      if (!slots[slot]) { slots[slot] = { name: s.name, tokens: [s.token], forms: {}, meta: s.meta || null, at: s.at }; }
      else { slots[slot].tokens.push(s.token); if (!slots[slot].meta && s.meta) slots[slot].meta = s.meta; if (s.meta && s.meta.second === true) slots[slot].meta = s.meta; }
      Object.keys(s.forms || {}).forEach(k => { const f = s.forms[k]; if (!slots[slot].forms[k] || (f.at || 0) < (slots[slot].forms[k].at || 0)) slots[slot].forms[k] = Object.assign({ token: s.token }, f); });
    };
    const parentsByName = [];
    (signers || []).forEach(s => {
      if (s.role === 'cadet') { merge('cadet', s); return; }
      if (s.role !== 'parent') return;
      const key = normName(s.name);
      let g = parentsByName.find(x => x.key === key);
      if (!g) { g = { key, list: [] }; parentsByName.push(g); }
      g.list.push(s);
    });
    parentsByName.slice(0, 2).forEach((g, i) => g.list.forEach(s => merge(i === 0 ? 'parent1' : 'parent2', s)));
    return { slots, extraParents: parentsByName.slice(2).map(g => g.list[0].name) };
  }
  function status(invite, signers) {
    const { slots, extraParents } = assignRoles(signers);
    const adult = !!(invite && invite.adult);
    const second = !adult && (!!slots.parent2 || (signers || []).some(s => s.meta && s.meta.second === true));
    const answered = (signers || []).some(s => s.meta && typeof s.meta.second === 'boolean');
    const forms = {}; let allComplete = true;
    ((invite && invite.forms) || []).forEach(k => {
      const F = FORMS[k]; if (!F) return;
      const needed = F.roles(adult, second);
      const signed = {}; let at = 0, by = [];
      needed.forEach(r => { const sl = slots[r]; if (sl && sl.forms[k]) { signed[r] = { at: sl.forms[k].at || 0, t: sl.forms[k].t || 0, name: sl.name, token: sl.forms[k].token, gone: sl.forms[k].hasEnv === false }; at = Math.max(at, sl.forms[k].at || 0); by.push(sl.name); } });
      const waiting = needed.filter(r => !signed[r]);
      const complete = waiting.length === 0;
      if (!complete) allComplete = false;
      forms[k] = { needed, signed, waiting, complete, at, by, title: F.title, short: F.short };
    });
    // Build v3: the paper Release of Liability version this family needs, and where that came from
    let liab = null;
    const picks = (signers || []).filter(s => s.role === 'parent' && s.meta && (s.meta.liab === 'married' || s.meta.liab === 'divorced'))
      .sort((a, b) => (b.meta.liabAt || 0) - (a.meta.liabAt || 0));
    if (adult) liab = { type: 'adult', how: 'adult', by: '', second: false };
    else if (picks.length) liab = { type: picks[0].meta.liab, how: 'chosen', by: picks[0].name || '', at: picks[0].meta.liabAt || 0, second };
    else if (answered || slots.parent2) liab = { type: second ? 'divorced' : 'married', how: 'inferred', by: '', second };
    return { adult, second, answered, slots, extraParents, forms, allComplete, liab };
  }
  function roleLabel(r) { return ROLE_LABEL[r] || r; }
  /* Build v4: event packets. The invite of an event code is { kind:'event', title, date, location, agency, forms, cadets:[{ name, adult,
     forms, skip }] }; eventCadetInvite() turns one cadet of it into the per-cadet shape status() and /waivers already understand, and
     eventStatus() runs status() per cadet over the signers that belong to that cadet (reg.cadet). */
  function isoAddYears(iso, n) { const p = String(iso || '').split('-').map(Number); if (p.length !== 3 || p.some(isNaN)) return null; return dateIso(new Date(p[0] + n, p[1] - 1, p[2], 12).getTime()); }
  function isAtLeast(dob, years) { const b = isoAddYears(dob, years); return !!b && dateIso() >= b; }
  function fmtIsoUS(iso) { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '')); return m ? (Number(m[2]) + '/' + Number(m[3]) + '/' + m[1]) : String(iso || ''); }
  function fmtIsoLong(iso) { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '')); if (!m) return String(iso || ''); return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }); }
  function eventCadetInvite(ev, c) {
    return { v: 2, kind: 'event', cadet: c.name, adult: !!c.adult, forms: evPk(c).filter(k => FORMS[k]), paper: ((c && c.paper) || []).filter(k => PAPER[k]),   // v10: forms = the packet plus the main forms the catch-all added; paper = the paper forms the tracker shows this cadet still owes (the finish screen lists them; they are not part of Complete)
      onPaper: ((c && c.onPaper) || []).filter(k => FORMS[k]),   // v7: the forms marked as signed on paper for this cadet (keys from the public invite)
      onFile: ((c && c.onFile) || []).filter(k => FORMS[k]),   // v12: the forms begun here that the main Waiver Tracker has on file: nothing more is needed for them (keys from the public invite)
      event: { key: ev.key || '', title: ev.title || '', date: ev.date || '', dateUS: fmtIsoUS(ev.date || ''), location: ev.location || '', agency: ev.agency || DEFAULT_AGENCY },
      parent: {}, parent2: {}, cadetPhone: '', cadetEmail: '' };
  }
  function eventStatus(inv, signers) {
    const byCadet = {};
    (signers || []).forEach(s => { const k = normName(s.cadet); (byCadet[k] = byCadet[k] || []).push(s); });
    const out = { cadets: {}, order: [] };
    ((inv && inv.cadets) || []).forEach(c => { if (!c || !c.name) return; const st = status(eventCadetInvite(inv, c), byCadet[normName(c.name)] || []); st.cadet = c; out.cadets[c.name] = st; out.order.push(c.name); });
    return out;
  }
  /* Build v7: what the signing page shows on an event's cadet list. For each cadet: the packet, the forms marked as signed
     on paper, the forms still to be signed online, which signers those are waiting on, and whether the cadet is done. Done
     means every form in the packet is fully signed online or marked paper, the same rule as the tally on the event card
     (evTally), so the list on /waivers and the count on /admin and /sgt agree. status() itself is untouched: it runs on the
     packet without the paper forms, and one form's result never depends on which other forms are in the packet. */
  function eventProgress(inv, signers) {
    const byCadet = {};
    (signers || []).forEach(s => { const k = normName(s.cadet); (byCadet[k] = byCadet[k] || []).push(s); });
    const out = { cadets: {}, order: [], total: 0, done: 0 };
    ((inv && inv.cadets) || []).forEach(c => {
      if (!c || !c.name) return;
      const full = eventCadetInvite(inv, c);
      const paper = full.forms.filter(k => full.onPaper.includes(k));
      const filed = full.forms.filter(k => full.onFile.includes(k) && !full.onPaper.includes(k));   // v12: already on file on the main Waiver Tracker; done, like a form turned in on paper
      const online = full.forms.filter(k => !full.onPaper.includes(k) && !full.onFile.includes(k));
      const st = status(Object.assign({}, full, { forms: online }), byCadet[normName(c.name)] || []);
      const left = online.filter(k => st.forms[k] && !st.forms[k].complete);
      const waiting = ['cadet', 'parent1', 'parent2'].filter(r => left.some(k => st.forms[k].waiting.includes(r)));
      const p = { name: c.name, forms: full.forms.slice(), paper, filed, online, left, waiting, done: left.length === 0 };
      out.cadets[c.name] = p; out.order.push(c.name); out.total++; if (p.done) out.done++;
    });
    return out;
  }
  // Build v3: short name of a Release of Liability version, without the Minor: prefix (the tracker's LIAB list when roster.js is loaded)
  function liabShort(t) { let s = ''; try { const f = (global.RPDRoster && RPDRoster.waivers && RPDRoster.waivers.LIAB || []).find(x => x[0] === t); if (f) s = f[2]; } catch (e) { s = ''; }
    if (!s) s = { married: 'married parents or single guardian', divorced: 'divorced parents', adult: 'adult' }[t] || t; return s.replace(/^Minor:\s*/, ''); }
  function dateIso(ms) { const d = new Date(ms || Date.now()); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function fmtDate(ms) { if (!ms) return ''; return new Date(ms).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
  function fmtDateTime(ms) { if (!ms) return ''; return new Date(ms).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  /* ── Build v14: text a PDF made here can print ───────────────────────────
     The standard PDF font holds only the letters of WinAnsi, and pdf-lib throws on any other. That is why a form typed
     with, say, Vietnamese accents had no PDF (found 12/17/26). Tony, 12/23/26: "remove the accents from the names".
     pdfPlain(s): a letter the font lacks is printed without its accent when that leaves letters the font has (the
     Vietnamese e with two accents prints e, the crossed d prints d); odd spaces and hyphens become plain ones; marks that
     take no room on the page are dropped. When that happens to any letter of a piece of text (one name, one address),
     the accents the font could have printed come off the rest of that piece too, so a name never prints half with
     accents and half without. A piece of text whose every letter is in the font prints exactly as typed, accents
     included, as it always has. A letter with no plain form (another script, an emoji) is left as it is.
     pdfText(s, tally) does the same and then puts a question mark in place of each such letter, so nothing typed can
     make a PDF fail. tally.plain counts the letters printed in a plain form, tally.lost the question marks.
     The set of letters the font holds (PDF_HAS) was read from pdf-lib 1.17.1 itself. */
  const PDF_HAS = '\\x20-\\x7E\\u00A0-\\u00FF\\u0152\\u0153\\u0160\\u0161\\u0178\\u017D\\u017E\\u0192\\u02C6\\u02DC\\u2013\\u2014\\u2018-\\u201A\\u201C-\\u201E\\u2020-\\u2022\\u2026\\u2030\\u2039\\u203A\\u20AC\\u2122';
  const PDF_KEEP = new RegExp('^[\\t\\n\\r' + PDF_HAS + ']*$');   // every letter prints as it is (tabs and line ends are pdf-lib's to lay out)
  const PDF_ONE = new RegExp('^[' + PDF_HAS + ']+$');
  const PDF_MARK = /[\u0300-\u036F\u1AB0-\u1AFF\u1DC0-\u1DFF\u20D0-\u20FF\uFE20-\uFE2F]/g;   // accents stored as their own letter
  const PDF_ACC = /[\u00C0-\u00C5\u00C7-\u00CF\u00D1-\u00D6\u00D9-\u00DD\u00E0-\u00E5\u00E7-\u00EF\u00F1-\u00F6\u00F9-\u00FD\u00FF\u0160\u0161\u0178\u017D\u017E]/g;   // the accented letters the font does hold
  // letters that have no accent to take off but do have a plain form
  const PDF_SWAP = { '\u0111': 'd', '\u0110': 'D', '\u0142': 'l', '\u0141': 'L', '\u0131': 'i', '\u0127': 'h', '\u0126': 'H', '\u0167': 't', '\u0166': 'T', '\u014B': 'n', '\u014A': 'N', '\u0138': 'k',
    '\u0259': 'e', '\u018F': 'E', '\u0253': 'b', '\u0181': 'B', '\u0257': 'd', '\u018A': 'D', '\u0199': 'k', '\u0198': 'K', '\u01B4': 'y', '\u01B3': 'Y', '\u025B': 'e', '\u0190': 'E', '\u0254': 'o', '\u0186': 'O', '\u0237': 'j',
    '\u02BB': "'", '\u02BC': "'", '\u02B9': "'", '\u2032': "'", '\u2033': '"', '\u2010': '-', '\u2011': '-', '\u2012': '-', '\u2015': '-', '\u2212': '-', '\u2044': '/' };
  function pdfWalk(s, tally, mark) {
    s = String(s == null ? '' : s);
    if (PDF_KEEP.test(s)) return s;
    try { s = s.normalize('NFC'); } catch (e) { }   // a letter typed as letter plus accent becomes the one letter, when there is one
    let out = '', deacc = false;   // deacc: an accent came off a letter of this piece of text
    for (const ch of s) {   // letter by letter, so a letter stored in two halves stays whole
      if (ch === '\t' || ch === '\n' || ch === '\r' || PDF_ONE.test(ch)) { out += ch; continue; }
      const cp = ch.codePointAt(0);
      if (cp < 0x20 || (cp >= 0x7F && cp <= 0x9F) || (cp >= 0x200B && cp <= 0x200F) || (cp >= 0x202A && cp <= 0x202E) || (cp >= 0x2060 && cp <= 0x2064) || cp === 0xFEFF || (cp >= 0xFE00 && cp <= 0xFE0F)) continue;   // takes no room on the page
      if ((cp >= 0x2000 && cp <= 0x200A) || cp === 0x202F || cp === 0x205F || cp === 0x3000 || cp === 0x1680 || cp === 0x2028 || cp === 0x2029) { out += ' '; continue; }   // a space by another name
      PDF_MARK.lastIndex = 0;
      if (PDF_MARK.test(ch)) { PDF_MARK.lastIndex = 0; deacc = true; if (tally) tally.plain++; continue; }   // an accent left on its own
      let to = PDF_SWAP[ch];
      if (to === undefined) {
        let dec = ''; try { dec = ch.normalize('NFKD').replace(PDF_MARK, ''); } catch (e) { dec = ''; }
        dec = Array.from(dec).map(x => (PDF_SWAP[x] !== undefined ? PDF_SWAP[x] : x)).join('');
        to = (dec && dec !== ch && PDF_ONE.test(dec)) ? dec : null;
      }
      if (to !== null) { out += to; if (/[A-Za-z]/.test(to)) deacc = true; if (tally) tally.plain++; }
      else if (mark) { out += '?'; if (tally) tally.lost++; }
      else out += ch;
    }
    if (deacc) out = out.replace(PDF_ACC, c => { if (tally) tally.plain++; try { return c.normalize('NFD').replace(PDF_MARK, ''); } catch (e) { return c; } });   // the rest of the piece follows
    return out;
  }
  function pdfPlain(s, tally) { return pdfWalk(s, tally, false); }
  function pdfText(s, tally) { return pdfWalk(s, tally, true); }
  function pdfLostNote(n) { return n ? 'Typed letters this PDF cannot print show as a question mark (' + n + ').' : ''; }

  /* ── PDF filling (pdf-lib) ─────────────────────────────────────────────── */
  // data = { cadet, sections:{ cadet:{name,phone,address,email,date,sig}, parent1:{...}, parent2:{...} } }
  // sig is a PNG data URL. Fields the signer never filled stay blank. The form is flattened on the way out.
  async function fillPdf(PDFLib, formKey, blankBytes, data) {
    const { PDFDocument, StandardFonts, rgb } = PDFLib;
    const doc = await PDFDocument.load(blankBytes);
    const page = doc.getPages()[0];
    const font = await doc.embedFont(StandardFonts.Helvetica);
    // v14: everything typed is brought to what the font can print before it goes on the form (pdfText); the caller's data is not changed
    const tally = { plain: 0, lost: 0 }; fillPdf.last = tally;
    const pt = v => (typeof v === 'string' ? pdfText(v, tally) : v);
    data = Object.assign({}, data, { cadet: pt(data.cadet) });
    if (data.event) data.event = Object.assign({}, data.event, { title: pt(data.event.title), dateUS: pt(data.event.dateUS), agency: pt(data.event.agency) });
    const sec = {};
    Object.keys(data.sections || {}).forEach(r => { const o = data.sections[r]; if (!o) { sec[r] = o; return; } const c = Object.assign({}, o); ['name', 'phone', 'phone2', 'email', 'address', 'meds', 'date'].forEach(k => { c[k] = pt(c[k]); }); sec[r] = c; });
    const S = r => sec[r] || null;
    const txt = (page, s, x, y, size) => { if (s) page.drawText(String(s), { x, y, size: size || 9, font, color: rgb(0.1, 0.1, 0.1) }); };
    // v4: shrink to fit a blank line (flat forms)
    const fitTxt = (page, s, x, y, size, maxW) => { if (!s) return; let sz = size; while (sz > 6 && font.widthOfTextAtSize(String(s), sz) > maxW) sz -= 0.5; page.drawText(String(s), { x, y, size: sz, font, color: rgb(0.1, 0.1, 0.1) }); };
    async function sigAt(page, s, x, y, w, h) {
      if (!s || !s.sig) return;
      try {
        const b64 = String(s.sig).split(',')[1]; const png = await doc.embedPng(b64ToArr(b64));
        const sc = Math.min(w / png.width, h / png.height); const dw = png.width * sc, dh = png.height * sc;
        page.drawImage(png, { x, y: y + (h - dh) / 2, width: dw, height: dh });
      } catch (e) { }
    }
    const form = doc.getForm();
    // v4: a value longer than the field's MaxLen lifts the limit instead of failing (the medical form caps every field at 100)
    const setField = (name, v) => { try { const f = form.getTextField(name); const str = v == null ? '' : String(v); try { f.setText(str); } catch (e) { try { f.setMaxLength(undefined); f.setText(str); } catch (e2) { try { f.setText(str.slice(0, 100)); } catch (e3) { } } } } catch (e) { } };
    const rectOf = name => { try { const f = form.getTextField(name); const w = f.acroField.getWidgets()[0]; const r = w.getRectangle(); return { x: r.x, y: r.y, w: r.width, h: r.height }; } catch (e) { return null; } };
    const sigField = async (name, s) => { const r = rectOf(name); if (!r) return; setField(name, ''); await sigAt(page, s, r.x + 2, r.y - 3, r.w - 4, r.h + 8); };
    if (formKey === 'photo') {
      const c = S('cadet'), p1 = S('parent1'), p2 = S('parent2');
      setField('f_1', data.cadet); setField('f_8', data.cadet);
      if (c) { setField('f_2', c.name); setField('f_4', c.address); setField('f_5', c.date); setField('f_6', c.phone); }
      if (p1) { setField('f_7', p1.name); setField('f_9', p1.name); setField('f_11', p1.address); setField('f_12', p1.date); setField('f_13', p1.phone); }
      if (p2) { setField('f_14', p2.name); setField('f_16', p2.address); setField('f_17', p2.date); setField('f_18', p2.phone); }
      form.updateFieldAppearances(font);
      await sigField('f_3', c); await sigField('f_10', p1); await sigField('f_15', p2);
      form.flatten();
    } else if (formKey === 'sim') {
      const c = S('cadet'), p1 = S('parent1'), p2 = S('parent2');
      const first = [c, p1, p2].filter(Boolean).sort((a, b) => (a.at || 0) - (b.at || 0))[0];
      setField('f_1', data.cadet); setField('f_2', first ? first.date : '');
      if (c) { setField('f_4', c.date); setField('f_5', c.name); }
      if (p1) { setField('f_7', p1.date); setField('f_8', p1.name); }
      if (p2) { setField('f_10', p2.date); setField('f_11', p2.name); }
      form.updateFieldAppearances(font);
      await sigField('f_3', c); await sigField('f_6', p1); await sigField('f_9', p2);
      form.flatten();
    } else if (formKey === 'psc') {
      // no fillable fields on the PSC form: text and signatures go on the blank lines (page is 612 x 792, origin bottom-left)
      const c = S('cadet'), p1 = S('parent1');
      if (c) { await sigAt(page, c, 132, 206, 190, 24); txt(page, c.date, 418, 207, 9.5); txt(page, c.name, 145, 179, 9.5); }
      if (p1) { await sigAt(page, p1, 166, 122, 158, 24); txt(page, p1.date, 418, 123, 9.5); txt(page, p1.name, 116, 86, 9.5); }
    } else if (formKey === 'gisd') {
      // Build v4. Flat PDF (no fields): the participant's name goes on the form's own lines, the cadet's signature on its
      // signature line, and for a minor a parent or guardian block is drawn beneath it (page 612 x 792, origin bottom-left).
      const c = S('cadet'), p1 = S('parent1');
      const agency = (data.event && data.event.agency) || DEFAULT_AGENCY;
      fitTxt(page, data.cadet, 86, 503, 10, 226);
      fitTxt(page, agency, 158, 225.5, 10, 286);
      fitTxt(page, data.cadet, 160, 130.5, 10, 286);
      if (c) { txt(page, c.date, 109, 178, 10); await sigAt(page, c, 140, 81, 300, 27); }
      if (p1) {
        const fontB = await doc.embedFont(StandardFonts.HelveticaBold);
        const ink = rgb(0.1, 0.1, 0.1), rule = rgb(0.25, 0.25, 0.25);
        page.drawText('PARENT OR GUARDIAN OF A PARTICIPANT UNDER 18, SIGNING ON THE PARTICIPANT\'S BEHALF', { x: 72, y: 60, size: 7, font: fontB, color: ink });
        page.drawText('DATE:', { x: 448, y: 60, size: 7.5, font: fontB, color: ink });
        txt(page, p1.date, 474, 60, 8);
        page.drawText('SIGNATURE:', { x: 72, y: 31, size: 9, font: fontB, color: ink });
        page.drawLine({ start: { x: 130, y: 29 }, end: { x: 318, y: 29 }, thickness: 0.6, color: rule });
        await sigAt(page, p1, 134, 31, 180, 24);
        page.drawText('PRINTED NAME:', { x: 328, y: 31, size: 9, font: fontB, color: ink });
        page.drawLine({ start: { x: 400, y: 29 }, end: { x: 540, y: 29 }, thickness: 0.6, color: rule });
        fitTxt(page, p1.name, 403, 31.5, 9, 135);
      }
    } else if (formKey === 'medtrip') {
      // Build v4. Fillable fields: f_1 participant, f_2 activity, f_3 activity date, f_4 allergies / medical problems /
      // medications (multiline), f_5 signature, f_6 date signed, f_7 address, f_8 and f_9 phone numbers for the activity.
      const p1 = S('parent1'); const ev = data.event || {};
      setField('f_1', data.cadet); setField('f_2', ev.title || ''); setField('f_3', ev.dateUS || '');
      if (p1) { setField('f_4', p1.meds || ''); setField('f_6', p1.date); setField('f_7', p1.address || ''); setField('f_8', p1.phone || ''); setField('f_9', p1.phone2 || ''); }
      // the allergies box is set to auto size on the form, which blows short text up to fill it; pick the largest size from 9 down that fits
      try {
        const f4 = form.getTextField('f_4'); const r4 = f4.acroField.getWidgets()[0].getRectangle(); const txt4 = (p1 && p1.meds) || '';
        const lines = (sz) => txt4.split(/\r?\n/).reduce((n, par) => { let line = '', c = 1; par.split(/\s+/).forEach(w => { const t = line ? line + ' ' + w : w; if (font.widthOfTextAtSize(t, sz) <= r4.width - 8) line = t; else { c++; line = w; } }); return n + c; }, 0);
        let sz = 9; while (sz > 6 && lines(sz) * sz * 1.18 > r4.height - 4) sz -= 0.5;
        // the form's DA strings are stored escaped, which pdf-lib cannot parse (it then auto-sizes the text), so the DA is written fresh
        try { f4.acroField.dict.set(PDFLib.PDFName.of('DA'), PDFLib.PDFString.of('/Helv ' + sz + ' Tf 0.1 0.1 0.1 rg')); } catch (e2) { f4.setFontSize(sz); }
      } catch (e) { }
      form.updateFieldAppearances(font);
      if (p1) { await sigField('f_5', p1); txt(page, 'Parent or guardian: ' + (p1.name || ''), 127, 296.5, 7.5); }
      form.flatten();
    }
    return await doc.save();
  }

  /* ── QR (qrcode-generator must be loaded on the page that asks for one) ── */
  function qrSvg(text) {
    if (typeof global.qrcode !== 'function') return '';
    const q = global.qrcode(0, 'M'); q.addData(text); q.make();
    return q.createSvgTag({ cellSize: 6, margin: 3, scalable: true });
  }

  /* ── panel block for /sgt and /admin ──────────────────────────────────────
     host = { admin:bool, rec(name)->Cadet Records entry or {}, sum(name)->waiver summary, toast(msg), rerender(),
              who()->string (name stamped on tracker marks), recSave(name, patch)->Promise (admin only) }
     Lifecycle: init(host) once; refresh() after every tracker render: fills every [data-wvo] placeholder. */
  const P = { host: null, codes: null, loading: false, sigs: {}, inv: {}, st: {}, envs: {}, ready: false, err: '', memo: {}, old: {} };   // v8: old = signatures under a cadet's earlier codes, read on demand (pLoadOld)
  // PBKDF2 is deliberately slow; remember each code's id and key for the session so Refresh does not re-derive every code
  async function pDerive(code) { if (!P.memo[code]) P.memo[code] = await derive(code); return P.memo[code]; }
  function pInit(host) { P.host = host; injectCss(); evBind(); if (global.RPDWvPaper) { try { RPDWvPaper.init(host); } catch (e) { } } }   // v4: the event section binds to its own host element; v8: wvpaper.js gets the same host
  async function pLoad() {
    if (!global.RPDRoster || !RPDRoster.esign) { P.err = 'esign module missing'; return; }
    try { P.codes = (await RPDRoster.esign.codesGet()) || { v: 1, cadets: {} }; P.err = ''; }
    catch (e) { P.codes = P.codes || { v: 1, cadets: {} }; P.err = 'codes'; }
    P.ready = true;
    // v8: the list of scanned paper copies (wvpaper.js): one small read, and the tracker cells are redrawn when it changed
    if (global.RPDWvPaper) { try { if (await RPDWvPaper.load()) { if (P.host.redraw) P.host.redraw(); else pFill(); } } catch (e) { } }
    const names = Object.keys(P.codes.cadets || {});
    for (const name of names) {
      const c = P.codes.cadets[name]; if (!c || !c.code || c.closed) continue;
      try {
        const d = await pDerive(c.code);
        const rawInv = await RPDRoster.esign.inviteGet(d.id);
        let inv = null;
        if (rawInv && rawInv.blob) { try { inv = JSON.parse(await keyDecrypt(rawInv.blob, d.key)); } catch (e) { inv = null; } }
        if (!inv) inv = { v: 1, cadet: name, adult: !!c.adult, forms: c.forms || [], parent: {}, at: c.at, exp: c.exp, missing: true };
        const raw = await RPDRoster.esign.sigsGet(d.id);
        const signers = await decodeSigs(raw, d.key);
        P.inv[name] = inv; P.sigs[name] = signers; P.st[name] = status(inv, signers);
        P.st[name]._id = d.id; P.st[name]._key = d.key; P.st[name]._raw = raw;
      } catch (e) { P.st[name] = null; }
    }
    await pMerge();
    await evLoad();   // v4: event packets (codes, statuses, packet sync, tracker override)
    await pAutoFile();   // v10: what is already Received from online signing files itself too
  }
  // Mark the tracker for every online form that now has all its signatures: Filed (v10: a form completed online files
  // itself; it was Received before, waiting for an advisor to file it). The decision is made
  // inside the mutate, against the freshly read tracker, so a mark made from the other panel (or a paper mark)
  // is never overwritten and nothing is marked twice.
  async function pMerge() {
    const cand = [];
    Object.keys(P.st).forEach(name => {
      const st = P.st[name]; if (!st) return;
      Object.keys(st.forms).forEach(k => { const f = st.forms[k]; if (f.complete) cand.push({ name, k, f, id: st._id }); });
    });
    if (!cand.length) return;
    const done = [];
    try {
      await RPDRoster.waivers.mutate(obj => {
        cand.forEach(x => {
          if (isTestName(x.name) || x.f.by.some(isTestName)) return;   // v5: a test signer never marks the tracker
          const rec = P.host.rec(x.name) || {};
          const c = obj.cadets[x.name] || {};
          if (c[x.k] && c[x.k].via === 'online' && c[x.k].wvId === x.id) return;   // v6: already recorded from this code (it may read Re-sign at 18 now; a new signature is what clears that)
          const stt = RPDRoster.waivers.status(x.k, c[x.k], rec.waiverSet, rec.dob);
          if (stt.state !== 'missing' && stt.state !== 'resign') return;   // paper, or already marked (from either panel)
          const prev = c[x.k];
          x.look = pNeedsLook(x.name, x.f);
          c[x.k] = x.look
            ? { s: 'received', rAt: dateIso(x.f.at), rBy: 'Online: ' + x.f.by.join(', '), look: 1, at: Date.now(), via: 'online', wvId: x.id, prev: (prev && prev.s) ? prev : undefined }   // v10: waits for an advisor (see pNeedsLook)
            : { s: 'filed', rAt: dateIso(x.f.at), rBy: 'Online: ' + x.f.by.join(', '), fAt: dateIso(x.f.at), fBy: AUTO_BY, auto: 1, at: Date.now(), via: 'online', wvId: x.id, prev: (prev && prev.s) ? prev : undefined };   // v10: filed as of the day the last signature came in
          obj.cadets[x.name] = c; done.push(x);
        });
        return done.length ? undefined : false;   // nothing to write: skip the save
      });
    } catch (e) { return; }
    if (!done.length) return;
    if (P.host.rerender) await P.host.rerender();
    if (P.host.toast) P.host.toast(pDoneMsg(done, false));
  }
  // v10: what the toast says once online forms were marked: filed, or waiting for an advisor (pNeedsLook)
  function pDoneMsg(done, onEvents) {
    const w = done.filter(x => x.look).length, f = done.length - w, where = onEvents ? ' on events' : '';
    if (done.length === 1) return (w ? 'Signed online, waiting for an advisor: ' : 'Signed online and filed: ') + FORMS[done[0].k].short + ' for ' + done[0].name + (onEvents ? ' (' + done[0].ev.title + ')' : '');
    if (!f) return w + ' forms signed online' + where + ', waiting for an advisor';
    return f + (f === 1 ? ' form' : ' forms') + ' signed online' + where + ' and filed' + (w ? ', ' + w + ' waiting for an advisor' : '');
  }
  /* v10: a completed online form that waits for an advisor instead of filing itself. The cadet was 18 or older on the day
     the last signature came in, and the cadet's own signature made at 18 or older is not on it: a Simunitions release a
     parent signed alone, or a form the cadet signed before the birthday, under an event packet or a code made while the
     cadet was a minor. A parent cannot sign for an adult, so the mark is Received, as every online mark was before this
     build, with look:1, and an advisor decides. It takes a birthdate in Cadet Records to tell; without one the form files.
     pLooksOdd asks the same of a mark already on the tracker, which only says who signed (rBy) and when it was
     completed (rAt). */
  function pB18(name) { try { const rec = P.host.rec(name) || {}; return rec.dob ? isoAddYears(rec.dob, 18) : null; } catch (e) { return null; } }
  function pNeedsLook(name, f) {
    const b18 = pB18(name); if (!b18 || !f || dateIso(f.at) < b18) return false;
    const own = f.signed && f.signed.cadet;
    return !own || dateIso(own.at) < b18;
  }
  function pLooksOdd(name, e) {
    const b18 = pB18(name); if (!b18 || !e || !e.rAt || String(e.rAt) < b18) return false;
    return !String(e.rBy || '').replace(/^Online:\s*/, '').split(/,\s*/).some(n => normName(n) === normName(name));
  }
  /* v10: a form completed online files itself (Tony, 12/15/26: "if someone completes it online, I think it should be auto
     filed"; "Yes for auto file online forms"). pMerge and evMerge write Filed from now on. This pass brings along what is
     already on the tracker as Received from online signing: marked before this build, or by a page still running the older
     file. The entry keeps its date (rAt, the day the last signature came in, which the re-sign at 18 check goes by) and
     takes it as its filed date. Left alone: a mark an advisor un-filed (noAuto; or still carrying auto, when it was un-filed
     on an admin page from before Build v66), a mark made by a test signer or for a test cadet, and a mark that waits for
     an advisor (look; one already on the tracker that fits pLooksOdd gets the flag here and stays Received). The decision
     is made inside the mutate, against the freshly read tracker; nothing is saved when there is nothing to change. */
  async function pAutoFile() {
    let n = 0;
    try {
      await RPDRoster.waivers.mutate(obj => {
        Object.keys(obj.cadets || {}).forEach(name => {
          const c = obj.cadets[name]; if (!c || typeof c !== 'object') return;
          Object.keys(c).forEach(k => {
            const e = c[k]; if (!e || e.via !== 'online' || e.s !== 'received' || e.noAuto || e.auto || e.look) return;   // auto on a Received entry: it filed itself once and an advisor un-filed it on a page from before Build v66
            if (isTestName(name) || isTestName(e.rBy)) return;
            if (pLooksOdd(name, e)) { e.look = 1; n++; return; }   // completed when the cadet was 18 or older, without the cadet's own signature: it stays Received for an advisor
            e.s = 'filed'; e.fAt = e.rAt || dateIso(); e.fBy = AUTO_BY; e.auto = 1; e.at = Date.now(); n++;
          });
        });
        return n ? undefined : false;
      });
    } catch (e) { return; }
    if (n && P.host.rerender) await P.host.rerender();
  }
  function pForms(name) {   // which online forms this cadet still needs, from the tracker
    const sum = P.host.sum(name); if (!sum) return [];
    return ONLINE_KEYS.filter(k => { const c = sum.cells[k]; return c && (c.state === 'missing' || c.state === 'resign'); });
  }
  function pPaper(name) {   // paper forms still missing, carried in the code so the finish screen can list them
    const sum = P.host.sum(name); if (!sum) return [];
    return PAPER_KEYS.filter(k => { const c = sum.cells[k]; return c && (c.state === 'missing' || c.state === 'resign'); });
  }
  async function pGenerate(name) {
    const rec = P.host.rec(name) || {}; const sum = P.host.sum(name);
    const forms = pForms(name); if (!forms.length) { P.host.toast('Nothing to sign online for ' + name); return; }
    const adult = !!(sum && sum.age && sum.age.adult);
    const code = newCode(); const d = await derive(code);
    const at = Date.now(), exp = at + DAYS * 86400000;
    const inv = { v: 1, cadet: name, adult, forms, paper: pPaper(name), parent: { name: rec.parentName || '', phone: rec.parentPhone || '', email: rec.parentEmail || '' }, parent2: { name: rec.parent2Name || '', phone: rec.parent2Phone || '', email: rec.parent2Email || '' }, cadetPhone: rec.phone || '', cadetEmail: rec.email || '', at, exp };
    const blob = await keyEncrypt(JSON.stringify(inv), d.key);
    await RPDRoster.esign.inviteSet(d.id, { blob, at, exp });
    P.codes = await RPDRoster.esign.codesMutate(obj => {
      const old = obj.cadets[name];
      if (old && old.code) { obj.history = obj.history || []; obj.history.push(Object.assign({ cadet: name, closedAt: at }, old)); }
      obj.cadets[name] = { code, id: d.id, at, exp, forms, adult, by: P.host.who ? P.host.who() : '' };
    });
    P.inv[name] = inv; P.sigs[name] = []; P.st[name] = status(inv, []); P.st[name]._id = d.id; P.st[name]._key = d.key; P.st[name]._raw = null;
    pFill(name);
  }
  async function pCancel(name) {
    const c = (P.codes.cadets || {})[name]; if (!c) return;
    if (!confirm('Cancel the online code for ' + name + '? Signatures already made stay on file; the link stops working.')) return;
    try { await RPDRoster.esign.inviteRemove(c.id); } catch (e) { }
    P.codes = await RPDRoster.esign.codesMutate(obj => { const old = obj.cadets[name]; if (old) { obj.history = obj.history || []; obj.history.push(Object.assign({ cadet: name, closedAt: Date.now() }, old)); } delete obj.cadets[name]; });
    delete P.st[name]; delete P.inv[name]; pFill(name);
  }
  function pFill(name) {
    document.querySelectorAll('[data-wvo]').forEach(el => { if (!name || el.dataset.wvo === name) el.innerHTML = pBlockHtml(el.dataset.wvo); });
    if (!name) evFill();   // v4
  }
  function pBlockHtml(name) {
    if (!P.ready) return '<div class="wvo"><span class="wvo-muted">Online signing: loading…</span></div>';
    const c = (P.codes && P.codes.cadets || {})[name]; const st = P.st[name];
    const need = pForms(name);
    if (!c || !c.code) {
      if (!need.length) return '';
      return `<div class="wvo"><button type="button" class="wvo-btn gen" data-wvoact="gen" data-wvoname="${esc(name)}">Online code</button><span class="wvo-muted">${need.map(k => FORMS[k].short).join(', ')} can be signed online</span></div>`;
    }
    const expired = c.exp && Date.now() > c.exp;
    let rows = '';
    if (st) {
      rows = Object.keys(st.forms).map(k => {
        const f = st.forms[k];
        if (f.complete) return `<span class="wvo-f ok">${esc(FORMS[k].short)}: signed ${esc(fmtDate(f.at))}${f.by.length ? ' by ' + f.by.map(nameTag).join(', ') : ''}</span>`;
        // v4: the same form may have been signed through an event packet (the tracker entry names that code)
        try { const te = P.host.entry ? P.host.entry(name, k) : null; const cell = ((P.host.sum(name) || {}).cells || {})[k]; if (te && te.via === 'online' && te.wvId && te.wvId !== st._id && cell && (cell.state === 'received' || cell.state === 'filed')) return `<span class="wvo-f ok">${esc(FORMS[k].short)}: signed online through an event packet${te.rAt ? ' ' + esc(fmtIsoUS(te.rAt)) : ''}</span>`; } catch (e) { }
        const have = Object.keys(f.signed).map(r => f.signed[r].name);
        return `<span class="wvo-f wait">${esc(FORMS[k].short)}: waiting on ${esc(f.waiting.map(roleLabel).join(' and '))}${have.length ? ' (signed by ' + have.map(nameTag).join(', ') + ')' : ''}</span>`;
      }).join('');
      if (st.extraParents.length) rows += `<span class="wvo-f wait">Extra parent signatures not counted: ${esc(st.extraParents.join(', '))}</span>`;
      // Build v3: which paper Release of Liability version the family needs, while that waiver is still missing on the tracker
      if (st.liab && st.liab.how !== 'adult') { let cell = null; try { cell = ((P.host.sum(name) || {}).cells || {}).liability || null; } catch (e) { cell = null; }
        if (!cell || cell.state === 'missing' || cell.state === 'resign') rows += st.liab.how === 'chosen'
          ? `<span class="wvo-f">Paper Release of Liability needed: ${esc(liabShort(st.liab.type))} version (${esc(st.liab.by || 'the parent')} chose it online)</span>`
          : `<span class="wvo-f">Paper Release of Liability: not asked online; the second-parent answer suggests the ${esc(liabShort(st.liab.type))} version</span>`; }
    } else rows = '<span class="wvo-f wait">Could not read the signing status right now.</span>';
    const pdfs = (P.host.admin && st) ? Object.keys(st.forms).filter(k => Object.keys(st.forms[k].signed).length).map(k => fGone(st.forms[k]) === 'all' ? `<span class="wvo-muted" style="align-self:center">${esc(FORMS[k].short)}: ${esc(goneText(name))}</span>` : `<button type="button" class="wvo-btn" data-wvoact="pdf" data-wvoname="${esc(name)}" data-wvoform="${k}">${esc(FORMS[k].short)} PDF${st.forms[k].complete ? '' : ' (partial)'}${fGone(st.forms[k]) === 'some' ? ' (part cleared)' : ''}</button>`).join('') : '';   // v13: a form whose signed records were all exported and cleared has no PDF to make; one cleared in part says so on its button
    // admin: who has signed, each with a Clear so that person can start over
    let people = '';
    if (P.host.admin && st) {
      const who = ['cadet', 'parent1', 'parent2'].filter(r => st.slots[r] && Object.keys(st.slots[r].forms).length);
      if (who.length) people = `<div class="wvo-people"><span class="wvo-muted">Signed so far:</span>${who.map(r => `<span class="wvo-person">${esc(st.slots[r].name)} (${r === 'cadet' ? 'cadet' : (r === 'parent1' ? 'parent or guardian' : 'other parent')})<button type="button" class="wvo-btn danger" data-wvoact="clear" data-wvoname="${esc(name)}" data-wvoslot="${r}">Clear</button></span>`).join('')}<button type="button" class="wvo-btn danger" data-wvoact="clearall" data-wvoname="${esc(name)}">Clear all</button></div>`;
    }
    return `<div class="wvo${st && st.allComplete ? ' done' : ''}">
      <div class="wvo-head"><span class="wvo-l">Online signing</span><span class="wvo-code">${esc(formatCode(c.code))}</span><span class="wvo-muted">${expired ? 'expired ' : 'expires '}${esc(fmtDate(c.exp))}${st && st.allComplete ? ' · all signed' : ''}</span></div>
      <div class="wvo-forms">${rows}</div>${people}
      <div class="wvo-acts">
        <button type="button" class="wvo-btn" data-wvoact="copy" data-wvoname="${esc(name)}">Copy link</button>
        <button type="button" class="wvo-btn" data-wvoact="share" data-wvoname="${esc(name)}">Share</button>
        <button type="button" class="wvo-btn" data-wvoact="qr" data-wvoname="${esc(name)}">QR</button>
        ${pdfs}
        <button type="button" class="wvo-btn" data-wvoact="refresh" data-wvoname="${esc(name)}">Refresh</button>
        <button type="button" class="wvo-btn" data-wvoact="new" data-wvoname="${esc(name)}">New code</button>
        <button type="button" class="wvo-btn danger" data-wvoact="cancel" data-wvoname="${esc(name)}">Cancel</button>
      </div></div>`;
  }
  async function pRefresh() {
    if (!P.host) return;
    pChangesCache = null;   // v5
    if (!P.loading) { P.loading = true; pFill(); try { await pLoad(); } finally { P.loading = false; } }
    pFill();
  }
  async function pAct(act, name, formKey, btn) {
    const c = (P.codes.cadets || {})[name];
    const url = c ? link(c.code) : '';
    try {
      if (act === 'gen' || act === 'new') { if (act === 'new' && !confirm('Issue a new code for ' + name + '? The old code stops working; signatures already made stay on file.')) return; btn.disabled = true; await pGenerate(name); return; }
      if (act === 'cancel') { await pCancel(name); return; }
      if (act === 'refresh') { btn.disabled = true; await pRefresh(); return; }
      if (act === 'copy') { await navigator.clipboard.writeText(url); P.host.toast('Link copied'); return; }
      if (act === 'share') { if (navigator.share) { await navigator.share({ title: 'Cadet waivers to sign', text: 'Richardson PD Public Safety Cadets: waivers for ' + name + ' to sign online. Code ' + formatCode(c.code), url }); } else { await navigator.clipboard.writeText(url); P.host.toast('Sharing is not available here; link copied instead'); } return; }
      if (act === 'qr') { qrPopup(url, formatCode(c.code), name); return; }
      if (act === 'pdf') { btn.disabled = true; try { await pPdf(name, formKey); } finally { btn.disabled = false; } return; }
      if (act === 'clear' || act === 'clearall') { btn.disabled = true; await pClear(name, act === 'clearall' ? 'all' : btn.dataset.wvoslot); return; }
    } catch (e) { if (P.host.toast) P.host.toast('That did not work: ' + (e && e.message ? e.message : e)); }
  }
  // Admin: delete one person's signatures (or all of them) so they can start over with the same code, then put the
  // tracker back for any cell that had been auto-marked from this code and is no longer complete.
  async function pClear(name, slot) {
    const st = P.st[name]; if (!st) return;
    const who = slot === 'all' ? 'everyone' : ((st.slots[slot] || {}).name || slot);
    if (!confirm('Delete the online signatures for ' + who + ' on ' + name + '? They can sign again with the same code. Tracker cells marked from those signatures go back to Missing.')) { pFill(name); return; }
    const gone = slot === 'all' ? null : ((st.slots[slot] || {}).tokens || []).slice();
    if (slot === 'all') await RPDRoster.esign.sigsClear(st._id);
    else for (const tok of ((st.slots[slot] || {}).tokens || [])) await RPDRoster.esign.sigsRemove(st._id, tok);
    await pUnreview(st._id, gone);   // v6
    const raw = await RPDRoster.esign.sigsGet(st._id);
    const signers = await decodeSigs(raw, st._key);
    const next = status(P.inv[name], signers); next._id = st._id; next._key = st._key; next._raw = raw;
    P.sigs[name] = signers; P.st[name] = next;
    // revert tracker marks that came from this code and are no longer earned (decided against the fresh tracker)
    const revert = [], filed = [];
    try {
      await RPDRoster.waivers.mutate(obj => {
        const c = obj.cadets[name] || {};
        ONLINE_KEYS.forEach(k => {
          const e = c[k]; if (!e || e.via !== 'online' || e.wvId !== st._id) return;
          if (next.forms[k] && next.forms[k].complete) return;
          if (e.s === 'filed' && !(e.auto && e.fBy === AUTO_BY)) { filed.push(FORMS[k].short); return; }   // v10: a mark that filed itself goes back with its signatures; one an advisor filed by hand stays
          let prev = e.prev; while (prev && prev.via === 'online' && prev.wvId === st._id) prev = prev.prev;   // never fall back onto a mark from this same code
          if (prev && prev.s) c[k] = prev; else delete c[k];
          revert.push(k);
        });
        if (!revert.length) return false;
        obj.cadets[name] = c;
      });
    } catch (e) { }
    if (P.host.rerender) await P.host.rerender(); else pFill(name);
    if (P.host.toast) P.host.toast('Signatures cleared for ' + who + (revert.length ? '; ' + revert.map(k => FORMS[k].short).join(', ') + ' back to Missing' : '') + (filed.length ? '. Already filed, left as is: ' + filed.join(', ') : ''));
  }
  function qrPopup(url, code, name) {
    let m = document.getElementById('wvoQr');
    if (!m) {
      m = document.createElement('div'); m.id = 'wvoQr'; m.className = 'wvo-qr';
      m.innerHTML = '<div class="wvo-qr-card"><button type="button" class="wvo-qr-x" aria-label="Close">&times;</button><div class="wvo-qr-svg"></div><div class="wvo-qr-code"></div><div class="wvo-qr-hint"></div></div>';
      document.body.appendChild(m);
      m.addEventListener('click', e => { if (e.target === m || e.target.classList.contains('wvo-qr-x')) m.classList.remove('show'); });
    }
    const svg = qrSvg(url);
    m.querySelector('.wvo-qr-svg').innerHTML = svg || '<div style="padding:30px;color:#5b6b82">QR library not loaded</div>';
    m.querySelector('.wvo-qr-code').textContent = code;
    m.querySelector('.wvo-qr-hint').textContent = 'rpdcadets.com/waivers · ' + name;
    m.classList.add('show');
  }
  // Admin: open the envelopes for one form and build the signed PDF
  async function pPdf(name, formKey, stIn, tag) {   // v8: stIn = the status read from an earlier code of this cadet; tag goes in the file name
    const st = stIn || P.st[name]; if (!st || !st.forms[formKey]) return;
    if (fGone(st.forms[formKey]) === 'all') { if (P.host.toast) P.host.toast('That copy was ' + goneText(name) + '.'); return; }   // v13
    if (!RPDRoster.references.isUnlocked()) throw new Error('needs the full advisor passcode');
    if (P.host.loadPdfLib) await P.host.loadPdfLib();
    const data = { cadet: name, sections: {} };
    const f = st.forms[formKey];
    for (const role of Object.keys(f.signed)) {
      const sig = f.signed[role]; const node = ((st._raw || {})[sig.token] || {}).forms || {};
      const env = node[formKey] && node[formKey].e; if (!env) continue;
      const rec = await RPDRoster.esign.open(env);
      data.sections[role] = { name: rec.name || sig.name, phone: rec.phone || '', email: rec.email || '', address: rec.address || '', date: fmtDateUS(rec.at || sig.at), at: rec.at || sig.at, sig: rec.sig || '' };
    }
    const blank = await (await fetch('/' + FORMS[formKey].file + '?v=' + encodeURIComponent(FORMS[formKey].version), { cache: 'force-cache' })).arrayBuffer();
    const bytes = await fillPdf(global.PDFLib, formKey, blank, data);
    if (fillPdf.last && fillPdf.last.lost && P.host.toast) P.host.toast(pdfLostNote(fillPdf.last.lost));   // v14
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
    a.download = (name.replace(/[^A-Za-z0-9]+/g, '_') + '_' + FORMS[formKey].short.replace(/[^A-Za-z0-9]+/g, '_') + '_signed' + (tag || '') + '.pdf');
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  }
  /* ── Build v8: every online copy of one form, for the "Copies on file" block (wvpaper.js) ──
     A main form can have been signed under the cadet's current code, through an event packet, and under earlier codes
     (those signatures stay in the database; pLoadOld reads them once per cadet). A form that belongs to one event has that
     event's copy only (pass the event key). Each entry: { src:'code'|'event'|'old', ev, id, title, at, complete, by:[names],
     waiting:[labels] }, newest first. Nothing is read here: it works from what the panel already holds. */
  /* v13: a signed record that was exported and cleared (cfile.js in /admin) leaves its status line and no sealed record.
     fGone: 'all' when every signature on the form is like that, 'some' when part of them are, '' otherwise.
     goneText: the words shown in place of a PDF button, with the day of the cadet's clear when the list of scans has it
     (each day, when there was more than one clear: the record was taken out on one of them). */
  function fGone(f) { const sg = f ? Object.keys(f.signed || {}).map(r => f.signed[r]) : []; const n = sg.filter(x => x && x.gone).length; return !n ? '' : (n === sg.length ? 'all' : 'some'); }
  function goneText(name) { let when = ''; try { when = (global.RPDWvPaper && RPDWvPaper.clearedWhen) ? RPDWvPaper.clearedWhen(name) : ''; } catch (e) { when = ''; } return 'exported and cleared' + (when ? ' ' + when : ''); }
  function pCopyOf(src, st, k, extra) {
    const f = st && st.forms && st.forms[k]; if (!f || !Object.keys(f.signed).length) return null;
    let at = 0; const by = Object.keys(f.signed).map(r => { at = Math.max(at, f.signed[r].at || 0); return f.signed[r].name; });
    return Object.assign({ src, at, complete: !!f.complete, by, waiting: f.waiting.map(roleLabel), gone: fGone(f) }, extra || {});   // v13: gone
  }
  function pCopies(name, key, evKey) {
    const out = [];
    const evCopy = ev => { const st = ev && E.st[ev.key]; const c = pCopyOf('event', st && st.cadets[name], key, { ev: ev.key, title: ev.title }); if (c) out.push(c); };
    if (evKey) { const ev = E.data && E.data.events && E.data.events[evKey]; if (ev) evCopy(ev); return out; }
    const cur = pCopyOf('code', P.st[name], key); if (cur) out.push(cur);
    Object.values((E.data && E.data.events) || {}).forEach(ev => { if (ev && ev.key) evCopy(ev); });
    (P.old[name] || []).forEach(o => { const c = pCopyOf('old', o.st, key, { id: o.id }); if (c) out.push(c); });
    return out.sort((a, b) => (b.at || 0) - (a.at || 0));
  }
  // The signatures made under a cadet's earlier codes (replaced or cancelled ones). One read per earlier code, each small,
  // made once per cadet when a dialog first asks. Returns true when a signed copy turned up.
  async function pLoadOld(name) {
    if (P.old[name]) return false;
    const hist = ((P.codes && P.codes.history) || []).filter(h => h && h.cadet === name && h.code);
    const list = [];
    for (const h of hist) {
      try {
        const d = await pDerive(h.code);
        if (list.some(o => o.id === d.id) || (P.st[name] && P.st[name]._id === d.id)) continue;
        const raw = await RPDRoster.esign.sigsGet(d.id);
        if (!raw || !Object.keys(raw).length) continue;
        const st = status({ v: 1, cadet: name, adult: !!h.adult, forms: h.forms || [] }, await decodeSigs(raw, d.key));
        st._id = d.id; st._key = d.key; st._raw = raw;
        list.push({ id: d.id, at: h.at || 0, st });
      } catch (e) { }
    }
    P.old[name] = list;
    return list.some(o => Object.keys(o.st.forms).some(k => Object.keys(o.st.forms[k].signed).length));
  }
  // Admin: the signed PDF of one online copy from pCopies
  async function pCopyPdf(copy, name, key) {
    if (!copy) return;
    if (copy.src === 'event') return evPdf(copy.ev, name, key);
    if (copy.src === 'code') return pPdf(name, key);
    const o = (P.old[name] || []).find(x => x.id === copy.id);
    if (o) return pPdf(name, key, o.st, '_earlier_code');
  }
  function fmtDateUS(ms) { const d = new Date(ms || Date.now()); return (d.getMonth() + 1) + '/' + d.getDate() + '/' + d.getFullYear(); }
  /* ── Cadet Records approve card (Build v5) ───────────────────────────────
     Every sealed record from every code (onboarding codes in P.st, event packets in E.st) is opened once on /admin. Any value that
     differs from Cadet Records becomes a line Tony can tick and apply: cadet phone, email, home address; parent or second parent
     name, phone, email (matched by name, else an empty slot, else a chooser); the medical consent's address. Records with nothing
     new are marked reviewed so they are not opened again. Test signers (isTestName / isTestPhone) never get here.
     Reviewed records are remembered in wvCodes.contacts under "<id>:<token>:<form>" (applied | skipped | same). */
  const REC_LABELS = { phone: 'Cadet phone', email: 'Cadet email', address: 'Home address', parentName: 'Parent / guardian name', parentPhone: 'Parent phone', parentEmail: 'Parent email', parent2Name: 'Second parent name', parent2Phone: 'Second parent phone', parent2Email: 'Second parent email' };
  function recLabel(f) { try { if (RPDRoster.records && RPDRoster.records.histLabel) return RPDRoster.records.histLabel(f); } catch (e) { } return REC_LABELS[f] || f; }
  let pChangesCache = null;
  async function pChanges(force) {
    if (pChangesCache && !force) return pChangesCache;
    const out = []; pChangesCache = out;
    if (!P.host.admin || !RPDRoster.references.isUnlocked()) return out;
    const done = (P.codes && P.codes.contacts) || {};
    const sources = [];
    const collect = (cadet, st, raw, id) => {
      ['cadet', 'parent1', 'parent2'].forEach(role => {
        const sl = st.slots[role]; if (!sl) return;
        Object.keys(sl.forms).forEach(k => { const sig = sl.forms[k]; const node = ((raw || {})[sig.token] || {}).forms || {}; const env = node[k] && node[k].e; if (env) sources.push({ cadet, id, token: sig.token, form: k, env, role, name: sl.name }); });
      });
    };
    Object.keys(P.st).forEach(name => { const st = P.st[name]; if (st) collect(name, st, st._raw, st._id); });
    Object.keys(E.st).forEach(key => { const st = E.st[key]; if (!st) return; Object.keys(st.cadets).forEach(name => collect(name, st.cadets[name], E.raw[key], E.id[key])); });
    const byCadet = {}, same = [];
    for (const src of sources) {
      const ckey = src.id + ':' + src.token + ':' + src.form; if (done[ckey]) continue;
      if (isTestName(src.cadet) || isTestName(src.name)) continue;
      let r; try { r = await RPDRoster.esign.open(src.env); } catch (e) { continue; }
      if (isTestName(r.name) || isTestPhone(r.phone) || isTestPhone(r.phone2)) continue;
      const rec = P.host.rec(src.cadet) || {};
      const c = byCadet[src.cadet] || (byCadet[src.cadet] = { cadet: src.cadet, items: [], unmatched: [], keys: [] });
      c.keys.push(ckey);
      const who = capName(r.name || src.name); const via = who + ' · ' + (FORMS[src.form] ? FORMS[src.form].short : src.form);
      const clean = v => String(v || '').trim().replace(/\s+/g, ' ');
      if (!c.slotNames) c.slotNames = { parent: clean(rec.parentName), parent2: clean(rec.parent2Name) };   // v6: who holds each parent slot during this pass
      const add = (field, to) => {
        const isPhone = field === 'phone' || field.endsWith('Phone'), isAddr = field === 'address';
        to = clean(isPhone ? fmtPhone(to) : to); if (!to) return; const from = clean(rec[field]);
        const eq = (a, b) => field.endsWith('Name') ? normName(a) === normName(b) : (isPhone ? samePhone(a, b) : (isAddr ? addrKey(a) === addrKey(b) : a.toLowerCase() === b.toLowerCase()));
        const partial = isAddr && !addrComplete(to);   // street only: no city, state, or ZIP
        const within = other => partial && addrKey(other).startsWith(addrKey(to) + ' ');   // the same place with less of it typed
        if (eq(from, to) || within(from)) return;   // v6: the same number or the same place typed another way is not a change
        if (c.items.some(i => i.field === field && (eq(i.to, to) || within(i.to)))) return;
        if (isAddr && !partial) c.items = c.items.filter(i => !(i.field === 'address' && i.partial && addrKey(to).startsWith(addrKey(i.to) + ' ')));   // the full address replaces its own street-only version
        // v6: a second, different value for one field starts unticked, and so does a street-only address
        c.items.push({ field, label: recLabel(field), from, to, who, via, partial, alt: c.items.some(i => i.field === field && !i.alt && !i.partial) });
      };
      if (src.role === 'cadet') { add('phone', r.phone); add('email', r.email); add('address', r.address); }
      else {
        const sn = c.slotNames;
        const pre = normName(sn.parent) === normName(who) ? 'parent' : (normName(sn.parent2) === normName(who) ? 'parent2' : (!sn.parent ? 'parent' : (!sn.parent2 ? 'parent2' : '')));
        if (pre && !sn[pre]) sn[pre] = who;   // v6: an empty slot this signer takes stays theirs, so a second new parent goes to the other slot
        if (!pre) { if (!c.unmatched.some(u => normName(u.name) === normName(who))) c.unmatched.push({ name: who, phone: fmtPhone(clean(r.phone)), email: clean(r.email), via }); }
        else { add(pre + 'Name', who); add(pre + 'Phone', r.phone); add(pre + 'Email', r.email); }
        add('address', r.address);
      }
    }
    Object.values(byCadet).forEach(c => { if (c.items.length || c.unmatched.length) out.push(c); else same.push(...c.keys); });
    if (same.length) { try { P.codes = await RPDRoster.esign.codesMutate(obj => { obj.contacts = obj.contacts || {}; same.forEach(k => obj.contacts[k] = 'same'); }); } catch (e) { } }
    out.sort((a, b) => a.cadet.localeCompare(b.cadet));
    return out;
  }
  async function pContactsHtml() {
    const list = await pChanges(true); if (!list.length) return '';
    const rec = n => P.host.rec(n) || {};
    return `<div class="wvo-contacts"><div class="wvo-l">Cadet Records: changes from online signing</div>
      <div class="wvo-muted">What families entered that differs from Cadet Records. Untick anything you do not want, then Update records; the old values stay in the cadet's change history. Skip leaves the record as it is.</div>${list.map(c => `
      <div class="wvo-contact" data-wvocadet="${esc(c.cadet)}" data-wvokeys="${esc(JSON.stringify(c.keys))}"><div><b>${esc(c.cadet)}</b></div>
      ${c.items.map((it, i) => `<label class="wvo-chg"><input type="checkbox"${(it.alt || it.partial) ? '' : ' checked'} data-wvoitem="${i}" data-wvofield="${esc(it.field)}" data-wvoto="${esc(it.to)}" data-wvowho="${esc(it.who)}"><span><b>${esc(it.label)}:</b> ${it.from ? '<s>' + esc(it.from) + '</s> ' : ''}${esc(it.to)}<small>${esc(it.via)}${it.partial ? ' · no city, state, or ZIP; left unticked' : (it.alt ? ' · a different value from another form; tick it to use this one instead' : '')}</small></span></label>`).join('')}
      ${c.unmatched.map((u, i) => `<div class="wvo-chg"><span><b>${esc(u.name)}</b>${u.phone ? ' · ' + esc(u.phone) : ''}${u.email ? ' · ' + esc(u.email) : ''}<small>${esc(u.via)}: not the parent or second parent on file, and both slots are taken</small>
        <select class="wvo-sel" data-wvou="${i}" data-wvoname="${esc(u.name)}" data-wvophone="${esc(u.phone)}" data-wvoemail="${esc(u.email)}"><option value="">Leave the record as it is</option><option value="parent">Replace parent / guardian (${esc(rec(c.cadet).parentName || 'empty')})</option><option value="parent2">Replace second parent (${esc(rec(c.cadet).parent2Name || 'empty')})</option></select></span></div>`).join('')}
      <div class="wvo-acts"><button type="button" class="wvo-btn go" data-wvoc="apply" data-wvocadet="${esc(c.cadet)}">Update records</button><button type="button" class="wvo-btn" data-wvoc="skip" data-wvocadet="${esc(c.cadet)}">Skip</button></div></div>`).join('')}</div>`;
  }
  // Build v6: Update records and Skip act on what the card on screen shows. The ticked lines and the replace choices are read
  // from the card itself (each carries its field and value), and only the signed records that card was built from are marked
  // reviewed, so a signature that came in after the card was drawn is still offered the next time.
  // Build v6: the reviewed marks (wvCodes.contacts, "<code id>:<signer token>:<form>") of signatures that were just deleted go with
  // them (tokens = null: every signer under that code), so what the person enters when signing again is offered on the card.
  async function pUnreview(id, tokens) {
    try {
      P.codes = await RPDRoster.esign.codesMutate(obj => {
        const m = obj.contacts; if (!m) return false; let n = 0;
        Object.keys(m).forEach(k => { const p = k.split(':'); if (p[0] === id && (!tokens || tokens.includes(p[1]))) { delete m[k]; n++; } });
        return n ? undefined : false;
      });
      pChangesCache = null;
    } catch (e) { }
  }
  async function pContactAct(cadet, which, btn) {
    const card = btn && btn.closest('.wvo-contact');
    if (!card) { evToast('Could not read the card; reload the page and try again'); if (btn) btn.disabled = false; return; }   // never write blind
    let keys = []; try { keys = JSON.parse(card.dataset.wvokeys || '[]'); } catch (e) { keys = []; }
    const patch = {}; const names = []; const by = n => { if (n && !names.includes(n)) names.push(n); };
    if (which === 'apply') {
      card.querySelectorAll('input[data-wvofield]').forEach(cb => { if (!cb.checked) return; patch[cb.dataset.wvofield] = cb.dataset.wvoto || ''; by(cb.dataset.wvowho); });
      card.querySelectorAll('select[data-wvou]').forEach(sel => { const pre = sel.value; if (!pre) return; patch[pre + 'Name'] = sel.dataset.wvoname || ''; if (sel.dataset.wvophone) patch[pre + 'Phone'] = sel.dataset.wvophone; if (sel.dataset.wvoemail) patch[pre + 'Email'] = sel.dataset.wvoemail; by(sel.dataset.wvoname); });
      if (!Object.keys(patch).length) { evToast('Nothing ticked; use Skip to leave the record as it is'); if (btn) btn.disabled = false; return; }
      await P.host.recSave(cadet, patch, 'Online: ' + names.join(', '));
    }
    if (keys.length) P.codes = await RPDRoster.esign.codesMutate(obj => { obj.contacts = obj.contacts || {}; keys.forEach(k => obj.contacts[k] = which === 'skip' ? 'skipped' : 'applied'); });
    pChangesCache = null;
    if (P.host.rerender) P.host.rerender();
  }
  function pBind(container) {
    (container || document).addEventListener('click', e => {
      const b = e.target.closest('[data-wvoact]');
      if (b) { pAct(b.dataset.wvoact, b.dataset.wvoname, b.dataset.wvoform, b); return; }
      const cb = e.target.closest('[data-wvoc]');
      if (cb) { cb.disabled = true; pContactAct(cb.dataset.wvocadet, cb.dataset.wvoc, cb); }   // v5: per cadet
    });
  }
  /* ── Event packets (Build v4) ─────────────────────────────────────────────
     One shared code per special event. The public invite (wvInvites/<id>, blob under the code key) carries the event and
     the cadets on it, each with the forms that cadet still needs; every family enters the same code on /waivers, picks
     the cadet, and signs. Signatures sit under wvSigs/<event id>/<token> exactly like a cadet code, with reg.cadet
     naming the cadet each signer belongs to. roster/wvEvents (records key, roster.js esign.eventsGet/eventsMutate):
       { v:1, events:{ <key>: { key, code, id, title, date:'YYYY-MM-DD', location, agency, forms:[...], at, exp, by,
                                 closed, closedAt, cadets:{ <name>: { adult, forms:[...], skip:{ sim:'online', medtrip:'age' } } },
                                 paper:{ <name>: { <formKey>: { at, by } } } } } }
     Tracker: a Simunitions release signed through an event is the same form as the onboarding one, so it marks the
     cadet's tracker cell Received "Online: name" even over a paper copy (Tony, 11/09/26: the new online signature
     overrides paper), keeping the old entry underneath as history. A cadet who signs it through their own code in the
     meantime drops it from the packet. */
  const E = { data: null, st: {}, inv: {}, invStored: {}, raw: {}, id: {}, key: {}, filter: {}, open: {}, form: false, err: '', bound: false, showGone: false };   // v6: invStored = fingerprint of the public invite as last read or written; v14: showGone = /admin is showing the deleted events
  function evHostEl() { return document.getElementById((P.host && P.host.eventsHost) || 'wveHost'); }
  function evActive() { try { return RPDRoster.activeSorted().map(p => ({ name: p.name, rank: p.rank || '' })); } catch (e) { return []; } }
  function evRank(name) { const p = evActive().find(x => x.name === name); return p ? p.rank : ''; }
  function evToast(m) { if (P.host && P.host.toast) P.host.toast(m); }
  function fileSafe(s) { return String(s || '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, ''); }
  function dlBytes(bytes, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); }
  // A fresh read of the tracker (another device may have marked something since this page loaded); null when unreadable.
  async function evTracker() { try { return await RPDRoster.waivers.get(); } catch (e) { return null; } }
  function evTrackerEntry(name, k, tr) { if (tr && tr.cadets) return (tr.cadets[name] || {})[k]; return P.host.entry ? P.host.entry(name, k) : null; }
  // The tracker's entry for one of the tracker forms (Simunitions, PSC Agreement) came from online signing and is still good
  // (received or filed, not due for the re-sign at 18): that cadet does not sign it again.
  function evOnline(name, k, tr) {
    try {
      const tk = EVENT_TRACKER[k]; if (!tk) return false;
      const e = evTrackerEntry(name, tk, tr); if (!e || e.via !== 'online') return false;
      const rec = P.host.rec(name) || {}; const stt = RPDRoster.waivers.status(tk, e, rec.waiverSet, rec.dob);
      return stt.state === 'received' || stt.state === 'filed';
    } catch (e) { return false; }
  }
  // v8: the tracker form is good on the main Waiver Tracker either way, signed online or on paper (an old Cadet Records
  // checkmark included), and not due for the re-sign at 18, so the cadet is not asked for it again at the event (Tony,
  // 12/14/26: paper on file counts). v12: on every event, whenever it was made (Tony, 12/15/26: "Events and main should
  // communicate and auto do what the other does"). Before, only events made from Build v8 on (rules: 2) went by this.
  function evOnFile(name, k, tr) {
    try {
      const tk = EVENT_TRACKER[k]; if (!tk) return false;
      const rec = P.host.rec(name) || {}; const stt = RPDRoster.waivers.status(tk, evTrackerEntry(name, tk, tr), rec.waiverSet, rec.dob);
      return stt.state === 'received' || stt.state === 'filed';
    } catch (e) { return false; }
  }
  // v10: the pieces the catch-all goes by. Cadet Records readable on this page; an event whose code still works; and the main
  // Waiver Tracker's word on one of a cadet's main forms (true when it is Missing or due for the re-sign at 18).
  function evRecsOk() { try { return !!(RPDRoster.records && RPDRoster.records.isUnlocked && RPDRoster.records.isUnlocked()); } catch (e) { return false; } }
  function evLive(ev) { return !!ev && !ev.closed && !(ev.exp && Date.now() > ev.exp); }
  function evNeedsMain(name, k, tr) {
    try { const rec = P.host.rec(name) || {}; const stt = RPDRoster.waivers.status(k, evTrackerEntry(name, k, tr), rec.waiverSet, rec.dob); return stt.state === 'missing' || stt.state === 'resign'; } catch (e) { return false; }
  }
  // v10: why a form is not in a cadet's packet: the reason kept with the packet, or, for a main form that rides on events
  // through the catch-all, "on file" when the main Waiver Tracker has it.
  function evWhy(ev, name, k) {
    const why = ((((ev && ev.cadets) || {})[name] || {}).skip || {})[k]; if (why) return why;
    try { if (ONLINE_KEYS.includes(k)) { const cell = ((P.host.sum(name) || {}).cells || {})[k]; if (cell && (cell.state === 'received' || cell.state === 'filed')) return 'onfile'; } } catch (e) { }
    return '';
  }
  // v10: a cadet's whole list on an event: the packet's own forms plus the main forms the catch-all added (c.extra). Every
  // reader goes through this. c.forms alone is what a page running an older wv.js still works out by itself.
  function evPk(c) { const a = (c && c.forms) || [], x = (c && c.extra) || []; return x.length ? evOrder(a.concat(x)) : a; }
  // Canonical order for packet forms and grid columns: the EVENT_KEYS order, anything else after it.
  function evOrder(keys) { const set = new Set(keys); return EVENT_KEYS.filter(k => set.has(k)).concat(Array.from(set).filter(k => !EVENT_KEYS.includes(k))); }
  // Every form on the event or in any cadet's packet (a signed form stays in a packet even after it is taken off the event).
  function evCols(ev) { const all = (ev.forms || []).slice(); Object.values(ev.cadets || {}).forEach(c => evPk(c).forEach(k => { if (!all.includes(k)) all.push(k); })); return evOrder(all).filter(k => FORMS[k]); }   // v10: evPk, so a form the catch-all added gets its column
  // Which of the event's forms a cadet needs, and why any are skipped: a tracker form already signed online ('online'), the
  // medical consent for a cadet 18 or older ('adult'; a parent cannot consent for an adult, and the PSC Agreement carries the
  // cadet's own consent to emergency care). Older entries may carry 'age' (21 or older) from Build v4 and v5.
  // cur is the cadet's packet as it stands, when there is one: a cadet whose birthdate cannot be seen right now keeps the age
  // calls already made for them (adult or minor, medical consent skipped or not) instead of being read as a minor.
  function evCadetForms(ev, name, tr, cur) {
    const rec = P.host.rec(name) || {}; const sum = P.host.sum(name) || {};
    const known = !!rec.dob;
    const wasSkipped = !!(cur && cur.skip && (cur.skip.medtrip === 'adult' || cur.skip.medtrip === 'age'));
    const forms = [], skip = {};
    (ev.forms || []).forEach(k => {
      if (!FORMS[k]) return;
      if (EVENT_TRACKER[k] && evOnline(name, k, tr)) { skip[k] = 'online'; return; }
      if (EVENT_TRACKER[k] && evOnFile(name, k, tr)) { skip[k] = 'onfile'; return; }   // v8; v12: on every event, with or without rules: 2
      if (k === 'medtrip' && (known ? isAtLeast(rec.dob, 18) : wasSkipped)) { skip[k] = 'adult'; return; }
      forms.push(k);
    });
    /* v10, the catch-all (Tony, 12/15/26: the event link signs what the event needs and also catches any other form the
       cadet still owes). extra: each main form that can be signed online and that the main Waiver Tracker shows Missing or
       due for the re-sign at 18, ticked on the event or not. paper: the paper forms still owed, so the finish screen can
       list them (v11: the Training Center waiver and the Release of Liability; the Permission for Medical Treatment is no
       longer a main form, and a stored list that still names it loses it here). Both are decided only where Cadet Records can be read, for a cadet
       on the active roster, on an event whose code still works. On an event whose code no longer works nothing is added,
       and a form the tracker has by now comes off; a page that cannot tell (no Cadet Records, a name not on the roster)
       neither adds nor takes away. forms itself is worked out exactly as before. */
    let extra = [], paper = [];
    if (evLive(ev) && evRecsOk() && evActive().some(p => p.name === name)) {
      extra = ONLINE_KEYS.filter(k => FORMS[k] && !forms.includes(k) && !skip[k] && evNeedsMain(name, k, tr));
      paper = PAPER_KEYS.filter(k => PAPER[k] && evNeedsMain(name, k, tr));
    } else if (cur) {
      const can = evRecsOk() && evActive().some(p => p.name === name);   // an event whose code no longer works: nothing is added, and what the tracker now has comes off
      extra = (cur.extra || []).filter(k => ONLINE_KEYS.includes(k) && FORMS[k] && !forms.includes(k) && !skip[k] && (!can || evNeedsMain(name, k, tr)));
      paper = (cur.paper || []).filter(k => PAPER[k] && (!can || evNeedsMain(name, k, tr)));
    }
    const out = { adult: known ? !!(sum.age && sum.age.adult) : !!(cur && cur.adult), forms: evOrder(forms), skip };
    if (extra.length) out.extra = extra;
    if (paper.length) out.paper = paper;
    return out;
  }
  // The forms that already carry a signature from this cadet's family in this event, whatever the packet says now.
  function evSignedForms(st, name) {
    const out = new Set(); const cs = st && st.cadets[name]; if (!cs) return out;
    ['cadet', 'parent1', 'parent2'].forEach(r => { const sl = cs.slots[r]; if (sl) Object.keys(sl.forms || {}).forEach(k => { if (FORMS[k]) out.add(k); }); });
    return out;
  }
  // What a cadet's packet should be right now: what the rules say today, plus every form the family has already signed
  // (a signed form never leaves the packet). Adult or minor follows Cadet Records, except that a cadet who has turned 18
  // keeps the minor packet once the family has started signing (the tracker's Re-sign at 18 flag takes it from there).
  function evPacketNow(ev, name, st, tr) {
    const cur = (ev.cadets || {})[name] || {}; const fresh = evCadetForms(ev, name, tr, cur); const signed = evSignedForms(st, name);
    Object.keys((ev.paper || {})[name] || {}).forEach(k => { if (FORMS[k] && ev.paper[name][k]) signed.add(k); });   // v8: a form marked as signed on paper stays in the packet, like a signed one
    const adult = fresh.adult ? (!!cur.adult || signed.size === 0) : false;
    const forms = evOrder(fresh.forms.concat(Array.from(signed)));
    const skip = {}; (ev.forms || []).forEach(k => { if (!forms.includes(k) && fresh.skip[k]) skip[k] = fresh.skip[k]; });
    const out = { adult, forms, skip };
    // v10: Cadet Records say 18 or older, and the packet stays on the minor rules the family began signing under. The forms
    // such a cadet owes are for the cadet to sign as an adult (alone, and the adult Release of Liability), which a minor
    // packet cannot ask for, so the catch-all leaves this cadet to the main tracker and the cadet's own code.
    const minorNow18 = !!fresh.adult && !adult;
    const extra = minorNow18 ? [] : (fresh.extra || []).filter(k => !forms.includes(k));   // v10: a catch-all form someone has signed (or that was marked paper) is in forms by now, and stays there
    const paper = minorNow18 ? [] : (fresh.paper || []);   // v10: the paper forms still owed ride along; they are never part of Complete
    if (extra.length) out.extra = extra;
    if (paper.length) out.paper = paper;
    // v12: a main form that stays on this cadet's list only because someone began signing it here, while the main Waiver
    // Tracker has it on file and good (signed online or on paper, not due for the re-sign at 18). Nothing more is needed
    // for it: it stops holding up Complete, and the signing page stops asking for the missing signature. The signatures
    // made here stay where they are. A form signed in full here, or marked on paper here, is not listed: those read as
    // they always have.
    const cs = st && st.cadets && st.cadets[name]; const marked = (ev.paper || {})[name] || {};
    const onFile = forms.filter(k => EVENT_TRACKER[k] && !marked[k] && !(cs && cs.forms && cs.forms[k] && cs.forms[k].complete) && evOnFile(name, k, tr));
    if (onFile.length) out.onFile = onFile;
    return out;
  }
  // v10: the catch-all forms and the paper forms still owed are part of the fingerprint only when there are any, so a packet with none reads exactly as before (v12: onFile the same way)
  function evPacketKey(c) { const sk = (c && c.skip) || {}; const row = [!!(c && c.adult), (c && c.forms) || [], Object.keys(sk).sort().map(k => [k, sk[k]])]; const ex = ((c && c.extra) || []).slice().sort(), pp = ((c && c.paper) || []).slice().sort(), fl = ((c && c.onFile) || []).slice().sort(); if (ex.length || pp.length || fl.length) row.push(ex, pp); if (fl.length) row.push(fl); return JSON.stringify(row); }
  function evInviteKey(inv) {
    // v7: a cadet with forms marked paper adds them to the fingerprint; a cadet with none reads exactly as before
    const cadets = ((inv && inv.cadets) || []).filter(c => c && c.name).map(c => { const row = [c.name, evPacketKey(c)]; if (c.onPaper && c.onPaper.length) row.push(c.onPaper.slice().sort()); return row; }).sort((a, b) => a[0].localeCompare(b[0]));
    return JSON.stringify([inv.title || '', inv.date || '', inv.location || '', inv.agency || '', inv.forms || [], inv.exp || 0, cadets]);
  }
  // v7: the forms marked as signed on paper for one cadet, as form keys in packet order. Only the keys go in the public
  // invite: who took the paper and when stay in the sealed entry.
  function evOnPaper(ev, name) { const p = (ev && ev.paper && ev.paper[name]) || {}; return evOrder(Object.keys(p).filter(k => FORMS[k] && p[k])); }
  function evInviteFrom(ev) {
    const cadets = Object.keys(ev.cadets || {}).map(n => { const c = Object.assign({ name: n }, ev.cadets[n]); const op = evOnPaper(ev, n); if (op.length) c.onPaper = op; else delete c.onPaper; return c; });
    return { v: 2, kind: 'event', key: ev.key, title: ev.title, date: ev.date, location: ev.location || '', agency: ev.agency || DEFAULT_AGENCY, forms: ev.forms || [], cadets, at: ev.at, exp: ev.exp };
  }
  // (Re)writes the public invite from the stored entry, under the event's own code. A closed event keeps its blob but
  // the node's expiry is set to the close time, so the page says the code has expired instead of "opened nothing".
  async function evWriteInvite(ev) {
    const d = await pDerive(ev.code);
    const inv = evInviteFrom(ev);
    const blob = await keyEncrypt(JSON.stringify(inv), d.key);
    await RPDRoster.esign.inviteSet(d.id, { blob, at: ev.at, exp: ev.closed ? Math.min(ev.exp || Date.now(), ev.closedAt || Date.now()) : ev.exp });
    E.invStored[ev.key] = evInviteKey(inv);   // v6
    return inv;
  }
  function evSetStatus(key, signers) { const st = eventStatus(E.inv[key], signers); st._signers = signers; E.st[key] = st; return st; }
  async function evLoad() {
    E.err = '';
    if (!global.RPDRoster || !RPDRoster.esign || !RPDRoster.esign.eventsGet) { E.data = null; return; }
    try { E.data = (await RPDRoster.esign.eventsGet()) || { v: 1, events: {} }; }
    catch (e) { E.data = E.data || { v: 1, events: {} }; E.err = 'events'; return; }
    for (const ev of Object.values(E.data.events || {})) {
      if (!ev || !ev.code || !ev.key) continue;
      try {
        const d = await pDerive(ev.code);
        E.id[ev.key] = d.id; E.key[ev.key] = d.key;
        let stored = null;
        const rawInv = await RPDRoster.esign.inviteGet(d.id);
        if (rawInv && rawInv.blob) { try { stored = JSON.parse(await keyDecrypt(rawInv.blob, d.key)); } catch (e) { stored = null; } }
        E.invStored[ev.key] = (stored && stored.kind === 'event') ? evInviteKey(stored) : '';
        const inv = evInviteFrom(ev);   // v6: the sealed entry is the picture; the public invite is rewritten from it when the two differ (evSync)
        const raw = await RPDRoster.esign.sigsGet(d.id);
        E.inv[ev.key] = inv; E.raw[ev.key] = raw;
        evSetStatus(ev.key, await decodeSigs(raw, d.key));
      } catch (e) { E.st[ev.key] = null; }
    }
    await evSync(); if (await evMerge()) await evSync();   // v10: a catch-all form just signed on one event comes off the cadet's list on any other event in this same load
  }
  /* Build v6. Runs on every load of the events (and after the Forms editor saves). For each open event whose signatures were
     read: (1) every cadet's packet is brought to what the rules say now (evPacketNow), which adds a form newly put on the
     event, drops an unsigned form the cadet no longer needs (the medical consent at 18, a tracker form signed online through
     the cadet's own code), and never drops a signed one; (2) the public invite is rewritten when it differs from the sealed
     entry. Step 1 is skipped when the tracker or Cadet Records cannot be read, so a page that cannot see ages changes nothing.
     Returns true when step 1 ran.
     v12: an open event that step 1 ran on and that does not carry rules: 2 is given it in the same write. This build no
     longer looks at rules (one rule for every event), but a page still running Build v8 to v11 does, and with the stamp
     it works out the same lists instead of putting a form back. When step 1 ran, the page also notes how its own copy
     of the tracker compares with the lists as they now stand (evDriftBase), for the line that says the events are behind. */
  async function evSync() {
    if (!E.data) return false;
    const evs = Object.values(E.data.events || {}).filter(ev => ev && ev.key && !ev.closed && E.st[ev.key]);
    if (!evs.length) return false;
    let changes = [], ran = false, failed = false; const stamp = [];
    const tr = await evTracker();
    let recsOk = false; try { recsOk = !!(RPDRoster.records && RPDRoster.records.isUnlocked && RPDRoster.records.isUnlocked()); } catch (e) { recsOk = false; }
    if (tr && recsOk) {
      evs.forEach(ev => {
        const names = Object.keys(ev.cadets || {});
        if (!names.some(n => (P.host.rec(n) || {}).dob)) return;   // no birthdates visible here: ages unknown, leave these packets alone
        ran = true;
        if (!(ev.rules >= 2)) stamp.push(ev.key);   // v12
        names.forEach(name => { const next = evPacketNow(ev, name, E.st[ev.key], tr); if (evPacketKey(next) !== evPacketKey(ev.cadets[name])) changes.push({ key: ev.key, name, next }); });
      });
    }
    if (changes.length || stamp.length) {
      try {
        E.data = await RPDRoster.esign.eventsMutate(obj => {
          let n = 0;
          changes.forEach(x => { const e = obj.events && obj.events[x.key]; if (!e || e.closed || !e.cadets || !e.cadets[x.name]) return; e.cadets[x.name] = x.next; n++; });
          stamp.forEach(k => { const e = obj.events && obj.events[k]; if (e && !e.closed && !(e.rules >= 2)) { e.rules = 2; n++; } });   // v12
          return n ? undefined : false;
        });
      } catch (e) { changes = []; failed = true; }   // v12: failed, so the page keeps saying the events are behind
    }
    for (const ev0 of evs) {
      const ev = (E.data.events || {})[ev0.key]; if (!ev || ev.closed) continue;
      const inv = evInviteFrom(ev);
      try { if (E.invStored[ev.key] !== evInviteKey(inv)) await evWriteInvite(ev); } catch (e) { }
      E.inv[ev.key] = inv; evSetStatus(ev.key, (E.st[ev.key] && E.st[ev.key]._signers) || []);
    }
    if (ran && !failed) { try { evDriftBase = evDrift(); } catch (e) { evDriftBase = ''; } }   // v12: how this page's copy of the tracker compares with the lists as they now stand (not noted when the save failed, so the line stays up)
    if (changes.length) { const n = new Set(changes.map(x => x.key + '|' + x.name)).size; evToast('Event packets updated for ' + n + (n === 1 ? ' cadet' : ' cadets')); }
    return ran;
  }
  // Every tracker waiver that an event packet carries (Simunitions, the PSC Agreement, and from v10 the Photo Release) and
  // now has all its signatures is marked on the tracker as "Online: name", over whatever was there (paper included); the old
  // entry stays under prev. v10: the mark is Filed (a form completed online files itself); it was Received before.
  async function evMerge() {
    if (!E.data) return;
    const cand = [];
    Object.values(E.data.events || {}).forEach(ev => {
      const st = ev && E.st[ev.key]; if (!st) return;
      Object.keys(st.cadets).forEach(name => { Object.keys(EVENT_TRACKER).forEach(k => { const f = st.cadets[name].forms[k]; if (f && f.complete) cand.push({ ev, name, k, f, id: E.id[ev.key] }); }); });
    });
    if (!cand.length) return;
    const done = [];
    try {
      await RPDRoster.waivers.mutate(obj => {
        cand.forEach(x => {
          if (isTestName(x.name) || x.f.by.some(isTestName)) return;   // v5: a test signer never marks the tracker
          const tk = EVENT_TRACKER[x.k]; const c = obj.cadets[x.name] || {}; const cur = c[tk];
          if (cur && cur.via === 'online' && cur.wvId === x.id) return;   // already recorded from this event
          const curOn = (cur && (cur.s === 'received' || cur.s === 'filed')) ? String(cur.rAt || cur.fAt || '') : ''; const signedOn = dateIso(x.f.at);
          if (curOn && (curOn > signedOn || (curOn === signedOn && cur.via === 'online'))) return;   // v6: what the tracker holds is newer than this event's signature (a re-sign at 18, a later code): it stays
          x.look = pNeedsLook(x.name, x.f);
          c[tk] = x.look
            ? { s: 'received', rAt: dateIso(x.f.at), rBy: 'Online: ' + x.f.by.join(', '), look: 1, at: Date.now(), via: 'online', wvId: x.id, ev: x.ev.key, prev: (cur && cur.s) ? cur : undefined }   // v10: waits for an advisor (see pNeedsLook)
            : { s: 'filed', rAt: dateIso(x.f.at), rBy: 'Online: ' + x.f.by.join(', '), fAt: dateIso(x.f.at), fBy: AUTO_BY, auto: 1, at: Date.now(), via: 'online', wvId: x.id, ev: x.ev.key, prev: (cur && cur.s) ? cur : undefined };   // v10: filed as of the day the last signature came in
          obj.cadets[x.name] = c; done.push(x);
        });
        return done.length ? undefined : false;
      });
    } catch (e) { return; }
    if (!done.length) return;
    if (P.host.rerender) await P.host.rerender();
    evToast(pDoneMsg(done, true));
    return true;   // v10: the tracker changed, so evLoad brings the event lists up to it in the same load
  }
  async function evCreate(vals) {
    const code = newCode(); const d = await derive(code); P.memo[code] = d;
    const key = newToken().slice(0, 10); const at = Date.now();
    const ev = { key, code, id: d.id, title: vals.title, date: vals.date, location: vals.location || '', agency: DEFAULT_AGENCY, forms: vals.forms, cadets: {}, at, exp: vals.exp, by: P.host.who ? P.host.who() : '', closed: false, paper: {}, rules: 2 };   // v8: rules 2 = a tracker form on file either way is not asked again (evOnFile)
    const tr = await evTracker();
    vals.cadets.forEach(name => { ev.cadets[name] = evCadetForms(ev, name, tr); });
    E.data = await RPDRoster.esign.eventsMutate(obj => { obj.events = obj.events || {}; obj.events[key] = ev; });
    E.id[key] = d.id; E.key[key] = d.key;
    E.inv[key] = await evWriteInvite(ev); E.raw[key] = {}; evSetStatus(key, []);
    E.form = false; E.open[key] = true;
    evFill();
    evToast('Event created. Code ' + formatCode(code));
  }
  async function evSaveCadets(key, names) {
    const ev = E.data.events[key]; if (!ev) return;
    const next = {}; const tr = await evTracker();
    names.forEach(n => { next[n] = ev.cadets[n] || evCadetForms(ev, n, tr); });
    E.data = await RPDRoster.esign.eventsMutate(obj => { const e = obj.events[key]; if (!e) return false; e.cadets = next; });
    const ev2 = E.data.events[key]; if (!ev2) return;
    E.inv[key] = await evWriteInvite(ev2); evSetStatus(key, (E.st[key] && E.st[key]._signers) || []);
    evFill(); evToast('Cadet list saved: ' + names.length + (names.length === 1 ? ' cadet' : ' cadets'));
  }
  // Paper mark: the form was signed on paper for this cadet (sergeants and advisors). v8: the cell dialog asks for it, the
  // date signed is required, and the mark keeps it: { at, by, sAt }. opt = { sAt, by } to mark, { remove:true } to take the
  // mark off. A paper tracker form (Simunitions, PSC Agreement) also goes on the tracker as Received, with the date signed,
  // when nothing is there yet; it never replaces a Received or Filed entry. Taking the mark off takes that tracker entry
  // back as well, as long as it is still the Received entry this mark made.
  async function evPaper(key, name, k, opt) {
    const ev = E.data.events[key]; if (!ev || !FORMS[k]) return;
    const remove = !!(opt && opt.remove);
    const cur = ((ev.paper || {})[name] || {})[k];
    if (remove ? !cur : !!cur) { evFill(); return; }
    const by = remove ? '' : String((opt && opt.by) || '').trim();
    const sAt = remove ? '' : String((opt && opt.sAt) || '');
    if (!remove && (!by || !/^\d{4}-\d{2}-\d{2}$/.test(sAt))) throw new Error('the date signed and a name are needed');
    E.data = await RPDRoster.esign.eventsMutate(obj => { const e = obj.events[key]; if (!e) return false; e.paper = e.paper || {}; e.paper[name] = e.paper[name] || {}; if (remove) delete e.paper[name][k]; else e.paper[name][k] = { at: Date.now(), by, sAt }; });
    // v7: the signing page reads the paper marks from the public invite, so it is rewritten right away (the next load of the events heals it if this write fails)
    try { if (E.data && E.data.events && E.data.events[key]) E.inv[key] = await evWriteInvite(E.data.events[key]); } catch (e) { }
    const tk = EVENT_TRACKER[k];
    if (tk && !isTestName(name)) {
      try {
        let changed = false;
        await RPDRoster.waivers.mutate(obj => {
          const c = obj.cadets[name] || {}; const rec = P.host.rec(name) || {};
          if (remove) {
            const e = c[tk]; if (!e || e.via !== 'paper' || e.ev !== key || e.s !== 'received') return false;
            if (e.prev && e.prev.s) c[tk] = e.prev; else delete c[tk];
            if (Object.keys(c).length) obj.cadets[name] = c; else delete obj.cadets[name];
            changed = true; return;
          }
          const stt = RPDRoster.waivers.status(tk, c[tk], rec.waiverSet, rec.dob);
          if (stt.state !== 'missing' && stt.state !== 'resign') return false;
          c[tk] = { s: 'received', rAt: dateIso(), rBy: by || 'Event paper', sAt, at: Date.now(), via: 'paper', ev: key, prev: (c[tk] && c[tk].s) ? c[tk] : undefined };
          obj.cadets[name] = c; changed = true;
        });
        if (changed && P.host.rerender) await P.host.rerender();
      } catch (e) { }
    }
    evFill();
  }
  // Admin: delete one cadet's online signatures on an event so the family can start over with the same code, then put the
  // tracker back for anything that had been marked from this event and is no longer complete.
  async function evClear(key, name) {
    const ev = E.data.events[key]; const st = E.st[key]; if (!ev || !st) return;
    if (!confirm('Delete the online signatures for ' + name + ' on "' + ev.title + '"? They can sign again with the same code. Tracker cells marked from this event go back to what they were.')) return;
    const toks = (st._signers || []).filter(s => normName(s.cadet) === normName(name)).map(s => s.token);
    for (const t of toks) await RPDRoster.esign.sigsRemove(E.id[key], t);
    await pUnreview(E.id[key], toks);   // v6
    const raw = await RPDRoster.esign.sigsGet(E.id[key]); E.raw[key] = raw;
    const next = evSetStatus(key, await decodeSigs(raw, E.key[key])).cadets[name];
    const id = E.id[key], revert = [], filed = [];
    try {
      await RPDRoster.waivers.mutate(obj => {
        const c = obj.cadets[name] || {};
        Object.keys(EVENT_TRACKER).forEach(k => {
          const tk = EVENT_TRACKER[k]; const e = c[tk]; if (!e || e.via !== 'online' || e.wvId !== id) return;
          if (next && next.forms[k] && next.forms[k].complete) return;
          if (e.s === 'filed' && !(e.auto && e.fBy === AUTO_BY)) { filed.push(FORMS[k].short); return; }   // v10: a mark that filed itself goes back with its signatures; one an advisor filed by hand stays
          let prev = e.prev; while (prev && prev.via === 'online' && prev.wvId === id) prev = prev.prev;
          if (prev && prev.s) c[tk] = prev; else delete c[tk];
          revert.push(k);
        });
        if (!revert.length) return false;
        obj.cadets[name] = c;
      });
    } catch (e) { }
    try { await evSync(); } catch (e) { }   // v6: the packet follows the rules again now that nothing is signed
    if (P.host.rerender) await P.host.rerender(); else evFill();
    evToast('Signatures cleared for ' + name + (revert.length ? '; ' + revert.map(k => FORMS[k].short).join(', ') + ' back to what it was on the tracker' : '') + (filed.length ? '. Already filed, left as is: ' + filed.join(', ') : ''));
  }
  async function evClose(key) {
    const ev = E.data.events[key]; if (!ev) return;
    if (!confirm('Close "' + ev.title + '"? The code stops working; every signature stays on file and the PDFs still open here.')) return;
    const now = Date.now();
    E.data = await RPDRoster.esign.eventsMutate(obj => { const e = obj.events[key]; if (!e) return false; e.closed = true; e.closedAt = now; });
    if (E.data.events[key]) E.inv[key] = await evWriteInvite(E.data.events[key]);   // keeps the blob, sets the node's expiry to now: the page says the code expired
    E.open[key] = false; evFill(); evToast('Event closed; the code no longer opens anything new');
  }
  async function evReopen(key) {
    const ev = E.data.events[key]; if (!ev) return;
    const exp = Math.max(ev.exp || 0, Date.now() + 7 * 86400000);
    E.data = await RPDRoster.esign.eventsMutate(obj => { const e = obj.events[key]; if (!e) return false; e.closed = false; delete e.closedAt; e.exp = exp; });
    E.inv[key] = await evWriteInvite(E.data.events[key]); evSetStatus(key, (E.st[key] && E.st[key]._signers) || []);
    E.open[key] = true; evFill(); evToast('Reopened; the same code works again until ' + fmtDate(exp));
  }
  /* v14: Delete no longer deletes anything that was signed (Tony, 12/23/26: "deleting an event doesn't delete the signed
     signatures"; 12/14/26: previously filled forms are never deleted). An event that holds an online signature, a paper
     mark or a scan is taken off the list and kept whole: its entry gets gone (the time) and goneBy, nothing else is
     written, and nothing is removed. The tracker marks made from it keep their signed copies, the Copies on file blocks
     and Download all forms still find its forms, and /admin can show it again and put it back. An event that holds
     nothing is removed for good, as before. Delete is only offered on a closed event, so the code is already shut. */
  function evGone(ev) { return !!(ev && ev.gone); }
  // Does the event hold anything a person signed, marked or scanned? Anything that cannot be checked counts as yes.
  async function evHolds(key) {
    const ev = E.data.events[key]; if (!ev) return false;
    if (Object.keys(ev.paper || {}).some(n => Object.keys(ev.paper[n] || {}).some(k => ev.paper[n][k]))) return true;
    if (global.RPDWvPaper) {
      const idx = RPDWvPaper.state && RPDWvPaper.state.idx; if (!idx) return true;
      const cad = idx.cadets || {};
      if (Object.keys(cad).some(n => Object.keys(cad[n] || {}).some(k => Array.isArray(cad[n][k]) && cad[n][k].some(x => x && x.ev === key)))) return true;
    }
    if (!E.id[key]) return true;
    try { const raw = await RPDRoster.esign.sigsGet(E.id[key]); return !!(raw && Object.keys(raw).length); } catch (e) { return true; }
  }
  async function evDelete(key) {
    const ev = E.data.events[key]; if (!ev) return;
    if (await evHolds(key)) {
      if (!confirm('Delete "' + ev.title + '"? It comes off this list and its code stays closed. Nothing signed is deleted: every online signature, paper mark and scan made for it stays on file, and its forms still open from the main Waiver Tracker and from each cadet\'s Download all forms. Deleted events, at the foot of this section, brings it back.')) return;
      const now = Date.now(); let by = ''; try { by = (P.host.who && P.host.who()) || ''; } catch (e) { by = ''; }
      E.data = await RPDRoster.esign.eventsMutate(obj => { const e = obj.events[key]; if (!e) return false; e.gone = now; if (by) e.goneBy = by; });
      E.open[key] = false; evFill(); evToast('Event deleted from the list. Everything signed for it is kept.');
      return;
    }
    if (!confirm('Delete "' + ev.title + '" for good? Nothing was signed, marked or scanned for it, so nothing is lost.')) return;
    try { await RPDRoster.esign.inviteRemove(E.id[key]); } catch (e) { }
    E.data = await RPDRoster.esign.eventsMutate(obj => { if (!obj.events[key]) return false; delete obj.events[key]; });
    delete E.st[key]; delete E.inv[key]; delete E.raw[key]; evFill(); evToast('Event deleted');
  }
  // v14: /admin, Deleted events: the event goes back on the list as the closed event it was
  async function evPutBack(key) {
    const ev = E.data.events[key]; if (!ev) return;
    E.data = await RPDRoster.esign.eventsMutate(obj => { const e = obj.events[key]; if (!e) return false; delete e.gone; delete e.goneBy; });
    evFill(); evToast('"' + ev.title + '" is back on the list as a closed event');
  }
  // Admin: unseal one cadet's signed sections for one form (the reference key: full advisor passcode only).
  async function evPdfData(key, name, k) {
    const st = E.st[key]; const cs = st && st.cadets[name]; if (!cs || !cs.forms[k]) return null;
    if (!RPDRoster.references.isUnlocked()) throw new Error('needs the full advisor passcode');
    const ev = E.data.events[key];
    const data = { cadet: name, sections: {}, event: { title: ev.title, dateUS: fmtIsoUS(ev.date), agency: ev.agency || DEFAULT_AGENCY } };
    const f = cs.forms[k];
    for (const role of Object.keys(f.signed)) {
      const sig = f.signed[role]; const node = ((E.raw[key] || {})[sig.token] || {}).forms || {}; const env = node[k] && node[k].e; if (!env) continue;
      const rec = await RPDRoster.esign.open(env);
      data.sections[role] = { name: rec.name || sig.name, phone: rec.phone || '', phone2: rec.phone2 || '', email: rec.email || '', address: rec.address || '', meds: rec.meds || '', date: fmtDateUS(rec.at || sig.at), at: rec.at || sig.at, sig: rec.sig || '' };
    }
    return data;
  }
  async function evBlank(k) { return await (await fetch('/' + FORMS[k].file + '?v=' + encodeURIComponent(FORMS[k].version), { cache: 'force-cache' })).arrayBuffer(); }
  async function evPdf(key, name, k) {
    { const cs = E.st[key] && E.st[key].cadets[name]; if (cs && fGone(cs.forms[k]) === 'all') { evToast('That copy was ' + goneText(name) + '.'); return; } }   // v13
    if (P.host.loadPdfLib) await P.host.loadPdfLib();
    const data = await evPdfData(key, name, k); if (!data) return;
    const bytes = await fillPdf(global.PDFLib, k, await evBlank(k), data);
    if (fillPdf.last && fillPdf.last.lost) evToast(pdfLostNote(fillPdf.last.lost));   // v14
    dlBytes(bytes, fileSafe(name) + '_' + fileSafe(FORMS[k].short) + '_' + fileSafe(E.data.events[key].title) + '.pdf');
  }
  // Admin: one PDF with every cadet's signed copy of a form, for the host's folder or the trip binder.
  async function evPdfAll(key, k) {
    if (P.host.loadPdfLib) await P.host.loadPdfLib();
    const { PDFDocument } = global.PDFLib; const st = E.st[key]; const ev = E.data.events[key]; if (!st || !ev) return;
    const out = await PDFDocument.create(); const blank = await evBlank(k); let n = 0, gone = 0, lost = 0;
    for (const name of st.order.slice().sort((a, b) => a.localeCompare(b))) {
      const f = st.cadets[name].forms[k]; if (!f || !Object.keys(f.signed).length) continue;
      if (fGone(f) === 'all') { gone++; continue; }   // v13: exported and cleared, nothing left to put on the form
      const data = await evPdfData(key, name, k); if (!data) continue;
      const src = await PDFDocument.load(await fillPdf(global.PDFLib, k, blank.slice(0), data)); lost += (fillPdf.last && fillPdf.last.lost) || 0;   // v14
      (await out.copyPages(src, src.getPageIndices())).forEach(p => out.addPage(p)); n++;
    }
    if (!n) { evToast(gone ? 'Every signed copy of the ' + FORMS[k].short + ' here was exported and cleared' : 'No one has signed the ' + FORMS[k].short + ' yet'); return; }
    out.setTitle(ev.title + ': ' + FORMS[k].title); out.setAuthor('Richardson Police Department Public Safety Cadets');
    dlBytes(await out.save(), fileSafe(ev.title) + '_' + fileSafe(FORMS[k].short) + '_all_' + n + '.pdf');
    evToast(n + (n === 1 ? ' signed copy' : ' signed copies') + ' in one PDF' + (gone ? '. Left out, exported and cleared: ' + gone : '') + (lost ? '. ' + pdfLostNote(lost) : ''));   // v14: lost
  }
  // Who is done on an event: every form in the cadet's packet signed online or marked paper.
  function evTally(ev, st) {
    const doneSet = new Set(); let missing = 0;
    Object.keys(ev.cadets || {}).forEach(name => {
      const c = ev.cadets[name] || {}; const cs = st && st.cadets[name]; const onf = c.onFile || [];
      const ok = evPk(c).every(k => (((ev.paper || {})[name] || {})[k]) || (cs && cs.forms[k] && cs.forms[k].complete) || onf.includes(k));   // v10: evPk, the catch-all forms count toward Complete (Tony, 12/15/26); v12: a form the main Waiver Tracker has on file is done
      if (ok) doneSet.add(name); else missing++;
    });
    return { doneSet, done: doneSet.size, missing };
  }
  // Admin: letterhead PDF of who still owes what on an event (same locked header and footer as the Missing Waivers list).
  async function evMissingPdf(key) {
    if (P.host.loadPdfLib) await P.host.loadPdfLib();
    const ev = E.data.events[key], st = E.st[key]; if (!ev || !st) return;
    const PDFLib = global.PDFLib; const { PDFDocument, StandardFonts, rgb } = PDFLib;
    const doc = await PDFDocument.create();
    doc.setTitle('Event waivers still missing: ' + ev.title); doc.setAuthor('Richardson Police Department Public Safety Cadets');
    const F = await doc.embedFont(StandardFonts.Helvetica), FB = await doc.embedFont(StandardFonts.HelveticaBold), FI = await doc.embedFont(StandardFonts.HelveticaOblique);
    let logo = null; try { const lb = await evLogo(); if (lb) logo = await doc.embedPng(lb); } catch (e) { logo = null; }
    const hex = h => rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);
    const NAVY = hex('#1B2A4A'), RED = hex('#C41E3A'), GOLD = hex('#C5A55A'), BG = hex('#7A8BA0'), INK = rgb(0.1, 0.1, 0.1), RULE = hex('#DDE2EA');
    const W = 612, H = 792, L = 55, R = W - 55, CW = R - L, BOTTOM = 64, LEAD = 12;
    const safe = s => pdfPlain(s == null ? '' : s).replace(/[‘’‚′]/g, "'").replace(/[“”„″]/g, '"').replace(/[–—−]/g, '-').replace(/…/g, '...').replace(/[  -​ ]/g, ' ').replace(/[^\n\x20-\x7E¡-ÿ]/g, '?');
    const wrap = (font, size, text, maxW) => { const out = []; safe(text).split('\n').forEach(par => { let line = ''; par.split(' ').forEach(word => { while (font.widthOfTextAtSize(word, size) > maxW) { let cut = word.length; while (cut > 1 && font.widthOfTextAtSize((line ? line + ' ' : '') + word.slice(0, cut), size) > maxW) cut--; if (line && cut <= 1) { out.push(line); line = ''; continue; } out.push((line ? line + ' ' : '') + word.slice(0, cut)); line = ''; word = word.slice(cut); } const test = line ? line + ' ' + word : word; if (font.widthOfTextAtSize(test, size) <= maxW) line = test; else { if (line) out.push(line); line = word; } }); out.push(line); }); return out; };
    const pages = []; let page = null, y = 0;
    const rtext = (t, xr, yy, size, font, color) => page.drawText(t, { x: xr - font.widthOfTextAtSize(t, size), y: yy, size, font, color });
    const asOf = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    function header() {
      const top = H - 42, tx = L + 96 + 14;
      if (logo) page.drawImage(logo, { x: L, y: (top - 36) - 48, width: 96, height: 96 });
      page.pushOperators(PDFLib.setCharacterSpacing(2.2));
      page.drawText('RICHARDSON POLICE DEPARTMENT', { x: tx, y: top - 14, size: 8.5, font: FB, color: BG });
      page.pushOperators(PDFLib.setCharacterSpacing(0));
      page.drawText('PUBLIC SAFETY CADETS', { x: tx, y: top - 40, size: 25, font: FB, color: NAVY });
      const mid = tx + (R - tx) / 2;
      page.drawLine({ start: { x: tx, y: top - 50 }, end: { x: mid, y: top - 50 }, thickness: 1.5, color: RED });
      page.drawLine({ start: { x: mid, y: top - 50 }, end: { x: R, y: top - 50 }, thickness: 1.5, color: NAVY });
      page.drawText('Event Waivers: Still Missing', { x: tx, y: top - 64, size: 9, font: F, color: BG });
      rtext('CONFIDENTIAL', R, top - 64, 8, FB, BG);
      rtext('As of ' + safe(asOf), R, top - 76, 8, F, BG);
      y = H - 134 - 6;
    }
    function newPage() { page = doc.addPage(); page.setSize(W, H); pages.push(page); header(); }
    function need(h) { if (y - h < BOTTOM) newPage(); }
    function section(title) { need(40); y -= 8; page.drawText(safe(title).toUpperCase(), { x: L, y, size: 9.5, font: FB, color: NAVY }); page.drawLine({ start: { x: L, y: y - 4 }, end: { x: R, y: y - 4 }, thickness: 0.5, color: GOLD }); y -= 18; }
    function para(text, font, size, indent) { wrap(font, size, text, CW - (indent || 0)).forEach(t => { need(LEAD); page.drawText(t, { x: L + (indent || 0), y, size, font, color: INK }); y -= LEAD; }); }
    const who = n => { const r = evRank(n); return (r ? r + ' ' : '') + n; };
    newPage();
    page.drawText(safe(ev.title), { x: L, y, size: 13, font: FB, color: NAVY }); y -= 16;
    para(fmtIsoLong(ev.date) + (ev.location ? '. ' + ev.location : '') + '. Code ' + formatCode(ev.code) + (ev.closed ? ' (closed)' : ', closes ' + fmtDate(ev.exp)) + '.', F, 9.5);
    const tally = evTally(ev, st); const names = Object.keys(ev.cadets || {}).sort((a, b) => a.localeCompare(b));
    para(names.length + (names.length === 1 ? ' cadet' : ' cadets') + ' on this event. ' + tally.done + ' complete. ' + tally.missing + ' still missing something.', F, 9.5);
    y -= 2; section('Still missing');
    const miss = names.filter(n => !tally.doneSet.has(n));
    if (!miss.length) para('Nothing is missing.', FI, 9.5);
    miss.forEach(name => {
      const c = ev.cadets[name] || {}; const cs = st.cadets[name];
      const items = evPk(c).filter(k => !(((ev.paper || {})[name] || {})[k]) && !(cs && cs.forms[k] && cs.forms[k].complete) && !(c.onFile || []).includes(k)).map(k => {   // v12: not a form the main Waiver Tracker has on file
        const f = cs && cs.forms[k]; let label = FORMS[k].title;
        if (f && Object.keys(f.signed).length) label += ' (signed by ' + Object.keys(f.signed).map(r => f.signed[r].name).join(', ') + '; waiting on ' + f.waiting.map(roleLabel).join(' and ') + ')';
        else if (f) label += ' (needs ' + f.needed.map(roleLabel).join(' and ') + ')';
        return wrap(F, 9, label, CW - 34);
      });
      need(Math.min(16 + items.reduce((n, l) => n + l.length * LEAD, 0) + 8, 200));
      page.drawText(safe(who(name)), { x: L, y, size: 10.5, font: FB, color: INK });
      rtext(items.length + ' missing', R, y, 8.5, FB, RED); y -= 16;
      items.forEach(lines => { need(lines.length * LEAD); page.drawRectangle({ x: L + 12, y: y - 1.5, width: 8, height: 8, borderColor: INK, borderWidth: 0.8 }); lines.forEach(t => { page.drawText(t, { x: L + 28, y, size: 9, font: F, color: INK }); y -= LEAD; }); });
      y -= 3; page.drawLine({ start: { x: L, y: y + 4 }, end: { x: R, y: y + 4 }, thickness: 0.4, color: RULE }); y -= 7;
    });
    const paperRows = []; names.forEach(n => Object.keys((ev.paper || {})[n] || {}).forEach(k => { if (FORMS[k]) paperRows.push(who(n) + ': ' + FORMS[k].title + ', paper, ' + fmtDate(ev.paper[n][k].at) + (ev.paper[n][k].sAt ? ', signed ' + fmtIsoUS(ev.paper[n][k].sAt) : '') + (ev.paper[n][k].by ? ' (' + ev.paper[n][k].by + ')' : '')); }));
    if (paperRows.length) { section('Signed on paper'); paperRows.forEach(t => para(t, F, 9, 12)); }
    const skips = []; names.forEach(n => { const c = ev.cadets[n] || {}; Object.keys(c.skip || {}).forEach(k => { if (FORMS[k]) skips.push(who(n) + ': ' + FORMS[k].title + (c.skip[k] === 'online' ? ', already signed online' : (c.skip[k] === 'onfile' ? ', already on file' : (c.skip[k] === 'adult' ? ', 18 or older' : (c.skip[k] === 'age' ? ', 21 or older' : ''))))); });
      (c.onFile || []).forEach(k => { const f = st.cadets[n] && st.cadets[n].forms[k]; if (FORMS[k] && !((ev.paper || {})[n] || {})[k] && !(f && f.complete)) skips.push(who(n) + ': ' + FORMS[k].title + ', already on file'); }); });   // v12: begun here, and the main Waiver Tracker has it
    if (skips.length) { section('Not needed'); skips.forEach(t => para(t, F, 9, 12)); }
    pages.forEach((p, i) => { p.drawLine({ start: { x: L, y: 45 }, end: { x: R, y: 45 }, thickness: 0.5, color: GOLD }); const addr = '200 N. Greenville Ave, Richardson, TX 75081  |  (972) 744-4801'; p.drawText(addr, { x: (W - F.widthOfTextAtSize(addr, 7)) / 2, y: 34, size: 7, font: F, color: BG }); p.drawText('CADET/EVENTWV V1', { x: L, y: 22, size: 7, font: F, color: BG }); p.drawText('Page ' + (i + 1) + ' of ' + pages.length, { x: R - F.widthOfTextAtSize('Page ' + (i + 1) + ' of ' + pages.length, 7), y: 22, size: 7, font: F, color: BG }); });
    dlBytes(await doc.save(), 'Event_Waivers_Missing_' + fileSafe(ev.title) + '_' + dateIso() + '.pdf');
  }
  let evLogoBytes = null;
  async function evLogo() {
    if (evLogoBytes) return evLogoBytes;
    const r = await fetch('/logo_transparent.png'); if (!r.ok) return null;
    const buf = await r.arrayBuffer();
    try { const bmp = await createImageBitmap(new Blob([buf], { type: 'image/png' })); const c = document.createElement('canvas'); c.width = 400; c.height = Math.round(400 * bmp.height / bmp.width); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height); const out = await new Promise(res => c.toBlob(res, 'image/png')); if (out) { evLogoBytes = new Uint8Array(await out.arrayBuffer()); return evLogoBytes; } } catch (e) { }
    evLogoBytes = new Uint8Array(buf); return evLogoBytes;
  }
  /* ── event section: rendering ── */
  function evFill() { const el = evHostEl(); if (!el) return; el.innerHTML = evHtml(); }
  /* v12: the event section says when it is behind the main Waiver Tracker (Tony, 12/15/26: "Events and main should
     communicate and auto do what the other does"). A form signed or marked on an event already reached the tracker. The
     other way, the lists are worked out when the tracker is opened or Refresh is tapped: that is when the page reads the
     newest signatures, and a list worked out from older ones could take a signed form off. So nothing is written in
     between. evDrift only looks: from what this page already holds (no reads, no writes), would any cadet's list on an
     open event come out different today? evBehind is true when it would and the page's copy of the tracker has changed
     since the lists were last worked out (evDriftBase, noted by evSync); a page whose copy was already different then
     is not told to refresh for nothing. The section then shows one line with Update the events, which is the full
     Refresh, and the cell of a form the tracker now has says so (only for a cadet whose list would change). */
  let evDriftBase = '', evBehindNow = false, evDriftWho = new Set();   // evDriftWho: the cadets (event key|name) whose list would come out different, as of the last look
  function evDrift() {
    if (!E.data || !P.ready || !evRecsOk()) return '';
    const out = [], who = new Set();
    Object.values(E.data.events || {}).forEach(ev => {
      if (!ev || !ev.key || ev.closed || !E.st[ev.key]) return;
      const names = Object.keys(ev.cadets || {});
      if (!names.some(n => (P.host.rec(n) || {}).dob)) return;   // as in evSync: no birthdates visible here, these lists are left alone
      names.forEach(name => { const k = evPacketKey(evPacketNow(ev, name, E.st[ev.key], null)); if (k !== evPacketKey(ev.cadets[name])) { out.push(ev.key + '|' + name + '|' + k); who.add(ev.key + '|' + name); } });
    });
    evDriftWho = who;
    return out.join('\n');
  }
  function evBehind() {
    if (P.loading) return false;
    let cur = ''; try { cur = evDrift(); } catch (e) { cur = ''; }
    if (!cur) { evDriftBase = ''; return false; }   // nothing differs any more: the difference noted at the last sync is forgotten, so if the same one comes back the line is shown
    return cur !== evDriftBase;
  }
  function evHtml() {
    if (!P.ready) return '';
    if (!E.data) return P.host.admin ? '<div class="wve"><div class="wve-head"><span class="wvo-l">Event waivers</span><span class="wvo-muted">' + (E.err ? 'Could not read the events right now.' : 'Not available: this page needs roster.js VERSION 38 or later.') + '</span></div></div>' : '';
    const evAll = Object.values(E.data.events || {}).filter(ev => ev && ev.key).sort((a, b) => (!!a.closed === !!b.closed) ? String(b.date || '').localeCompare(String(a.date || '')) : (a.closed ? 1 : -1));
    const evs = evAll.filter(ev => !evGone(ev)), goneEvs = P.host.admin ? evAll.filter(evGone) : [];   // v14: a deleted event that was kept is off the list; /admin can show it again
    let html = '<div class="wve"><div class="wve-head"><span class="wvo-l">Event waivers</span><span class="wvo-muted">One shared code per special event: every family enters it at rpdcadets.com/waivers, picks the cadet, and signs. It also asks each cadet for any main form still owed that can be signed online.</span>' + (P.host.admin ? `<button type="button" class="wvo-btn gen" data-wve="newform">${E.form ? 'Cancel' : 'New event'}</button>` : '') + '</div>';
    if (E.err) html += '<div class="wvo-f wait">Could not read the events right now; tap Refresh on the tracker.</div>';
    evBehindNow = evBehind();   // v12: looked at once for the whole section; the cells below read it
    if (evBehindNow) html += '<div class="wve-behind"><span class="wvo-f wait">These event lists are behind the main Waiver Tracker.</span><button type="button" class="wvo-btn go" data-wve="syncnow">Update the events</button></div>';
    if (P.host.admin && E.form) html += evFormHtml();
    if (!evs.length && !E.form) html += '<div class="wvo-muted">No events yet.' + (P.host.admin ? ' New event makes a shared code for a trip or a training day.' : '') + '</div>';
    evs.forEach(ev => { html += evCardHtml(ev); });
    if (goneEvs.length) {   // v14
      html += `<div class="wve-gone"><span class="wvo-muted">Deleted events: ${goneEvs.length}. Everything signed for ${goneEvs.length === 1 ? 'it' : 'them'} is kept.</span><button type="button" class="wvo-btn" data-wve="showgone">${E.showGone ? 'Hide' : 'Show'}</button></div>`;
      if (E.showGone) goneEvs.forEach(ev => { html += evCardHtml(ev); });
    }
    return html + '</div>';
  }
  function evFormNote(k, rules) {
    if (k === 'sim') return 'Only cadets who still need it. A Simunitions release already on file, signed online or on paper, is not asked again';   // v8; v12: on every event (rules is no longer looked at)
    if (k === 'psc') return 'Only cadets who still need it. A PSC Agreement already on file, signed online or on paper, is not asked again. It carries each cadet\'s own consent to emergency medical care';
    if (k === 'medtrip') return 'A parent or guardian signs for every cadet under 18. Cadets 18 or older skip it';
    return 'The cadet signs; a parent or guardian also signs for a minor';
  }
  function evFormHtml() {
    const names = evActive(); const today = dateIso();
    return `<form class="wve-form" data-wve-form="new" autocomplete="off">
      <label class="wve-l" for="wveTitle">Event title</label><input type="text" id="wveTitle" name="title" class="wve-in" placeholder="Active Shooter Simunitions Training at Garland ISD" maxlength="90">
      <div class="wve-two"><div><label class="wve-l" for="wveDate">Event date</label><input type="date" id="wveDate" name="date" class="wve-in" min="${today}"></div><div><label class="wve-l" for="wveCloses">Code closes</label><input type="date" id="wveCloses" name="closes" class="wve-in" min="${today}"><div class="wvo-muted">The day after the event unless you change it</div></div></div>
      <label class="wve-l" for="wveLoc">Location</label><input type="text" id="wveLoc" name="location" class="wve-in" value="${esc(GISD_LOCATION)}" maxlength="120"><div class="wvo-muted">Filled in for the Garland ISD waiver; change it for any other place</div>
      <label class="wve-l">Forms in the packet</label>
      <div class="wve-checks">${EVENT_KEYS.map(k => `<label class="wve-chk"><input type="checkbox" name="forms" value="${k}" checked><span>${esc(FORMS[k].title)}<small>${esc(evFormNote(k, 2))}</small></span></label>`).join('')}</div>
      <div class="wvo-muted" data-wve-catch>${esc(EV_CATCH_NOTE)}</div>
      <label class="wve-l">Cadets <span class="wvo-muted" data-wve-count>(${names.length} of ${names.length})</span></label>
      <div class="wve-acts"><button type="button" class="wvo-btn" data-wve="checkall">Everyone</button><button type="button" class="wvo-btn" data-wve="checknone">No one</button></div>
      <div class="wve-checks cadets">${names.map(p => `<label class="wve-chk"><input type="checkbox" name="cadets" value="${esc(p.name)}" checked><span>${p.rank ? esc(p.rank) + ' ' : ''}${esc(p.name)}</span></label>`).join('')}</div>
      <div class="wvo-f wait" data-wve-err></div>
      <div class="wve-acts"><button type="submit" class="wvo-btn go">Create event and code</button><button type="button" class="wvo-btn" data-wve="newform">Cancel</button></div>
    </form>`;
  }
  function evCardHtml(ev) {
    const st = E.st[ev.key]; const open = (E.open[ev.key] !== undefined) ? E.open[ev.key] : !ev.closed;
    const names = Object.keys(ev.cadets || {}); const tally = evTally(ev, st); const filt = E.filter[ev.key] || 'all';
    const expired = !ev.closed && ev.exp && Date.now() > ev.exp;
    let body = '';
    if (open) {
      const list = names.slice().sort((a, b) => a.localeCompare(b)).filter(n => filt === 'all' || !tally.doneSet.has(n));
      const rows = list.length ? list.map(n => evRowHtml(ev, st, n)).join('') : '<div class="wvo-muted">' + (filt === 'all' ? 'No cadets on this event yet.' : 'Everyone is done.') + '</div>';
      body = `<div class="wvo-head"><span class="wvo-l">Event code</span><span class="wvo-code">${esc(formatCode(ev.code))}</span><span class="wvo-muted">${ev.closed ? 'closed ' + esc(fmtDate(ev.closedAt || ev.exp)) : (expired ? 'expired ' : 'closes ') + esc(fmtDate(ev.exp))}${ev.by ? ' · made by ' + esc(ev.by) : ''}</span></div>
      ${st ? '' : '<div class="wvo-f wait">Could not read the signing status for this event right now.</div>'}
      <div class="wvo-acts">
        ${ev.closed ? '' : `<button type="button" class="wvo-btn" data-wve="copy">Copy link</button><button type="button" class="wvo-btn" data-wve="share">Share</button><button type="button" class="wvo-btn" data-wve="qr">QR</button>`}
        <button type="button" class="wvo-btn" data-wve="refresh">Refresh</button>
        ${P.host.admin ? `${ev.closed ? '' : '<button type="button" class="wvo-btn" data-wve="editcadets">Cadets</button><button type="button" class="wvo-btn" data-wve="editforms">Forms</button>'}${evCols(ev).map(k => `<button type="button" class="wvo-btn" data-wve="pdfall" data-wve-form="${k}">All ${esc(FORMS[k].short)} PDFs</button>`).join('')}<button type="button" class="wvo-btn" data-wve="missingpdf">Print still missing</button>${evGone(ev) ? '<button type="button" class="wvo-btn go" data-wve="putback">Put back</button>' : (ev.closed ? `<button type="button" class="wvo-btn" data-wve="reopen">Reopen</button><button type="button" class="wvo-btn danger" data-wve="delete">Delete</button>` : `<button type="button" class="wvo-btn danger" data-wve="close">Close event</button>`)}` : ''}
      </div>
      <div class="wve-filter"><button type="button" class="wve-f${filt === 'all' ? ' on' : ''}" data-wve="filter" data-wve-f="all">Everyone (${names.length})</button><button type="button" class="wve-f${filt === 'missing' ? ' on' : ''}" data-wve="filter" data-wve-f="missing">Still missing (${tally.missing})</button></div>
      <div class="wve-rows">${rows}</div>`;
    }
    return `<div class="wve-card${ev.closed ? ' closed' : ''}" data-wve-key="${esc(ev.key)}">
      <div class="wve-title"><button type="button" class="wve-toggle" data-wve="toggle" aria-label="${open ? 'Collapse' : 'Expand'}">${open ? '&#9662;' : '&#9656;'}</button><div class="wve-tt"><div class="wve-t">${esc(ev.title)}</div><div class="wve-sub">${esc(fmtIsoLong(ev.date))}${ev.location ? ' · ' + esc(ev.location) : ''}</div></div><div class="wve-tally${tally.missing ? '' : ' ok'}">${evGone(ev) ? 'Deleted ' + esc(fmtDate(ev.gone)) + ' · ' : (ev.closed ? 'Closed · ' : (expired ? 'Code expired · ' : ''))}${esc(tally.done + ' of ' + names.length + ' complete')}</div></div>${body}</div>`;
  }
  function evRowHtml(ev, st, name) {
    const c = (ev.cadets || {})[name] || {}; const cs = st && st.cadets[name];
    const cells = evCols(ev).map(k => {   // v6: every form on the event or in any cadet's packet
      const F = FORMS[k]; const paper = ((ev.paper || {})[name] || {})[k];
      let cls = 'need', s = 'Not signed', b = '';
      if (paper && !(cs && cs.forms[k] && cs.forms[k].complete)) { cls = 'paper'; s = 'Paper ' + fmtDate(paper.at); b = paper.by ? 'by ' + esc(paper.by) : ''; }   // v8: a form signed online in full keeps its online line; its paper copy is named under it
      else if (!evPk(c).includes(k)) {
        cls = 'skip'; s = 'Not needed'; const why = evWhy(ev, name, k); b = why === 'adult' ? '18 or older' : (why === 'age' ? '21 or older' : '');
        if (why === 'online' || why === 'onfile') { cls = 'onfile'; s = 'Already on file'; b = why === 'online' ? 'signed online' : 'main Waiver Tracker'; }   // v12: a main form the tracker has is on file, not merely not needed (Tony, 12/15/26)
      }
      else if ((c.onFile || []).includes(k) && !(cs && cs.forms[k] && cs.forms[k].complete)) {   // v12: begun here, and the main Waiver Tracker has it on file: nothing more is needed
        cls = 'onfile'; s = 'Already on file'; const have = (cs && cs.forms[k]) ? Object.keys(cs.forms[k].signed).map(r => cs.forms[k].signed[r].name) : [];
        b = 'main Waiver Tracker' + (have.length ? ' · signed here by ' + have.map(nameTag).join(', ') : '');
      }
      else if (cs && cs.forms[k]) {
        const f = cs.forms[k];
        if (f.complete) { cls = 'ok'; s = 'Signed ' + fmtDate(f.at); b = f.by.length ? 'by ' + f.by.map(nameTag).join(', ') : ''; }
        else { s = 'Waiting on ' + f.waiting.map(roleLabel).join(' and '); const have = Object.keys(f.signed).map(r => f.signed[r].name); if (have.length) { cls = 'part'; b = 'signed by ' + have.map(nameTag).join(', '); } }
      }
      // v12: still asked for here, and the main Waiver Tracker has had it marked since these lists were worked out: the cell says so (the list follows at Update the events, Refresh, or the next load)
      if (evBehindNow && evDriftWho.has(ev.key + '|' + name) && (cls === 'need' || cls === 'part') && EVENT_TRACKER[k] && evOnFile(name, k, null)) b = (b ? b + ' · ' : '') + 'now on file on the main tracker: tap Update the events';   // only for a cadet whose list the update would change (not on a closed event, whose lists stay as they are)
      // v8: a paper copy beside an online one is named; paper with no scan saved yet reads Scan needed (wvpaper.js holds the list of scans)
      if (paper && cls === 'ok') b = (b ? b + ' · ' : '') + 'paper copy too';
      let scan = ''; if (paper && global.RPDWvPaper && RPDWvPaper.count(name, k, EVENT_TRACKER[k] ? undefined : ev.key) === 0) scan = 'Scan needed';
      return `<button type="button" class="wve-cell ${cls}" data-wve="cell" data-wve-form="${k}" data-wve-name="${esc(name)}" title="${esc(F.title)}"><span class="l">${esc(F.short)}</span><span class="s">${esc(s)}</span>${b ? `<span class="b">${b}</span>` : ''}${scan ? `<span class="scan">${scan}</span>` : ''}</button>`;
    }).join('');
    const rank = evRank(name);
    const signedForms = cs ? Object.keys(cs.forms).filter(k => Object.keys(cs.forms[k].signed).length) : [];
    const acts = (P.host.admin && signedForms.length) ? `<div class="wvo-acts">${signedForms.map(k => fGone(cs.forms[k]) === 'all' ? `<span class="wvo-muted" style="align-self:center">${esc(FORMS[k].short)}: ${esc(goneText(name))}</span>` : `<button type="button" class="wvo-btn" data-wve="pdf" data-wve-form="${k}" data-wve-name="${esc(name)}">${esc(FORMS[k].short)} PDF${cs.forms[k].complete ? '' : ' (partial)'}${fGone(cs.forms[k]) === 'some' ? ' (part cleared)' : ''}</button>`).join('')}<button type="button" class="wvo-btn danger" data-wve="clear" data-wve-name="${esc(name)}">Clear signatures</button></div>` : '';
    return `<div class="wve-row"><div class="wve-who">${rank ? `<span class="wve-rank">${esc(rank)}</span>` : ''}<span class="wve-name">${esc(name)}</span>${(cs && cs.extraParents.length) ? `<span class="wvo-muted">extra parent not counted: ${esc(cs.extraParents.join(', '))}</span>` : ''}</div><div class="wve-cells">${cells}</div>${acts}</div>`;
  }
  // Admin: pick which cadets are on an event (active roster plus anyone already on it).
  function evCadetsModal(key) {
    const ev = E.data.events[key]; if (!ev) return; const st = E.st[key];
    const names = evActive().map(p => p.name); Object.keys(ev.cadets || {}).forEach(n => { if (!names.includes(n)) names.push(n); });
    const signed = n => !!(st && st.cadets[n] && Object.keys(st.cadets[n].forms).some(k => Object.keys(st.cadets[n].forms[k].signed).length));
    const m = evModal(`<div class="wvo-l">Cadets on "${esc(ev.title)}"</div><p class="wvo-muted" style="margin:6px 0 10px">Cadets added now get the forms they still need; a cadet who has signed keeps those signatures.</p>
      <div class="wve-acts"><button type="button" class="wvo-btn" data-wvem="all">Everyone</button><button type="button" class="wvo-btn" data-wvem="none">No one</button></div>
      <div class="wve-checks cadets">${names.map(n => { const on = !!(ev.cadets || {})[n]; const r = evRank(n); return `<label class="wve-chk"><input type="checkbox" name="cadets" value="${esc(n)}"${on ? ' checked' : ''}><span>${r ? esc(r) + ' ' : ''}${esc(n)}${signed(n) ? '<small>has signed</small>' : ''}</span></label>`; }).join('')}</div>
      <div class="wve-acts" style="margin-top:10px"><button type="button" class="wvo-btn go" data-wvem="save">Save</button><button type="button" class="wvo-btn" data-wvem="cancel">Cancel</button></div>`);
    m.querySelector('.wve-modal-card').addEventListener('click', async e => {
      const b = e.target.closest('[data-wvem]'); if (!b) return;
      const boxes = Array.from(m.querySelectorAll('input[name=cadets]'));
      if (b.dataset.wvem === 'all') { boxes.forEach(x => x.checked = true); return; }
      if (b.dataset.wvem === 'none') { boxes.forEach(x => x.checked = false); return; }
      if (b.dataset.wvem === 'cancel') { m.remove(); return; }
      const picked = boxes.filter(x => x.checked).map(x => x.value);
      const dropped = Object.keys(ev.cadets || {}).filter(n => !picked.includes(n) && signed(n));
      if (dropped.length && !confirm('Remove ' + dropped.join(', ') + ' from the event? Their signatures stay stored but are hidden until they are added back.')) return;
      b.disabled = true; try { await evSaveCadets(key, picked); } catch (err) { evToast('Could not save: ' + (err && err.message ? err.message : err)); } m.remove();
    });
  }
  // Admin (Build v6): which forms are on an event. Adding one puts it in the packet of every cadet who needs it; taking one
  // off removes it from the cadets who have not signed it. The packets and the public invite are brought in line by evSync.
  function evFormsModal(key) {
    const ev = E.data.events[key]; if (!ev) return;
    const m = evModal(`<div class="wvo-l">Forms on "${esc(ev.title)}"</div><p class="wvo-muted" style="margin:6px 0 10px">Adding a form puts it in the packet of every cadet who needs it. Taking one off removes it only from cadets who have not signed it; a signed form stays on that cadet's row. ${esc(EV_CATCH_NOTE)}</p>
      <div class="wve-checks">${EVENT_KEYS.filter(k => FORMS[k]).map(k => `<label class="wve-chk"><input type="checkbox" name="forms" value="${k}"${(ev.forms || []).includes(k) ? ' checked' : ''}><span>${esc(FORMS[k].title)}<small>${esc(evFormNote(k, ev.rules))}</small></span></label>`).join('')}</div>
      <div class="wvo-f wait" data-wvem-err></div>
      <div class="wve-acts" style="margin-top:10px"><button type="button" class="wvo-btn go" data-wvem="save">Save</button><button type="button" class="wvo-btn" data-wvem="cancel">Cancel</button></div>`);
    m.querySelector('.wve-modal-card').addEventListener('click', async e => {
      const b = e.target.closest('[data-wvem]'); if (!b) return;
      if (b.dataset.wvem === 'cancel') { m.remove(); return; }
      const picked = Array.from(m.querySelectorAll('input[name=forms]:checked')).map(x => x.value);
      if (!picked.length) { const er = m.querySelector('[data-wvem-err]'); if (er) er.textContent = 'Keep at least one form on the event.'; return; }
      b.disabled = true;
      try { await evSaveForms(key, picked); } catch (err) { evToast('Could not save: ' + (err && err.message ? err.message : err)); }
      m.remove();
    });
  }
  async function evSaveForms(key, forms) {
    const before = ((E.data.events[key] || {}).forms || []).slice();
    E.data = await RPDRoster.esign.eventsMutate(obj => { const e = obj.events[key]; if (!e) return false; e.forms = evOrder(forms); });
    const ran = await evSync();
    evFill();
    const now = ((E.data.events[key] || {}).forms || []);
    const added = now.filter(k => !before.includes(k)).map(k => FORMS[k] ? FORMS[k].short : k), removed = before.filter(k => !now.includes(k)).map(k => FORMS[k] ? FORMS[k].short : k);
    if (!ran) { evToast('Forms saved, but the cadets\' packets could not be updated right now. Tap Refresh.'); return; }
    evToast(added.length || removed.length ? ((added.length ? 'Added: ' + added.join(', ') : '') + (added.length && removed.length ? '. ' : '') + (removed.length ? 'Taken off: ' + removed.join(', ') : '')) : 'No change to the forms');
  }
  function evModal(inner) {
    evCellCtx = null;   // v8: whichever dialog opens next, the cell dialog is no longer the one showing
    let m = document.getElementById('wveModal'); if (m) m.remove();
    m = document.createElement('div'); m.id = 'wveModal'; m.className = 'wve-modal';
    m.innerHTML = '<div class="wve-modal-card">' + inner + '</div>';
    m.addEventListener('click', e => { if (e.target === m) m.remove(); });
    document.body.appendChild(m); return m;
  }
  /* Build v8: the dialog behind a cell of an event grid. It says where the form stands, takes the paper mark with the date
     signed (required; Tony, 12/14/26), and holds the "Copies on file" block from wvpaper.js: every online copy and every
     scan, each with its date. A paper copy can be recorded beside a form that was signed online; neither replaces the other. */
  let evCellCtx = null;
  function evSkipWhy(why) { return why === 'online' ? 'already signed online' : (why === 'onfile' ? 'already on file on the main Waiver Tracker' : ((why === 'adult' || why === 'age') ? 'the medical consent is for cadets under 18' : '')); }
  function evCellModal(key, name, k) {
    const ev = E.data && E.data.events && E.data.events[key]; if (!ev || !FORMS[k]) return;
    const c = (ev.cadets || {})[name] || {}; const cs = E.st[key] && E.st[key].cadets[name]; const f = cs && cs.forms[k];
    const paper = ((ev.paper || {})[name] || {})[k]; const inPacket = evPk(c).includes(k);
    const signedAny = !!(f && Object.keys(f.signed).length), done = !!(f && f.complete);
    const evOnly = !EVENT_TRACKER[k]; const Pp = global.RPDWvPaper || null;
    const scans = Pp ? Pp.count(name, k, evOnly ? key : undefined) : -1;
    const today = dateIso(); const rank = evRank(name); const lines = [];
    const short = iso => { const x = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '')); return x ? x[2] + '/' + x[3] + '/' + x[1].slice(2) : ''; };   // 12/02/26, as the tracker writes dates
    const onFile = !done && !paper && (c.onFile || []).includes(k);   // v12: begun here, and the main Waiver Tracker has it on file
    if (done) lines.push(`<div><b>Signed online ${esc(fmtDate(f.at))}</b>${f.by.length ? ' by ' + f.by.map(nameTag).join(', ') : ''}.</div>`);
    else if (signedAny) lines.push(`<div><b>Partly signed online</b> by ${Object.keys(f.signed).map(r => nameTag(f.signed[r].name)).join(', ')}.${onFile ? '' : ' Waiting on ' + esc(f.waiting.map(roleLabel).join(' and ')) + '.'}</div>`);
    if (paper) lines.push(`<div><b>Received on paper ${esc(fmtDate(paper.at))}</b>${paper.by ? ' by ' + esc(paper.by) : ''}. ${paper.sAt ? 'Signed ' + esc(short(paper.sAt)) + '.' : 'The date signed was not recorded.'}</div>`);
    if (onFile) lines.push('<div><b>Already on file</b> on the main Waiver Tracker. Nothing more is needed for this event.</div>');   // v12
    if (!lines.length) { const why = evSkipWhy(evWhy(ev, name, k)); lines.push(inPacket ? '<div><b>Not signed yet.</b></div>' : `<div><b>Not needed for this cadet.</b>${why ? ' Reason: ' + esc(why) + '.' : ''}</div>`); }
    const open = !ev.closed || !!P.host.admin;
    const canMark = !paper && (inPacket || signedAny) && open;
    const needName = !(P.host.who && P.host.who());
    let form = '';
    if (canMark) form = `<div class="wve-paper"><div class="wvo-l">${done ? 'Was a paper copy turned in too?' : 'Turned in on paper?'}</div>
      <label class="wve-l" for="wvePSigned">Date signed</label><input type="date" id="wvePSigned" class="wve-in" max="${today}">
      <div class="wvo-muted">The date written by the signatures on the paper, not today's date.${(signedAny && !done) ? ' Mark it only when every signature is on the paper. The online signatures stay on file as they are.' : ''}</div>
      ${needName ? '<label class="wve-l" for="wvePBy">Your name</label><input type="text" id="wvePBy" class="wve-in" maxlength="60" autocomplete="name">' : ''}
      <div class="wvo-f wait" data-wvem-err></div>
      <div class="wve-acts"><button type="button" class="wvo-btn go" data-wvem="paper">Mark received on paper</button></div></div>`;
    else if (!paper && !open && (inPacket || signedAny)) form = '<div class="wvo-muted" style="margin-top:10px">This event is closed.</div>';
    // v9: the block also shows for a form that can still be marked on paper, so Add a scan is always in sight; mark tells wvpaper.js that saving a scan here marks the form received on paper
    const copies = (Pp && (paper || signedAny || scans > 0 || canMark)) ? Pp.blockHtml({ name, key: k, ev: key, evOnly, paper: !!paper, sAt: (paper && paper.sAt) || '', mark: canMark && !done, part: signedAny && !done }) : '';
    const unmark = (paper && open) ? '<button type="button" class="wvo-btn danger" data-wvem="unpaper">Remove the paper mark</button>' : '';
    const m = evModal(`<div class="wvo-muted">${rank ? esc(rank) + ' ' : ''}${esc(name)} · ${esc(ev.title)}</div><div class="wve-ct">${esc(FORMS[k].title)}</div>
      <div class="wve-st">${lines.join('')}</div>${form}${copies}
      <div class="wve-acts" style="margin-top:12px">${unmark}<button type="button" class="wvo-btn" data-wvem="close">Close</button></div>`);
    evCellCtx = { key, name, k };
    m.querySelector('.wve-modal-card').addEventListener('click', async e => {
      const b = e.target.closest('[data-wvem]'); if (!b) return;
      if (b.dataset.wvem === 'close') { m.remove(); evCellCtx = null; return; }
      const err = m.querySelector('[data-wvem-err]');
      try {
        if (b.dataset.wvem === 'paper') {
          const sAt = String((m.querySelector('#wvePSigned') || {}).value || '').trim();
          if (!/^\d{4}-\d{2}-\d{2}$/.test(sAt) || isNaN(new Date(sAt + 'T12:00:00'))) { if (err) err.textContent = 'Enter the date signed.'; return; }
          if (sAt > dateIso()) { if (err) err.textContent = 'The date signed cannot be in the future.'; return; }
          let by = (P.host.who ? P.host.who() : '') || '';
          if (needName) { by = String((m.querySelector('#wvePBy') || {}).value || '').trim().replace(/\s+/g, ' '); if (!by) { if (err) err.textContent = 'Enter your name, for the record of who took the paper copy.'; return; } }
          b.disabled = true;
          await evPaper(key, name, k, { sAt, by });
          evCellModal(key, name, k);
          evToast('Marked received on paper: ' + FORMS[k].short + ' for ' + name);
          return;
        }
        if (b.dataset.wvem === 'unpaper') {
          if (evOnly && scans > 0) {
            const onlyGone = !!(Pp && Pp.list(name, k, key).every(x => x.gone));   // v13: the scan was exported and cleared; the mark is the record of it
            evToast(onlyGone ? 'The scan of this paper copy was exported and cleared, so the mark stays as the record of it.' : 'A scan is saved for this paper copy. ' + (P.host.admin ? 'Remove the scan first.' : 'An advisor removes the scan first.')); return;
          }
          if (!confirm('Remove the paper mark on the ' + FORMS[k].short + ' for ' + name + '?')) return;
          b.disabled = true;
          await evPaper(key, name, k, { remove: true });
          evCellModal(key, name, k);
          return;
        }
      } catch (ex) { b.disabled = false; evToast('That did not work: ' + (ex && ex.message ? ex.message : ex)); }
    });
  }
  // wvpaper.js calls this after a scan is saved or removed, so an open cell dialog shows the new list
  function evCellReopen() { if (evCellCtx && document.getElementById('wveModal')) evCellModal(evCellCtx.key, evCellCtx.name, evCellCtx.k); }
  function evField(form, n) { return form.elements.namedItem(n); }
  function evFormVals(form) {
    const fv = n => { const el = evField(form, n); return el ? String(el.value || '') : ''; };
    const v = { title: fv('title').trim().replace(/\s+/g, ' '), date: fv('date'), closes: fv('closes'), location: fv('location').trim(), forms: Array.from(form.querySelectorAll('input[name=forms]:checked')).map(x => x.value), cadets: Array.from(form.querySelectorAll('input[name=cadets]:checked')).map(x => x.value) };
    if (!v.title) return { err: 'Give the event a title.' };
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v.date)) return { err: 'Pick the event date.' };
    if (!v.closes) { const d = new Date(v.date + 'T12:00:00'); d.setDate(d.getDate() + 1); v.closes = dateIso(d.getTime()); }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v.closes)) return { err: 'Pick the day the code closes.' };
    v.exp = new Date(v.closes + 'T23:59:59').getTime();
    if (v.exp < Date.now()) return { err: 'The code would already be closed. Pick a later closing day.' };
    if (!v.forms.length) return { err: 'Pick at least one form.' };
    if (!v.cadets.length) return { err: 'Pick at least one cadet.' };
    return v;
  }
  async function evAct(act, btn) {
    const card = btn.closest('[data-wve-key]'); const key = card ? card.dataset.wveKey : ''; const ev = key && E.data && E.data.events[key];
    const name = btn.dataset.wveName || '', k = btn.dataset.wveForm || '';
    try {
      if (act === 'newform') { E.form = !E.form; evFill(); return; }
      if (act === 'syncnow') { btn.disabled = true; await pRefresh(); if (evBehind()) evToast('The events could not be brought up to date just now. Check your connection and tap Update the events again.'); return; }   // v12: Update the events is the full Refresh: it reads the newest signatures, then works the lists out
      if (act === 'checkall' || act === 'checknone') { const f = btn.closest('form'); f.querySelectorAll('input[name=cadets]').forEach(x => x.checked = (act === 'checkall')); evCount(f); return; }
      if (act === 'showgone') { E.showGone = !E.showGone; evFill(); return; }   // v14
      if (!ev) return;
      const url = link(ev.code);
      if (act === 'toggle') { E.open[key] = !((E.open[key] !== undefined) ? E.open[key] : !ev.closed); evFill(); return; }
      if (act === 'filter') { E.filter[key] = btn.dataset.wveF || 'all'; evFill(); return; }
      if (act === 'copy') { await navigator.clipboard.writeText(url); evToast('Link copied'); return; }
      if (act === 'share') { if (navigator.share) { await navigator.share({ title: 'Event waivers to sign', text: 'Richardson PD Public Safety Cadets: waivers for ' + ev.title + ' (' + fmtIsoLong(ev.date) + '). Enter code ' + formatCode(ev.code) + ', pick your cadet, and sign.', url }); } else { await navigator.clipboard.writeText(url); evToast('Sharing is not available here; link copied instead'); } return; }
      if (act === 'qr') { qrPopup(url, formatCode(ev.code), ev.title); return; }
      if (act === 'refresh') { btn.disabled = true; await pRefresh(); return; }
      if (act === 'cell') {   // v8: a cell opens its dialog (where the form stands, the paper mark with the date signed, the copies on file)
        const c = (ev.cadets || {})[name] || {}; const cs = E.st[key] && E.st[key].cadets[name]; const paper = ((ev.paper || {})[name] || {})[k];
        const signedAny = !!(cs && cs.forms[k] && Object.keys(cs.forms[k].signed).length);
        if (!paper && !signedAny && !evPk(c).includes(k)) { const why = evWhy(ev, name, k); evToast(why === 'online' ? name + ' already signed the ' + (k === 'sim' ? 'Simunitions release' : FORMS[k].short) + ' online; nothing to do.' : (why === 'onfile' ? 'The ' + FORMS[k].short + ' for ' + name + ' is already on file on the main Waiver Tracker; nothing to sign here.' : ((why === 'adult' || why === 'age') ? 'The event medical consent is for cadets under 18. An adult cadet\'s own consent to emergency care is in their PSC Agreement.' : 'Not in this cadet\'s packet.'))); return; }
        evCellModal(key, name, k); return;
      }
      if (!P.host.admin) return;
      if (act === 'editcadets') { evCadetsModal(key); return; }
      if (act === 'editforms') { evFormsModal(key); return; }   // v6
      if (act === 'pdf') { btn.disabled = true; try { await evPdf(key, name, k); } finally { btn.disabled = false; } return; }
      if (act === 'pdfall') { btn.disabled = true; try { await evPdfAll(key, k); } finally { btn.disabled = false; } return; }
      if (act === 'missingpdf') { btn.disabled = true; try { await evMissingPdf(key); } finally { btn.disabled = false; } return; }
      if (act === 'clear') { btn.disabled = true; await evClear(key, name); return; }
      if (act === 'close') { await evClose(key); return; }
      if (act === 'reopen') { btn.disabled = true; await evReopen(key); return; }
      if (act === 'delete') { btn.disabled = true; await evDelete(key); return; }
      if (act === 'putback') { btn.disabled = true; await evPutBack(key); return; }   // v14
    } catch (e) { evToast('That did not work: ' + (e && e.message ? e.message : e)); evFill(); }
  }
  function evCount(form) { const el = form.querySelector('[data-wve-count]'); if (!el) return; const all = form.querySelectorAll('input[name=cadets]').length, on = form.querySelectorAll('input[name=cadets]:checked').length; el.textContent = '(' + on + ' of ' + all + ')'; }
  function evBind() {
    const el = evHostEl(); if (!el || E.bound) return; E.bound = true;
    el.addEventListener('click', e => { const b = e.target.closest('[data-wve]'); if (b) evAct(b.dataset.wve, b); });
    el.addEventListener('change', e => {
      const form = e.target.closest('form[data-wve-form]'); if (!form) return;
      if (e.target.name === 'cadets') evCount(form);
      const loc = evField(form, 'location'), closes = evField(form, 'closes');
      if (e.target.name === 'forms' && e.target.value === 'gisd' && loc) { if (e.target.checked && !loc.value.trim()) loc.value = GISD_LOCATION; else if (!e.target.checked && loc.value.trim() === GISD_LOCATION) loc.value = ''; }
      if (e.target.name === 'date' && e.target.value && closes && !closes.value) { const d = new Date(e.target.value + 'T12:00:00'); if (!isNaN(d)) { d.setDate(d.getDate() + 1); closes.value = dateIso(d.getTime()); } }
    });
    el.addEventListener('submit', async e => {
      const form = e.target.closest('form[data-wve-form]'); if (!form) return; e.preventDefault();
      const err = form.querySelector('[data-wve-err]'); const v = evFormVals(form);
      if (v.err) { if (err) err.textContent = v.err; return; }
      const sb = form.querySelector('button[type=submit]'); if (sb) sb.disabled = true;
      try { await evCreate(v); } catch (ex) { if (sb) sb.disabled = false; if (err) err.textContent = 'Could not create the event: ' + (ex && ex.message ? ex.message : ex); }
    });
  }
  function injectCss() {
    if (document.getElementById('wvoCss')) return;
    const s = document.createElement('style'); s.id = 'wvoCss';
    s.textContent = `
.wvo{margin-top:8px;padding:9px 10px;border:1px dashed rgba(212,169,82,0.35);border-radius:9px;display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;font-size:12.5px;color:#c6d0de}
.wvo.done{border-style:solid;border-color:rgba(39,174,96,0.45)}
.wvo-head{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;width:100%}
.wvo-l{font-family:'Barlow Condensed',sans-serif;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:var(--gold)}
.wvo-code{font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:17px;letter-spacing:2px;color:#fff}
.wvo-muted{color:var(--text-muted);font-size:12px}
.wvo-forms{display:flex;flex-direction:column;gap:3px;width:100%}
.wvo-f{font-size:12.5px;line-height:1.35}
.wvo-f.ok{color:#8fe3b3}
.wvo-f.wait{color:var(--gold-light)}
.wvo-acts{display:flex;flex-wrap:wrap;gap:6px;width:100%}
.wvo-btn{background:rgba(255,255,255,0.03);border:1px solid var(--card-border);color:#c6d0de;border-radius:8px;padding:8px 11px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;cursor:pointer}
.wvo-btn:hover{color:#fff;border-color:rgba(255,255,255,0.25)}
.wvo-btn:disabled{opacity:.5;cursor:wait}
.wvo-btn.gen{border-color:var(--gold);color:var(--gold-light);background:rgba(212,169,82,0.1)}
.wvo-btn.go{border-color:var(--green,#27ae60);color:#b8f1cf;background:rgba(39,174,96,0.14)}
.wvo-btn.danger{color:#f8a3a3}
.wvo-people{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;width:100%;font-size:12.5px;color:#c6d0de}
.wvo-person{display:inline-flex;align-items:center;gap:6px}
.wvo-people .wvo-btn{padding:5px 9px;font-size:11px}
.wvo-contacts{background:var(--card-bg);border:1px solid rgba(212,169,82,0.35);border-radius:12px;padding:12px;margin-bottom:12px;display:flex;flex-direction:column;gap:8px}
.wvo-contact{display:flex;flex-direction:column;gap:6px;font-size:13.5px;padding:8px 0;border-top:1px solid var(--card-border)}
.wvo-contact:first-of-type{border-top:none}
.wvo-chg{display:flex;align-items:flex-start;gap:9px;font-size:13.5px;color:#dbe3ee;padding:5px 0;line-height:1.35}
.wvo-chg input{width:18px;height:18px;margin-top:2px;flex:none;accent-color:var(--gold)}
.wvo-chg s{color:var(--text-muted)}
.wvo-chg small{display:block;color:var(--text-muted);font-size:12px}
.wvo-sel{display:block;margin-top:6px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:8px 10px;color:#fff;font-family:'Barlow',sans-serif;font-size:14px;max-width:100%}
.wvo-qr{display:none;position:fixed;inset:0;background:rgba(6,11,22,0.86);z-index:1700;align-items:center;justify-content:center;padding:24px}
.wvo-qr.show{display:flex}
.wvo-qr-card{background:#fff;border-radius:18px;padding:26px 26px 20px;max-width:340px;width:100%;text-align:center;position:relative;box-shadow:0 30px 80px rgba(0,0,0,0.5)}
.wvo-qr-card svg{display:block;width:100%;height:auto;border-radius:6px}
.wvo-qr-code{margin-top:12px;font-family:'Barlow Condensed',sans-serif;font-size:26px;font-weight:700;letter-spacing:3px;color:#1a2744}
.wvo-qr-hint{margin-top:2px;font-size:12px;color:#5b6b82}
.wvo-qr-x{position:absolute;top:10px;right:12px;background:none;border:none;font-size:26px;line-height:1;color:#5b6b82;cursor:pointer;padding:4px}
.wve{margin:0 0 14px;padding:12px;border:1px solid rgba(212,169,82,0.35);border-radius:12px;background:var(--card-bg);display:flex;flex-direction:column;gap:10px;font-size:12.5px;color:#c6d0de}
.wve-head{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px}
.wve-head .wvo-btn{margin-left:auto}
.wve-card{border:1px dashed rgba(212,169,82,0.35);border-radius:10px;padding:10px;display:flex;flex-direction:column;gap:8px}
.wve-card.closed{border-style:solid;border-color:var(--card-border);opacity:.8}
.wve-gone{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;padding-top:2px}
.wve-title{display:flex;align-items:flex-start;gap:8px;flex-wrap:wrap}
.wve-tt{flex:1 1 200px;min-width:0}
.wve-toggle{background:none;border:none;color:var(--gold);font-size:20px;line-height:1;cursor:pointer;padding:0 2px}
.wve-t{font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:17px;letter-spacing:.5px;color:#fff;overflow-wrap:anywhere}
.wve-sub{color:var(--text-muted);font-size:12px;line-height:1.4}
.wve-tally{margin-left:auto;white-space:nowrap;font-family:'Barlow Condensed',sans-serif;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:var(--gold-light);padding-top:3px}
.wve-tally.ok{color:#8fe3b3}
.wve-filter{display:flex;flex-wrap:wrap;gap:6px}
.wve-f{background:rgba(255,255,255,0.03);border:1px solid var(--card-border);color:#c6d0de;border-radius:20px;padding:6px 12px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;cursor:pointer}
.wve-f.on{border-color:var(--gold);color:var(--gold-light);background:rgba(212,169,82,0.1)}
.wve-rows{display:flex;flex-direction:column;gap:6px}
.wve-row{border-top:1px solid var(--card-border);padding-top:8px;display:flex;flex-direction:column;gap:6px}
.wve-who{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px}
.wve-rank{font-family:'Barlow Condensed',sans-serif;font-size:11px;letter-spacing:1px;text-transform:uppercase;color:var(--gold)}
.wve-name{font-weight:600;color:#fff;font-size:14px}
.wve-cells{display:flex;flex-wrap:wrap;gap:6px}
.wve-cell{text-align:left;background:rgba(255,255,255,0.03);border:1px solid var(--card-border);border-radius:9px;padding:7px 10px;color:#c6d0de;cursor:pointer;flex:1 1 150px;min-width:150px;font-family:'Barlow',sans-serif}
.wve-cell .l{display:block;font-family:'Barlow Condensed',sans-serif;font-size:11px;letter-spacing:1px;text-transform:uppercase;color:var(--text-muted)}
.wve-cell .s{display:block;font-size:12.5px;font-weight:600;color:#fff}
.wve-cell .b{display:block;font-size:11.5px;color:var(--text-muted)}
.wve-cell.ok{border-color:rgba(39,174,96,0.45)}.wve-cell.ok .s{color:#8fe3b3}
.wve-cell.paper{border-color:rgba(39,174,96,0.3)}.wve-cell.paper .s{color:#8fe3b3}
.wve-cell.onfile{border-color:rgba(39,174,96,0.3)}.wve-cell.onfile .s{color:#8fe3b3}
.wve-behind{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;border:1px solid rgba(197,165,90,0.4);border-radius:10px;padding:9px 12px;margin:2px 0 4px}
.wve-cell.part .s{color:var(--gold-light)}
.wve-cell.need .s{color:#f8a3a3}
.wve-cell.skip{opacity:.6;cursor:default}
.wve-form{display:flex;flex-direction:column;gap:4px;border:1px solid var(--card-border);border-radius:10px;padding:10px 12px 12px}
.wve-l{display:block;font-family:'Barlow Condensed',sans-serif;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:var(--gold);margin-top:8px}
.wve-in{width:100%;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:9px;padding:11px 12px;color:#fff;font-family:'Barlow',sans-serif;font-size:15px;outline:none;color-scheme:dark}
.wve-in:focus{border-color:var(--gold)}
.wve-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media(max-width:520px){.wve-two{grid-template-columns:1fr}}
.wve-checks{display:flex;flex-direction:column;gap:2px}
.wve-checks.cadets{max-height:260px;overflow:auto;border:1px solid var(--card-border);border-radius:9px;padding:6px 10px}
.wve-chk{display:flex;align-items:flex-start;gap:9px;font-size:14px;color:#dbe3ee;padding:5px 0;cursor:pointer;line-height:1.3}
.wve-chk input{width:18px;height:18px;margin-top:1px;flex:none;accent-color:var(--gold)}
.wve-chk small{display:block;color:var(--text-muted);font-size:12px}
.wve-acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
.wve-modal{display:flex;position:fixed;inset:0;background:rgba(6,11,22,0.86);z-index:1700;align-items:center;justify-content:center;padding:18px}
.wve-modal-card{background:#141d33;border:1px solid rgba(212,169,82,0.35);border-radius:16px;padding:18px;max-width:440px;width:100%;max-height:90vh;overflow:auto;color:#c6d0de;font-size:13px;box-shadow:0 30px 80px rgba(0,0,0,0.5)}
.wve-ct{font-family:'Bebas Neue',sans-serif;font-size:22px;letter-spacing:1.1px;line-height:1.15;color:#fff;margin:2px 0 8px}
.wve-st{font-size:14px;line-height:1.5;color:#d5dde9;background:rgba(255,255,255,0.03);border:1px solid var(--card-border);border-radius:10px;padding:10px 12px}
.wve-st b{color:#fff}.wve-st div+div{margin-top:5px}
.wve-paper{margin-top:12px;border-top:1px solid var(--card-border);padding-top:10px}`;
    document.head.appendChild(s);
  }

  // Build v3: the Release of Liability version the online signing points to. v10: the family may have answered under an event
  // code (an event's finish screen lists the paper forms too): the newest answer a parent chose wins, wherever it was given;
  // without one, the cadet's own code speaks first, then an event.
  function pLiabFor(name) {
    const all = []; const own = (P.st[name] && P.st[name].liab) || null; if (own) all.push(own);
    try { Object.values((E.data && E.data.events) || {}).forEach(ev => { const cs = ev && E.st[ev.key] && E.st[ev.key].cadets && E.st[ev.key].cadets[name]; if (cs && cs.liab) all.push(cs.liab); }); } catch (e) { }
    const chosen = all.filter(l => l.how === 'chosen').sort((a, b) => (b.at || 0) - (a.at || 0));
    return chosen[0] || all[0] || null;
  }
  global.RPDWv = {
    BUILD, packetForms: evPk, SALT: WV_SALT, FORMS, PAPER, PAPER_KEYS, ONLINE_KEYS, CONSENT, DAYS, LINK_BASE, ROOT,
    EVENT_KEYS, EVENT_TRACKER, DEFAULT_AGENCY, GISD_LOCATION,   // v4
    normalizeCode, formatCode, newCode, derive, link, newToken,
    keyEncrypt, keyDecrypt, envelope, b64ToArr, arrToB64,
    decodeSigs, assignRoles, status, roleLabel, dateIso, fmtDate, fmtDateTime, fmtDateUS, esc, normName,
    eventCadetInvite, eventStatus, fmtIsoUS, fmtIsoLong, isAtLeast,   // v4
    eventProgress,   // v7
    capName, isTestName, isTestPhone,   // v5
    phoneKey, fmtPhone, samePhone, stateAbbr, zipOk, capWords, addrParts, joinAddress, splitAddress, addrComplete, addrKey,   // v6
    fillPdf, pdfPlain, pdfText, qrSvg,   // v14: pdfPlain, pdfText (text a PDF can print)
    panel: { init: pInit, bind: pBind, refresh: pRefresh, fill: pFill, contactsHtml: pContactsHtml, state: P, blockHtml: pBlockHtml, pdf: pPdf,
             copies: pCopies, copyPdf: pCopyPdf, loadOld: pLoadOld,   // Build v8: every online copy of a form, for wvpaper.js
             liabFor: pLiabFor,   // Build v3: the Release of Liability version the online signing points to; v10: answers given under event codes count too
             needsLook: pNeedsLook, looksOdd: pLooksOdd,   // v10: a completed online form that waits for an advisor instead of filing itself
             events: { fill: evFill, state: E, reopen: evCellReopen, paper: evPaper } }   // Build v4: the event section (rendered into #wveHost, or host.eventsHost); v8: reopen = redraw an open cell dialog; v9: paper = the paper mark, for wvpaper.js
  };
})(window);
