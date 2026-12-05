/*
 * slice6-proto.js — the slice 6 prototype's shared behaviour (the money cycle), one copy per portal.
 *
 * BUILT for the client portal — do not edit; edit the source and rebuild.
 * SOURCE: `Design/abstract admin/scripts/slice6-proto.src.js`. Each portal's `slice6-proto.js` is BUILT from it by
 * `node scripts/build-slice6-proto.mjs` (run from the abstract admin folder): the build works the money world out from the
 * priced weeks of slices 4 and 5, projects it per party, writes the party's seed at the `//#seed` line and keeps the
 * blocks fenced for the portal (`//#if abstract`, `//#if client agency`, … `//#endif`). Edit the source, never a copy.
 *
 * Load order on a page: (slice3-proto.js →) slice5-proto.js (→ slice4-proto.js) → slice6-proto.js → slice1-kit.js.
 *
 * What a copy carries (slice 4's rule, slice 6 TSD §3.3.1–§3.3.8's party column sets): the client's copy has Acme's
 * invoices, notes and adjustments at charge figures — no pay figure, margin, source, run, warning, exclusion reason,
 * self-bill or backing report; the agency's copy has TechForce's self-bills, its adjustments at pay figures and its
 * self-billed weeks — no charge figure, margin, invoice, note or run. Figures are pence (integers) in the seed and the
 * store; S6.money() prints them. The demo store (localStorage `s6-demo-v1`, one origin for the three portals) holds
 * events only — a send, a payment, a dispute, an acknowledgement, a render, a run, an adjustment — which each copy
 * applies to its own seed, reading only what its party may read (the store is one blob; the reader is the gate).
 *
 * The sample world: the Abstract copy's header describes it; this copy holds its own party's part only.
 *
 * What it gives a screen (every portal): S6.on() — slice 6 mode or the full product; S6.six() — slice 6 mode only;
 * S6.money(p, {signed}) / S6.date / S6.dateTime / S6.period; S6.ui.* — the K65 badges and flags, MoneyFigure,
 * DocumentDownload, the skeleton, empty, error and denied blocks, a pager; S6.reset().
 *   abstract: S6.invoices(f) / S6.invoice(id), S6.notes() / S6.note(id), S6.selfBills() / S6.selfBill(id),
 *             S6.backingReport(invoiceId), S6.backingRows(f), S6.runs() / S6.run(id), S6.nextRun(), S6.adjustments(tsId),
 *             S6.org(id); S6.act.send / markPaid / dispute / sendNote / sendSelfBill / markSelfBillPaid / render /
 *             runNow / moveSequence / adjust; S6.large.*
 *   client:   S6.invoices() / S6.invoice(id), S6.note(id), S6.adjustments(tsId), S6.org(); S6.act.dispute; S6.large.*
 *   agency:   S6.selfBills() / S6.selfBill(id), S6.adjustments(tsId), S6.weekMark(bookingId, weekStart), S6.org();
 *             S6.act.acknowledge; S6.large.*
 *   abstract and client: S6.tsStatus(tsId) — 'Invoiced' / 'Adjusted' for a week the runs invoiced (the S4 seam).
 */
(function () {
  'use strict';
  var PORTAL = 'client';
  var TODAY = '2026-10-10', KEY = 's6-demo-v1';
  var SEED = {"invoices":[{"id":"inv-39","invoiceNumber":"ACM-00039","clientId":"acme","clientName":"Acme Logistics","orgNodeId":"acme-root","orgNodeName":"Acme Logistics","cadence":"weekly","periodStart":"2026-09-14","periodEnd":"2026-09-20","issueDate":"2026-09-23","dueDate":"2026-09-30","netTotal":235200,"vatTreatment":"standard","vatRate":"20.00","vatTotal":47040,"grossTotal":282240,"poReference":null,"lineCount":3,"exclusionCount":0,"priorPeriodLineCount":0,"documentId":"doc-inv-39","documentState":"ready","sentAt":"2026-09-24T09:15:00","paidAt":"2026-10-06T10:20:00","paidOn":"2026-10-05","paymentReference":"BACS ACME 0510","dispute":null,"creditedAt":null,"eventVersion":3,"createdAt":"2026-09-23T14:00:30","updatedAt":"2026-10-06T10:20:00","notes":[{"id":"cn-3","noteNumber":"ACM-CN-00003","kind":"credit","issueDate":"2026-10-07","netTotal":-4020,"grossTotal":-4824,"status":"Sent"}],"status":"Paid","sections":[{"orgNodeId":"mid","orgNodeName":"Midlands","orgNodePath":["Acme Logistics","Midlands"],"costCentreReference":"CC-MID","netTotal":160800,"lines":[{"id":"il-ts-101-2026-09-14-0","bookingId":"b2207","bookingReference":"BK-2207","candidateName":"George Hall","weekStart":"2026-09-14","priorPeriod":false,"weekWorkedLabel":null,"jobRoleWorkedTitle":"Warehouse Operative","shiftName":"Morning","hourType":"standard","hours":4000,"chargeRate":2010,"lineTotal":80400,"supplyingParty":"Abstract"},{"id":"il-ts-102-2026-09-14-0","bookingId":"b2208","bookingReference":"BK-2208","candidateName":"Nadia Hussain","weekStart":"2026-09-14","priorPeriod":false,"weekWorkedLabel":null,"jobRoleWorkedTitle":"Warehouse Operative","shiftName":"Morning","hourType":"standard","hours":4000,"chargeRate":2010,"lineTotal":80400,"supplyingParty":"Abstract"}]},{"orgNodeId":"lgw","orgNodeName":"London Gateway","orgNodePath":["Acme Logistics","London Gateway"],"costCentreReference":"CC-LGW-03","netTotal":74400,"lines":[{"id":"il-ts-103-2026-09-14-0","bookingId":"b2205","bookingReference":"BK-2205","candidateName":"Ravi Patel","weekStart":"2026-09-14","priorPeriod":false,"weekWorkedLabel":null,"jobRoleWorkedTitle":"Warehouse Operative","shiftName":"Morning","hourType":"standard","hours":4000,"chargeRate":1860,"lineTotal":74400,"supplyingParty":"Abstract"}]}],"priorPeriods":[],"exclusions":[]},{"id":"inv-40","invoiceNumber":"ACM-00040","clientId":"acme","clientName":"Acme Logistics","orgNodeId":"acme-root","orgNodeName":"Acme Logistics","cadence":"weekly","periodStart":"2026-09-21","periodEnd":"2026-09-27","issueDate":"2026-09-30","dueDate":"2026-10-07","netTotal":149243,"vatTreatment":"standard","vatRate":"20.00","vatTotal":29849,"grossTotal":179092,"poReference":"PO-4471","lineCount":3,"exclusionCount":1,"priorPeriodLineCount":0,"documentId":"doc-inv-40","documentState":"ready","sentAt":"2026-10-01T09:00:00","paidAt":null,"paidOn":null,"paymentReference":null,"dispute":{"reason":"Nadia Hussain’s 1.50 hours of overtime on Wednesday 23 September were not authorised by our shift manager.","by":"u-rachel","byName":"Rachel Green","at":"2026-10-08T16:20:00","party":"client"},"creditedAt":null,"eventVersion":3,"createdAt":"2026-09-30T14:00:30","updatedAt":"2026-10-08T16:20:00","notes":[],"status":"Disputed","sections":[{"orgNodeId":"mid","orgNodeName":"Midlands","orgNodePath":["Acme Logistics","Midlands"],"costCentreReference":"CC-MID","netTotal":149243,"lines":[{"id":"il-ts-111-2026-09-21-0","bookingId":"b2207","bookingReference":"BK-2207","candidateName":"George Hall","weekStart":"2026-09-21","priorPeriod":false,"weekWorkedLabel":null,"jobRoleWorkedTitle":"Warehouse Operative","shiftName":"Morning","hourType":"standard","hours":3200,"chargeRate":2010,"lineTotal":64320,"supplyingParty":"Abstract"},{"id":"il-ts-112-2026-09-21-0","bookingId":"b2208","bookingReference":"BK-2208","candidateName":"Nadia Hussain","weekStart":"2026-09-21","priorPeriod":false,"weekWorkedLabel":null,"jobRoleWorkedTitle":"Warehouse Operative","shiftName":"Morning","hourType":"standard","hours":4000,"chargeRate":2010,"lineTotal":80400,"supplyingParty":"Abstract"},{"id":"il-ts-112-2026-09-23-1","bookingId":"b2208","bookingReference":"BK-2208","candidateName":"Nadia Hussain","weekStart":"2026-09-21","priorPeriod":false,"weekWorkedLabel":null,"jobRoleWorkedTitle":"Warehouse Operative","shiftName":"Morning","hourType":"overtime","hours":150,"chargeRate":3015,"lineTotal":4523,"supplyingParty":"Abstract"}]}],"priorPeriods":[],"exclusions":[{"bookingId":"b2205","bookingReference":"BK-2205","candidateName":"Ravi Patel","weekStart":"2026-09-21","note":"Held — under dispute","reasonClass":"awaiting_approval"}]},{"id":"inv-41","invoiceNumber":"ACM-00041","clientId":"acme","clientName":"Acme Logistics","orgNodeId":"acme-root","orgNodeName":"Acme Logistics","cadence":"weekly","periodStart":"2026-09-28","periodEnd":"2026-10-04","issueDate":"2026-10-07","dueDate":"2026-10-14","netTotal":305382,"vatTreatment":"standard","vatRate":"20.00","vatTotal":61076,"grossTotal":366458,"poReference":"PO-4471","lineCount":8,"exclusionCount":3,"priorPeriodLineCount":1,"documentId":"doc-inv-41","documentState":"ready","sentAt":null,"paidAt":null,"paidOn":null,"paymentReference":null,"dispute":null,"creditedAt":null,"eventVersion":1,"createdAt":"2026-10-07T14:00:30","updatedAt":"2026-10-07T14:00:30","notes":[{"id":"cn-4","noteNumber":"ACM-CN-00004","kind":"credit","issueDate":"2026-10-09","netTotal":-2250,"grossTotal":-2700,"status":"Generated"}],"status":"Generated","sections":[{"orgNodeId":"nth","orgNodeName":"Northern","orgNodePath":["Acme Logistics","Northern"],"costCentreReference":"CC-NTH","netTotal":230982,"lines":[{"id":"il-ts-121-2026-09-28-0","bookingId":"b2201","bookingReference":"BK-2201","candidateName":"Marek Nowak","weekStart":"2026-09-28","priorPeriod":false,"weekWorkedLabel":null,"jobRoleWorkedTitle":"Forklift Driver (Reach)","shiftName":"Afternoon","hourType":"standard","hours":3200,"chargeRate":2250,"lineTotal":72000,"supplyingParty":"Abstract"},{"id":"il-ts-121-2026-09-30-0","bookingId":"b2201","bookingReference":"BK-2201","candidateName":"Marek Nowak","weekStart":"2026-09-28","priorPeriod":false,"weekWorkedLabel":null,"jobRoleWorkedTitle":"Warehouse Operative","shiftName":"Afternoon","hourType":"standard","hours":800,"chargeRate":1890,"lineTotal":15120,"supplyingParty":"Abstract"},{"id":"il-ts-121-2026-10-03-0","bookingId":"b2201","bookingReference":"BK-2201","candidateName":"Marek Nowak","weekStart":"2026-09-28","priorPeriod":false,"weekWorkedLabel":null,"jobRoleWorkedTitle":"Forklift Driver (Reach)","shiftName":"Afternoon","hourType":"weekend","hours":600,"chargeRate":2813,"lineTotal":16878,"supplyingParty":"Abstract"},{"id":"il-ts-123-2026-10-03-0","bookingId":"b2206","bookingReference":"BK-2206","candidateName":"Ewa Rybak","weekStart":"2026-09-28","priorPeriod":false,"weekWorkedLabel":null,"jobRoleWorkedTitle":"Forklift Driver (Reach)","shiftName":"Morning","hourType":"weekend","hours":800,"chargeRate":2763,"lineTotal":22104,"supplyingParty":"Abstract"},{"id":"il-ts-123-2026-10-04-0","bookingId":"b2206","bookingReference":"BK-2206","candidateName":"Ewa Rybak","weekStart":"2026-09-28","priorPeriod":false,"weekWorkedLabel":null,"jobRoleWorkedTitle":"Warehouse Operative","shiftName":"Morning","hourType":"absence","hours":800,"chargeRate":1860,"lineTotal":14880,"supplyingParty":"Abstract"},{"id":"il-ts-s5-1-2026-09-28-0","bookingId":"b2210","bookingReference":"BK-2210","candidateName":"Kofi Mensah","weekStart":"2026-09-28","priorPeriod":false,"weekWorkedLabel":null,"jobRoleWorkedTitle":"Forklift Driver (Reach)","shiftName":"Afternoon","hourType":"standard","hours":2400,"chargeRate":2250,"lineTotal":54000,"supplyingParty":"TechForce Recruitment"},{"id":"il-ts-s5-1-2026-09-30-0","bookingId":"b2210","bookingReference":"BK-2210","candidateName":"Kofi Mensah","weekStart":"2026-09-28","priorPeriod":false,"weekWorkedLabel":null,"jobRoleWorkedTitle":"Forklift Driver (Reach)","shiftName":"Afternoon","hourType":"absence","hours":1600,"chargeRate":2250,"lineTotal":36000,"supplyingParty":"TechForce Recruitment"}]}],"priorPeriods":[{"orgNodeId":"lgw","orgNodeName":"London Gateway","orgNodePath":["Acme Logistics","London Gateway"],"costCentreReference":"CC-LGW-03","netTotal":74400,"lines":[{"id":"il-ts-113-2026-09-21-0","bookingId":"b2205","bookingReference":"BK-2205","candidateName":"Ravi Patel","weekStart":"2026-09-21","priorPeriod":true,"weekWorkedLabel":"w/e 27 Sep 2026","jobRoleWorkedTitle":"Warehouse Operative","shiftName":"Morning","hourType":"standard","hours":4000,"chargeRate":1860,"lineTotal":74400,"supplyingParty":"Abstract"}]}],"exclusions":[{"bookingId":"b2202","bookingReference":"BK-2202","candidateName":"Tasha Williams","weekStart":"2026-09-28","note":"Held — under dispute","reasonClass":"awaiting_approval"},{"bookingId":"b2207","bookingReference":"BK-2207","candidateName":"George Hall","weekStart":"2026-09-28","note":"Held — under dispute","reasonClass":"awaiting_approval"},{"bookingId":"b2208","bookingReference":"BK-2208","candidateName":"Nadia Hussain","weekStart":"2026-09-28","note":"Held — under dispute","reasonClass":"awaiting_approval"}]}],"notes":[{"id":"cn-3","noteNumber":"ACM-CN-00003","kind":"credit","clientId":"acme","clientName":"Acme Logistics","orgNodeId":"acme-root","orgNodeName":"Acme Logistics","issueDate":"2026-10-07","status":"Sent","netTotal":-4020,"vatTreatment":"standard","vatRate":"20.00","vatTotal":-804,"grossTotal":-4824,"invoiceIds":["inv-39"],"invoiceNumbers":["ACM-00039"],"lineCount":1,"documentId":"doc-cn-3","documentState":"ready","sentAt":"2026-10-08T09:10:00","eventVersion":2,"createdAt":"2026-10-07T14:00:40","updatedAt":"2026-10-08T09:10:00","lines":[{"bookingId":"b2207","bookingReference":"BK-2207","candidateName":"George Hall","weekStart":"2026-09-14","weekWorkedLabel":"w/e 20 Sep 2026","date":"2026-09-17","jobRoleWorkedTitle":"Warehouse Operative","shiftName":"Morning","delta":-4020,"reason":"The site’s gate log shows George left at 12:00 on Thursday 17 September.","originalInvoiceId":"inv-39","originalInvoiceNumber":"ACM-00039"}]},{"id":"cn-4","noteNumber":"ACM-CN-00004","kind":"credit","clientId":"acme","clientName":"Acme Logistics","orgNodeId":"acme-root","orgNodeName":"Acme Logistics","issueDate":"2026-10-09","status":"Generated","netTotal":-2250,"vatTreatment":"standard","vatRate":"20.00","vatTotal":-450,"grossTotal":-2700,"invoiceIds":["inv-41"],"invoiceNumbers":["ACM-00041"],"lineCount":1,"documentId":null,"documentState":"failed","sentAt":null,"eventVersion":1,"createdAt":"2026-10-09T14:00:40","updatedAt":"2026-10-09T14:00:40","lines":[{"bookingId":"b2210","bookingReference":"BK-2210","candidateName":"Kofi Mensah","weekStart":"2026-09-28","weekWorkedLabel":"w/e 4 Oct 2026","date":"2026-10-02","jobRoleWorkedTitle":"Forklift Driver (Reach)","shiftName":"Afternoon","delta":-2250,"reason":"Kofi left an hour early on Friday 2 October; the site’s gate log shows 21:00.","originalInvoiceId":"inv-41","originalInvoiceNumber":"ACM-00041"}]}],"adjustments":[{"adjustmentId":"adj-1","timesheetId":"ts-101","bookingId":"b2207","date":"2026-09-17","dates":["2026-09-17"],"bookingReference":"BK-2207","candidateName":"George Hall","clientId":"acme","weekStart":"2026-09-14","reason":"The site’s gate log shows George left at 12:00 on Thursday 17 September.","createdAt":"2026-10-02T10:40:00","origin":"abstract_adjustment","chargeDeltaTotal":-4020,"noteId":"cn-3","noteNumber":"ACM-CN-00003","days":[{"date":"2026-09-17","before":{"dayStatus":"Worked","hours":"8.00","shiftName":"Morning","absencePay":null,"effectiveJobRoleTitle":"Warehouse Operative"},"after":{"dayStatus":"Worked","hours":"6.00","shiftName":"Morning","absencePay":null,"effectiveJobRoleTitle":"Warehouse Operative"},"chargeDelta":-4020}]},{"adjustmentId":"adj-2","timesheetId":"ts-s5-1","bookingId":"b2210","date":"2026-10-02","dates":["2026-10-02"],"bookingReference":"BK-2210","candidateName":"Kofi Mensah","clientId":"acme","weekStart":"2026-09-28","reason":"Kofi left an hour early on Friday 2 October; the site’s gate log shows 21:00.","createdAt":"2026-10-08T15:25:00","origin":"abstract_adjustment","chargeDeltaTotal":-2250,"noteId":"cn-4","noteNumber":"ACM-CN-00004","days":[{"date":"2026-10-02","before":{"dayStatus":"Worked","hours":"8.00","shiftName":"Afternoon","absencePay":null,"effectiveJobRoleTitle":"Forklift Driver (Reach)"},"after":{"dayStatus":"Worked","hours":"7.00","shiftName":"Afternoon","absencePay":null,"effectiveJobRoleTitle":"Forklift Driver (Reach)"},"chargeDelta":-2250}]}],"org":{"prefix":"ACM","vatTreatment":"standard","paymentTermsDays":7}};
  var S6 = window.S6 = { PORTAL: PORTAL, TODAY: TODAY, KEY: KEY };

  // ---------- the slice mode ----------
  function raw() { var m = null; try { m = window.localStorage.getItem('s1-mode'); } catch (e) { /* blocked */ } return m; }
  S6.six = function () { return window.S1 && S1.isSlice6Mode ? S1.isSlice6Mode() : raw() === 's6'; };
  S6.on = function () { var m = raw(); return m === 's6' || m === 'off' || m == null; };

  // ---------- store: events over the seed ----------
  function read() { try { return JSON.parse(window.localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function write(v) { try { window.localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* private window: this page only */ } }
  function push(ev) { var all = read(); ev.at = ev.at || nowIso(); all.push(ev); write(all); return ev; }
  S6.reset = function () { try { window.localStorage.removeItem(KEY); } catch (e) { /* blocked */ } };
  function nowIso() { return TODAY + 'T' + new Date().toTimeString().slice(0, 8); }
  var clone = function (x) { return JSON.parse(JSON.stringify(x)); };

  // ---------- formatting ----------
  var MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function d(s) { return new Date(String(s).slice(0, 10) + 'T12:00:00Z'); }
  S6.esc = esc;
  S6.date = function (s) { if (!s) return '—'; var x = d(s); return x.getUTCDate() + ' ' + MN[x.getUTCMonth()] + ' ' + x.getUTCFullYear(); };
  S6.dayDate = function (s) { var x = d(s); return DN[x.getUTCDay()] + ' ' + x.getUTCDate() + ' ' + MN[x.getUTCMonth()]; };
  S6.dateTime = function (s) { if (!s) return '—'; return S6.date(s) + ', ' + String(s).slice(11, 16); };
  S6.period = function (a, b) { var x = d(a), y = d(b); return x.getUTCDate() + (x.getUTCMonth() === y.getUTCMonth() ? '' : ' ' + MN[x.getUTCMonth()]) + '–' + y.getUTCDate() + ' ' + MN[y.getUTCMonth()] + ' ' + y.getUTCFullYear(); };
  S6.weekEnding = function (ws) { var x = d(ws); x.setUTCDate(x.getUTCDate() + 6); return 'w/e ' + x.getUTCDate() + ' ' + MN[x.getUTCMonth()] + ' ' + x.getUTCFullYear(); };
  S6.hours = function (p) { return (p / 100).toFixed(2); };
  // MoneyFigure (K65): pence → "£1,234.56"; a negative prints "−£58.05", the minus (U+2212) before the symbol, never "£-58.05".
  // signed: a positive figure prints "+£12.00" (a delta).
  S6.money = function (p, o) {
    if (p == null) return '—';
    var neg = p < 0, a = Math.abs(p), s = (Math.floor(a / 100)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '.' + ('0' + (a % 100)).slice(-2);
    return (neg ? '−' : (o && o.signed && p > 0 ? '+' : '')) + '£' + s;
  };
  S6.rate = function (p) { return p == null ? '—' : S6.money(p) + '/hr'; };

  // ---------- the K65 badges, flags and blocks (plain CSS, so the Tailwind CDN JIT and the agency's older config cannot drop them) ----------
  var css = [
    '.s6-b{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:9999px;font:600 12px/1.2 Inter,sans-serif;border:1px solid;white-space:nowrap}',
    '.s6-b i{font-size:10px}',
    '.s6-neutral{background:#f1f5f9;color:#334155;border-color:#e2e8f0}.s6-info{background:#eff6ff;color:#1d4ed8;border-color:#bfdbfe}',
    '.s6-released{background:#faf5ff;color:#7e22ce;border-color:#e9d5ff}.s6-waiting{background:#fffbeb;color:#b45309;border-color:#fde68a}',
    '.s6-good{background:#ecfdf5;color:#047857;border-color:#a7f3d0}.s6-bad{background:#fef2f2;color:#b91c1c;border-color:#fecaca}',
    '.s6-closed{background:#f1f5f9;color:#475569;border-color:#e2e8f0}',
    '.s6-indigo{background:#eef2ff;color:#4338ca;border-color:#c7d2fe}.s6-teal{background:#f0fdfa;color:#0f766e;border-color:#99f6e4}',
    '.s6-sm{padding:2px 8px;font-size:11px}',
    '.s6-num{font-variant-numeric:tabular-nums;white-space:nowrap}.s6-neg{color:#b91c1c}',
    '.s6-skel{display:block;height:12px;border-radius:6px;background:linear-gradient(90deg,#f1f5f9,#e2e8f0,#f1f5f9);background-size:200% 100%;animation:s6sh 1.2s infinite}',
    '@keyframes s6sh{from{background-position:200% 0}to{background-position:-200% 0}}',
    '@media (prefers-reduced-motion:reduce){.s6-skel{animation:none}}',
    '.s6-doc{display:inline-flex;align-items:center;gap:8px;border-radius:8px;padding:8px 12px;font:600 12px/1 Inter,sans-serif;border:1px solid #e2e8f0;background:#f8fafc;color:#334155;min-height:36px;cursor:pointer}',
    '.s6-doc:hover{border-color:#93c5fd;color:#1d4ed8}.s6-doc[disabled]{cursor:not-allowed;opacity:.85;color:#64748b}.s6-doc:hover[disabled]{border-color:#e2e8f0;color:#64748b}',
    '.s6-doc:focus-visible{outline:2px solid #1D4ED8;outline-offset:2px}'
  ].join('\n');
  if (typeof document !== 'undefined' && document.head && !document.getElementById('s6-css')) { var st = document.createElement('style'); st.id = 's6-css'; st.textContent = css; document.head.appendChild(st); }

  var BADGE = {
    invoice: { Generated: ['info', 'fa-file-circle-plus'], Sent: ['released', 'fa-paper-plane'], Paid: ['good', 'fa-circle-check'], Disputed: ['bad', 'fa-triangle-exclamation'], Credited: ['closed', 'fa-rotate-left'] },
    selfBill: { Generated: ['info', 'fa-file-circle-plus'], Sent: ['released', 'fa-paper-plane'], Acknowledged: ['waiting', 'fa-handshake'], Paid: ['good', 'fa-circle-check'] },
    note: { Generated: ['info', 'fa-file-circle-plus'], Sent: ['released', 'fa-paper-plane'] },
    timesheet: { Invoiced: ['closed', 'fa-file-invoice'], Adjusted: ['closed', 'fa-pen-to-square'] },
    job: { running: ['info', 'fa-spinner fa-spin'], completed: ['good', 'fa-circle-check'], failed: ['bad', 'fa-circle-xmark'] }
  };
  function badge(kind, w, sm) { var b = (BADGE[kind] || {})[w] || ['neutral', 'fa-circle']; return '<span class="s6-b s6-' + b[0] + (sm ? ' s6-sm' : '') + '"><i class="fa-solid ' + b[1] + '" aria-hidden="true"></i>' + esc(w) + '</span>'; }
  var ui = S6.ui = {};
  ui.invoiceBadge = function (s, sm) { return badge('invoice', s, sm); };            // InvoiceStatusBadge
  ui.selfBillBadge = function (s, sm) { return badge('selfBill', s, sm); };          // SelfBillStatusBadge
  ui.noteBadge = function (s, sm) { return badge('note', s, sm); };                  // NoteStatusBadge
  ui.timesheetBadge = function (s, sm) { return badge('timesheet', s, sm); };
  ui.jobBadge = function (s, sm) { return badge('job', s, sm); };
  // OverdueFlag (K65): the derived flag, an additive second pill beside the status, never replacing it.
  ui.overdueFlag = function (overdue, dueDate) { return overdue ? '<span class="s6-b s6-bad s6-sm" title="Due ' + esc(S6.date(dueDate)) + '"><i class="fa-solid fa-clock" aria-hidden="true"></i>Overdue</span>' : ''; };
  // a marker (design-tokens §5: markers are not statuses)
  ui.marker = function (w, tone, icon) { return '<span class="s6-b s6-' + (tone || 'neutral') + ' s6-sm">' + (icon ? '<i class="fa-solid ' + icon + '" aria-hidden="true"></i>' : '') + esc(w) + '</span>'; };
  ui.kind = function (k) { return ui.marker(k === 'debit' ? 'Debit note' : 'Credit note', k === 'debit' ? 'waiting' : 'info', k === 'debit' ? 'fa-plus' : 'fa-minus'); };
  // MoneyFigure (K65) as HTML: tabular, right-aligned by the cell; a negative in red only where the delta is the point (o.tone)
  ui.money = function (p, o) { o = o || {}; return '<span class="s6-num' + (o.tone && p < 0 ? ' s6-neg' : '') + '">' + S6.money(p, o) + '</span>'; };
  ui.skelRows = function (rows, cols) { var r = ''; for (var i = 0; i < rows; i++) { r += '<tr>'; for (var j = 0; j < cols; j++) r += '<td class="px-4 py-3"><span class="s6-skel" style="width:' + (40 + ((i * 7 + j * 13) % 50)) + '%"></span></td>'; r += '</tr>'; } return r; };
  ui.block = function (o) {   // empty, error and denied blocks, in the cards' own type
    var tone = o.tone === 'error' ? ['bg-red-50 border-red-100', 'text-red-600', 'fa-circle-exclamation'] : o.tone === 'denied' ? ['bg-slate-50 border-slate-200', 'text-slate-500', 'fa-lock'] : ['bg-slate-50 border-slate-200', 'text-slate-400', o.icon || 'fa-file-invoice'];
    return '<div class="flex flex-col items-center text-center gap-2 px-6 py-10"><div class="w-12 h-12 rounded-2xl border ' + tone[0] + ' flex items-center justify-center"><i class="fa-solid ' + tone[2] + ' ' + tone[1] + '" aria-hidden="true"></i></div>' +
      '<p class="text-sm font-semibold text-slate-800">' + esc(o.title) + '</p>' + (o.body ? '<p class="text-xs text-slate-500 max-w-sm" style="line-height:1.6">' + o.body + '</p>' : '') +
      (o.retry ? '<button type="button" data-s6-retry class="mt-1 inline-flex items-center gap-2 bg-slate-50 border border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-600 rounded-lg px-3 py-2 text-xs font-semibold min-h-[36px]"><i class="fa-solid fa-rotate-right" aria-hidden="true"></i>Try again</button>' : '') + '</div>';
  };
  // DocumentDownload (K65): { documentId, documentState, label }. rendering → disabled with a spinner and why; failed → why,
  // and on Abstract's pages Render again (o.onRender); ready → the presigned download (a toast in the prototype).
  ui.doc = function (o) {
    var id = 's6d' + Math.random().toString(36).slice(2, 8);
    if (o.state === 'rendering') return '<span class="inline-flex flex-col gap-1"><button type="button" class="s6-doc" disabled aria-describedby="' + id + '"><i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>Rendering…</button><span id="' + id + '" class="text-xs text-slate-500">The PDF is being prepared; it can be downloaded in a moment.</span></span>';
    if (o.state === 'failed') return '<span class="inline-flex flex-col gap-1"><button type="button" class="s6-doc" disabled aria-describedby="' + id + '"><i class="fa-solid fa-triangle-exclamation text-red-600" aria-hidden="true"></i>' + esc(o.label || 'PDF') + '</button><span id="' + id + '" class="text-xs ' + (PORTAL === 'abstract' ? 'text-red-700' : 'text-slate-500') + '">' +
      (PORTAL === 'abstract' ? 'The PDF did not render' + (o.error ? ': ' + esc(o.error) : '.') + (o.renderId ? ' <button type="button" data-s6-render="' + esc(o.renderId) + '" class="font-semibold text-blue-700 hover:underline">Render again</button>' : '') : 'The PDF is not available yet. Abstract has been told.') + '</span></span>';
    return '<button type="button" class="s6-doc" data-s6-download="' + esc(o.file || 'document.pdf') + '"><i class="fa-solid fa-file-pdf text-red-600" aria-hidden="true"></i>' + esc(o.label || 'Download PDF') + '</button>';
  };
  ui.pager = function (total, page, size) {
    var pages = Math.max(1, Math.ceil(total / size)), from = total ? (page - 1) * size + 1 : 0, to = Math.min(total, page * size), b = '';
    for (var i = 1; i <= pages && i <= 6; i++) b += '<button type="button" data-s6-page="' + i + '" class="w-7 h-7 rounded-lg border text-xs font-bold ' + (i === page ? 'border-blue-200 text-white" style="background:linear-gradient(135deg,#1D4ED8,#5B2E91)' : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100') + '" aria-label="Page ' + i + '"' + (i === page ? ' aria-current="page"' : '') + '>' + i + '</button>';
    return '<div class="px-5 py-3 border-t border-slate-100 flex items-center justify-between gap-3 flex-wrap"><span class="text-xs text-slate-500">Showing ' + from + '–' + to + ' of ' + total + '</span><div class="flex items-center gap-1">' + b + (pages > 6 ? '<span class="text-xs text-slate-500 px-1">… ' + pages + '</span>' : '') + '</div></div>';
  };
  // one delegated handler for the download and render controls
  if (typeof document !== 'undefined') document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-s6-download]');
    if (t && window.S1) S1.toast('Downloading <strong>' + esc(t.getAttribute('data-s6-download')) + '</strong>. The link lasts 15 minutes.', 'success');
  });

  // ---------- a page drawn without its key (TSD §3.3.11): its item absent from the navigation, never disabled ----------
  // S6.navGate(href, off): hides the sidebar link to href while off is true (the page's denied state answers the shell's 403),
  // and hides it again after every mode change, since the kit's mode redraws the navigation (R4-P-15).
  var gated = null;
  function navLinks() { return typeof document === 'undefined' ? [] : document.querySelectorAll('#sidebar-nav a[href], aside a[href]'); }
  function hrefOf(a) { return (a.getAttribute('data-s1-orig') || a.getAttribute('href') || '').split(/[?#]/)[0]; }
  function paintGate(fresh) {
    Array.prototype.forEach.call(navLinks(), function (a) {
      var was = a.getAttribute('data-s6-gated');
      if (was != null && (fresh || hrefOf(a) !== gated)) { if (!fresh) a.style.display = was; a.removeAttribute('data-s6-gated'); }
      if (gated && hrefOf(a) === gated && a.getAttribute('data-s6-gated') == null) { a.setAttribute('data-s6-gated', a.style.display || ''); a.style.display = 'none'; }
    });
  }
  S6.navGate = function (href, off) { gated = off ? href : null; paintGate(false); };
  if (typeof document !== 'undefined') document.addEventListener('s1:mode', function () { if (gated) paintGate(true); });

  // ---------- reasons in words (K60: no requirement ID; why, in plain words) ----------
  S6.why = {
    sendNotReady: 'Send is available once the PDF has rendered.',
    disputeNotSent: 'Dispute is available once Abstract has sent the invoice.',
    disputeOpen: 'This invoice is already disputed. Abstract will contact you.',
    markPaidNotSent: 'Mark paid is available once the invoice has been sent.',
    ackNotSent: 'Acknowledge is available once Abstract has sent the self-bill.',
    ackBranch: 'Acknowledge is available to a user who covers every branch on this self-bill.',
    sbPaidNotAck: 'Mark paid is available once the agency has acknowledged the self-bill.',
    noAgreement: 'Self-bills cannot be produced until a signed agreement is on file.'
  };
  S6.EXCLUSION = { awaiting_approval: 'Awaiting approval', pricing_incomplete: 'Pricing incomplete', not_submitted: 'Not submitted' };
  S6.HOUR = { standard: 'Standard', overtime: 'Overtime', weekend: 'Weekend', bank_holiday: 'Bank holiday', absence: 'Absence' };
  S6.VAT = { standard: 'Standard rate', reverse_charge: 'Reverse charge', exempt: 'Exempt' };

  // ---------- applying the events ----------
  function applyInvoice(i, evs) {
    evs.forEach(function (e) {
      if (e.id !== i.id) return;
      if (e.type === 'invoice.sent') { i.status = 'Sent'; i.sentAt = e.at; }
      if (e.type === 'invoice.paid') { i.status = 'Paid'; i.paidAt = e.at; i.paidOn = e.paidOn; i.paymentReference = e.reference; }
      if (e.type === 'invoice.disputed') { i.status = 'Disputed'; i.dispute = { reason: e.reason, by: e.by, byName: PORTAL === 'client' && e.party === 'abstract' ? 'Abstract' : e.byName, at: e.at, party: e.party }; }
      if (e.type === 'invoice.rendered') { i.documentState = 'ready'; i.documentId = 'doc-' + i.id; }
      if (/^invoice\./.test(e.type)) { i.eventVersion++; i.updatedAt = e.at; }
    });
    i.overdue = ['Paid', 'Credited'].indexOf(i.status) < 0 && TODAY > i.dueDate;
    return i;
  }
  function applyNote(n, evs) { evs.forEach(function (e) { if (e.id !== n.id) return; if (e.type === 'note.sent') { n.status = 'Sent'; n.sentAt = e.at; } if (e.type === 'note.rendered') { n.documentState = 'ready'; n.documentId = 'doc-' + n.id; delete n.documentError; } }); return n; }
  function applySelfBill(s, evs) {
    evs.forEach(function (e) {
      if (e.id !== s.id) return;
      if (e.type === 'selfbill.sent') { s.status = 'Sent'; s.sentAt = e.at; }
      if (e.type === 'selfbill.acknowledged') { s.status = 'Acknowledged'; s.acknowledgedAt = e.at; s.acknowledgedBy = e.by; s.acknowledgedByName = e.byName; }
      if (e.type === 'selfbill.paid') { s.status = 'Paid'; s.paidAt = e.at; s.paidOn = e.paidOn; s.paymentReference = e.reference; }
    });
    return s;
  }
  function refuse(code, message, status) { var e = new Error(message); e.code = code; e.status = status || 409; throw e; }

  // ---------- invoices ----------
  S6.invoices = function (f) {
    f = f || {}; var evs = read();
    return SEED.invoices.map(function (i) { return applyInvoice(clone(i), evs); }).filter(function (i) {
      return (!f.status || i.status === f.status) && (!f.overdue || i.overdue);
    }).sort(function (a, b) { return a.issueDate < b.issueDate ? 1 : -1; });
  };
  S6.invoice = function (id) { return S6.invoices().filter(function (i) { return i.id === id || i.invoiceNumber === id; })[0] || null; };
  S6.note = function (id) { var evs = read(); var n = SEED.notes.filter(function (x) { return x.id === id || x.noteNumber === id; })[0]; return n ? applyNote(clone(n), evs) : null; };
  S6.notes = function () { var evs = read(); return SEED.notes.map(function (n) { return applyNote(clone(n), evs); }).sort(function (a, b) { return a.issueDate < b.issueDate ? 1 : -1; }); };
  S6.notesFor = function (invoiceId) { return S6.notes().filter(function (n) { return n.invoiceIds.indexOf(invoiceId) >= 0; }); };
  // an adjusted or invoiced week's status (the S4 seam): 'Adjusted' when an adjustment exists, 'Invoiced' when a run invoiced it
  var INVOICED_TS = { 'ts-101': 1, 'ts-102': 1, 'ts-103': 1, 'ts-111': 1, 'ts-112': 1, 'ts-113': 1, 'ts-121': 1, 'ts-123': 1, 'ts-s5-1': 1 };
  S6.tsStatus = function (tsId) { if (!S6.on()) return null; if (S6.adjustments(tsId).length) return 'Adjusted'; return INVOICED_TS[tsId] ? 'Invoiced' : null; };
  S6.invoiceOfWeek = function (bookingId, weekStart) {
    return S6.invoices().filter(function (i) { return i.sections.concat(i.priorPeriods).some(function (s) { return s.lines.some(function (l) { return l.bookingId === bookingId && l.weekStart === weekStart; }); }); })[0] || null;
  };
  // A client reads an invoice or a note once Abstract has sent it (ruled 2026-12-04, Ujjwal Sharma, design pass ruling 8;
  // a question for the TSD): a Generated document is not in the client's list, and its deep link answers not found.
  var allInvoices = S6.invoices, allNotes = S6.notes, rawNote = S6.note;
  function sentNote(n) { return n && n.status !== 'Generated'; }
  function sentNotes(i) { if (i) i.notes = i.notes.filter(function (n) { return sentNote(rawNote(n.id)); }); return i; }
  S6.invoices = function (f) { return allInvoices(f).filter(function (i) { return i.status !== 'Generated'; }).map(sentNotes); };
  S6.notes = function () { return allNotes().filter(sentNote); };
  S6.note = function (id) { var n = rawNote(id); return sentNote(n) ? n : null; };
  // the prototype's staged states only (a Sent copy of ACM-00041, as if Abstract had sent it): never a reader's path. Its
  // notes are filtered as a reader's are: a Generated note is never on a client page (R4-P-3).
  S6.invoiceUnsent = function (id) { return sentNotes(allInvoices().filter(function (i) { return i.id === id; })[0] || null); };
  S6.org = function () { return SEED.org; };
  // the supplying party a client reads (DV-011): the line's supplyingParty as the server projects it (R4-P-14: the copy carries
  // no agencyId) — "Abstract", the agency's name, or "Agency" where Abstract turned the client's key off (the page's
  // agencyhidden state sets S5.seesAgencyName = false, standing in for the server's projection)
  S6.party = function (l) { var p = l && l.supplyingParty; if (!p || p === 'Abstract') return 'Abstract'; return window.S5 && S5.seesAgencyName === false ? 'Agency' : p; };
  S6.act = {
    dispute: function (id, reason) {
      var i = S6.invoice(id); if (!i) refuse('CLIENT_INVOICE_NOT_FOUND', 'The invoice was not found.', 404);
      if (i.status === 'Disputed') refuse('CLIENT_INVOICE_STATUS_INVALID', S6.why.disputeOpen);
      if (['Sent', 'Paid'].indexOf(i.status) < 0) refuse('CLIENT_INVOICE_STATUS_INVALID', S6.why.disputeNotSent);
      if (!reason || reason.length > 2000) refuse('VALIDATION_ERROR', 'Give a reason of up to 2,000 characters.', 422);
      push({ type: 'invoice.disputed', id: i.id, reason: reason, by: 'u-rachel', byName: 'Rachel Green', party: 'client' });
      return S6.invoice(i.id);
    }
  };
  S6.adjustments = function (tsId) { return SEED.adjustments.filter(function (a) { return a.timesheetId === tsId; }).map(function (a) { a = clone(a); if (a.noteId && !S6.note(a.noteId)) { a.noteId = null; a.noteNumber = null; } return a; }).concat(read().filter(function (e) { return e.type === 'adjustment' && e.adj.timesheetId === tsId; }).map(function (e) {
    var a = e.adj; return { adjustmentId: a.adjustmentId, timesheetId: a.timesheetId, bookingId: a.bookingId, date: a.date, dates: a.dates, bookingReference: a.bookingReference, candidateName: a.candidateName, clientId: a.clientId, weekStart: a.weekStart, reason: a.reason, createdAt: a.createdAt, origin: a.origin, chargeDeltaTotal: a.chargeDeltaTotal, noteId: null, noteNumber: null,
      days: (a.days || []).map(function (x) { return { date: x.date, before: x.before, after: x.after, chargeDelta: x.chargeDelta }; }) };   // charge fields only
  })); };

  // ---------- large datasets (the "large" state): generated, the party's fields only ----------
  S6.large = {};
  function seq(n, f) { var o = []; for (var i = 0; i < n; i++) o.push(f(i)); return o; }
  var NAMES = ['Acme Logistics'], OTHER = { num: '', unit: '', po: '' };   // a client's copy names no other client
  var ST = ['Paid', 'Paid', 'Paid', 'Sent', 'Disputed', 'Credited', 'Paid', 'Sent'];
  function wk(i) { var x = d('2026-10-04'); x.setUTCDate(x.getUTCDate() - 7 * i); return x.toISOString().slice(0, 10); }
  function back(s, n) { var x = d(s); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); }
  // client: the weeks before the seed's first invoice, numbered down from ACM-00038 (below the counter's next, ACM-00042, and
  // below every number the seed already uses), each Sent or later — a client never reads a Generated invoice (R4-P-3)
  S6.large.invoices = function (n) {
    return seq(Math.min(n || (PORTAL === 'client' ? 38 : 48), PORTAL === 'client' ? 38 : 1e9),
      function (i) {
      var pe = PORTAL === 'client' ? wk(i + 3) : wk(Math.floor(i / 2)), c = PORTAL === 'client' ? 0 : i % 2,   // a client reads its own invoices only
         net = 180000 + ((i * 7919) % 260000), v = Math.round(net * 0.2), issue = back(pe, 3), st = PORTAL === 'client' ? (i === 0 ? 'Sent' : ST[i % ST.length]) : i < 2 ? 'Generated' : ST[i % ST.length];
      var o = { id: 'lg-' + i, invoiceNumber: (c ? OTHER.num : 'ACM-') + ('0000' + (c ? 60 - i : PORTAL === 'client' ? 38 - i : 41 - Math.floor(i / 2))).slice(-5), clientId: c ? 'northgate' : 'acme', clientName: NAMES[c], orgNodeName: c ? OTHER.unit : 'Acme Logistics',
        periodStart: back(pe, -6), periodEnd: pe, issueDate: issue, dueDate: back(issue, 7), status: st, netTotal: net, vatTotal: v, grossTotal: net + v, poReference: c ? OTHER.po + (880 + i) : 'PO-4471', documentState: 'ready', lineCount: 4 + i % 9, exclusionCount: i % 5 === 0 ? 1 : 0 };
      o.overdue = ['Paid', 'Credited'].indexOf(st) < 0 && TODAY > o.dueDate;
      return o;
    });
  };

  // the prototype states' names in the Prototype menu (the kit reads this at boot)
  window.S1_EXTRA_LABELS = Object.assign(window.S1_EXTRA_LABELS || {}, {
    rendering: 'PDF rendering', renderfailed: 'PDF render failed', notready: 'Send refused: PDF not ready (409)', send: 'Send: confirm', markpaid: 'Mark paid: confirm',
    dispute: 'Dispute: confirm', disputed: 'Already disputed', acknowledge: 'Acknowledge: confirm', notsent: 'Not sent yet', runnow: 'Run now: confirm',
    runconflict: 'Run refused: a run already running (409)', running: 'A run running', unmatched: 'Match: a self-bill missing', noagreement: 'No signed agreement on file',
    branch: 'Viewed by a branch user', credited: 'Fully credited', exportready: 'Export ready', adjust: 'Adjust… dialog', adjustprice: 'Adjust…: a manual price asked',
    adjustnochange: 'Adjust…: no change (422)', moveseq: 'Next number: move up', moveseqlow: 'Next number: lower refused (422)', nopo: 'PO reference missing',
    prior: 'With prior-period lines', nobreakdown: 'Without the breakdown grant', period: 'Period view', notfound: 'Not found (404)', viewer: 'Without the invoice key',
    nomargin: 'Without the backing keys', unit: 'A unit-scoped manager', recruiter: 'A Recruiter: no self-bill key'
  });
})();
