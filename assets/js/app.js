/* PSBTC Blood Centre NOC Portal — clickable prototype (static data, client-side state).
   Workflow per PSBTC letter No. 141 dt 30.03.2026, Annexure-I & Annexure-II. */
(function () {
  'use strict';

  /* ================= Utilities ================= */
  const TODAY = TODAY_ISO;
  const STORE_KEY = 'psbtc-noc-demo-v3';
  const ROLE_KEY = 'psbtc-noc-role';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = (n, l = 2) => String(n).padStart(l, '0');
  const pd = (s) => new Date(String(s).slice(0, 10) + 'T12:00:00');
  const isoD = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addDays = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return isoD(d); };
  const days = (a, b) => Math.round((pd(b) - pd(a)) / 864e5);
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const fmt = (s) => { if (!s) return '—'; const d = pd(s); return `${pad(d.getDate())} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; };
  const fmtShort = (s) => { if (!s) return '—'; const d = pd(s); return `${pad(d.getDate())} ${MONTHS[d.getMonth()]}`; };
  const weekday = (s) => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][pd(s).getDay()];
  const nowHM = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const num = (n) => (n == null ? '—' : Number(n).toLocaleString('en-IN'));
  const initials = (s) => s.replace(/^(Dr\.|Mr\.|Ms\.|Sh\.|Smt\.)\s*/i, '').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();

  function cyrb53(str, seed) {
    let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
    for (let i = 0; i < str.length; i++) { const ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507); h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507); h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 4294967296 * (2097151 & h2) + (h1 >>> 0);
  }
  const hex64 = (s) => [1, 2, 3, 4, 5].map((i) => cyrb53(s, i).toString(16).padStart(14, '0')).join('').slice(0, 64);
  const txOf = (s) => '0x' + hex64('tx:' + s);
  const shortHash = (h) => h.slice(0, 10) + '…' + h.slice(-6);

  /* ================= Icons (Lucide-style, inline SVG) ================= */
  const ICONS = {
    home: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    'file-check': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>',
    inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    'x-circle': '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
    settings: '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    qr: '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    building: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
    droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
    gavel: '<path d="m14.5 12.5-8 8a2.119 2.119 0 1 1-3-3l8-8"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    hash: '<line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'arrow-left': '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    menu: '<line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    clipboard: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    landmark: '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
    history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
    badge: '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    trend: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>'
  };
  const icon = (n, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
  const LOGO = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" fill="currentColor"/><path d="M12 11v7M8.5 14.5h7" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>';

  /* ================= Store ================= */
  let DB;
  const appBy = (k) => DB.apps.find((a) => a.key === k);
  const meetingBy = (id) => DB.meetings.find((m) => m.id === id);

  function lastMondayOnOrAfter(s) {
    let d = pd(s);
    for (let k = 0; k < 3; k++) {
      const end = new Date(d.getFullYear(), d.getMonth() + 1, 0, 12);
      while (end.getDay() !== 1) end.setDate(end.getDate() - 1);
      if (isoD(end) >= s) return isoD(end);
      d = new Date(d.getFullYear(), d.getMonth() + 1, 1, 12);
    }
    return s;
  }

  function seed() {
    const apps = JSON.parse(JSON.stringify(SEED_APPS));
    SEED_HISTORY.forEach(([key, name, dist, cat, type, sub, outcome, T], i) => {
      const h = cyrb53(key, 7);
      let fwd = Math.min(28, Math.round(T * 0.3));
      const listedN = fwd + 5;
      const sd = lastMondayOnOrAfter(addDays(sub, listedN + 3));
      const sdN = days(sub, sd);
      const iss = Math.max(T, sdN + 14);
      const hmN = sdN + 3 + Math.max(4, Math.round((iss - sdN - 3) * 0.5));
      const rej = outcome === 'REJECTED';
      const isNew = type === 'New';
      const a = {
        key, fileNo: `BC-NOC/${dist}/2026/${pad(key.split('-')[1], 4)}`, ondls: `ONDLS/PB/27C/2026/${pad(5000 + (h % 4000), 5)}`,
        name, district: dist, address: `${DISTRICTS[dist]}, Punjab`, cat, type,
        fac: cat === 'PVT_HOSP' || h % 2 ? ['Whole Blood', 'BCSU'] : ['Whole Blood'],
        beds: cat === 'SA_NGO' ? null : rej ? 40 + (h % 8) : 60 + (h % 140),
        units: rej ? 1300 + (h % 500) : 2100 + (h % 2800),
        vbd: isNew ? null : (cat === 'SA_NGO' ? 95.4 : 90.4) + (h % 30) / 10,
        comp: isNew ? null : 80.5 + (h % 60) / 10,
        org: cat === 'PVT_HOSP' ? undefined : { years: 5 + (h % 30), family: false, moa: true, audited: true },
        licNo: isNew ? undefined : `PB/${dist}/BC/20${12 + (h % 6)}/${pad(1 + (h % 20), 3)}`,
        licExpiry: isNew ? undefined : addDays(sub, 200 + (h % 60)),
        status: rej ? 'REJECTED' : 'NOC_ISSUED', compact: true,
        dates: {
          submitted: sub, accepted: addDays(sub, 2), verified: addDays(sub, 9), inspected: addDays(sub, Math.round(fwd * 0.6)),
          distFwd: addDays(sub, fwd), listed: addDays(sub, listedN), stateDecided: sd, putUp: addDays(sub, sdN + 3),
          hmDecided: addDays(sub, hmN), nocDraft: addDays(sub, iss - 3), issued: addDays(sub, iss), ack: rej ? undefined : addDays(sub, iss + 2)
        },
        distRec: rej ? { decision: 'Not recommended', remark: 'Mandatory eligibility thresholds (beds / annual requirement) not met.' } : { decision: 'Recommended', remark: '' },
        stateRec: rej ? { decision: 'Rejection', remark: 'Annexure-I mandatory thresholds not met.' } : { decision: 'Grant', remark: '' },
        hmRec: { decision: 'Approved', remark: '' },
        concur: { dist_nodal: addDays(sub, fwd - 3), dist_di: addDays(sub, fwd - 3) },
        inspection: { done: addDays(sub, Math.round(fwd * 0.6)), areaWB: 100 + (h % 40), areaBCSU: 50 + (h % 12), photos: 4 + (h % 4) }
      };
      if (!isNew) a.perf = { years: [2021, 2022, 2023, 2024, 2025], collection: [0, 1, 2, 3, 4].map((j) => a.units - (4 - j) * 70), vbd: [0, 1, 2, 3, 4].map(() => +a.vbd.toFixed(1)), comp: [0, 1, 2, 3, 4].map(() => +a.comp.toFixed(1)), tti: [1, 0.9, 0.9, 0.8, 0.8], discardWB: [3.4, 3.2, 3, 2.9, 2.7], discardComp: [5.6, 5.2, 5, 4.8, 4.5], counsel: [100, 100, 100, 100, 100], bcsu: [82, 83, 84, 85, 86], haemo: [100, 100, 100, 100, 100], erk: [100, 100, 100, 100, 100], eqas: [100, 100, 100, 100, 100], complaints: 'No pending unresolved complaint', audit: 'As per NBTC norms' };
      if (isNew) a.geo = { nearby: [[`Govt. Blood Centre, Civil Hospital ${DISTRICTS[dist]}`, 3 + (h % 9)]], population: `${(1.5 + (h % 30) / 10).toFixed(1)} lakh`, clustering: rej ? 'Clustering flagged' : 'No clustering' };
      apps.push(a);
    });
    apps.forEach((a) => { a.notes = a.notes || {}; a.times = a.times || {}; a.docState = a.docState || {}; a.views = a.views || {}; a.concur = a.concur || {}; a.memberDec = a.memberDec || {}; a.docChecks = a.docChecks || {}; a.deferrals = a.deferrals || []; });
    assignNocNumbers(apps);
    return {
      v: 3, apps,
      meetings: JSON.parse(JSON.stringify(SEED_MEETINGS)),
      notifs: SEED_NOTIFS.map((n, i) => Object.assign({ id: 'n' + i, read: false }, n)),
      seq: { LDH: 45 }
    };
  }

  function assignNocNumbers(apps) {
    const issued = apps.filter((a) => a.status === 'NOC_ISSUED' && !(a.noc && a.noc.no)).sort((x, y) => (x.dates.issued < y.dates.issued ? -1 : 1));
    let n = apps.filter((a) => a.noc && a.noc.no && a.status === 'NOC_ISSUED').length;
    issued.forEach((a) => { n++; a.noc = { no: `PSBTC/NOC/2026/${pad(n, 4)}`, validTill: addDays(addDays(a.dates.issued, 365 * 5 + 1), -1) }; });
    let r = apps.filter((a) => a.noc && a.noc.no && a.status === 'REJECTED').length;
    apps.filter((a) => a.status === 'REJECTED' && !(a.noc && a.noc.no)).sort((x, y) => (x.dates.issued < y.dates.issued ? -1 : 1)).forEach((a) => { r++; a.noc = { no: `PSBTC/NOC-R/2026/${pad(r, 4)}`, rejection: true }; });
  }

  function load() {
    try { DB = JSON.parse(localStorage.getItem(STORE_KEY)); } catch (e) { DB = null; }
    if (!DB || DB.v !== 3) { DB = seed(); save(); }
    if (!DB.legacy) DB.legacy = [];
    // blood-centre logins see only what they applied for themselves: move older sample files to non-login centres
    const MOVED = { 'ldh-0042': 'sunrise', 'ldh-0039': 'lifecare', 'ldh-0045': 'sarbat' };
    SEED_APPS.forEach((sa) => { const x = DB.apps.find((y) => y.key === sa.key); if (x && MOVED[sa.key] && x.owner === MOVED[sa.key]) Object.assign(x, { owner: sa.owner, name: sa.name, address: sa.address, licNo: sa.licNo }); });
    DB.notifs = DB.notifs.filter((n) => !(/^applicant/.test(n.role) && MOVED[n.key]));
    // keep the demo in step with newer sample data without wiping files the user has created
    SEED_LEGACY_NOCS.forEach((n) => { if (!DB.legacy.some((x) => x.key === n.key)) DB.legacy.push(JSON.parse(JSON.stringify(n))); });
    SEED_APPS.forEach((sa) => { const x = DB.apps.find((y) => y.key === sa.key); if (x && sa.owner && !x.owner) { x.owner = sa.owner; if (sa.licNo) x.licNo = sa.licNo; } });
    SEED_NOTIFS.forEach((n, i) => { if (n.role !== 'applicant' && /^applicant/.test(n.role) && !DB.notifs.some((y) => y.role === n.role && y.text === n.text)) DB.notifs.push(Object.assign({ id: 'nm' + i, read: false }, n)); });
    save();
  }
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(DB)); } catch (e) { /* storage unavailable */ } }

  /* ================= Domain helpers ================= */
  const STATUS = {
    SUBMITTED: { label: 'Submitted – awaiting district acceptance', cls: '', step: 2, ic: 'send' },
    DIST_SCRUTINY: { label: 'Under district scrutiny (Tier-I)', cls: 'info', step: 2, ic: 'clipboard' },
    DEFICIENCY: { label: 'Deficiency raised – reply awaited', cls: 'warn', step: 2, ic: 'alert' },
    RETURNED: { label: 'Disapproved – documents to be resubmitted', cls: 'bad', step: 2, ic: 'undo' },
    PSBTC_INTAKE: { label: 'At PSBTC HQ – examination', cls: 'info', step: 3, ic: 'inbox' },
    STATE_REVIEW: { label: 'Before State Committee (Tier-II)', cls: 'info', step: 4, ic: 'users' },
    STATE_DECIDED: { label: 'State Committee decided – to be put up', cls: 'info', step: 4, ic: 'gavel' },
    HM_APPROVAL: { label: "Awaiting Hon'ble HM approval", cls: 'violet', step: 5, ic: 'badge' },
    NOC_ISSUANCE: { label: 'Approved – NOC under issuance', cls: 'teal', step: 6, ic: 'pen' },
    NOC_ISSUED: { label: 'NOC issued', cls: 'ok', step: 8, ic: 'check-circle' },
    REJECTED: { label: 'Rejected', cls: 'bad', step: 8, ic: 'x-circle' }
  };
  const CLOSED = ['NOC_ISSUED', 'REJECTED'];
  const DIST_STAGES = ['SUBMITTED', 'DIST_SCRUTINY', 'DEFICIENCY'];
  const STATE_STAGES = ['PSBTC_INTAKE', 'STATE_REVIEW', 'STATE_DECIDED'];
  const isRejectPath = (a) => (a.stateRec && a.stateRec.decision === 'Rejection') || (a.hmRec && a.hmRec.decision === 'Disapproved');
  const statusLabel = (a) => (a.status === 'RETURNED' && a.ret ? `Disapproved by ${ROLE_SHORT[a.ret.role] || 'officer'} – resubmit documents` : a.status === 'NOC_ISSUANCE' && isRejectPath(a) ? (a.hmRec && a.hmRec.decision === 'Disapproved' ? "Disapproved by Hon'ble HM – rejection order under issuance" : 'Rejection approved – order under issuance') : STATUS[a.status].label);
  const statusChip = (a) => `<span class="chip ${a.status === 'NOC_ISSUANCE' && isRejectPath(a) ? 'bad' : STATUS[a.status].cls}">${icon(STATUS[a.status].ic)}${esc(statusLabel(a))}</span>`;
  const catShort = (c) => (CATEGORIES[c] ? CATEGORIES[c].short : c);
  const D = (c) => DISTRICTS[c] || c;

  function pausedDays(a) {
    const def = a.dates.defRaised ? days(a.dates.defRaised, a.dates.defReplied || TODAY) : 0;
    return def + (a.returns || []).reduce((t, r) => t + days(r.at, r.resubAt || TODAY), 0); // time with the blood centre after a disapproval
  }
  function overall(a) {
    const end = CLOSED.includes(a.status) ? a.dates.issued : TODAY;
    return { used: Math.max(0, days(a.dates.submitted, end) - pausedDays(a)), limit: 90 };
  }
  function stageSla(a) {
    const s = a.status, d = a.dates;
    if (s === 'RETURNED') return { name: 'With blood centre (resubmission)', used: days(a.ret.at, TODAY), limit: null };
    if (DIST_STAGES.includes(s)) return { name: 'District scrutiny', used: Math.max(0, days(d.submitted, TODAY) - pausedDays(a)), limit: 30 };
    if (STATE_STAGES.includes(s)) return { name: 'State-level review', used: days(d.distFwd, TODAY), limit: 60 };
    if (s === 'HM_APPROVAL') return { name: 'HM approval', used: days(d.putUp, TODAY), limit: null };
    if (s === 'NOC_ISSUANCE') return { name: 'NOC issuance', used: days(d.hmDecided, TODAY), limit: 30 };
    return null;
  }
  function slaState(used, limit) {
    if (!limit) return 'none';
    const r = used / limit;
    return r > 1 ? 'bad' : r >= 0.75 ? 'warn' : 'ok';
  }
  const SLA_TXT = { ok: 'On time', warn: 'Due soon', bad: 'Overdue', none: 'No SLA prescribed' };
  const SLA_IC = { ok: 'check', warn: 'clock', bad: 'alert', none: 'info' };
  function slaPill(st) { return `<span class="chip ${st === 'none' ? '' : st}">${icon(SLA_IC[st])}${SLA_TXT[st]}</span>`; }
  function slaBar(used, limit, label) {
    if (ROLE && !isApp(ROLE)) { // officers: plain text, no bar
      const st = limit ? slaState(used, limit) : 'none';
      return `<div class="sla-text"><span class="num small">${used}${limit ? ' of ' + limit : ''} days${label ? ' · ' + label : ''}</span> ${slaPill(st)}</div>`;
    }
    if (!limit) return `<div class="sla"><div class="lbl"><span>${used} d</span><span>no SLA</span></div><div class="bar"><i style="width:0"></i></div></div>`;
    const st = slaState(used, limit);
    return `<div class="sla ${st}"><div class="lbl"><span class="num">${used}/${limit} d${label ? ' · ' + label : ''}</span><span>${SLA_TXT[st]}</span></div><div class="bar"><i style="width:${Math.min(100, (used / limit) * 100)}%"></i></div></div>`;
  }
  function isOverdue(a) {
    if (CLOSED.includes(a.status)) return false;
    const s = stageSla(a);
    return overall(a).used > 90 || (s && s.limit && s.used > s.limit);
  }

  function holderOf(a) {
    const d = a.dates, dn = D(a.district);
    const cell = ROLES.psbtc_cell, chair = ROLES.state_chair;
    switch (a.status) {
      case 'SUBMITTED': return { name: CIVIL_SURGEONS[a.district], des: `Civil Surgeon, ${dn} (Chairperson)`, office: `District Level Scrutiny Committee, ${dn}`, since: d.submitted };
      case 'DIST_SCRUTINY': {
        const st = distStepOf(a), since = (a.stepSince) || d.defReplied || d.accepted || d.submitted;
        if (st === 'nodal') return { name: ROLES.dist_nodal.name, des: 'Nodal Officer (DACO/BTS) — document verification', office: `District Level Scrutiny Committee, ${dn}`, since };
        if (st === 'di') return { name: ROLES.dist_di.name, des: 'District Drugs Inspector — inspection', office: `District Level Scrutiny Committee, ${dn}`, since };
        return { name: CIVIL_SURGEONS[a.district], des: `Civil Surgeon, ${dn} (Chairperson) — recommendation`, office: `District Level Scrutiny Committee, ${dn}`, since };
      }
      case 'DEFICIENCY': return { name: a.name, des: 'Applicant — reply to one-time deficiency', office: 'Officer clock paused', since: d.defRaised, applicant: true };
      case 'RETURNED': return { name: a.name, des: `Blood centre — re-upload the documents disapproved by ${ROLE_SHORT[a.ret.role]}`, office: 'Officer clock paused', since: a.ret.at, applicant: true };
      case 'PSBTC_INTAKE': return { name: cell.name, des: cell.designation, office: cell.office, since: d.distFwd };
      case 'STATE_REVIEW': { const m = meetingBy(a.meeting); return { name: 'State Level NOC Review Committee', des: m ? `Listed for meeting of ${fmt(m.date)}` : 'Agenda', office: 'PSBTC HQ, Chandigarh', since: a.returned ? a.returned.date : (a.deferrals.length ? a.deferrals[a.deferrals.length - 1].date : d.listed) }; }
      case 'STATE_DECIDED': return { name: chair.name, des: 'Director PSBTC — to put up to Hon\'ble HM', office: chair.office, since: d.stateDecided };
      case 'HM_APPROVAL': return { name: "Hon'ble Health Minister, Punjab", des: 'Approving Authority', office: "Health Minister's Office", since: d.putUp };
      case 'NOC_ISSUANCE': return d.nocDraft ? { name: chair.name, des: 'Director PSBTC — e-sign pending', office: chair.office, since: d.nocDraft } : { name: cell.name, des: 'NOC Cell — drafting NOC', office: cell.office, since: d.hmDecided };
      default: return { name: 'File closed', des: a.status === 'NOC_ISSUED' ? 'NOC issued & forwarded to DCGI/CDSCO' : 'Rejection order issued', office: '', since: d.issued, closed: true };
    }
  }

  function docsFor(a) {
    const base = a.cat === 'SA_NGO' ? CRITERIA_SA : CRITERIA_HOSP;
    let list = [];
    if (CATEGORIES[a.cat] && CATEGORIES[a.cat].legal) list = list.concat(CHARITABLE_LEGAL);
    list = list.concat(base);
    COMMON_DOCS.forEach((c) => { if ((c[0] === 'LIC' || c[0] === 'PI') && a.type !== 'Renewal') return; list.push(c); });
    const hasB = (a.fac || []).includes('BCSU'), hasA = (a.fac || []).includes('Apheresis');
    return list.map(([code, title, desc]) => {
      let na = false, note = '';
      if ((code === 'B8' || code === 'S6') && !hasB) { if (a.cat === 'PVT_HOSP') na = true; else note = 'Undertaking to establish BCSU within 2 years'; }
      if ((code === 'B9' || code === 'S7') && !hasA) na = true;
      return { code, title, desc: note || desc, na };
    });
  }
  function docStatus(a, doc, idx) {
    if (a.docState[doc.code]) return a.docState[doc.code];
    if (doc.na) return 'na';
    const defCodes = a.deficiency ? a.deficiency.items.map((x) => x.code) : [];
    if (a.status === 'SUBMITTED') return 'pending';
    if (a.status === 'DIST_SCRUTINY' || a.status === 'DEFICIENCY') {
      if (a.status === 'DEFICIENCY' && defCodes.includes(doc.code)) return 'deficient';
      if (a.dates.verified) return 'verified';
      return idx < (a.verifiedCount || 0) ? 'verified' : 'pending';
    }
    return 'verified';
  }
  const DOC_CHIP = {
    verified: '<span class="chip ok">' + icon('check') + 'Verified</span>',
    pending: '<span class="chip">' + icon('clock') + 'Pending verification</span>',
    deficient: '<span class="chip warn">' + icon('alert') + 'Not OK / disapproved</span>',
    resubmitted: '<span class="chip info">' + icon('upload') + 'Resubmitted (v2)</span>',
    na: '<span class="chip plain">Not applicable</span>'
  };
  function docMeta(a, doc) {
    const v = a.docState[doc.code] === 'resubmitted' || (a.dates.defReplied && a.deficiency && a.deficiency.items.some((x) => x.code === doc.code)) ? 2 : 1;
    const h = hex64(`${a.key}:${doc.code}:v${v}`);
    const kb = 120 + (cyrb53(a.key + doc.code, 3) % 2400);
    return { v, hash: h, size: kb > 1024 ? (kb / 1024).toFixed(1) + ' MB' : kb + ' KB', file: `${doc.code}_${doc.title.replace(/[^A-Za-z0-9]+/g, '_').slice(0, 28)}.pdf`, at: v === 2 ? a.dates.defReplied : a.dates.submitted };
  }

  function eligibility(a) {
    const c = CATEGORIES[a.cat];
    const rows = [];
    if (!c) return rows;
    if (a.type === 'New' && !c.allowNew) rows.push({ label: 'Policy: new stand-alone blood centre', value: 'Not permitted', norm: 'Para 3(ii), letter No. 141', pass: false });
    if (c.minBeds) rows.push({ label: 'Functional beds', value: num(a.beds), norm: `≥ ${c.minBeds}`, pass: a.beds >= c.minBeds, ref: 'A.1' });
    rows.push({ label: a.type === 'New' ? 'Projected annual requirement' : (a.cat === 'SA_NGO' ? 'Annual collection' : 'Annual consumption/collection'), value: num(a.units) + ' units', norm: '≥ 2,000 units', pass: a.units >= 2000, ref: 'A.2' });
    if (a.type === 'Renewal') {
      rows.push({ label: 'Voluntary blood donation', value: a.vbd + '%', norm: `≥ ${c.vbd}%`, pass: a.vbd >= c.vbd, ref: 'A.3' });
      if ((a.fac || []).includes('BCSU')) rows.push({ label: 'Component separation', value: a.comp + '%', norm: '≥ 80%', pass: a.comp >= 80, ref: 'A.4' });
    } else {
      rows.push({ label: 'Voluntary blood donation', value: 'Undertaking', norm: `≥ ${c.vbd}% of collection`, pass: true, ref: 'A.3' });
    }
    if (c.legal && a.org) {
      rows.push({ label: 'Registered charitable / voluntary organisation, ≥ 2 years', value: a.org.years + ' years', norm: '≥ 2 years', pass: a.org.years >= 2, ref: 'A.1(i–ii)' });
      rows.push({ label: 'Not a family-controlled trust/society', value: a.org.family ? 'Family-controlled' : 'Declared', norm: 'Required', pass: !a.org.family });
      rows.push({ label: 'MoA objectives include healthcare / BTS', value: a.org.moa ? 'Yes' : 'No', norm: 'Required', pass: !!a.org.moa });
      rows.push({ label: 'Audited statements (last 2 years)', value: a.org.audited ? 'Submitted' : 'Missing', norm: 'Required', pass: !!a.org.audited });
    }
    rows.push({ label: 'Statutory compliance (D&C Act 1940, Rules 1945, NBTC/DGHS/PSBTC)', value: 'Undertaking', norm: 'Mandatory', pass: true });
    if (a.type === 'Renewal' && a.licExpiry) {
      const lead = days(a.dates.submitted || TODAY, a.licExpiry);
      rows.push({ label: 'Applied ≥ 6 months before licence expiry', value: `${Math.round(lead / 30.4)} months before`, norm: '≥ 6 months', pass: lead >= 182, ref: 'C.3' });
    }
    return rows;
  }
  const eligOK = (a) => eligibility(a).every((r) => r.pass);

  /* ================= History (audit trail) ================= */
  function actor(kind, a) {
    const dn = D(a.district);
    const ldh = a.district === 'LDH';
    switch (kind) {
      case 'applicant': return { name: a.name, role: 'Applicant (Blood Centre)' };
      case 'chair': return { name: CIVIL_SURGEONS[a.district], role: `Civil Surgeon, ${dn} — Chairperson` };
      case 'nodal': return { name: ldh ? ROLES.dist_nodal.name : `Nodal Officer (DACO/BTS), ${dn}`, role: 'Member, District Committee' };
      case 'di': return { name: ldh ? ROLES.dist_di.name : `District Drugs Inspector, ${dn}`, role: 'Member, District Committee' };
      case 'cell': return { name: ROLES.psbtc_cell.name, role: 'NOC Cell, PSBTC HQ' };
      case 'committee': return { name: 'State Level NOC Review Committee', role: `Chair: ${ROLES.state_chair.name}` };
      case 'director': return { name: ROLES.state_chair.name, role: 'Spl. Secretary H&FW-cum-Director, PSBTC' };
      case 'hm': return { name: "Hon'ble Health Minister, Punjab", role: 'Approving Authority' };
      case 'drugs': return { name: ROLES.drugs.name, role: 'Drugs Control Administration' };
      case 'member': return { name: ROLES.state_member.name, role: 'Member, State Committee' };
      default: return { name: 'Blood Link · System', role: 'Automated' };
    }
  }
  function events(a) {
    const d = a.dates, n = a.notes, dn = D(a.district), E = [];
    let idx = 0;
    const add = (k, date, who, to, action, remark, tone, internal) => {
      if (!date) return;
      idx++;
      const h = cyrb53(a.key + k, 11);
      const time = a.times[k] || `${pad(9 + ((idx * 3 + (h % 3)) % 9))}:${pad(h % 60)}`;
      E.push({ k, date, at: `${date}T${time}`, who: actor(who, a), to, action, remark: n[k] != null ? n[k] : remark, tone, internal, tx: txOf(a.key + k) });
    };
    const ndocs = docsFor(a).filter((x) => !x.na).length;
    add('submitted', d.submitted, 'applicant', `District Level Scrutiny Committee, ${dn}`, 'Application submitted', `${a.type} NOC application submitted with ${ndocs} documents and undertaking on letterhead. ONDLS ref ${a.ondls}.`, 'info');
    add('accepted', d.accepted, 'chair', 'Committee members', 'File accepted & members assigned', 'Assigned to Nodal Officer (DACO/BTS) and District Drugs Inspector for verification and inspection.', 'info');
    add('verified', d.verified, 'nodal', 'Chairperson', 'Documents verified', 'Documents verified against Annexure-I checklist; annual collection and VBD cross-checked with e-RaktKosh.', 'ok', true);
    Object.entries(a.docCheckDone || {}).forEach(([r, dt]) => { if (r === 'dist_di') add('docs_' + r, dt, ACTOR_OF[r], 'File', `Documents verified by ${ROLE_SHORT[r]}`, 'Each document checked against the Annexure-I checklist.', 'ok'); });
    add('inspSched', d.inspSched, 'chair', 'Applicant & members', 'Physical inspection scheduled', `Inspection fixed for ${fmt(a.inspection && a.inspection.scheduled)}.`, 'info');
    add('inspected', d.inspected, 'di', 'Chairperson', 'Physical inspection completed', `Inspection report with ${(a.inspection && a.inspection.photos) || 4} geo-tagged, time-stamped photos uploaded.`, 'ok');
    if (a.deficiency) add('defRaised', d.defRaised, 'chair', 'Applicant', 'One-time deficiency communicated', `${a.deficiency.items.length} deficiencies communicated in one consolidated memo (Annexure-II, Tier-I para 3). Officer clock paused.`, 'warn');
    add('defReplied', d.defReplied, 'applicant', `District Level Scrutiny Committee, ${dn}`, 'Deficiency reply submitted', 'Revised documents uploaded; earlier versions retained with their hashes.', 'info');
    Object.entries(a.concur).forEach(([r, dt]) => { const md = memberDecOf(a, r); add('concur_' + r, dt, r === 'dist_nodal' ? 'nodal' : 'di', 'Chairperson', md.decision === 'Disapproved' ? 'Disapproved by member' : 'Approved by member', md.remark, md.decision === 'Disapproved' ? 'bad' : 'ok'); });
    if (a.distRec) add('distFwd', d.distFwd, 'chair', 'NOC Cell, PSBTC HQ', `District recommendation: ${a.distRec.decision}`, a.distRec.remark || 'Forwarded to PSBTC HQ with clear recommendation.', a.distRec.decision === 'Not recommended' ? 'bad' : 'ok');
    const firstMeet = a.deferrals.length ? a.deferrals[0].meeting : (a.meeting || (DB.meetings.find((m) => m.date === d.stateDecided) || {}).id);
    add('listed', d.listed, 'cell', 'State Level NOC Review Committee', 'Examined at HQ & listed in agenda', `Technical and administrative examination completed; listed for ${firstMeet ? 'meeting of ' + fmt((meetingBy(firstMeet) || {}).date) : 'the next State Committee meeting'}.`, 'info', true);
    a.deferrals.forEach((x, i) => add('defer_' + i, x.date, 'committee', 'NOC Cell, PSBTC HQ', 'Deferred by State Committee', x.remark, 'warn'));
    (a.returns || []).forEach((r, i) => {
      add('ret_' + i, r.at, ACTOR_OF[r.role], 'Blood centre', `Disapproved by ${ROLE_SHORT[r.role]} — returned to blood centre`, `${r.reason} · Documents to re-upload: ${r.items.join(', ')}`, 'bad');
      add('resub_' + i, r.resubAt, 'applicant', ROLE_SHORT[r.role], `Documents resubmitted — sent back to ${ROLE_SHORT[r.role]}`, r.reply || `Revised ${r.items.join(', ')} uploaded; earlier versions kept with their hashes.`, 'info');
    });
    (a.log || []).forEach((x, i) => add('log_' + i, x.date, x.who, x.to, x.action, x.remark, x.tone));
    if (a.returned) add('returned', a.returned.date, 'hm', 'State Level NOC Review Committee', "Returned by Hon'ble Health Minister", a.returned.remark, 'warn');
    if (a.stateRec) add('stateDecided', d.stateDecided, 'committee', 'Director, PSBTC', `State Committee recommendation: ${a.stateRec.decision}`, [a.stateRec.remark, a.stateRec.conditions ? 'Conditions: ' + a.stateRec.conditions : ''].filter(Boolean).join(' ') || 'Recommended as per NBTC norms.', a.stateRec.decision === 'Rejection' ? 'bad' : 'ok');
    add('putUp', d.putUp, 'director', "Hon'ble Health Minister", "Put up to Hon'ble Health Minister", 'Recommendation of State Level NOC Review Committee put up for approval.', 'info', true);
    if (a.hmRec) add('hmDecided', d.hmDecided, 'hm', 'NOC Cell, PSBTC HQ', a.hmRec.decision === 'Disapproved' ? "Disapproved by Hon'ble Health Minister" : "Approved by Hon'ble Health Minister", a.hmRec.remark || 'Approved.', a.hmRec.decision === 'Disapproved' ? 'bad' : 'ok');
    add('nocDraft', d.nocDraft, 'cell', 'Director, PSBTC', isRejectPath(a) ? 'Rejection order drafted' : 'NOC drafted & sent for e-sign', 'Draft generated from template with QR code and Blood Link reference.', 'info', true);
    const rej = a.status === 'REJECTED' || isRejectPath(a);
    add('issued', d.issued, 'director', 'Applicant', rej ? 'Rejection order e-signed & issued' : 'NOC e-signed & issued', rej ? 'Reasoned rejection order issued to applicant.' : `NOC ${a.noc ? a.noc.no : ''} issued with DSC; hash anchored on Blood Link.`, rej ? 'bad' : 'ok');
    if (d.issued) { a.times.ondls = a.times.ondls || ((a.times.issued || '16:00').replace(/^(\d\d)/, (m) => pad(Math.min(23, +m + 1)))); }
    add('ondls', d.issued, 'system', 'DCGI/CDSCO · ONDLS', rej ? 'ONDLS updated — NOC refused' : 'Forwarded to DCGI/CDSCO; ONDLS updated', 'Status pushed to ONDLS (statedrugs.gov.in). Written NOC is mandatory before DCGI/CDSCO processes the licence.', 'sys');
    add('ack', d.ack, 'drugs', 'File', 'Receipt acknowledged by Drugs Control', 'NOC taken on record for licence processing.', 'ok');
    return E.sort((x, y) => (x.at < y.at ? -1 : x.at > y.at ? 1 : 0));
  }

  /* ================= Session & visibility ================= */
  let ROLE = null;
  const UI = { filters: {}, loginTab: 'bc', pickBc: 'applicant', pickRole: 'dist_chair', otp: false, bell: false, navOpen: false, wiz: null, misOpen: {} };
  const R = () => ROLES[ROLE];
  /* Blood centre logins: any role with an owner (applicant, applicant2, applicant3) */
  function isApp(r) { return !!(r && ROLES[r] && ROLES[r].owner); }
  const BC_ROLES = Object.keys(ROLES).filter(isApp);
  const appRoleOf = (a) => (a && BC_ROLES.find((r) => ROLES[r].owner === a.owner)) || null;
  const stepLabel = (role, a) => (role === 'bc' || isApp(role) ? `Blood Centre — ${a.name}` : ROLES[role].label);
  const isDistrict = (r) => r === 'dist_chair' || r === 'dist_nodal' || r === 'dist_di';
  const OFFICIAL = (r) => !isApp(r);

  function visibleApps(role) {
    role = role || ROLE;
    const r = ROLES[role];
    if (isApp(role)) return DB.apps.filter((a) => a.owner === r.owner);
    if (isDistrict(role)) return DB.apps.filter((a) => a.district === r.district && (role === 'dist_chair' || a.status !== 'SUBMITTED'));
    if (role === 'hm') return DB.apps.filter((a) => a.dates.putUp);
    if (role === 'drugs') return DB.apps.filter((a) => CLOSED.includes(a.status));
    return DB.apps;
  }
  const DIST_STEP_ROLE = { nodal: 'dist_nodal', di: 'dist_di', chair: 'dist_chair' };
  function distStepOf(a) {
    if (a.status !== 'DIST_SCRUTINY') return null;
    if (a.distStep) return a.distStep;
    return !a.concur.dist_nodal ? 'nodal' : !a.concur.dist_di ? 'di' : 'chair';
  }
  /* ===== Per-officer document checks: every officer the file reaches checks each document themselves ===== */
  /* Annexure-II (Tier-I) + Requirement Note: document verification is done by the District Committee members only.
     Civil Surgeon, NOC Cell, State Committee and Hon'ble HM review the verified file and approve / recommend. */
  const DOC_ROLES = ['dist_nodal', 'dist_di'];
  const ROLE_SHORT = { dist_nodal: 'Nodal Officer', dist_di: 'Drugs Inspector', dist_chair: 'Civil Surgeon', psbtc_cell: 'NOC Cell', state_member: 'State Committee member', state_chair: 'State Committee Chair', hm: "Hon'ble HM" };
  const ACTOR_OF = { dist_nodal: 'nodal', dist_di: 'di', dist_chair: 'chair', psbtc_cell: 'cell', state_member: 'member', state_chair: 'director', hm: 'hm' };
  function whoseTurn(a) {
    switch (a.status) {
      case 'SUBMITTED': return 'dist_chair';
      case 'DIST_SCRUTINY': return DIST_STEP_ROLE[distStepOf(a)];
      case 'PSBTC_INTAKE': return 'psbtc_cell';
      case 'STATE_REVIEW': return a.views.state_member ? 'state_chair' : 'state_member';
      case 'HM_APPROVAL': return 'hm';
      default: return null;
    }
  }
  function implicitCheckDate(a, r) {
    const d = a.dates;
    return { dist_nodal: d.verified || a.concur.dist_nodal, dist_di: a.concur.dist_di, dist_chair: d.distFwd, psbtc_cell: d.listed, state_member: a.views.state_member ? (d.stateDecided || d.listed) : null, state_chair: d.stateDecided, hm: d.hmDecided }[r];
  }
  function docCheck(a, d, i, r) {
    const x = ((a.docChecks || {})[d.code] || {})[r];
    if (x) return x;
    const dt = implicitCheckDate(a, r); // older files: the officer acted, so treat verified documents as checked
    return dt && docStatus(a, d, i) === 'verified' ? { st: 'verified', at: dt } : null;
  }
  const docsLeft = (a, r) => docsFor(a).filter((d, i) => !d.na && !docCheck(a, d, i, r)).length;
  const isReviewer = (a) => ROLE === whoseTurn(a) && DOC_ROLES.includes(ROLE) && a.status !== 'SUBMITTED' && canSee(a);
  /* Inspection items the Drugs Inspector marked Non-compliant (Requirement Note, Stage 4: not compliant → back to applicant, re-inspect) */
  const nonCompliant = (a) => ((a.inspection && a.inspection.done && a.inspection.obs) || []).map((o, i) => ({ i, item: o[0], res: o[1], obs: o[2] })).filter((x) => x.res === 'Non-compliant');
  const docGate = (a) => { if (!DOC_ROLES.includes(ROLE)) return ''; const n = docsLeft(a, ROLE); return n ? `Verify the documents first — ${n} left for you to check.` : ''; };
  function memberDecOf(a, r) {
    const md = (a.memberDec || {})[r];
    if (md) return md;
    if (a.concur && a.concur[r]) return { decision: 'Approved', remark: (a.notes && a.notes['concur_' + r]) || 'Concur with findings of verification and inspection.' };
    return null;
  }
  const canSee = (a) => visibleApps().some((x) => x.key === a.key);

  function notify(role, text, key) {
    if (role === 'applicant' && key) { const x = DB.apps.find((y) => y.key === key); role = appRoleOf(x) || 'bc-no-login'; }
    DB.notifs.unshift({ id: 'n' + Date.now() + Math.random().toString(16).slice(2, 6), role, text, at: `${TODAY}T${nowHM()}`, key, read: false });
  }
  const myNotifs = () => DB.notifs.filter((n) => n.role === ROLE || (isDistrict(ROLE) && n.role === 'district_all'));

  /* ================= Rendering primitives ================= */
  function kpi(label, val, foot, ic, cls, href) {
    const tag = href ? 'a' : 'div';
    if (cls === 'alert') cls = 'kbad';
    return `<${tag} class="kpi ${cls || ''}" ${href ? `href="${href}"` : ''}><span class="k-ic">${icon(ic)}</span><span class="k-label">${esc(label)}</span><span class="k-val">${val}</span>${foot ? `<span class="k-foot">${foot}</span>` : ''}</${tag}>`;
  }
  function card(title, body, opts = {}) {
    return `<section class="card ${opts.cls || ''}" ${opts.id ? `id="${opts.id}"` : ''}><div class="card-h"><h2>${title}${opts.sub ? ` <span class="sub">${opts.sub}</span>` : ''}</h2>${opts.actions || ''}</div><div class="card-b ${opts.tight ? 'tight' : ''}">${body}</div></section>`;
  }
  function pageHead(title, sub, actions, crumbs) {
    return `<div class="page-head"><div>${crumbs ? `<div class="crumbs">${crumbs}</div>` : ''}<h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${actions ? `<div class="head-actions">${actions}</div>` : ''}</div>`;
  }
  function empty(msg, ic = 'inbox') { return `<div class="empty">${icon(ic)}<div>${msg}</div></div>`; }
  function holderCard(a) {
    const h = holderOf(a);
    const held = days(h.since, CLOSED.includes(a.status) ? h.since : TODAY);
    return `<div class="holder"><div class="avatar" aria-hidden="true">${h.closed ? icon('check') : esc(initials(h.name))}</div><div><div class="h-k">${h.closed ? 'Status' : 'Current holder'}</div><b>${esc(h.name)}</b><small>${esc(h.des)}${h.office ? ' · ' + esc(h.office) : ''}</small></div>${h.closed ? '' : `<div class="h-days"><b class="num">${held}</b><small>day${held === 1 ? '' : 's'} held · since ${fmtShort(h.since)}</small></div>`}</div>`;
  }
  function clockRing(a) {
    const o = overall(a); const st = slaState(o.used, 90);
    const col = st === 'bad' ? 'var(--bad)' : st === 'warn' ? '#D98A07' : 'var(--ok)';
    const closed = CLOSED.includes(a.status);
    return `<div class="clock"><div class="ring" style="--p:${Math.min(100, (o.used / 90) * 100)};--c:${col}" role="img" aria-label="${o.used} of 90 days used"><div><span><b class="num">${o.used}</b><small>of 90 d</small></span></div></div><div><div class="lbl">NBTC 3-month timeline</div><div class="flex" style="margin:4px 0">${slaPill(st)}</div><div class="xs muted">${closed ? 'Disposed in ' + o.used + ' days' : (pausedDays(a) ? pausedDays(a) + ' days with applicant excluded' : 'Excludes time with applicant')}</div></div></div>`;
  }
  const STEPS = [['Submitted', 'Blood Centre'], ['District Scrutiny', 'Tier-I · ≤30 days'], ['PSBTC HQ', 'Examination & agenda'], ['State Committee', 'Tier-II · monthly'], ['HM Approval', "Hon'ble Health Minister"], ['NOC Issuance', '≤30 days of approval'], ['To DCGI/CDSCO', 'ONDLS updated']];
  function stepper(a) {
    const cur = STATUS[a.status === 'RETURNED' && a.ret ? a.ret.from.status : a.status].step, d = a.dates;
    const doneDates = [d.submitted, d.distFwd, d.listed, d.stateDecided, d.hmDecided, d.issued, d.issued];
    const rej = a.status === 'REJECTED';
    return `<ol class="stepper" aria-label="Application progress">${STEPS.map(([t1, t2], i) => {
      const n = i + 1;
      let cls = n < cur ? 'done' : n === cur ? 'cur' : '';
      if (n === cur && (a.status === 'DEFICIENCY' || a.status === 'RETURNED')) cls = 'halt';
      if (rej && n === 6) cls = 'rej';
      if (rej && n === 7) cls = '';
      const sub = cls === 'done' && doneDates[i] ? fmt(doneDates[i]) : cls === 'cur' || cls === 'halt' ? (a.status === 'DEFICIENCY' || a.status === 'RETURNED' ? 'With applicant' : 'In progress') : cls === 'rej' ? 'Rejected ' + fmtShort(d.issued) : t2;
      return `<li class="st ${cls}" ${cls === 'cur' || cls === 'halt' ? 'aria-current="step"' : ''}><div class="dot">${cls === 'done' ? icon('check', 'i-sm') : cls === 'rej' ? icon('x', 'i-sm') : n}</div><div><div class="t1">${t1}</div><div class="t2">${sub}</div></div></li>`;
    }).join('')}</ol>`;
  }
  function appRow(a, cols) {
    const o = overall(a); const s = stageSla(a);
    const h = holderOf(a);
    const showHolder = !(cols && cols.holder === false) && !h.closed;
    return `<tr class="click" data-href="#/app/${a.key}" tabindex="0">
      <td class="name"><span class="file">${esc(a.fileNo)}</span><b>${esc(a.name)}</b><small>${D(a.district)} · ${catShort(a.cat)} · ${a.type} · submitted ${fmt(a.dates.submitted)}</small></td>
      <td>${statusChip(a)}${showHolder ? `<div class="xs muted" style="margin-top:5px">${icon('user', 'i-sm')} ${esc(h.name)} · ${days(h.since, TODAY)} d held</div>` : ''}</td>
      <td>${CLOSED.includes(a.status) ? `<span class="small num">Disposed in ${o.used} d</span>` : `${s ? slaBar(s.used, s.limit, 'stage') : ''}<div class="xs muted num" style="margin-top:4px">Overall ${o.used}/90 d${o.used > 90 ? ' — <b style="color:var(--bad)">overdue</b>' : ''}</div>`}</td>
    </tr>`;
  }
  function appTable(list, opts = {}) {
    if (!list.length) return empty(opts.empty || 'No applications here.');
    return `<div class="table-wrap"><table class="t"><thead><tr><th>Application</th><th>Status${opts.holder === false ? '' : ' · current holder'}</th><th style="width:170px">Timeline (stage SLA · 90 days)</th></tr></thead><tbody>${list.map((a) => appRow(a, opts)).join('')}</tbody></table></div>`;
  }

  /* ---------- Charts (SVG; single-series bars in one hue; 2-series line with legend + direct labels) ---------- */
  function barsH(rows, opts = {}) {
    if (!rows.length) return empty('No data');
    const max = Math.max(1, ...rows.map((r) => r.value));
    return `<div class="stage-list" role="img" aria-label="${esc(opts.aria || 'Bar chart')}">${rows.map((r) => `<div class="stage-row" data-tip="${esc(r.tip || r.label + ': ' + r.value)}"><span class="sr-lbl">${esc(r.label)}</span><span class="track"><i style="width:${(r.value / max) * 100}%;${r.value ? '' : 'display:none'}"></i></span><b class="num">${r.value}</b></div>`).join('')}</div>${tableView(opts.cols || ['Category', 'Count'], rows.map((r) => [r.label, r.value]))}`;
  }
  function lineChart(labels, series, opts = {}) {
    const W = 600, H = 230, pl = 34, pr = 92, pt = 14, pb = 28;
    const max = Math.max(4, ...series.flatMap((s) => s.values));
    const nice = Math.ceil(max / 4) * 4;
    const x = (i) => pl + (i * (W - pl - pr)) / (labels.length - 1);
    const y = (v) => pt + (1 - v / nice) * (H - pt - pb);
    let g = '';
    for (let k = 0; k <= 4; k++) { const v = (nice / 4) * k; g += `<line class="grid-l" x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`; }
    labels.forEach((l, i) => { g += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${l}</text>`; });
    const lines = series.map((s) => {
      const d = s.values.map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join('');
      const last = s.values.length - 1;
      return `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round"/>${s.values.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="${s.color}" stroke="#fff" stroke-width="2"/>`).join('')}<text x="${x(last) + 10}" y="${Math.min(y(s.values[last]) + 4 + (s.offset || 0), H - pb - 2)}" style="fill:var(--fg);font-weight:600">${esc(s.name)} ${s.values[last]}</text>`;
    }).join('');
    const hits = labels.map((l, i) => { const w = (W - pl - pr) / (labels.length - 1); return `<rect class="hit" x="${x(i) - w / 2}" y="${pt}" width="${w}" height="${H - pt - pb}" data-tip="${esc(l + ' 2026 — ' + series.map((s) => s.name + ': ' + s.values[i]).join(' · '))}"/>`; }).join('');
    const legend = `<div class="legend">${series.map((s) => `<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join('')}</div>`;
    return `${legend}<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.aria || 'Line chart')}">${g}${lines}${hits}</svg>${tableView(['Month', ...series.map((s) => s.name)], labels.map((l, i) => [l, ...series.map((s) => s.values[i])]))}`;
  }
  function tableView(cols, rows) {
    return `<details class="tbl-view"><summary>View as table</summary><table class="t"><thead><tr>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></details>`;
  }

  function qrSvg(seedStr, href) {
    const n = 25, cells = [];
    const finder = (r, c) => { for (const [fr, fc] of [[0, 0], [0, n - 7], [n - 7, 0]]) { const rr = r - fr, cc = c - fc; if (rr >= 0 && rr < 7 && cc >= 0 && cc < 7) return (rr === 0 || rr === 6 || cc === 0 || cc === 6 || (rr >= 2 && rr <= 4 && cc >= 2 && cc <= 4)) ? 1 : 0; } return -1; };
    const h = hex64(seedStr) + hex64(seedStr + 'x') + hex64(seedStr + 'y');
    let bit = 0;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      const f = finder(r, c);
      const on = f === -1 ? (parseInt(h[bit++ % h.length], 16) + r * c) % 2 === 0 : f === 1;
      if (on) cells.push(`<rect x="${c}" y="${r}" width="1" height="1"/>`);
    }
    return `<a href="${href}" title="Scan / open verification page" aria-label="QR code: open verification page"><svg class="qr" viewBox="-1 -1 ${n + 2} ${n + 2}" fill="#0F172A" shape-rendering="crispEdges">${cells.join('')}</svg></a>`;
  }

  /* ================= Login ================= */
  function renderLogin() {
    const groups = {};
    Object.entries(ROLES).forEach(([id, r]) => { if (isApp(id)) return; (groups[r.group] = groups[r.group] || []).push([id, r]); });
    const pick = UI.loginTab === 'bc' ? UI.pickBc : UI.pickRole;
    const r = ROLES[pick];
    const officials = Object.entries(groups).map(([g, list]) => `<div class="role-group"><h4>${esc(g)}</h4>${list.map(([id, x]) => `<button type="button" class="role-opt" data-act="pick-role" data-role="${id}" aria-pressed="${UI.pickRole === id}"><span class="ro-ic">${icon(x.icon)}</span><span><b>${esc(x.label)}</b><small>${esc(x.district ? x.office : x.designation)}</small></span></button>`).join('')}</div>`).join('');
    const bc = `<div class="role-group"><h4>Choose your blood centre (demo has ${BC_ROLES.length})</h4>${BC_ROLES.map((id) => { const x = ROLES[id]; return `<button type="button" class="role-opt" data-act="pick-bc" data-role="${id}" aria-pressed="${UI.pickBc === id}"><span class="ro-ic">${icon('droplet')}</span><span><b>${esc(x.office)}</b><small>${D(x.district)} · ${esc(x.tagline || '')} · ${esc(x.name)}</small></span></button>`; }).join('')}</div>
      <div class="xs muted" style="margin:-6px 0 12px">Blood centres log in with the One-time Common Application Form (CAF) account. Government blood centres do not need a NOC.</div>`;
    return `<div class="login-wrap">
      <section class="login-brand">
        <div class="brand-row"><span class="brand-mark">${LOGO}</span><div><div class="brand-name">Punjab State Blood Transfusion Council</div><div class="brand-sub">Department of Health & Family Welfare, Punjab</div></div></div>
        <div><h1>NOC for grant / renewal of Blood Centre licence</h1><p class="lead">One portal for blood centres, District Scrutiny Committees, the State NOC Review Committee and approving authorities — with live file tracking and QR-verifiable NOCs.</p></div>
        <div class="facts">
          <div class="fact">${icon('layers')}<div><b>Two-tier scrutiny</b><span>District Level Scrutiny Committee (Civil Surgeon) → State Level NOC Review Committee at PSBTC HQ</span></div></div>
          <div class="fact">${icon('clock')}<div><b>Disposal within 3 months</b><span>As mandated by NBTC D.O. No. IM11016/08/2025-NBTC/BTS dt 10.12.2025</span></div></div>
          <div class="fact">${icon('shield')}<div><b>Tamper-evident record (Blood Link)</b><span>Every document and decision hashed on a permissioned blockchain; NOC verifiable by QR</span></div></div>
        </div>
        <div class="flow-mini" aria-label="Process">${['Apply', 'District scrutiny', 'PSBTC HQ', 'State Committee', 'HM approval', 'NOC issued', 'DCGI/CDSCO'].map((s, i) => (i ? icon('right') : '') + `<span class="step">${s}</span>`).join('')}</div>
        <div class="login-foot">Guidelines: PSBTC letter No. 141 dated 30.03.2026 · Annexure-I (criteria) · Annexure-II (two-tier mechanism)</div>
      </section>
      <section class="login-panel"><div class="login-card">
        <h2>Sign in</h2><p class="muted small">Prototype — select a login to explore that role. Static demo data.</p>
        <div class="seg" role="tablist"><button role="tab" data-act="login-tab" data-tab="bc" aria-selected="${UI.loginTab === 'bc'}">Blood Centre</button><button role="tab" data-act="login-tab" data-tab="off" aria-selected="${UI.loginTab === 'off'}">Department officials</button></div>
        ${UI.loginTab === 'bc' ? bc : `<div class="role-groups">${officials}</div>`}
        <form id="login-form" novalidate>
          <div class="row"><div class="field"><label for="lu">User ID</label><input id="lu" class="input" value="${esc(r.user)}" autocomplete="username"></div>
          <div class="field"><label for="lp">Password</label><input id="lp" class="input" type="password" value="demo@1234" autocomplete="current-password"></div></div>
          ${UI.otp ? `<div class="field"><label for="lo">OTP sent to registered mobile ••••••4821</label><input id="lo" class="input" inputmode="numeric" maxlength="6" value="123456"><span class="hint">Officers sign in with OTP (two-factor). Demo OTP: 123456</span></div>` : ''}
          <button class="btn btn-primary btn-lg btn-block" type="submit">${UI.otp ? 'Verify OTP & sign in' : 'Continue — send OTP'} ${icon('arrow')}</button>
        </form>
        <div class="flex between mt small"><a href="#/verify">${icon('qr', 'i-sm')} Verify a NOC (public)</a><button class="btn btn-ghost btn-sm" data-act="reset-demo">${icon('refresh', 'i-sm')} Reset demo data</button></div>
        <div class="demo-note">${icon('info', 'i-sm')}<span>Signing in as <b>${esc(r.label)}</b> — ${esc(r.name)}. Each office has its own login and sees only what its role allows.</span></div>
      </div></section></div>`;
  }

  /* ================= Shell ================= */
  const NAV = {
    applicant: [['dashboard', 'Dashboard', 'home'], ['new', 'Apply for NOC', 'plus'], ['applications', 'My Applications', 'file'], ['certificates', 'My NOCs', 'badge'], ['verify', 'Verify NOC', 'qr'], ['guidelines', 'Criteria & Guidelines', 'book']],
    dist_chair: [['dashboard', 'Dashboard', 'home'], ['applications', 'Scrutiny Queue', 'inbox', 'distq'], ['inspections', 'Inspections', 'calendar'], ['verify', 'Verify NOC', 'qr'], ['guidelines', 'Guidelines', 'book']],
    dist_nodal: [['dashboard', 'Dashboard', 'home'], ['applications', 'Assigned Files', 'inbox', 'distq'], ['inspections', 'Inspections', 'calendar'], ['verify', 'Verify NOC', 'qr'], ['guidelines', 'Guidelines', 'book']],
    dist_di: [['dashboard', 'Dashboard', 'home'], ['applications', 'Assigned Files', 'inbox', 'distq'], ['inspections', 'Inspections', 'calendar'], ['verify', 'Verify NOC', 'qr'], ['guidelines', 'Guidelines', 'book']],
    psbtc_cell: [['dashboard', 'Dashboard', 'home'], ['applications', 'All Applications', 'file'], ['meetings', 'Committee Meetings', 'users'], ['issuance', 'NOC Issuance', 'pen', 'iss'], ['verify', 'Verify NOC', 'qr'], ['renewals', 'Renewal Watch', 'clock'], ['mis', 'MIS & Reports', 'chart'], ['audit', 'Audit Trail', 'history'], ['guidelines', 'Guidelines', 'book']],
    state_chair: [['dashboard', 'Dashboard', 'home'], ['meetings', 'Committee Meetings', 'users', 'agenda'], ['issuance', 'For e-Sign', 'pen', 'esign'], ['verify', 'Verify NOC', 'qr'], ['applications', 'All Applications', 'file'], ['mis', 'MIS & Reports', 'chart'], ['guidelines', 'Guidelines', 'book']],
    state_member: [['dashboard', 'Dashboard', 'home'], ['meetings', 'Committee Meetings', 'users', 'agenda'], ['applications', 'Applications', 'file'], ['verify', 'Verify NOC', 'qr'], ['guidelines', 'Guidelines', 'book']],
    hm: [['dashboard', 'Files for Approval', 'inbox', 'hm'], ['applications', 'Files Put Up', 'file'], ['mis', 'State Summary', 'chart'], ['verify', 'Verify NOC', 'qr']],
    oversight: [['dashboard', 'MIS Dashboard', 'chart'], ['applications', 'All Applications', 'file'], ['meetings', 'Committee Meetings', 'users'], ['renewals', 'Renewal Watch', 'clock'], ['verify', 'Verify NOC', 'qr'], ['audit', 'Audit Trail', 'history'], ['guidelines', 'Guidelines', 'book']],
    drugs: [['dashboard', 'NOC Register', 'file-check', 'ack'], ['verify', 'Verify NOC', 'qr'], ['applications', 'NOC Decisions', 'file'], ['guidelines', 'Guidelines', 'book']],
    admin: [['dashboard', 'Users & Roles', 'users'], ['committees', 'District Committees', 'landmark'], ['rules', 'SLA & Rules', 'settings'], ['criteria', 'Criteria Master', 'clipboard'], ['audit', 'Audit Trail', 'history'], ['verify', 'Verify NOC', 'qr']]
  };
  NAV.applicant2 = NAV.applicant3 = NAV.applicant;
  function myTurn(a) {
    if (ROLE === 'dist_chair') return a.status === 'SUBMITTED' || distStepOf(a) === 'chair';
    if (ROLE === 'dist_nodal' || ROLE === 'dist_di') return distStepOf(a) === (ROLE === 'dist_nodal' ? 'nodal' : 'di');
    return false;
  }
  function navCount(k) {
    const L = visibleApps();
    switch (k) {
      case 'distq': { const mine = L.filter(myTurn); return [mine.length, mine.some(isOverdue)]; }
      case 'iss': return [L.filter((a) => a.status === 'NOC_ISSUANCE' && !a.dates.nocDraft).length, false];
      case 'esign': return [L.filter((a) => a.status === 'NOC_ISSUANCE' && a.dates.nocDraft).length, false];
      case 'agenda': return [L.filter((a) => ['STATE_REVIEW', 'STATE_DECIDED'].includes(a.status)).length, false];
      case 'hm': return [L.filter((a) => a.status === 'HM_APPROVAL').length, false];
      case 'ack': return [L.filter((a) => a.status === 'NOC_ISSUED' && !a.dates.ack).length, false];
      default: return [0, false];
    }
  }

  function renderShell(page, content) {
    const r = R();
    const unread = myNotifs().filter((n) => !n.read).length;
    const nav = NAV[ROLE].map(([id, label, ic, cnt]) => {
      const [c, alert] = cnt ? navCount(cnt) : [0, false];
      return `<a href="#/${id}" ${page === id ? 'aria-current="page"' : ''}>${icon(ic)}<span>${label}</span>${c ? `<span class="count ${alert ? 'alert' : ''}">${c}</span>` : ''}</a>`;
    }).join('');
    const roleOpts = Object.entries(ROLES).map(([id, x]) => `<option value="${id}" ${id === ROLE ? 'selected' : ''}>${esc(x.label)}</option>`).join('');
    const notifList = myNotifs().slice(0, 7).map((n) => `<button class="notif ${n.read ? 'read' : 'unread'}" data-act="notif-open" data-id="${n.id}"><span class="n-dot"></span><span>${esc(n.text)}<small>${fmt(n.at)} · ${n.at.slice(11, 16)}</small></span></button>`).join('') || empty('No notifications', 'bell');
    return `<div class="shell ${UI.navOpen ? 'nav-open' : ''}">
      <aside class="sidebar" aria-label="Primary">
        <div class="sb-brand"><span class="brand-mark">${LOGO}</span><div><div class="brand-name">PSBTC NOC Portal</div><div class="brand-sub">Blood Centre licensing</div></div></div>
        <div class="sb-office">${esc(r.group)}<b>${esc(r.office)}</b></div>
        <nav class="nav">${nav}</nav>
        <div class="sb-foot"><div class="user-card"><span class="avatar">${esc(r.initials)}</span><div><b>${esc(r.name)}</b><small>${esc(r.designation)}</small></div></div></div>
      </aside>
      <div class="main">
        <div class="gov-strip"><span>Government of Punjab</span><span class="hide-sm">Department of Health & Family Welfare · Punjab State Blood Transfusion Council</span><span class="proto">PROTOTYPE · DEMO DATA</span></div>
        <header class="topbar">
          <button class="icon-btn menu-btn" data-act="toggle-nav" aria-label="Open menu">${icon('menu')}</button>
          <div class="search">${icon('search')}<input id="gsearch" class="input" placeholder="Search file no., ONDLS no. or blood centre…" aria-label="Search applications"></div>
          <span class="spacer"></span>
          <div style="position:relative"><button class="btn btn-sm guide-btn" data-act="guide" aria-expanded="${!!UI.guide}">${icon('pin', 'i-sm')} <span>Where is the file?</span></button>${UI.guide ? guideDropdown() : ''}</div>
          <label class="role-switch"><span>Demo: switch login</span><select data-act="switch-role" aria-label="Switch demo login">${roleOpts}</select></label>
          <button class="btn btn-ghost btn-sm lang" data-act="lang" aria-label="Switch language">EN | ਪੰ</button>
          <div style="position:relative"><button class="icon-btn" data-act="bell" aria-label="Notifications (${unread} unread)" aria-expanded="${UI.bell}">${icon('bell')}${unread ? `<span class="dot-count">${unread}</span>` : ''}</button>
            ${UI.bell ? `<div class="dropdown"><div class="card-h"><h3>Notifications</h3><button class="btn btn-ghost btn-sm" data-act="mark-read">Mark all read</button></div>${notifList}<div style="padding:8px 14px"><a href="#/notifications" class="small">View all</a></div></div>` : ''}
          </div>
          <button class="icon-btn" data-act="logout" aria-label="Sign out">${icon('logout')}</button>
        </header>
        <main id="main" class="content" tabindex="-1">${content}</main>
      </div></div>`;
  }

  /* ================= Pages: dashboards ================= */
  function nextMeeting() { return DB.meetings.filter((m) => m.status === 'Scheduled').sort((a, b) => (a.date < b.date ? -1 : 1))[0]; }
  function meetingItems(m) {
    const upcoming = m.status === 'Scheduled';
    if (upcoming) return DB.apps.filter((a) => a.meeting === m.id && ['STATE_REVIEW', 'STATE_DECIDED'].includes(a.status));
    return DB.apps.filter((a) => a.dates.stateDecided === m.date || a.deferrals.some((x) => x.meeting === m.id));
  }
  function meetingCard(m, role) {
    if (!m) return empty('No meeting scheduled', 'calendar');
    const items = meetingItems(m);
    return `<div class="meet-card"><div class="date-tile"><div class="m">${MONTHS[pd(m.date).getMonth()]}</div><div class="d">${pd(m.date).getDate()}</div><div class="w">${weekday(m.date)}</div></div>
      <div style="flex:1"><b>State Level NOC Review Committee</b><div class="small muted">Meeting ${m.id} · fixed day: last Monday of the month · PSBTC HQ, Chandigarh</div><div class="flex mt flex-wrap"><span class="chip info">${items.length} agenda item${items.length === 1 ? '' : 's'}</span><span class="chip">${days(TODAY, m.date)} days to go</span></div></div>
      <a class="btn btn-sm" href="#/meeting/${m.id}">Open agenda ${icon('right', 'i-sm')}</a></div>`;
  }

  function dashApplicant() {
    const mine = visibleApps();
    const active = mine.filter((a) => !CLOSED.includes(a.status)).sort((a, b) => (a.dates.submitted < b.dates.submitted ? 1 : -1));
    const a = active[0];
    const notifs = myNotifs().slice(0, 5);
    const def = active.find((x) => x.status === 'DEFICIENCY');
    const rets = active.filter((x) => x.status === 'RETURNED' && x.ret);
    const licTill = [...myNocs(), ...mine].filter((x) => x.name === R().office).map((x) => x.licExpiry).filter(Boolean).sort().pop();
    const licDays = licTill ? days(TODAY, licTill) : null;
    const nocs = myNocs(), expAlerts = nocs.map(expiryAlert).filter(Boolean).join('');
    const due = nocs.filter((n) => ['soft', 'red', 'expired'].includes((expiryOf(n.noc) || {}).st)).length;
    return pageHead(`Welcome, ${esc(R().name)}`, `${esc(R().office)} · ${D('LDH')}`, `<a class="btn btn-primary" href="#/new">${icon('plus')} Apply for NOC</a>`) +
      expAlerts +
      rets.map((x) => `<div class="alert bad">${icon('x-circle')}<div class="grow"><b>${esc(x.fileNo)} disapproved by ${esc(ROLE_SHORT[x.ret.role])} on ${fmt(x.ret.at)}</b><span class="small">Reason: “${esc(x.ret.reason)}” · Re-upload: ${x.ret.items.map((i) => esc(i.code)).join(', ')}. After you resubmit, the file goes back to ${esc(ROLE_SHORT[x.ret.role])}.</span></div><a class="btn btn-primary btn-sm" href="#/respond/${x.key}">${icon('upload', 'i-sm')} Re-upload documents</a></div>`).join('') +
      (def ? `<div class="alert warn">${icon('alert')}<div class="grow"><b>One-time deficiency raised on ${esc(def.fileNo)} — ${def.deficiency.items.length} items</b><span class="small">Communicated by ${esc(def.deficiency.by)} on ${fmt(def.dates.defRaised)}. Processing resumes once you reply. Only one deficiency memo is issued per application, so reply to every point.</span></div><a class="btn btn-primary btn-sm" href="#/respond/${def.key}">Reply now</a></div>` : '') +
      `<div class="kpis">${kpi('Active applications', active.length, 'In process', 'file')}${licTill ? kpi('Licence valid till', fmt(licTill), licDays + ' days left', 'calendar', licDays < 183 ? 'warn' : '') : kpi('Licence', 'Not yet', 'New blood centre — licence after NOC', 'calendar')}${kpi('My NOCs', nocs.length, due ? `${due} need renewal` : 'Download from My NOCs', 'badge', due ? 'alert' : 'okk', '#/certificates')}${kpi('Awaiting your action', mine.filter((x) => x.status === 'DEFICIENCY' || x.status === 'RETURNED').length, 'Re-uploads / deficiency replies', 'alert', def || rets.length ? 'alert' : '')}</div>` +
      `<div class="grid g-main"><div class="stack">` +
      (a ? card(`Active application <span class="sub">${esc(a.fileNo)} · ${a.type} · ${catShort(a.cat)}</span>`, `${stepper(a)}<hr class="sep"><div class="grid g-2">${holderCard(a)}${clockRing(a)}</div>`, { actions: `<a class="btn btn-sm" href="#/app/${a.key}">Open file ${icon('right', 'i-sm')}</a>` }) + card(`Approval status — who has approved or disapproved <span class="sub">${esc(a.fileNo)}</span>`, approvalTrail(a), { tight: true }) : card(mine.length ? 'No active application' : 'You have not applied yet', `<div class="not-applied">${icon('file')}<div><b>${mine.length ? 'No application is in process right now.' : 'No NOC application submitted from this login yet.'}</b><p class="small muted">Progress and approval status appear here only after you submit an application.</p><a class="btn btn-primary" href="#/new">${icon('plus')} Apply for NOC</a></div></div>`)) +
      (mine.length ? card('My applications', appTable(mine, { holder: true }), { tight: true }) : '') +
      `</div><div class="stack">` +
      card('Notifications', notifs.map((n) => `<div class="rule">${icon('bell', 'i-sm')}<div>${esc(n.text)}<div class="xs muted">${fmt(n.at)}</div></div></div>`).join('') || empty('None')) +
      card('Before you apply', `<div class="rule">${icon('check', 'i-sm')}<span>Renewal: apply at least <b>6 months before</b> licence expiry (Annex-I C.3).</span></div><div class="rule">${icon('check', 'i-sm')}<span>Mandatory thresholds: ≥50 beds, ≥2,000 units/year, VBD ≥90%, component separation ≥80%.</span></div><div class="rule">${icon('check', 'i-sm')}<span>Upload the undertaking on letterhead and evidence for all 24 criteria.</span></div><div class="rule">${icon('check', 'i-sm')}<span>DCGI/CDSCO will not process the licence without a written PSBTC NOC.</span></div><a class="btn btn-sm mt" href="#/guidelines">Read criteria for my category</a>`) +
      `</div></div>`;
  }

  function dashDistrict() {
    const L = visibleApps();
    const dn = D(R().district);
    const pend = L.filter((a) => DIST_STAGES.includes(a.status));
    const q = pend.filter(myTurn).sort((a, b) => stageSla(b).used - stageSla(a).used);
    const fwd = L.filter((a) => a.dates.distFwd);
    const insp = L.filter((a) => a.inspection && a.inspection.scheduled && !a.inspection.done);
    const chair = ROLE === 'dist_chair';
    return pageHead(`District Level Scrutiny Committee — ${dn}`, `Tier-I scrutiny · Chair: ${CIVIL_SURGEONS[R().district]} (Civil Surgeon) · Members: ${ROLES.dist_nodal.name} (Nodal Officer DACO/BTS), ${ROLES.dist_di.name} (District Drugs Inspector)`, chair ? '' : `<span class="chip info">${icon('user')}Member login — you see files assigned to you</span>`) +
      `<div class="kpis">${chair ? kpi('New — awaiting acceptance', L.filter((a) => a.status === 'SUBMITTED').length, 'Accept & assign members', 'inbox', '', '#/applications') : ''}${kpi('Under scrutiny', L.filter((a) => a.status === 'DIST_SCRUTINY').length, 'Verification & inspection', 'clipboard', '', '#/applications')}${kpi('With applicant', L.filter((a) => a.status === 'DEFICIENCY').length, 'Officer clock paused', 'alert', 'warn')}${kpi('Overdue (> 30 days)', pend.filter((a) => isOverdue(a)).length, 'Escalated to PSBTC HQ', 'clock', pend.some(isOverdue) ? 'alert' : '')}${kpi('Forwarded to PSBTC', fwd.length, 'In 2026', 'send', 'okk')}</div>` +
      `<div class="grid g-main"><div class="stack">${card('Awaiting your action', appTable(q, { empty: 'Nothing is waiting for you. Files reach you only after the previous officer has acted.' }), { tight: true, sub: 'oldest first' })}${card('With applicant (deficiency)', appTable(L.filter((a) => a.status === 'DEFICIENCY'), { empty: 'No deficiencies pending.' }), { tight: true })}</div>
      <div class="stack">${card('Upcoming inspections', insp.length ? insp.map((a) => `<div class="meet-card" style="margin-bottom:10px"><div class="date-tile"><div class="m">${MONTHS[pd(a.inspection.scheduled).getMonth()]}</div><div class="d">${pd(a.inspection.scheduled).getDate()}</div><div class="w">${weekday(a.inspection.scheduled)}</div></div><div><a href="#/app/${a.key}/scrutiny"><b>${esc(a.name)}</b></a><div class="xs muted">${esc(a.address)}</div></div></div>`).join('') : empty('No inspections scheduled', 'calendar'))}
      ${card('Tier-I rules (Annexure-II)', `<div class="rule">${icon('clock', 'i-sm')}<span>Complete scrutiny within <b>30 days</b> of receipt.</span></div><div class="rule">${icon('alert', 'i-sm')}<span>Communicate deficiencies <b>only once</b>, in one consolidated memo.</span></div><div class="rule">${icon('clipboard', 'i-sm')}<span>Verify documents, undertakings, annual collection, VBD performance, MSW/Counsellor, complaints and suspensions.</span></div><div class="rule">${icon('pin', 'i-sm')}<span>New proposals: assess geographic need and avoid clustering.</span></div><div class="rule">${icon('send', 'i-sm')}<span>Forward complete cases to PSBTC HQ with a clear recommendation.</span></div>`)}</div></div>`;
  }

  function misData(list) {
    const months = ['2026-04', '2026-05', '2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11', '2026-12'];
    const rec = months.map((m) => list.filter((a) => a.dates.submitted.startsWith(m)).length);
    const disp = months.map((m) => list.filter((a) => CLOSED.includes(a.status) && a.dates.issued.startsWith(m)).length);
    const pending = list.filter((a) => !CLOSED.includes(a.status));
    const closed = list.filter((a) => CLOSED.includes(a.status));
    const stages = [
      ['District scrutiny', ['SUBMITTED', 'DIST_SCRUTINY']], ['With applicant', ['DEFICIENCY', 'RETURNED']], ['PSBTC HQ', ['PSBTC_INTAKE']],
      ['State Committee', ['STATE_REVIEW', 'STATE_DECIDED']], ['HM approval', ['HM_APPROVAL']], ['NOC issuance', ['NOC_ISSUANCE']]
    ].map(([label, ss]) => ({ label, value: pending.filter((a) => ss.includes(a.status)).length }));
    const byDist = {};
    pending.forEach((a) => { byDist[a.district] = (byDist[a.district] || 0) + 1; });
    const dist = Object.entries(byDist).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ label: D(k), value: v, tip: `${D(k)}: ${v} pending (${pending.filter((a) => a.district === k && isOverdue(a)).length} overdue)` }));
    const within = closed.filter((a) => overall(a).used <= 90).length;
    const avg = closed.length ? Math.round(closed.reduce((s, a) => s + overall(a).used, 0) / closed.length) : 0;
    return { months: months.map((m) => MONTHS[+m.slice(5) - 1]), rec, disp, pending, closed, stages, dist, within, avg };
  }

  function dashCell() {
    const L = DB.apps, M = misData(L);
    const intake = L.filter((a) => a.status === 'PSBTC_INTAKE');
    const iss = L.filter((a) => a.status === 'NOC_ISSUANCE');
    const esc8 = L.filter(isOverdue);
    return pageHead('PSBTC HQ — NOC Cell', 'Receive district recommendations, prepare State Committee agenda, process HM approvals and issue NOCs', `<a class="btn" href="#/mis">${icon('chart')} MIS & reports</a>`) +
      `<div class="kpis">${kpi('Received in 2026', L.length, 'All categories', 'file')}${kpi('At district (Tier-I)', L.filter((a) => DIST_STAGES.includes(a.status)).length, 'incl. with applicant', 'landmark')}${kpi('At HQ / State Committee', L.filter((a) => STATE_STAGES.includes(a.status)).length, 'Tier-II', 'users')}${kpi("Awaiting HM approval", L.filter((a) => a.status === 'HM_APPROVAL').length, '', 'badge', 'vio')}${kpi('NOC issuance', iss.length, '≤ 30 days of approval', 'pen')}${kpi('Overdue', esc8.length, '90-day / stage SLA crossed', 'alert', esc8.length ? 'alert' : '')}</div>` +
      `<div class="grid g-main"><div class="stack">
        ${card('Received from districts — examine & list in agenda', appTable(intake, { empty: 'No files received.' }), { tight: true, sub: `${intake.length} file(s)` })}
        ${card("Approved by Hon'ble HM — issue NOC", appTable(iss, { empty: 'Nothing to issue.' }), { tight: true })}
        ${card('Escalations — overdue files', appTable(esc8, { empty: 'No overdue files.' }), { tight: true })}
      </div><div class="stack">
        ${card('Next State Committee meeting', meetingCard(nextMeeting()))}
        ${card('Pending by stage', barsH(M.stages, { aria: 'Pending applications by stage', cols: ['Stage', 'Pending'] }))}
        ${card('Pending by district', barsH(M.dist, { aria: 'Pending applications by district', cols: ['District', 'Pending'], labelW: 140 }))}
        ${card('Renewal watch', `<p class="small muted">Licences expiring with no NOC renewal application filed.</p>${RENEWAL_WATCH.slice(0, 3).map((w) => `<div class="rule">${icon('clock', 'i-sm')}<span><b>${esc(w.name)}</b> · ${D(w.district)} · expires ${fmt(w.expiry)}</span></div>`).join('')}<a class="btn btn-sm mt" href="#/renewals">Open renewal watch</a>`)}
      </div></div>`;
  }

  function dashStateChair() {
    const L = DB.apps, m = nextMeeting();
    const decided = L.filter((a) => a.status === 'STATE_DECIDED');
    const esign = L.filter((a) => a.status === 'NOC_ISSUANCE' && a.dates.nocDraft);
    const over = L.filter(isOverdue);
    return pageHead(`Chairperson — State Level NOC Review Committee`, `${esc(R().name)} · ${esc(R().designation)}`) +
      `<div class="kpis">${kpi('Agenda items (next meeting)', m ? meetingItems(m).length : 0, m ? fmt(m.date) : '', 'users', '', m ? '#/meeting/' + m.id : '')}${kpi("Decided — to put up to HM", decided.length, '', 'gavel')}${kpi('NOCs awaiting your e-sign', esign.length, '', 'pen', esign.length ? 'warn' : '', '#/issuance')}${kpi('Overdue statewide', over.length, 'Escalations', 'alert', over.length ? 'alert' : '')}${kpi('NOCs issued (2026)', L.filter((a) => a.status === 'NOC_ISSUED').length, '', 'badge', 'okk')}</div>` +
      `<div class="grid g-main"><div class="stack">${card('Next meeting', meetingCard(m))}
        ${card("Decided — put up to Hon'ble Health Minister", appTable(decided, { empty: 'No decided items pending put-up.' }), { tight: true })}
        ${card('Awaiting your e-sign', appTable(esign, { empty: 'Nothing to sign.' }), { tight: true })}
        ${card('Escalations', appTable(over, { empty: 'No overdue files.' }), { tight: true })}</div>
      <div class="stack">${card('Pending by stage', barsH(misData(L).stages, { aria: 'Pending by stage', cols: ['Stage', 'Pending'] }))}${card('Committee composition', `<div class="rule">${icon('gavel', 'i-sm')}<span><b>${esc(ROLES.state_chair.name)}</b> — Chairperson</span></div>${STATE_MEMBERS.map((x) => `<div class="rule">${icon('user', 'i-sm')}<span>${esc(x.name)} — ${esc(x.rep)}</span></div>`).join('')}`)}</div></div>`;
  }

  function dashStateMember() {
    const m = nextMeeting();
    const items = m ? meetingItems(m) : [];
    return pageHead('State Level NOC Review Committee — Member', `${esc(R().name)} · ${esc(R().designation)}`) +
      `<div class="kpis">${kpi('Agenda items', items.length, m ? 'Meeting ' + fmt(m.date) : '', 'users')}${kpi('My views pending', items.filter((a) => !a.views.state_member).length, 'Record before the meeting', 'message', 'warn')}${kpi('My views recorded', items.filter((a) => a.views.state_member).length, '', 'check-circle', 'okk')}</div>` +
      `<div class="grid g-main"><div class="stack">${card('Next meeting', meetingCard(m))}${card('Agenda items — my views', items.length ? `<div class="table-wrap"><table class="t"><thead><tr><th>File</th><th>Blood centre</th><th>District recommendation</th><th>My view</th><th></th></tr></thead><tbody>${items.map((a) => `<tr><td class="file">${esc(a.fileNo)}</td><td class="name"><b>${esc(a.name)}</b><small>${D(a.district)} · ${catShort(a.cat)} · ${a.type}</small></td><td>${recChip(a.distRec && a.distRec.decision)}</td><td>${a.views.state_member ? `<span class="chip ok">${icon('check')}${esc(a.views.state_member.view)}</span>` : '<span class="chip warn">Pending</span>'}</td><td><a class="btn btn-sm" href="#/app/${a.key}/state">Review</a></td></tr>`).join('')}</tbody></table></div>` : empty('No agenda items.'), { tight: true })}</div>
      <div class="stack">${card('Role', `<p class="small">As an expert member you examine district-scrutinised files from the technical side and record your view. The Chairperson records the committee's recommendation (grant / conditional approval / rejection) strictly as per NBTC norms.</p>`)}</div></div>`;
  }

  function recChip(dec) {
    if (!dec) return '<span class="chip">Pending</span>';
    const cls = /Not|Rejection|Disapprov|rejection/.test(dec) ? 'bad' : /condition|Conditional/i.test(dec) ? 'warn' : /Defer|clarification/i.test(dec) ? 'warn' : 'ok';
    return `<span class="chip ${cls}">${esc(dec)}</span>`;
  }

  function dashHM() {
    const L = visibleApps().filter((a) => a.status === 'HM_APPROVAL');
    const M = misData(DB.apps);
    const pct = M.closed.length ? Math.round((M.within / M.closed.length) * 100) : 0;
    return pageHead('Files for approval', "Recommendations of the State Level NOC Review Committee, put up by Director, PSBTC") +
      `<div class="kpis">${kpi('Awaiting your approval', L.length, '', 'inbox', 'vio')}${kpi('Disposed within 90 days', pct + '%', `${M.within} of ${M.closed.length} closed files`, 'clock', pct >= 80 ? 'okk' : 'warn')}${kpi('Pending statewide', M.pending.length, '', 'layers')}${kpi('NOCs issued (2026)', DB.apps.filter((a) => a.status === 'NOC_ISSUED').length, '', 'badge', 'okk')}</div>` +
      (L.length ? `<div class="stack">${L.map((a) => {
        const el = eligibility(a);
        return `<article class="appr"><div class="flex between flex-wrap"><div><div class="xs muted">${esc(a.fileNo)} · put up ${fmt(a.dates.putUp)} · ${days(a.dates.putUp, TODAY)} days with HM office</div><h2>${esc(a.name)}</h2><div class="small muted">${D(a.district)} · ${CATEGORIES[a.cat].label} · ${a.type}</div></div>${statusChip(a)}</div>
          <div class="rec"><div><span>Tier-I · District Committee</span>${recChip(a.distRec.decision)}<div class="xs muted" style="margin-top:4px">${esc(a.distRec.remark || '')}</div></div><div><span>Tier-II · State Committee</span>${recChip(a.stateRec.decision)}<div class="xs muted" style="margin-top:4px">${esc(a.stateRec.conditions || a.stateRec.remark || '')}</div></div><div><span>Eligibility (Annexure-I)</span>${el.every((r) => r.pass) ? '<span class="chip ok">' + icon('check') + 'All thresholds met</span>' : '<span class="chip bad">' + icon('x') + 'Thresholds not met</span>'}<div class="xs muted" style="margin-top:4px">${a.beds ? a.beds + ' beds · ' : ''}${num(a.units)} units/yr</div></div><div><span>90-day clock</span>${slaBar(overall(a).used, 90, '')}</div></div>
          <div class="flex between flex-wrap"><a class="btn btn-ghost btn-sm" href="#/app/${a.key}">${icon('eye', 'i-sm')} View full file</a><div class="flex flex-wrap"><button class="btn btn-warn" data-act="hm-return" data-key="${a.key}">${icon('undo')} Return for clarification</button>${isRejectPath(a) ? '' : `<button class="btn btn-danger" data-act="hm-disapprove" data-key="${a.key}">${icon('x-circle')} Disapprove</button>`}<button class="btn btn-ok" data-act="hm-approve" data-key="${a.key}">${icon('check')} Approve</button></div></div></article>`;
      }).join('')}</div>` : card('All clear', empty('No files awaiting approval.', 'check-circle')));
  }

  function dashDrugs() {
    const issued = DB.apps.filter((a) => a.status === 'NOC_ISSUED').sort((a, b) => (a.dates.issued < b.dates.issued ? 1 : -1));
    const rej = DB.apps.filter((a) => a.status === 'REJECTED');
    return pageHead('NOC Register — Drugs Control Administration', 'Written PSBTC NOC is mandatory before any blood centre licence proposal is processed by the State Licensing Authority or forwarded to DCGI/CDSCO.') +
      `<div class="kpis">${kpi('NOCs issued (2026)', issued.length, '', 'badge', 'okk')}${kpi('Pending acknowledgement', issued.filter((a) => !a.dates.ack).length, '', 'inbox', 'warn')}${kpi('NOC refused', rej.length, '', 'x-circle', 'alert')}${kpi('Under NOC process', DB.apps.filter((a) => !CLOSED.includes(a.status)).length, 'Licence on hold until NOC', 'clock')}</div>` +
      card('Issued NOCs', `<div class="table-wrap"><table class="t"><thead><tr><th>NOC no.</th><th>Blood centre</th><th>Category / type</th><th>Issued</th><th>Valid till</th><th>ONDLS</th><th>Acknowledgement</th></tr></thead><tbody>${issued.map((a) => `<tr><td><a class="file" href="#/noc/${a.key}">${esc(a.noc.no)}</a></td><td class="name"><b>${esc(a.name)}</b><small>${D(a.district)} · ${esc(a.ondls)}</small></td><td class="small">${catShort(a.cat)} · ${a.type}</td><td class="small">${fmt(a.dates.issued)}</td><td class="small">${fmt(a.noc.validTill)}</td><td><span class="chip ok">${icon('check')}Pushed</span></td><td>${a.dates.ack ? `<span class="small">${fmt(a.dates.ack)}</span>` : `<button class="btn btn-sm btn-blue" data-act="ack" data-key="${a.key}">Acknowledge</button>`}</td></tr>`).join('')}</tbody></table></div>`, { tight: true }) +
      `<div class="mt"></div>` + card('NOCs expiring — renewal due', expiringTable(), { tight: true }) +
      `<div class="mt"></div>` + card('NOC refused (rejection orders)', appTable(rej, { holder: false }), { tight: true });
  }

  function dashAdmin() {
    const rows = Object.entries(ROLES).map(([id, r]) => `<tr><td><b>${esc(r.name)}</b><div class="xs muted">${esc(r.user)}</div></td><td class="small">${esc(r.label)}</td><td class="small">${esc(r.office)}</td><td><span class="chip ok">Active</span></td><td class="small">${id === 'applicant' ? 'OTP' : id === 'state_chair' ? 'OTP + DSC' : 'OTP (2FA)'}</td><td class="small">${isDistrict(id) ? 'Own district only' + (id !== 'dist_chair' ? '; assigned files' : '') : id === 'applicant' ? 'Own applications' : id === 'oversight' ? 'State-wide, view only' : 'State-wide'}</td></tr>`).join('');
    return pageHead('Users & Roles', 'Role-based access — each office logs in separately and sees only what its role permits', `<button class="btn btn-primary" data-act="toast" data-msg="Add-user form (prototype)">${icon('plus')} Add user</button>`) +
      card('Users', `<div class="table-wrap"><table class="t"><thead><tr><th>User</th><th>Role</th><th>Office</th><th>Status</th><th>Login</th><th>Data scope</th></tr></thead><tbody>${rows}</tbody></table></div>`, { tight: true }) +
      `<div class="mt"></div>` + card('Access rules', `<div class="rule">${icon('lock', 'i-sm')}<span>A District Committee sees only files of its own district; members see only files assigned to them.</span></div><div class="rule">${icon('message', 'i-sm')}<span>Every officer action requires a remark; remarks become part of the audit trail.</span></div><div class="rule">${icon('pen', 'i-sm')}<span>NOCs are signed with DSC/e-sign; keys are tied to the officer, revoked on transfer without changing past records.</span></div><div class="rule">${icon('qr', 'i-sm')}<span>External verifiers see NOC status only — never the underlying documents.</span></div>`);
  }

  /* ================= Pages: lists ================= */
  function filterList(list) {
    const f = UI.filters;
    return list.filter((a) => {
      if (f.q) { const q = f.q.toLowerCase(); if (![a.fileNo, a.name, a.ondls, D(a.district)].some((s) => String(s).toLowerCase().includes(q))) return false; }
      if (f.district && a.district !== f.district) return false;
      if (f.cat && a.cat !== f.cat) return false;
      if (f.type && a.type !== f.type) return false;
      if (f.status === 'open' && CLOSED.includes(a.status)) return false;
      if (f.status === 'closed' && !CLOSED.includes(a.status)) return false;
      if (f.status && !['open', 'closed'].includes(f.status) && a.status !== f.status) return false;
      if (f.sla === 'overdue' && !isOverdue(a)) return false;
      return true;
    }).sort((a, b) => (a.dates.submitted < b.dates.submitted ? 1 : -1));
  }
  function pageApplications() {
    const L = visibleApps();
    const f = UI.filters;
    const dists = [...new Set(L.map((a) => a.district))].sort();
    const title = isApp(ROLE) ? 'My Applications' : isDistrict(ROLE) ? (ROLE === 'dist_chair' ? 'Scrutiny Queue' : 'Assigned Files') : ROLE === 'hm' ? 'Files put up to Hon\'ble HM' : ROLE === 'drugs' ? 'NOC Decisions' : 'All Applications';
    const sel = (k, opts) => `<select class="input" data-filter="${k}" aria-label="${k}">${opts.map(([v, l]) => `<option value="${v}" ${f[k] === v ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
    const filters = `<div class="filters"><div class="search">${icon('search')}<input class="input" data-filter="q" value="${esc(f.q || '')}" placeholder="Search file, ONDLS no., name" aria-label="Search"></div>
      ${dists.length > 1 ? sel('district', [['', 'All districts'], ...dists.map((d) => [d, D(d)])]) : ''}
      ${sel('cat', [['', 'All categories'], ...Object.entries(CATEGORIES).map(([k, c]) => [k, c.short])])}
      ${sel('type', [['', 'New & renewal'], ['New', 'New'], ['Renewal', 'Renewal']])}
      ${sel('status', [['', 'All statuses'], ['open', 'Pending'], ['closed', 'Disposed'], ...Object.entries(STATUS).map(([k, s]) => [k, s.label])])}
      ${sel('sla', [['', 'Any SLA'], ['overdue', 'Overdue only']])}
      <button class="btn btn-ghost btn-sm" data-act="filter-clear">Clear</button>
      <span class="spacer" style="flex:1"></span>${OFFICIAL(ROLE) ? `<button class="btn btn-sm" data-act="export-csv">${icon('download', 'i-sm')} Export (Excel/CSV)</button>` : ''}</div>`;
    return pageHead(title, `${L.length} file(s) visible to your role`, isApp(ROLE) ? `<a class="btn btn-primary" href="#/new">${icon('plus')} Apply for NOC</a>` : '') +
      `<section class="card">${filters}<div id="list-body">${appTable(filterList(L))}</div></section>`;
  }

  function pageInspections() {
    const L = visibleApps().filter((a) => a.inspection);
    return pageHead('Physical inspections', `District Level Scrutiny Committee, ${D(R().district)}`) +
      card('Inspections', `<div class="table-wrap"><table class="t"><thead><tr><th>Blood centre</th><th>Scheduled</th><th>Completed</th><th>Outcome</th><th></th></tr></thead><tbody>${L.map((a) => {
        const nc = (a.inspection.obs || []).filter((o) => o[1] !== 'Compliant').length;
        return `<tr><td class="name"><b>${esc(a.name)}</b><small>${esc(a.fileNo)}</small></td><td class="small">${fmt(a.inspection.scheduled)}</td><td class="small">${fmt(a.inspection.done)}</td><td>${a.inspection.done ? (nc ? `<span class="chip warn">${nc} non-compliance</span>` : '<span class="chip ok">Compliant</span>') : '<span class="chip info">Scheduled</span>'}</td><td><a class="btn btn-sm" href="#/app/${a.key}/scrutiny">Open</a></td></tr>`;
      }).join('')}</tbody></table></div>`, { tight: true });
  }


  /* ===== NOC expiry: light red from 8 months before expiry, full red from 6 months (renewal deadline, Annexure-I C.3) ===== */
  const addMonths = (s, n) => { const d = pd(s); const day = d.getDate(); d.setMonth(d.getMonth() + n); if (d.getDate() !== day) d.setDate(0); return isoD(d); };
  function expiryOf(noc) {
    if (!noc || noc.rejection || !noc.validTill) return null;
    const red = addMonths(noc.validTill, -6), soft = addMonths(noc.validTill, -8);
    const st = TODAY > noc.validTill ? 'expired' : TODAY >= red ? 'red' : TODAY >= soft ? 'soft' : 'ok';
    return { st, left: days(TODAY, noc.validTill), red, soft };
  }
  function expChip(e) {
    if (!e) return '';
    if (e.st === 'expired') return `<span class="chip bad solid">${icon('x-circle')}Expired</span>`;
    if (e.st === 'red') return `<span class="chip bad solid">${icon('alert')}${e.left} days left — renew now</span>`;
    if (e.st === 'soft') return `<span class="chip bad">${icon('clock')}${e.left} days left</span>`;
    return `<span class="chip ok">${icon('check')}Valid</span>`;
  }
  function allNocs() {
    return DB.apps.filter((a) => a.status === 'NOC_ISSUED' && a.noc).map((a) => ({ key: a.key, app: a, owner: a.owner, name: a.name, district: a.district, cat: a.cat, address: a.address, fac: a.fac, licNo: a.licNo, licExpiry: a.licExpiry, type: a.type, issued: a.dates.issued, noc: a.noc }))
      .concat((DB.legacy || []).map((l) => Object.assign({ migrated: true }, l)));
  }
  const nocByKey = (key) => allNocs().find((n) => n.key === key);
  const myNocs = () => allNocs().filter((n) => !isApp(ROLE) || n.owner === R().owner);
  const renewalFor = (n) => DB.apps.find((a) => !CLOSED.includes(a.status) && a.type === 'Renewal' && a.owner === n.owner && ((n.licNo && a.licNo === n.licNo) || a.name === n.name) && a.key !== n.key);
  function expiryAlert(n) {
    const e = expiryOf(n.noc);
    if (!e || e.st === 'ok') return '';
    const ren = renewalFor(n);
    const btn = ren ? `<a class="btn btn-sm" href="#/app/${ren.key}">${icon('file', 'i-sm')} Track renewal ${esc(ren.fileNo)}</a>`
      : isApp(ROLE) ? `<button class="btn btn-sm ${e.st === 'soft' ? 'btn-danger' : 'btn-bad-solid'}" data-act="renew-from" data-key="${n.key}">${icon('refresh', 'i-sm')} Apply for renewal</button>`
      : `<button class="btn btn-sm" data-act="remind" data-name="${esc(n.name)}">${icon('bell', 'i-sm')} Send renewal reminder</button>`;
    const head = e.st === 'expired' ? `NOC ${esc(n.noc.no)} expired on ${fmt(n.noc.validTill)}` : e.st === 'red' ? `NOC ${esc(n.noc.no)} expires on ${fmt(n.noc.validTill)} — only ${e.left} days left` : `NOC ${esc(n.noc.no)} expires on ${fmt(n.noc.validTill)} — ${e.left} days left`;
    const txt = ren ? `Renewal already applied — file ${esc(ren.fileNo)} is in process.` : e.st === 'soft' ? `Apply for renewal before ${fmt(e.red)} (6 months before expiry, Annexure-I C.3). From that date this NOC shows in full red.` : `The 6-month renewal deadline (${fmt(e.red)}) has been reached. Apply for renewal immediately.`;
    return `<div class="exp-alert ${e.st === 'soft' ? 'soft' : 'red'}">${icon(e.st === 'soft' ? 'clock' : 'alert')}<div class="grow"><b>${head}</b><span class="small">${esc(n.name)} · ${txt}</span></div>${btn}</div>`;
  }

  function pageCertificates() {
    const L = myNocs().sort((x, y) => (x.noc.validTill < y.noc.validTill ? -1 : 1));
    return pageHead('My NOCs', 'Digitally signed NOCs with QR verification. A NOC turns light red 8 months before expiry and full red at 6 months — the last date to apply for renewal.') +
      (L.length ? `<div class="grid g-2">${L.map((n) => { const e = expiryOf(n.noc); return card(`${esc(n.noc.no)} ${expChip(e)}`, `<div class="kv"><div><span>Blood centre</span><b>${esc(n.name)}</b></div><div><span>Issued</span><b>${fmt(n.issued)}</b></div><div><span>Valid till</span><b class="${e && e.st !== 'ok' ? 'exp-txt' : ''}">${fmt(n.noc.validTill)}</b></div>${n.licNo ? `<div><span>Licence no.</span><b>${esc(n.licNo)}</b></div>` : ''}</div>${expiryAlert(n)}<div class="flex mt"><a class="btn btn-primary btn-sm" href="#/noc/${n.key}">${icon('download', 'i-sm')} View / download</a><a class="btn btn-sm" href="#/verify/${encodeURIComponent(n.noc.no)}">${icon('qr', 'i-sm')} Verify</a></div>`, { cls: e ? 'exp-' + e.st : '' }); }).join('')}</div>` :
        card('No NOC issued yet', empty('Your NOC will appear here once it is e-signed by Director, PSBTC. Track your application on the dashboard.', 'badge')));
  }

  /* ================= Application detail ================= */
  function pageApp(key, tab) {
    const a = appBy(key);
    if (!a) return pageHead('Not found') + card('File not found', empty('No such application.'));
    if (!canSee(a)) return pageHead('Access restricted') + card('Not available for your role', empty(`${esc(a.fileNo)} belongs to ${D(a.district)}. Your role can only open files in its own scope.`, 'lock'));
    const tabs = [['overview', 'Overview'], ['criteria', 'Eligibility & criteria'], ['documents', 'Documents'], ['scrutiny', 'District scrutiny'], ['state', 'State review & approval'], ['movement', 'File movement'], ['chain', 'Blood Link']]
      .filter(([t]) => !(isApp(ROLE) && (t === 'state')));
    tab = tabs.some(([t]) => t === tab) ? tab : 'overview';
    const ev = events(a);
    const body = { overview: tabOverview, criteria: tabCriteria, documents: tabDocuments, scrutiny: tabScrutiny, state: tabState, movement: tabMovement, chain: tabChain }[tab](a, ev);
    const back = ROLE === 'hm' && a.status === 'HM_APPROVAL' ? '#/dashboard' : '#/applications';
    return `<div class="crumbs"><a href="${back}">${icon('arrow-left', 'i-sm')} Back</a></div>` +
      pageHead(`${esc(a.name)}`, `<span class="mono">${esc(a.fileNo)}</span> · ONDLS ${esc(a.ondls)} · ${D(a.district)} · ${CATEGORIES[a.cat] ? CATEGORIES[a.cat].label : a.cat} · <b>${a.type}</b>`,
        `${statusChip(a)}${a.status === 'NOC_ISSUED' ? `<a class="btn btn-sm btn-ok" href="#/noc/${a.key}">${icon('badge', 'i-sm')} View NOC</a>` : ''}<button class="btn btn-sm" data-act="print">${icon('printer', 'i-sm')} Print file</button>`) +
      (isApp(ROLE) ? nextBar(a) : guideBar(a)) + `<nav class="tabs" role="tablist">${tabs.map(([t, l]) => `<a role="tab" href="#/app/${a.key}/${t}" aria-selected="${t === tab}">${l}${t === 'movement' ? ` <span class="tag">${ev.length}</span>` : ''}</a>`).join('')}</nav>` + body;
  }

  function nextSteps(a) {
    const s = a.status, out = [], add = (role, what) => out.push({ role, what });
    if (s === 'SUBMITTED') add('dist_chair', 'Accept the file & assign members');
    if (s === 'DIST_SCRUTINY') {
      const st = distStepOf(a);
      if (st === 'nodal') add('dist_nodal', 'Verify documents, then approve / disapprove');
      if (st === 'di') add('dist_di', (a.inspection && a.inspection.done) ? 'Approve / disapprove' : 'Inspect the blood centre, then approve / disapprove');
      if (st === 'chair') add('dist_chair', 'Recommend / Not recommend & forward to PSBTC HQ' + (a.dates.defRaised ? '' : ' (or raise the one-time deficiency)'));
    }
    if (s === 'DEFICIENCY') add(appRoleOf(a) || 'bc', 'Reply to the deficiency memo');
    if (s === 'RETURNED') add(appRoleOf(a) || 'bc', `Re-upload the documents disapproved by ${ROLE_SHORT[a.ret.role]} and resubmit — the file then goes back to ${ROLE_SHORT[a.ret.role]}`);
    if (s === 'PSBTC_INTAKE') add('psbtc_cell', 'Examine & list in State Committee agenda');
    if (s === 'STATE_REVIEW') add(a.views.state_member ? 'state_chair' : 'state_member', a.views.state_member ? 'Record committee decision' : 'Review & record view (approve / disapprove)');
    if (s === 'STATE_DECIDED') add('state_chair', "Put up to Hon'ble Health Minister");
    if (s === 'HM_APPROVAL') add('hm', 'Approve / Disapprove / Return');
    if (s === 'NOC_ISSUANCE') add(a.dates.nocDraft ? 'state_chair' : 'psbtc_cell', a.dates.nocDraft ? 'E-sign & issue' : (isRejectPath(a) ? 'Draft rejection order' : 'Generate NOC draft'));
    if (s === 'NOC_ISSUED' && !a.dates.ack) add('drugs', 'Acknowledge receipt of NOC');
    const m = [];
    out.forEach((x) => { const e = m.find((y) => y.role === x.role); if (e) e.what += ' · ' + x.what; else m.push({ role: x.role, what: x.what }); });
    return m;
  }
  function nextBar(a) {
    const steps = nextSteps(a);
    if (!steps.length) return `<div class="nextbar done">${icon('check-circle')}<div><b>No pending step.</b> <span class="small">${a.status === 'NOC_ISSUED' ? 'NOC issued and received by Drugs Control.' : 'File closed.'}</span></div></div>`;
    return `<div class="nextbar">${icon('right')}<div class="grow"><b>Next step — who acts now</b><div class="nb-list">${steps.map((x) => `<span class="nb-item ${x.role === ROLE ? 'me' : ''}"><span><b>${esc(stepLabel(x.role, a))}</b>: ${esc(x.what)}</span>${x.role === ROLE ? '<span class="chip ok">You</span>' : `<button class="btn btn-sm" data-act="go-as" data-role="${x.role}" data-key="${a.key}">${icon('user', 'i-sm')} Log in as this office</button>`}</span>`).join('')}</div></div></div>`;
  }

  /* ---- Demo guide: where is the file now, and one click to log in as that office ---- */
  const canSeeAs = (r, a) => !!ROLES[r] && visibleApps(r).some((x) => x.key === a.key);
  function guideSteps(a) {
    const st = nextSteps(a);
    if (st.length) return st;
    if (a.status === 'NOC_ISSUED') return [{ role: appRoleOf(a) || 'bc', what: 'NOC issued — open "My NOCs" to view / download it', done: true }];
    if (a.status === 'REJECTED') return [{ role: appRoleOf(a) || 'bc', what: 'File closed — read the rejection order', done: true }];
    return [];
  }
  function personOf(r) { const x = ROLES[r]; if (!x) return ''; return x.name ? `${x.name} · ${x.designation}` : x.designation || ''; }
  function guideBar(a) {
    const st = guideSteps(a);
    if (!st.length) return '';
    const rows = st.map((x) => {
      const mine = x.role === ROLE, can = canSeeAs(x.role, a);
      const btn = mine ? `<span class="chip ok solid">${icon('check', 'i-sm')} That's you — act below</span>`
        : can ? `<button class="btn btn-primary btn-sm" data-act="go-as" data-role="${x.role}" data-key="${a.key}">${icon('user', 'i-sm')} Log in as ${esc(ROLES[x.role].label)} ${icon('right', 'i-sm')}</button>`
        : `<span class="chip">${x.role === 'bc' ? 'No demo login for this blood centre' : `No demo login for this office (${D(a.district)})`}</span>`;
      return `<div class="gb-row"><div class="grow"><div class="gb-now">${x.done ? 'Final step' : 'File is now with'}</div><b>${esc(stepLabel(x.role, a))}</b> <span class="muted small">${esc(personOf(x.role))}</span><div class="gb-what">${icon('right', 'i-sm')} ${esc(x.what)}</div></div>${btn}</div>`;
    }).join('');
    return `<section class="guidebar" aria-label="Demo guide"><span class="gb-tag">${icon('pin', 'i-sm')} Demo guide</span>${rows}</section>`;
  }
  function guideFiles() {
    const last = (a) => Object.values(a.dates || {}).filter((v) => typeof v === 'string').sort().pop() || '';
    return DB.apps.filter((a) => !(CLOSED.includes(a.status) && a.dates.ack) && a.status !== 'REJECTED')
      .map((a) => ({ a, st: guideSteps(a).filter((x) => canSeeAs(x.role, a)) }))
      .filter((x) => x.st.length)
      .sort((p, q) => (last(p.a) < last(q.a) ? 1 : -1));
  }
  function guideDropdown() {
    const list = guideFiles();
    const rows = list.map(({ a, st }) => `<div class="gd-item"><div class="grow"><b>${esc(a.name)}</b><div class="small muted"><span class="mono">${esc(a.fileNo)}</span> · ${a.type}</div>
      ${st.map((x) => `<div class="gd-step"><span>Now with <b>${esc(stepLabel(x.role, a))}</b> — ${esc(x.what)}</span>${x.role === ROLE ? `<a class="btn btn-sm" href="#/app/${a.key}" data-act="guide-close">Open (you)</a>` : `<button class="btn btn-primary btn-sm" data-act="go-as" data-role="${x.role}" data-key="${a.key}">Log in & open ${icon('right', 'i-sm')}</button>`}</div>`).join('')}</div></div>`).join('');
    return `<div class="dropdown guide-dd"><div class="card-h"><h3>Where is each file now?</h3><button class="icon-btn" data-act="guide" aria-label="Close">${icon('x')}</button></div>
      <p class="small muted" style="padding:0 14px">Demo helper — click a button to log in as the office that holds the file; the file opens straight away.</p>
      <div class="gd-list">${rows || empty('No file is waiting for anyone', 'check-circle')}</div></div>`;
  }

  function actionsFor(a) {
    const s = a.status, out = [];
    const B = (act, label, cls, ic, dis) => out.push({ act, label, cls, ic, dis });
    const inDist = isDistrict(ROLE) && a.district === R().district;
    if (isApp(ROLE)) {
      if (s === 'DEFICIENCY') out.push({ href: `#/respond/${a.key}`, label: 'Reply to deficiency', cls: 'btn-primary', ic: 'upload' });
      if (s === 'RETURNED') out.push({ href: `#/respond/${a.key}`, label: 'Re-upload disapproved documents', cls: 'btn-primary', ic: 'upload' });
      if (s === 'NOC_ISSUED') out.push({ href: `#/noc/${a.key}`, label: 'Download NOC', cls: 'btn-ok', ic: 'download' });
    }
    if (ROLE === 'dist_chair' && inDist) {
      if (s === 'SUBMITTED') B('accept', 'Accept file & assign members', 'btn-primary', 'check');
      if (s === 'DIST_SCRUTINY' && distStepOf(a) === 'chair') {
        B('deficiency', 'Raise one-time deficiency', 'btn-warn', 'alert', a.dates.defRaised ? `Deficiency already communicated on ${fmt(a.dates.defRaised)} — Annexure-II permits it only once.` : '');
        B('forward', 'Recommend / Not recommend', 'btn-primary', 'send', docGate(a));
      }
    }
    if (isReviewer(a) && docsLeft(a, ROLE)) B('verify-docs', `Verify documents (${docsLeft(a, ROLE)} left)`, '', 'clipboard');
    if (ROLE === 'dist_nodal' && inDist && s === 'DIST_SCRUTINY' && distStepOf(a) === 'nodal') {
      B('concur', 'Approve / Disapprove with reason', 'btn-primary', 'check', docGate(a));
    }
    if (ROLE === 'dist_di' && inDist && s === 'DIST_SCRUTINY' && distStepOf(a) === 'di') {
      const insp = a.inspection && a.inspection.done;
      if (!insp) B('schedule', a.inspection && a.inspection.scheduled ? 'Reschedule inspection' : 'Schedule inspection', '', 'calendar');
      if (!insp) B('inspect', 'Record inspection report', '', 'camera');
      if (!insp && a.inspection && (a.inspection.history || []).length) out.splice(out.length - 1, 1, { act: 'inspect', label: 'Record re-inspection report', cls: 'btn-primary', ic: 'camera' });
      const nc = nonCompliant(a);
      B('concur', nc.length ? `Disapprove — ${nc.length} item(s) non-compliant` : 'Approve / Disapprove with reason', nc.length ? 'btn-danger' : 'btn-primary', nc.length ? 'x-circle' : 'check', !insp ? 'Record the inspection report first.' : docGate(a));
    }
    if (ROLE === 'psbtc_cell') {
      if (s === 'PSBTC_INTAKE') B('list-agenda', 'Examine & list in agenda', 'btn-primary', 'users', docGate(a));
      if (s === 'NOC_ISSUANCE' && !a.dates.nocDraft) B('draft-noc', isRejectPath(a) ? 'Draft rejection order' : 'Generate NOC draft', 'btn-primary', 'file-check');
    }
    if (ROLE === 'state_member' && s === 'STATE_REVIEW' && !a.views.state_member) B('member-view', 'Approve / Disapprove (my view)', 'btn-primary', 'message', docGate(a));
    if (ROLE === 'state_chair') {
      if (s === 'STATE_REVIEW') B('decide', 'Record committee decision', 'btn-primary', 'gavel', a.views.state_member ? docGate(a) : 'Waiting for the member’s view (approve / disapprove).');
      if (s === 'STATE_DECIDED') B('put-up', "Put up to Hon'ble HM", 'btn-primary', 'send');
      if (s === 'NOC_ISSUANCE' && a.dates.nocDraft) B('esign', isRejectPath(a) ? 'E-sign & issue rejection order' : 'E-sign & issue NOC', 'btn-ok', 'pen');
    }
    if (ROLE === 'hm' && s === 'HM_APPROVAL') { B('hm-approve', 'Approve', 'btn-ok', 'check', docGate(a)); if (!isRejectPath(a)) B('hm-disapprove', 'Disapprove — return to blood centre', 'btn-danger', 'x-circle', docGate(a)); B('hm-return', 'Return for clarification', 'btn-warn', 'undo'); }
    if (ROLE === 'drugs' && s === 'NOC_ISSUED' && !a.dates.ack) B('ack', 'Acknowledge receipt', 'btn-blue', 'check');
    if (OFFICIAL(ROLE) && s === 'NOC_ISSUED' && ROLE !== 'drugs') out.push({ href: `#/noc/${a.key}`, label: 'View NOC certificate', cls: '', ic: 'badge' });
    return out;
  }
  function actionPanel(a) {
    const acts = actionsFor(a);
    const h = holderOf(a);
    const body = acts.length ? `<div class="stack" style="gap:8px">${acts.map((x) => x.href ? `<a class="btn ${x.cls} btn-block" href="${x.href}">${icon(x.ic)} ${x.label}</a>` :
      `<button class="btn ${x.cls} btn-block" data-act="${x.act}" data-key="${a.key}" ${x.dis ? 'aria-disabled="true" data-reason="' + esc(x.dis) + '"' : ''}>${icon(x.ic)} ${x.label}</button>${x.dis ? `<div class="xs muted" style="margin-top:-4px">${icon('info', 'i-sm')} ${esc(x.dis)}</div>` : ''}`).join('')}</div>`
      : (nextOfficeBox(a) ? `<p class="small muted" style="margin-top:0">Nothing for you to do here now.</p>${nextOfficeBox(a)}` : `<p class="small muted">${h.closed ? 'This file is closed.' : `No action for your role at this stage. The file is with <b>${esc(h.name)}</b>.`}</p>`);
    return card('Your actions', body + `<div class="xs muted mt">${icon('message', 'i-sm')} Approving needs no reason; disapproving needs a reason. Every action is written to the audit trail and Blood Link.</div>`);
  }


  /* ===== Approval trail: every office the file goes to, its decision and reason (visible to the applicant) ===== */
  const POS = { SUBMITTED: 0, DIST_SCRUTINY: 1, DEFICIENCY: 1, PSBTC_INTAKE: 2, STATE_REVIEW: 3, STATE_DECIDED: 4, HM_APPROVAL: 5, NOC_ISSUANCE: 6, NOC_ISSUED: 7, REJECTED: 7 };
  const STATE_DEC_TXT = { Grant: 'Approved — recommend grant', 'Conditional approval': 'Approved with conditions', Rejection: 'Disapproved — recommend rejection' };
  function approvalTrail(a, opts = {}) {
    const d = a.dates, s = a.status, p = POS[s === 'RETURNED' && a.ret ? a.ret.from.status : s], dn = D(a.district), h = holderOf(a);
    const retBy = (r) => s === 'RETURNED' && a.ret && a.ret.role === r;
    const RET = `<span class="chip bad">${icon('x-circle')}Disapproved</span><div class="xs muted" style="margin-top:4px">Sent back to blood centre</div>`;
    const retWhy = () => `${a.ret.reason} · Re-upload: ${a.ret.items.map((x) => x.code).join(', ')}`;
    const held = h.since ? days(h.since, TODAY) : 0;
    const NOW = (t) => `<span class="chip info">${icon('clock')}${t || 'With them now'} · ${held} d</span>`;
    const WAIT = '<span class="chip">Not reached yet</span>';
    const C = (cls, ic, t) => `<span class="chip ${cls}">${ic ? icon(ic) : ''}${esc(t)}</span>`;
    const decChip = (t) => C(/Disapprov|Not rec|reject/i.test(t) ? 'bad' : /condition|observation/i.test(t) ? 'warn' : 'ok', /Disapprov|Not rec|reject/i.test(t) ? 'x-circle' : 'check', t);
    const rows = [];
    const row = (office, officer, task, status, reason, date, cur) => rows.push({ office, officer, task, status, reason, date, cur });

    row('Blood Centre (applicant)', a.name, 'Applies with documents & undertaking', C('ok', 'check', 'Submitted'), `${docsFor(a).filter((x) => !x.na).length} documents + undertaking · ONDLS ${a.ondls}`, d.submitted);
    row(`District Level Scrutiny Committee, ${dn}`, `${CIVIL_SURGEONS[a.district]} — Civil Surgeon (Chairperson)`, 'Accepts file, assigns members, schedules inspection',
      p === 0 ? NOW() : C('ok', 'check', 'Accepted'), p === 0 ? 'Acceptance pending' : (a.notes.accepted || 'File accepted; members assigned for verification and inspection.'), d.accepted, p === 0);
    [['dist_nodal', 'Nodal Officer (DACO/BTS)', 'Verifies documents, collection, VBD, MSW/Counsellor'], ['dist_di', 'District Drugs Inspector', 'Physical inspection & Drugs & Cosmetics compliance']].forEach(([r, des, task]) => {
      const m = memberDecOf(a, r);
      const step = distStepOf(a), mine = step === (r === 'dist_nodal' ? 'nodal' : 'di');
      const skipped = !m && s === 'DIST_SCRUTINY' && step === 'chair';
      const st = retBy(r) ? RET : m ? decChip(m.decision) : s === 'DEFICIENCY' ? C('warn', 'alert', 'On hold — deficiency') : mine ? NOW('Reviewing') : skipped ? C('', '', 'Not needed — sent to Chair') : p > 1 ? C('ok', 'check', 'Approved') : WAIT;
      row(`District Committee — member`, `${ROLES[r].name} — ${des}`, task, st, retBy(r) ? retWhy() : m ? m.remark : skipped ? 'Previous officer disapproved; file went to the Chairperson.' : p > 1 ? 'Concurred with verification and inspection.' : '', a.concur[r], mine);
    });
    if (a.deficiency && d.defRaised) {
      row(`District Level Scrutiny Committee, ${dn}`, 'One-time deficiency memo (Annexure-II)', 'Can be raised only once', d.defReplied ? C('ok', 'check', 'Replied ' + fmt(d.defReplied)) : C('warn', 'alert', 'Waiting for applicant'),
        a.deficiency.items.map((x) => `${x.code}: ${x.text}`).join(' · '), d.defRaised, s === 'DEFICIENCY');
    }
    const bothDone = distStepOf(a) === 'chair';
    row(`District Level Scrutiny Committee, ${dn}`, `${CIVIL_SURGEONS[a.district]} — Civil Surgeon (Chairperson)`, 'Recommends to PSBTC HQ (Recommended / with conditions / Not recommended)',
      retBy('dist_chair') ? RET : a.distRec ? decChip(a.distRec.decision) : s === 'DIST_SCRUTINY' && bothDone ? NOW('Chair deciding') : WAIT, retBy('dist_chair') ? retWhy() : a.distRec ? a.distRec.remark : '', d.distFwd, s === 'DIST_SCRUTINY' && bothDone && !a.distRec);
    row('PSBTC HQ — NOC Cell', `${ROLES.psbtc_cell.name} — ${ROLES.psbtc_cell.designation}`, 'Examines the file, lists it in the State Committee agenda',
      p === 2 ? NOW() : p > 2 ? C('ok', 'check', 'Examined & listed') : WAIT, p > 2 ? (a.notes.listed || 'Technical & administrative examination done; listed in agenda.') : '', d.listed, p === 2);
    const m = meetingBy(a.meeting);
    const stReason = a.stateRec ? ([a.stateRec.remark, a.stateRec.conditions ? 'Conditions: ' + a.stateRec.conditions : ''].filter(Boolean).join(' ') || (a.stateRec.decision === 'Rejection' ? 'Annexure-I criteria not met.' : 'Examined from technical and administrative perspectives; as per NBTC norms.')) :
      s === 'STATE_REVIEW' ? [m ? `Listed for meeting of ${fmt(m.date)}.` : '', a.deferrals.length ? `Deferred ${a.deferrals.length}×: ${a.deferrals[a.deferrals.length - 1].remark}` : '', a.returned ? `Returned by Hon'ble HM: ${a.returned.remark}` : ''].filter(Boolean).join(' ') : '';
    row('State Level NOC Review Committee (PSBTC HQ)', `${ROLES.state_chair.name} (Chairperson) + ${STATE_MEMBERS.length} expert members`, 'Technical & administrative review: grant / conditional / rejection',
      retBy('state_member') || retBy('state_chair') ? RET : a.stateRec ? decChip(STATE_DEC_TXT[a.stateRec.decision] || a.stateRec.decision) : s === 'STATE_REVIEW' ? NOW(a.views.state_member ? 'With Chairperson' : 'With member') : WAIT, retBy('state_member') || retBy('state_chair') ? `${ROLE_SHORT[a.ret.role]}: ${retWhy()}` : stReason, d.stateDecided, s === 'STATE_REVIEW');
    row("Hon'ble Health Minister, Punjab", 'Approving Authority (put up by Director, PSBTC)', 'Approves or disapproves the recommendation',
      retBy('hm') ? RET : a.hmRec ? decChip(a.hmRec.decision) : s === 'HM_APPROVAL' ? NOW() : s === 'STATE_DECIDED' ? C('info', 'send', 'Being put up') : WAIT, retBy('hm') ? retWhy() : a.hmRec ? (a.hmRec.remark || a.hmRec.decision + '.') : a.returned && !a.hmRec ? `Earlier returned for clarification on ${fmt(a.returned.date)}: ${a.returned.remark}` : '', d.hmDecided, s === 'HM_APPROVAL');
    const rej = isRejectPath(a) || s === 'REJECTED';
    row('Director, PSBTC', `${ROLES.state_chair.name} — e-signs within 1 month of HM approval`, rej ? 'Issues reasoned rejection order' : 'Issues the NOC with QR code',
      d.issued ? C(rej ? 'bad' : 'ok', rej ? 'x-circle' : 'badge', rej ? 'Rejection order issued' : 'NOC issued') : s === 'NOC_ISSUANCE' ? NOW(d.nocDraft ? 'E-sign pending' : 'Drafting') : WAIT,
      d.issued && a.noc ? `${a.noc.no}${rej ? '' : ' · valid till ' + fmt(a.noc.validTill)}` : s === 'NOC_ISSUANCE' ? `Issue by ${fmt(addDays(d.hmDecided, 30))}` : '', d.issued, s === 'NOC_ISSUANCE');
    row('Drugs Control Administration / DCGI–CDSCO', `${ROLES.drugs.name} — State Licensing Authority`, 'Receives the NOC to process the licence (Form 27-C)',
      d.ack ? C('ok', 'check', 'Received') : d.issued ? C('info', 'send', 'Forwarded — receipt awaited') : WAIT, d.issued ? (rej ? 'Informed that NOC is refused.' : 'NOC forwarded and ONDLS updated.') : '', d.ack || d.issued);

    const body = rows.map((r, i) => `<tr class="${r.cur ? 'cur' : ''}"><td class="tr-n"><span>${i + 1}</span></td><td class="tr-o"><b>${esc(r.office)}</b><small>${esc(r.officer)}</small><small class="muted">${esc(r.task)}</small></td><td class="tr-s">${r.status}${r.date ? `<div class="xs muted" style="margin-top:4px">${fmt(r.date)}</div>` : ''}</td><td class="tr-r small">${r.reason ? esc(r.reason) : '<span class="muted">—</span>'}</td></tr>`).join('');
    return returnsBox(a) + `<div class="table-wrap"><table class="t trail"><thead><tr><th></th><th>Office / officer</th><th>Decision</th><th>Reason / remarks</th></tr></thead><tbody>${body}</tbody></table></div>` +
      (opts.note === false ? '' : `<div class="xs muted" style="padding:10px 16px">${icon('info', 'i-sm')} Each office approves (reason optional) or disapproves (reason required). A disapproval comes back to you to re-upload; the file then returns to the same office.</div>`);
  }

  /* Every disapproval, its reason, and the resubmission that sent the file back to the same officer */
  function returnsBox(a) {
    const L = a.returns || [];
    if (!L.length) return '';
    return `<div class="returns"><div class="lbl small">Disapprovals & resubmissions</div>${L.map((r) => `<div class="rule">${icon(r.resubAt ? 'refresh' : 'x-circle', 'i-sm')}<span><b>${esc(ROLE_SHORT[r.role])}</b> disapproved on ${fmt(r.at)}: “${esc(r.reason)}” · documents: ${r.items.map(esc).join(', ')}<br>${r.resubAt ? `<span class="chip ok">${icon('check')}Resubmitted ${fmt(r.resubAt)}</span> <span class="small muted">→ sent back to ${esc(ROLE_SHORT[r.role])}, who checks it again; the file then continues up the chain.</span>` : `<span class="chip bad">${icon('clock')}Waiting for the blood centre to re-upload</span>`}</span></div>`).join('')}</div>`;
  }

  /* Officers see the documents put before them, not the applicant's approval-status summary */
  function docsForApproval(a) {
    const L = docsFor(a).filter((d) => !d.na);
    const cnt = { verified: 0, pending: 0, resubmitted: 0, deficient: 0 };
    L.forEach((d) => { const st = docStatus(a, d, docsFor(a).indexOf(d)); cnt[st] = (cnt[st] || 0) + 1; });
    const all = docsFor(a);
    const by = DOC_ROLES.map((r) => { const done = L.filter((d) => docCheck(a, d, all.indexOf(d), r)); const bad = done.filter((d) => docCheck(a, d, all.indexOf(d), r).st !== 'verified').length; return { r, n: done.length, bad, at: done.length ? done.map((d) => docCheck(a, d, all.indexOf(d), r).at).sort().pop() : null }; }).filter((x) => x.n);
    const left = isReviewer(a) ? docsLeft(a, ROLE) : null;
    return card(`Documents for approval <span class="sub">${L.length} documents + undertaking</span>`,
      `${returnsBox(a)}${left != null ? `<div class="alert ${left ? 'warn' : ''}" style="margin-bottom:10px">${icon(left ? 'clock' : 'check-circle')}<div><b>Your check: ${L.length - left} of ${L.length} documents</b><span class="small">${left ? 'Verify each document before you approve or disapprove.' : 'All documents checked by you.'}</span></div></div>` : ''}
      ${!DOC_ROLES.includes(ROLE) && OFFICIAL(ROLE) ? `<p class="small muted" style="margin-top:0">${icon('info', 'i-sm')} Documents are verified by the District Committee members (Nodal Officer and Drugs Inspector) as per Annexure-II. You review the verified file and decide — no separate verification needed.</p>` : ''}
      ${by.length ? `<div class="lbl small" style="margin-bottom:6px">Verified by</div>${by.map((x) => `<div class="rule">${icon(x.bad ? 'alert' : 'check-circle', 'i-sm')}<span><b>${ROLE_SHORT[x.r]}</b> — ${x.n} of ${L.length} checked${x.bad ? `, <span class="exp-txt">${x.bad} Not OK</span>` : ''} · ${fmt(x.at)}</span></div>`).join('')}` : '<p class="small muted">Not yet verified by the District Committee members.</p>'}
      <div class="flex mt">${left ? `<button class="btn btn-sm btn-primary" data-act="verify-docs" data-key="${a.key}">${icon('clipboard', 'i-sm')} Verify documents (${left} left)</button>` : ''}<a class="btn btn-sm" href="#/app/${a.key}/documents">${icon('file', 'i-sm')} Open all documents</a></div>`);
  }

  function timeText(a) {
    const s = stageSla(a), o = overall(a);
    if (CLOSED.includes(a.status)) return `<div class="small mt">Disposed in ${o.used} days.</div>`;
    return `<div class="time-text">${s ? `<div><span class="muted small">${esc(s.name)}</span> <b class="num">${s.used}${s.limit ? ' of ' + s.limit : ''} days</b> ${slaPill(s.limit ? slaState(s.used, s.limit) : 'none')}</div>` : ''}<div><span class="muted small">Overall (NBTC 90 days)</span> <b class="num">${o.used} of 90 days</b> ${slaPill(slaState(o.used, 90))}</div></div>`;
  }
  function tabOverview(a) {
    const d = a.dates;
    const kv = [['Category', CATEGORIES[a.cat] ? CATEGORIES[a.cat].label : a.cat], ['Application type', a.type], ['District', D(a.district)], ['Facilities', (a.fac || []).join(', ')], ['Address', a.address], ['ONDLS (Form 27-C)', a.ondls], ['Submitted', fmt(d.submitted)], a.type === 'Renewal' ? ['Licence no. / expiry', `${a.licNo} · ${fmt(a.licExpiry)}`] : ['Beds / projected units', `${a.beds || '—'} beds · ${num(a.units)} units/yr`]];
    const def = a.deficiency && a.dates.defRaised ? card(`One-time deficiency <span class="sub">${fmt(a.dates.defRaised)}${a.dates.defReplied ? ' · replied ' + fmt(a.dates.defReplied) : ''}</span>`, a.deficiency.items.map((x) => `<div class="rule">${icon(a.dates.defReplied ? 'check' : 'alert', 'i-sm')}<span><b>${esc(x.code)}</b> — ${esc(x.text)}</span></div>`).join('') + (isApp(ROLE) && a.status === 'DEFICIENCY' ? `<a class="btn btn-primary btn-sm mt" href="#/respond/${a.key}">Reply now</a>` : '')) : '';
    return `<div class="grid g-main"><div class="stack">
      ${isApp(ROLE) ? card('Progress', stepper(a)) : ''}
      ${isApp(ROLE) ? `<div class="grid g-2">${card('File holder', holderCard(a))}${card('Timeline', clockRing(a) + (stageSla(a) ? `<hr class="sep"><div class="lbl small">${stageSla(a).name}</div>${slaBar(stageSla(a).used, stageSla(a).limit, '')}` : ''))}</div>` : card('File holder', holderCard(a) + timeText(a))}
      ${def}
      ${isApp(ROLE) ? card(`Approval status <span class="sub">every office the file goes to</span>`, approvalTrail(a), { tight: true }) : docsForApproval(a)}
      ${card('Application summary', `<div class="kv">${kv.map(([k, v]) => `<div><span>${k}</span><b>${esc(v)}</b></div>`).join('')}</div>`)}
    </div><div class="stack">${actionPanel(a)}
      ${card('Eligibility snapshot', eligibility(a).slice(0, 5).map((r) => `<div class="rule">${icon(r.pass ? 'check-circle' : 'x-circle', 'i-sm')}<span>${esc(r.label)}: <b>${esc(r.value)}</b> <span class="muted">(${esc(r.norm)})</span></span></div>`).join('') + `<a class="small" href="#/app/${a.key}/criteria">All criteria →</a>`)}
      ${a.inspection ? card('Inspection', `<div class="small">${a.inspection.done ? `Completed ${fmt(a.inspection.done)} · ${a.inspection.photos || 0} geo-tagged photos` : `Scheduled ${fmt(a.inspection.scheduled)}`}</div>`) : ''}
    </div></div>`;
  }

  function tabCriteria(a) {
    const el = eligibility(a);
    const docs = docsFor(a);
    const A = `<div class="check-list">${el.map((r) => `<div class="ck">${icon(r.pass ? 'check-circle' : 'x-circle', 'i ' + (r.pass ? 'ok-i' : 'bad-i'))}<div>${esc(r.label)}<small>Norm: ${esc(r.norm)}${r.ref ? ' · Annex-I ' + r.ref : ''}</small></div><b class="num">${esc(r.value)}</b></div>`).join('')}</div>`;
    const Bl = `<div class="table-wrap"><table class="t"><thead><tr><th>#</th><th>Criterion</th><th>Requirement</th><th>Evidence status</th></tr></thead><tbody>${docs.filter((d) => /^[BSL]/.test(d.code)).map((d) => `<tr><td class="mono">${d.code}</td><td><b>${esc(d.title)}</b></td><td class="small muted">${esc(d.desc)}</td><td>${DOC_CHIP[docStatus(a, d, docs.indexOf(d))]}</td></tr>`).join('')}</tbody></table></div>`;
    let C = '';
    if (a.type === 'Renewal' && a.perf) {
      const p = a.perf;
      C = card('C. Performance indicators — last 5 years', `<div class="table-wrap"><table class="t"><thead><tr><th>Indicator</th><th>Norm</th>${p.years.map((y) => `<th class="right">${y}</th>`).join('')}</tr></thead><tbody>${PERF_INDICATORS.filter((ind) => !(ind.k === 'comp' || ind.k === 'bcsu') || (a.fac || []).includes('BCSU')).map((ind) => `<tr><td>${ind.label}</td><td class="small muted nowrap">${ind.norm}</td>${p[ind.k].map((v) => `<td class="right num ${ind.test(v, a.cat) ? 'pass' : 'fail'}">${ind.test(v, a.cat) ? '' : icon('alert', 'i-sm') + ' '}${ind.fmt(v)}</td>`).join('')}</tr>`).join('')}<tr><td>Complaints / medico-legal status</td><td class="small muted">No pending complaint</td><td colspan="5" class="pass">${esc(p.complaints)}</td></tr><tr><td>Audit of processing charges</td><td class="small muted">As per NBTC norms</td><td colspan="5" class="pass">${esc(p.audit)}</td></tr></tbody></table></div><p class="xs muted" style="padding:8px 14px">Figures auto-fetched from e-RaktKosh (prototype). Red values fall outside the norm. *National benchmark is configurable in Criteria Master.</p>`, { tight: true });
    }
    return `<div class="grid g-2">${card(`A. Minimum eligibility (mandatory thresholds) <span class="sub">${CATEGORIES[a.cat] ? CATEGORIES[a.cat].annex : ''}</span>`, A)}${card('Policy checks', `<div class="rule">${icon(a.cat === 'SA_NGO' && a.type === 'New' ? 'x-circle' : 'check-circle', 'i-sm')}<span>New stand-alone blood centres: no NOC (Para 3(ii))</span></div><div class="rule">${icon('check-circle', 'i-sm')}<span>Government blood centres: NOC not required (Para 3(iii))</span></div><div class="rule">${icon('check-circle', 'i-sm')}<span>Processed through two-tier mechanism (Para 3(iv))</span></div><div class="rule">${icon('check-circle', 'i-sm')}<span>Undertaking on letterhead submitted (Annexure-I Note)</span></div>`)}</div>
      <div class="mt"></div>${card(`B. ${a.cat === 'SA_NGO' ? 'Criteria for renewal (stand-alone)' : 'Criteria 1–24'}${CATEGORIES[a.cat] && CATEGORIES[a.cat].legal ? ' + legal status' : ''}`, Bl, { tight: true })}<div class="mt"></div>${C}`;
  }

  function tabDocuments(a) {
    const docs = docsFor(a);
    const member = isReviewer(a);
    const mine = member ? docsLeft(a, ROLE) : 0, tot = docs.filter((d) => !d.na).length;
    const counts = { verified: 0, pending: 0, deficient: 0, resubmitted: 0 };
    docs.forEach((d, i) => { const s = docStatus(a, d, i); if (counts[s] != null) counts[s]++; });
    return `<div class="flex flex-wrap" style="margin-bottom:12px">${isApp(ROLE) ? `<span class="chip ok">${counts.verified} verified</span><span class="chip">${counts.pending} pending</span>` : ''}<span class="chip warn">${counts.deficient} deficient</span><span class="chip info">${counts.resubmitted} resubmitted</span>${member ? `<span class="chip ${mine ? 'warn' : 'ok'}">${icon(mine ? 'clock' : 'check')}Your check: ${tot - mine} of ${tot} done</span>` : ''}<span class="xs muted">Every file is SHA-256 hashed at upload; the hash is recorded on Blood Link. Old versions are kept.</span></div>` +
      card('Document checklist', docs.map((d, i) => {
        const st = docStatus(a, d, i), m = docMeta(a, d);
        const checks = st === 'na' ? '' : DOC_ROLES.map((r) => [r, docCheck(a, d, i, r)]).filter(([, c]) => c).map(([r, c]) => `<span class="ck ${c.st === 'verified' ? 'ok' : 'bad'}">${icon(c.st === 'verified' ? 'check' : 'x', 'i-sm')}${c.st === 'verified' ? 'Verified' : 'Not OK'} by ${ROLE_SHORT[r]} · ${fmt(c.at)}</span>`).join('');
        return `<div class="doc-row"><span class="code">${d.code}</span><div><b>${esc(d.title)}</b><small>${esc(d.desc)}${st !== 'na' ? ` · ${esc(m.file)} · ${m.size} · v${m.v} · ${fmt(m.at)}` : ''}</small>${checks ? `<div class="checks">${checks}</div>` : ''}</div><div>${isApp(ROLE) || st === 'na' ? DOC_CHIP[st] : (() => { const own = DOC_ROLES.includes(ROLE) ? docCheck(a, d, i, ROLE) : null; return own ? `<span class="chip ${own.st === 'verified' ? 'ok' : 'bad'}">${icon(own.st === 'verified' ? 'check' : 'x')}You: ${own.st === 'verified' ? 'Verified' : 'Not OK'}</span>` : member ? `<span class="chip warn">${icon('clock')}Your check pending</span>` : ['resubmitted', 'deficient'].includes(st) ? DOC_CHIP[st] : ''; })()}</div><div class="acts">${st !== 'na' ? `<button class="btn btn-sm btn-ghost" data-act="doc-view" data-key="${a.key}" data-code="${d.code}" aria-label="View ${esc(d.title)}">${icon('eye', 'i-sm')} View</button>` : ''}${member && st !== 'na' && !docCheck(a, d, i, ROLE) ? `<button class="btn btn-sm" data-act="doc-verify" data-key="${a.key}" data-code="${d.code}">${icon('check', 'i-sm')} Verify</button><button class="btn btn-sm btn-danger" data-act="doc-verify" data-st="deficient" data-key="${a.key}" data-code="${d.code}">${icon('x', 'i-sm')} Not OK</button>` : ''}</div></div>`;
      }).join(''), { tight: true });
  }

  function tabScrutiny(a) {
    const docs = docsFor(a);
    const ver = docs.filter((d, i) => docStatus(a, d, i) === 'verified').length, tot = docs.filter((d) => !d.na).length;
    const ins = a.inspection || {};
    const c = CATEGORIES[a.cat] || {};
    const perfOK = a.type === 'Renewal' && a.perf ? PERF_INDICATORS.every((ind) => (!(ind.k === 'comp' || ind.k === 'bcsu') || (a.fac || []).includes('BCSU')) ? a.perf[ind.k].every((v) => ind.test(v, a.cat)) : true) : null;
    const mswObs = (ins.obs || []).find((o) => /MSW|Counsellor/.test(o[0]));
    const checks = [
      ['Completeness & eligibility as per NBTC norms', eligOK(a) ? 'ok' : 'bad', eligOK(a) ? 'All mandatory thresholds met' : 'Thresholds not met — see Eligibility'],
      ['Verification of documents & undertakings', ver === tot ? 'ok' : 'pending', `${ver}/${tot} verified`],
      ['Annual blood collection & VBD performance', a.type === 'New' ? 'ok' : perfOK ? 'ok' : 'warn', a.type === 'New' ? `Projected ${num(a.units)} units/yr` : perfOK ? '5-year indicators within norms' : 'One or more indicators below norm'],
      ['Availability of MSW / Counsellor', mswObs ? (mswObs[1] === 'Compliant' ? 'ok' : 'warn') : ins.done ? 'ok' : 'pending', c.msw ? 'Mandatory for this category' : mswObs ? mswObs[2] : 'Checked at inspection'],
      ['Complaints, suspensions, non-compliance to NBTC norms', 'ok', 'None on record (PSBTC / Drugs Control)'],
      ...(a.type === 'New' ? [['Geographic need & avoidance of clustering', a.geo && /flag/i.test(a.geo.clustering) ? 'warn' : 'ok', a.geo ? a.geo.clustering : '—']] : [])
    ];
    const ic = { ok: 'check-circle', bad: 'x-circle', warn: 'alert', pending: 'clock' };
    const chk = `<div class="check-list">${checks.map(([t, s, n]) => `<div class="ck">${icon(ic[s], 'i ' + (s === 'ok' ? 'ok-i' : s === 'bad' ? 'bad-i' : 'na-i'))}<div>${esc(t)}<small>${esc(n)}</small></div><span class="chip ${s === 'ok' ? 'ok' : s === 'bad' ? 'bad' : s === 'warn' ? 'warn' : ''}">${s === 'ok' ? 'Verified' : s === 'bad' ? 'Failed' : s === 'warn' ? 'Observation' : 'Pending'}</span></div>`).join('')}</div>`;
    const insp = ins.done ? `<div class="kv"><div><span>Inspected on</span><b>${fmt(ins.done)}</b></div><div><span>Whole blood area</span><b>${ins.areaWB || '—'} sqm</b></div>${ins.areaBCSU ? `<div><span>BCSU area</span><b>${ins.areaBCSU} sqm</b></div>` : ''}${ins.areaAph ? `<div><span>Apheresis area</span><b>${ins.areaAph} sqm</b></div>` : ''}<div><span>Location</span><b>${esc(ins.geo || '—')}</b></div></div>
      ${(ins.obs || []).length ? `<div class="table-wrap mt"><table class="t"><thead><tr><th>Item (D&C Rules / Annexure-I)</th><th>Result</th><th>Observation</th></tr></thead><tbody>${ins.obs.map((o) => `<tr><td>${esc(o[0])}</td><td>${o[1] === 'Compliant' ? '<span class="chip ok">Compliant</span>' : '<span class="chip warn">Non-compliant</span>'}</td><td class="small">${esc(o[2])}</td></tr>`).join('')}</tbody></table></div>` : ''}
      <div class="flex flex-wrap mt">${Array.from({ length: Math.min(ins.photos || 0, 6) }).map((_, i) => `<div style="width:96px;height:72px;border-radius:8px;background:linear-gradient(135deg,#DCE6F2,#EEF3F9);display:grid;place-items:center;color:var(--primary);position:relative" title="Geo-tagged photo ${i + 1}">${icon('camera')}<span class="xs" style="position:absolute;bottom:2px;left:4px;color:var(--muted-fg)">${fmtShort(ins.done)} ${pad(10 + i)}:${pad(12 + i * 7)}</span></div>`).join('')}</div>`
      : ins.scheduled ? `<div class="alert">${icon('calendar')}<div><b>Inspection scheduled on ${fmt(ins.scheduled)}</b><span class="small">Applicant and members notified. Report to be filed on tablet with geo-tagged photos and member signatures.</span></div></div>` : empty('Inspection not yet scheduled.', 'calendar');
    const members = [['dist_nodal', a.district === 'LDH' ? ROLES.dist_nodal.name : `Nodal Officer (DACO/BTS), ${D(a.district)}`, 'Nodal Officer (DACO/BTS)'], ['dist_di', a.district === 'LDH' ? ROLES.dist_di.name : `District Drugs Inspector, ${D(a.district)}`, 'District Drugs Inspector']];
    const conc = members.map(([id, n, r]) => `<div class="rule">${icon(a.concur[id] ? 'check-circle' : 'clock', 'i-sm')}<span><b>${esc(n)}</b> — ${r}: ${a.concur[id] ? 'concurred ' + fmt(a.concur[id]) : 'pending'}</span></div>`).join('');
    const geo = a.geo ? card('Geographic need & clustering', `<div class="kv"><div><span>Population coverage</span><b>${esc(a.geo.population)}</b></div><div><span>Assessment</span><b>${esc(a.geo.clustering)}</b></div></div><div class="table-wrap mt"><table class="t"><thead><tr><th>Nearby blood centre</th><th class="right">Distance</th></tr></thead><tbody>${a.geo.nearby.map((n) => `<tr><td>${esc(n[0])}</td><td class="right num">${n[1]} km</td></tr>`).join('')}</tbody></table></div>`) : '';
    return `<div class="grid g-main"><div class="stack">${card('Tier-I scrutiny checklist (Annexure-II)', chk)}${card('Physical inspection report', insp)}${geo}</div>
      <div class="stack">${actionPanel(a)}${card('Committee', `<div class="rule">${icon('gavel', 'i-sm')}<span><b>${esc(CIVIL_SURGEONS[a.district])}</b> — Civil Surgeon, Chairperson</span></div>${conc}`)}${a.distRec ? card('District recommendation', `${recChip(a.distRec.decision)}<p class="small mt">${esc(a.distRec.remark || '')}</p><div class="xs muted">Forwarded ${fmt(a.dates.distFwd)}</div>`) : ''}</div></div>`;
  }

  function tabState(a) {
    const m = meetingBy(a.meeting);
    const views = STATE_MEMBERS.map((x) => { const v = a.views[x.id]; return `<tr><td><b>${esc(x.name)}</b><div class="xs muted">${esc(x.rep)}</div></td><td>${v ? recChip(v.view) : x.id === 'state_member' ? (a.status === 'STATE_REVIEW' ? '<span class="chip info">With this member now</span>' : '<span class="chip">Awaited</span>') : '<span class="chip" title="This member has no demo login; their view is taken at the meeting">At meeting (no demo login)</span>'}</td><td class="small">${esc(v ? v.remark : '')}</td></tr>`; }).join('');
    return `<div class="grid g-main"><div class="stack">
      ${card('State Level NOC Review Committee (Tier-II)', `<div class="kv"><div><span>Received at HQ</span><b>${fmt(a.dates.distFwd)}</b></div><div><span>Listed in agenda</span><b>${fmt(a.dates.listed)}</b></div><div><span>Meeting</span><b>${m ? m.id + ' · ' + fmt(m.date) : a.dates.stateDecided ? fmt(a.dates.stateDecided) : '—'}</b></div><div><span>Committee recommendation</span><b>${recChip(a.stateRec && a.stateRec.decision)}</b></div></div>${a.stateRec && a.stateRec.conditions ? `<div class="alert warn mt">${icon('alert')}<div><b>Conditions</b><span class="small">${esc(a.stateRec.conditions)}</span></div></div>` : ''}${a.deferrals.length ? `<h4 class="mt">Deferrals</h4>${a.deferrals.map((x) => `<div class="rule">${icon('history', 'i-sm')}<span>${x.meeting} (${fmt(x.date)}): ${esc(x.remark)}</span></div>`).join('')}` : ''}${a.returned ? `<div class="alert warn mt">${icon('undo')}<div><b>Returned by Hon'ble HM on ${fmt(a.returned.date)}</b><span class="small">${esc(a.returned.remark)}</span></div></div>` : ''}`)}
      ${card('Member views', `<div class="table-wrap"><table class="t"><thead><tr><th>Member</th><th>View</th><th>Remark</th></tr></thead><tbody>${views}</tbody></table></div>`, { tight: true })}
      ${card("Approval & issuance", `<div class="kv"><div><span>Put up to HM</span><b>${fmt(a.dates.putUp)}</b></div><div><span>HM decision</span><b>${a.hmRec ? a.hmRec.decision + ' ' + fmt(a.dates.hmDecided) : 'Pending'}</b></div><div><span>${isRejectPath(a) || a.status === 'REJECTED' ? 'Rejection order' : 'NOC'}</span><b>${a.noc ? esc(a.noc.no) + ' · ' + fmt(a.dates.issued) : a.dates.nocDraft ? 'Draft ready — e-sign pending' : '—'}</b></div><div><span>Issuance deadline</span><b>${a.dates.hmDecided ? fmt(addDays(a.dates.hmDecided, 30)) : '—'}</b></div></div>`)}
    </div><div class="stack">${actionPanel(a)}</div></div>`;
  }

  function tabMovement(a, ev) {
    const showRemark = (e) => OFFICIAL(ROLE) || !e.internal;
    const d = a.dates;
    const stg = [
      ['District scrutiny (Tier-I)', d.submitted, d.distFwd, 30, pausedDays(a)],
      ['PSBTC HQ & State Committee (Tier-II)', d.distFwd, d.putUp, 60, 0],
      ["Hon'ble HM approval", d.putUp, d.hmDecided, null, 0],
      ['NOC issuance', d.hmDecided, d.issued, 30, 0]
    ].map(([n, s, e, lim, p]) => {
      if (!s) return `<tr><td>${n}</td><td colspan="3" class="muted small">Not started</td></tr>`;
      const used = days(s, e || TODAY) - p;
      return `<tr><td>${n}</td><td class="num nowrap">${used} d${e ? '' : ' (running)'}</td><td class="num nowrap">${lim ? lim + ' d' : '—'}</td><td>${slaPill(slaState(used, lim))}</td></tr>`;
    }).join('');
    const tl = ev.map((e, i) => {
      const prev = ev[i - 1];
      const held = prev ? days(prev.date, e.date) : 0;
      const ic = e.tone === 'ok' ? 'check' : e.tone === 'warn' ? 'alert' : e.tone === 'bad' ? 'x' : e.tone === 'sys' ? 'link' : 'arrow';
      return `<div class="tl-i ${e.tone}"><span class="tl-dot">${icon(ic)}</span><div class="tl-h"><b>${esc(e.action)}</b><span class="tl-meta">${fmt(e.date)} · ${e.at.slice(11, 16)}${prev ? ` · ${held} d after previous step` : ''}</span></div>
        <div class="tl-meta">${esc(e.who.name)} <span class="muted">(${esc(e.who.role)})</span> ${icon('right', 'i-sm')} ${esc(e.to)}</div>
        ${showRemark(e) && e.remark ? `<div class="tl-remark">${esc(e.remark)}</div>` : !showRemark(e) ? '<div class="tl-remark muted">Internal noting — visible to officials only</div>' : ''}
        <div class="tl-tx">${icon('link')}Blood Link tx ${shortHash(e.tx)}</div></div>`;
    }).join('');
    return `<div class="grid g-main"><div>${card('Movement timeline', `<div class="tl">${tl}</div>`, { sub: 'every hop, with holder, remark and time' })}</div>
      <div class="stack">${card('Current holder', holderCard(a))}${card('Time per stage vs SLA', `<div class="table-wrap"><table class="t"><thead><tr><th>Stage</th><th>Actual</th><th>SLA</th><th></th></tr></thead><tbody>${stg}</tbody></table></div><p class="xs muted" style="padding:8px 14px">Time with the applicant (deficiency) is shown separately and not counted against officers: ${pausedDays(a)} d.</p>`, { tight: true })}</div></div>`;
  }

  function tabChain(a, ev) {
    const docs = docsFor(a).filter((d) => !d.na).slice(0, 8);
    const base = 184200 + (cyrb53(a.key, 2) % 4000);
    return `<div class="alert">${icon('shield')}<div><b>Blood Link — permissioned blockchain trust layer</b><span class="small">Documents stay off-chain in encrypted storage. Only SHA-256 hashes, IDs, decisions and signature references go on-chain (no personal data, DPDP Act 2023). Validator nodes: Health Dept, Drugs Control, NIC/SDC.</span></div></div>
      <div class="grid g-2">${card('On-chain events', `<div class="chain">${ev.map((e, i) => `<div class="block"><span class="bk">${icon('box', 'i-sm')}</span><div><b class="small">${esc(e.action)}</b><div class="mono xs">${shortHash(e.tx)} · block #${base + i * 37}</div></div><span class="xs muted">${fmtShort(e.date)}</span></div>`).join('')}</div>`, { tight: true })}
      <div class="stack">${card('Document hashes', `<div class="chain">${docs.map((d) => { const m = docMeta(a, d); return `<div class="block"><span class="bk">${icon('hash', 'i-sm')}</span><div><b class="small">${d.code} · v${m.v}</b><div class="mono xs">${shortHash(m.hash)}</div></div><span class="chip ok">${icon('check')}Match</span></div>`; }).join('')}</div>`, { tight: true, actions: `<button class="btn btn-sm" data-act="rehash" data-key="${a.key}">${icon('refresh', 'i-sm')} Re-hash & verify</button>` })}
      ${a.noc && a.status === 'NOC_ISSUED' ? card('NOC record', `<div class="kv"><div><span>NOC</span><b>${esc(a.noc.no)}</b></div><div><span>Status</span><b>Valid</b></div></div><div class="hashbox mt">${hex64('noc:' + a.noc.no)}</div><div class="flex mt">${qrSvg(a.noc.no, '#/verify/' + encodeURIComponent(a.noc.no))}<span class="small muted">Scan or click the QR to open the public verification page.</span></div>`) : ''}</div></div>`;
  }

  /* ================= Deficiency reply (applicant) ================= */
  const RESP = {};
  function pageRespond(key) {
    const a = appBy(key);
    const ret = a && a.status === 'RETURNED' && a.ret;
    if (!a || !canSee(a) || (a.status !== 'DEFICIENCY' && !ret)) return pageHead('Nothing to reply') + card('No open deficiency', empty('This application has no open deficiency or disapproval.', 'check-circle'));
    RESP[key] = RESP[key] || {};
    const docs = docsFor(a);
    const items = ret ? ret.items : a.deficiency.items;
    const who = ret ? ROLE_SHORT[ret.role] : '';
    return `<div class="crumbs"><a href="#/app/${key}">${icon('arrow-left', 'i-sm')} ${esc(a.fileNo)}</a></div>` +
      (ret ? pageHead('Re-upload disapproved documents', `Disapproved by ${esc(who)} · ${fmt(ret.at)} · ${items.length} document(s)`) +
        `<div class="alert bad">${icon('x-circle')}<div><b>Reason given by ${esc(who)}</b><span style="display:block;font-size:16px;margin:2px 0 6px">“${esc(ret.reason)}”</span><span class="small" style="display:block">Upload a corrected version of each document below. When you submit, the file goes straight back to the ${esc(who)}, who checks it again; then it continues up the chain.</span></div></div>`
      : pageHead('Reply to one-time deficiency', `${esc(a.deficiency.by)} · raised ${fmt(a.dates.defRaised)} · ${a.deficiency.items.length} items`) +
      `<div class="alert warn">${icon('alert')}<div><b>Deficiencies are communicated only once (Annexure-II, Tier-I para 3)</b><span class="small">Reply to every point. Upload revised documents; earlier versions stay on record with their hashes. The officer clock resumes when you submit.</span></div></div>`) +
      `<div class="stack">${items.map((x, i) => {
        const d = docs.find((dd) => dd.code === x.code) || (/^INS-\d+$/.test(x.code) && a.inspection && a.inspection.obs[+x.code.slice(4)] ? { title: 'Proof of compliance — ' + a.inspection.obs[+x.code.slice(4)][0] } : { title: x.code });
        const up = RESP[key][x.code];
        return card(`${i + 1}. ${esc(d.title)} <span class="sub">${esc(x.code)}</span>`, `<p>${esc(x.text)}</p><div class="field"><label for="r-${x.code}">Your reply</label><textarea id="r-${x.code}" class="input" data-resp="${x.code}">${esc((RESP[key]['t_' + x.code]) || '')}</textarea></div><div class="flex">${up ? `<span class="chip ok">${icon('check')}${esc(up)} uploaded · v2</span>` : `<button class="btn btn-sm" data-act="resp-upload" data-key="${key}" data-code="${x.code}">${icon('upload', 'i-sm')} Upload revised document</button>`}</div>`);
      }).join('')}
      <div class="flex between"><a class="btn" href="#/app/${key}">Cancel</a><button class="btn btn-primary btn-lg" data-act="resp-submit" data-key="${key}">${icon('send')} ${ret ? `Resubmit to ${esc(who)}` : 'Submit reply to District Committee'}</button></div></div>`;
  }

  /* ================= New application wizard ================= */
  function wizInit() {
    UI.wiz = { step: 1, cat: 'PVT_HOSP', type: 'Renewal', name: 'Sunrise Multispeciality Hospital Blood Centre', district: 'LDH', address: 'Ferozepur Road, Ludhiana – 141001', ondls: 'ONDLS/PB/27C/2026/12244', licNo: 'PB/LDH/BC/2017/031', licExpiry: '2027-09-30', fac: { 'Whole Blood': true, BCSU: true, Apheresis: false }, beds: 120, units: 3480, vbd: 92.4, comp: 86.1, orgYears: 6, family: 'no', moa: 'yes', audited: 'yes', uploads: {}, und: false, decl: false };
    if (ROLE && R().centre) Object.assign(UI.wiz, JSON.parse(JSON.stringify(R().centre)), { district: R().district });
  }
  function wizApp() {
    const w = UI.wiz;
    return { key: 'wiz', cat: w.cat, type: w.type, fac: Object.keys(w.fac).filter((k) => w.fac[k]), beds: +w.beds, units: +w.units, vbd: +w.vbd, comp: +w.comp, licExpiry: w.licExpiry, dates: { submitted: TODAY }, org: { years: +w.orgYears, family: w.family === 'yes', moa: w.moa === 'yes', audited: w.audited === 'yes' }, docState: {}, deficiency: null, status: 'SUBMITTED' };
  }
  function wizGate() {
    const w = UI.wiz;
    if (w.cat === 'GOVT') return { ok: false, cls: 'info', t: 'Government blood centres do not require a NOC', s: 'Government blood centres (existing and new) do not require a NOC for grant or renewal of licence (letter No. 141, Para 3(iii)). Apply directly to the Licensing Authority on ONDLS.' };
    if (w.cat === 'SA_PVT') return { ok: false, cls: 'bad', t: 'Not covered under Annexure-I', s: 'NOC criteria exist only for existing stand-alone centres run by charitable / voluntary NGOs. No NOC is issued for new stand-alone private / charitable centres (Para 3(ii)). Contact PSBTC HQ.' };
    if (w.cat === 'SA_NGO' && w.type === 'New') return { ok: false, cls: 'bad', t: 'New stand-alone blood centres are not permitted', s: 'No NOC shall be issued for establishment of new stand-alone private/charitable blood centres in the State (letter No. 141, Para 3(ii)). Only renewal of existing stand-alone NGO centres can be applied for.' };
    return { ok: true };
  }
  function wizSteps() { return ['Category', 'Blood centre details', 'Eligibility', 'Documents', ...(UI.wiz.type === 'Renewal' ? ['Performance (5 yrs)'] : []), 'Undertaking & submit']; }
  function wizEligHtml() {
    const rows = eligibility(wizApp());
    const bad = rows.filter((r) => !r.pass);
    return `<div class="check-list">${rows.map((r) => `<div class="ck">${icon(r.pass ? 'check-circle' : 'x-circle', 'i ' + (r.pass ? 'ok-i' : 'bad-i'))}<div>${esc(r.label)}<small>Norm ${esc(r.norm)}</small></div><b>${esc(r.value)}</b></div>`).join('')}</div>${bad.length ? `<div class="alert bad mt">${icon('alert')}<div><b>${bad.length} mandatory threshold(s) not met</b><span class="small">You may still submit, but the District Committee will mark the application ineligible under Annexure-I.</span></div></div>` : `<div class="alert ok mt">${icon('check-circle')}<div><b>All mandatory thresholds met</b></div></div>`}`;
  }
  function pageNew() {
    if (!UI.wiz) wizInit();
    const w = UI.wiz, steps = wizSteps(), name = steps[w.step - 1];
    const gate = wizGate();
    let body = '';
    const inp = (k, label, type = 'text', hint = '', extra = '') => `<div class="field"><label for="w-${k}">${label}</label><input id="w-${k}" class="input" type="${type}" data-wiz="${k}" value="${esc(w[k])}" ${extra}>${hint ? `<span class="hint">${hint}</span>` : ''}</div>`;
    if (name === 'Category') {
      const cats = [['PVT_HOSP', 'Private hospital-based', 'Annexure-I Part 1'], ['CHAR_HOSP', 'Charitable hospital-based', 'Annexure-I Part 2'], ['SA_NGO', 'Stand-alone — charitable / voluntary NGO', 'Annexure-I Part 3 · renewal only'], ['SA_PVT', 'Stand-alone — private', 'Not covered'], ['GOVT', 'Government blood centre', 'NOC not required']];
      body = `<h3>Blood centre category</h3><p class="small muted">The checklist, thresholds and documents adapt to the category (Know-your-approvals).</p><div class="radio-cards">${cats.map(([v, l, s]) => `<label class="radio-card"><input type="radio" name="w-cat" data-wiz="cat" value="${v}" ${w.cat === v ? 'checked' : ''}><b>${l}</b><small>${s}</small></label>`).join('')}</div>
        <h3 class="mt">Application type</h3><div class="radio-cards" style="margin-top:8px">${[['New', 'Grant — new blood centre', 'Includes geographic need & clustering assessment'], ['Renewal', 'Renewal of licence', 'Apply ≥ 6 months before expiry; 5-year indicators']].map(([v, l, s]) => `<label class="radio-card"><input type="radio" name="w-type" data-wiz="type" value="${v}" ${w.type === v ? 'checked' : ''}><b>${l}</b><small>${s}</small></label>`).join('')}</div>
        ${gate.ok ? '' : `<div class="alert ${gate.cls} mt">${icon(gate.cls === 'info' ? 'info' : 'lock')}<div><b>${gate.t}</b><span class="small">${gate.s}</span></div></div>`}`;
    } else if (name === 'Blood centre details') {
      body = `<p class="small muted">Prefilled from your One-time Common Application Form (CAF). Edit if anything has changed.</p><div class="row">${inp('name', 'Blood centre name')}<div class="field"><label for="w-district">District</label><select id="w-district" class="input" data-wiz="district">${Object.entries(DISTRICTS).map(([k, v]) => `<option value="${k}" ${w.district === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div></div>
        ${inp('address', 'Premises address')}<div class="row">${inp('ondls', 'ONDLS Form 27-C application no.', 'text', 'From statedrugs.gov.in — links this NOC to your licence application')}${w.type === 'Renewal' ? inp('licNo', 'Current licence no.') + inp('licExpiry', 'Licence expiry date', 'date') : ''}</div>
        <div class="lbl">Facilities</div><div class="flex flex-wrap">${Object.keys(w.fac).map((f) => `<label class="check"><input type="checkbox" data-wiz-fac="${f}" ${w.fac[f] ? 'checked' : ''}> ${f}${f === 'BCSU' ? ' (component separation)' : ''}</label>`).join('')}</div>
        ${w.type === 'Renewal' && w.licExpiry && days(TODAY, w.licExpiry) < 182 ? `<div class="alert warn mt">${icon('clock')}<div><b>Late application</b><span class="small">Renewal NOC must be applied for at least 6 months before licence expiry (Annexure-I C.3). This will be flagged to the committee.</span></div></div>` : ''}`;
    } else if (name === 'Eligibility') {
      const c = CATEGORIES[w.cat];
      body = `<p class="small muted">Mandatory thresholds from Annexure-I. Results update as you type.</p><div class="row">${c.minBeds ? inp('beds', 'Functional beds', 'number') : ''}${inp('units', w.type === 'New' ? 'Projected annual requirement (units)' : 'Annual collection/consumption (units)', 'number')}${w.type === 'Renewal' ? inp('vbd', 'Voluntary blood donation (%)', 'number', '', 'step="0.1"') + (w.fac.BCSU ? inp('comp', 'Component separation (%)', 'number', '', 'step="0.1"') : '') : ''}${c.legal ? inp('orgYears', 'Organisation age (years)', 'number') : ''}</div>
        ${c.legal ? `<div class="row">${[['family', 'Family-controlled trust/society?'], ['moa', 'MoA includes healthcare / BTS?'], ['audited', 'Audited statements for last 2 years?']].map(([k, l]) => `<div class="field"><label for="w-${k}">${l}</label><select id="w-${k}" class="input" data-wiz="${k}"><option value="yes" ${w[k] === 'yes' ? 'selected' : ''}>Yes</option><option value="no" ${w[k] === 'no' ? 'selected' : ''}>No</option></select></div>`).join('')}</div>` : ''}
        <div id="elig-live">${wizEligHtml()}</div>`;
    } else if (name === 'Documents') {
      const docs = docsFor(wizApp()).filter((d) => !d.na);
      const n = docs.filter((d) => w.uploads[d.code]).length;
      body = `<div class="flex between flex-wrap" style="margin-bottom:10px"><p class="small muted" style="margin:0">${docs.length} documents required for ${CATEGORIES[w.cat].short} · ${w.type}. PDF up to 10 MB each. Each file is hashed (SHA-256) at upload.</p><button class="btn btn-sm" data-act="wiz-upload-all">${icon('upload', 'i-sm')} Upload all (demo)</button></div>
        <div class="sla" style="margin-bottom:12px"><div class="lbl"><span class="num">${n}/${docs.length} uploaded</span><span>${Math.round((n / docs.length) * 100)}%</span></div><div class="bar"><i style="width:${(n / docs.length) * 100}%"></i></div></div>
        <div class="card">${docs.map((d) => `<div class="doc-row"><span class="code">${d.code}</span><div><b>${esc(d.title)}</b><small>${esc(d.desc)}</small></div><div>${w.uploads[d.code] ? `<span class="chip ok">${icon('check')}${esc(w.uploads[d.code])}</span>` : '<span class="chip">Not uploaded</span>'}</div><div class="acts">${w.uploads[d.code] ? '' : `<button class="btn btn-sm" data-act="wiz-upload" data-code="${d.code}">${icon('upload', 'i-sm')} Upload</button>`}</div></div>`).join('')}</div>`;
    } else if (name === 'Performance (5 yrs)') {
      const p = { years: [2021, 2022, 2023, 2024, 2025] };
      body = `<div class="alert">${icon('refresh')}<div><b>Auto-fetched from e-RaktKosh</b><span class="small">Annual figures for the last 5 years (Annexure-I C.2). Correct any value with supporting evidence.</span></div></div>
        <div class="table-wrap card"><table class="t"><thead><tr><th>Indicator</th><th>Norm</th>${p.years.map((y) => `<th class="right">${y}</th>`).join('')}</tr></thead><tbody>${PERF_INDICATORS.map((ind) => { const vals = ind.k === 'collection' ? [w.units - 620, w.units - 470, w.units - 290, w.units - 160, +w.units] : ind.k === 'vbd' ? [+w.vbd - 1.6, +w.vbd - 0.9, +w.vbd - 0.4, +w.vbd - 0.5, +w.vbd].map((v) => +v.toFixed(1)) : ind.k === 'comp' ? [+w.comp - 4, +w.comp - 2, +w.comp - 1, +w.comp, +w.comp].map((v) => +v.toFixed(1)) : SEED_APPS[0].perf[ind.k]; return `<tr><td>${ind.label}</td><td class="small muted nowrap">${ind.norm}</td>${vals.map((v) => `<td class="right num ${ind.test(v, w.cat) ? 'pass' : 'fail'}">${ind.fmt(v)}</td>`).join('')}</tr>`; }).join('')}</tbody></table></div>`;
    } else {
      body = `<h3>Undertaking (on letterhead)</h3><div class="card" style="padding:14px;margin:8px 0 12px;background:#FAFBFD"><p class="small">We, ${esc(w.name)}, undertake to abide by the conditions laid down in Annexure-I to PSBTC letter No. 141 dated 30.03.2026, to comply continuously with the Drugs & Cosmetics Act, 1940, the Rules, 1945 and NBTC/DGHS/PSBTC directions, to charge processing fees only as per NBTC norms, to report on e-RaktKosh daily, and to submit documentary evidence for each criterion.</p></div>
        <label class="check"><input type="checkbox" data-wiz-chk="und" ${w.und ? 'checked' : ''}> I upload the signed undertaking on letterhead and accept the conditions above.</label>
        <label class="check"><input type="checkbox" data-wiz-chk="decl" ${w.decl ? 'checked' : ''}> I declare that the information and documents are true. False information may lead to rejection and action under law.</label>
        <div class="kv mt"><div><span>Category</span><b>${CATEGORIES[w.cat].label}</b></div><div><span>Type</span><b>${w.type}</b></div><div><span>District committee</span><b>${D(w.district)}</b></div><div><span>Documents uploaded</span><b>${Object.keys(w.uploads).length}/${docsFor(wizApp()).filter((d) => !d.na).length}</b></div></div>
        <div class="alert mt">${icon('info')}<div><b>What happens next</b><span class="small">Your file goes to the District Level Scrutiny Committee, ${D(w.district)} (30 days) → PSBTC HQ & State Level NOC Review Committee → Hon'ble Health Minister → NOC issued and forwarded to DCGI/CDSCO. Target: 3 months.</span></div></div>`;
    }
    const last = w.step === steps.length;
    const nextDis = (name === 'Category' && !gate.ok) || (last && !(w.und && w.decl)) || (name === 'Documents' && Object.keys(w.uploads).length < docsFor(wizApp()).filter((d) => !d.na).length);
    return pageHead('Apply for NOC', 'Grant / renewal of blood centre licence — PSBTC NOC (Annexure-I)', `<button class="btn btn-ghost btn-sm" data-act="wiz-reset">${icon('refresh', 'i-sm')} Start over</button>`) +
      `<div class="wiz-steps" aria-label="Steps">${steps.map((s, i) => `<div class="${i + 1 === w.step ? 'on' : i + 1 < w.step ? 'dn' : ''}"><span class="n">${i + 1 < w.step ? icon('check', 'i-sm') : i + 1}</span><span>${s}</span></div>`).join('')}</div>` +
      `<section class="card"><div class="card-b">${body}</div><div class="wiz-foot"><button class="btn" data-act="wiz-back" ${w.step === 1 ? 'disabled' : ''}>${icon('left')} Back</button><div class="flex">${nextDis && name === 'Documents' ? '<span class="xs muted">Upload all documents to continue</span>' : ''}<button class="btn btn-primary" data-act="${last ? 'wiz-submit' : 'wiz-next'}" ${nextDis ? 'disabled' : ''}>${last ? icon('send') + ' e-Sign & submit' : 'Continue ' + icon('right')}</button></div></div></section>`;
  }

  /* ================= Meetings ================= */
  function pageMeetings() {
    const list = DB.meetings.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
    return pageHead('State Level NOC Review Committee — meetings', 'Meets once every month on a fixed day (last Monday). Chair: Special Secretary H&FW-cum-Director, PSBTC.') +
      card('Meetings', `<div class="table-wrap"><table class="t"><thead><tr><th>Meeting</th><th>Date</th><th>Status</th><th>Items</th><th>Outcome</th><th></th></tr></thead><tbody>${list.map((m) => {
        const it = meetingItems(m);
        const dec = it.filter((a) => a.dates.stateDecided === m.date);
        const df = it.filter((a) => a.deferrals.some((x) => x.meeting === m.id));
        return `<tr class="click" data-href="#/meeting/${m.id}"><td class="file">${m.id}</td><td class="small">${fmt(m.date)} (${weekday(m.date)})</td><td>${m.status === 'Held' ? '<span class="chip ok">Held</span>' : '<span class="chip info">Scheduled</span>'}</td><td class="num">${it.length}</td><td class="small">${m.status === 'Held' ? `${dec.filter((a) => a.stateRec && a.stateRec.decision !== 'Rejection').length} recommended · ${dec.filter((a) => a.stateRec && a.stateRec.decision === 'Rejection').length} rejected · ${df.length} deferred` : 'Agenda open'}</td><td><a class="btn btn-sm" href="#/meeting/${m.id}">Open</a></td></tr>`;
      }).join('')}</tbody></table></div>`, { tight: true });
  }
  function pageMeeting(id) {
    const m = meetingBy(id);
    if (!m) return pageHead('Meeting not found');
    const it = meetingItems(m);
    const up = m.status === 'Scheduled';
    const rows = it.map((a, i) => {
      const nv = STATE_MEMBERS.filter((x) => a.views[x.id]).length;
      const decided = up ? a.status === 'STATE_DECIDED' : a.dates.stateDecided === m.date;
      const deferredHere = a.deferrals.some((x) => x.meeting === m.id);
      let act = `<a class="btn btn-sm btn-ghost" href="#/app/${a.key}/state">Open</a>`;
      if (up && ROLE === 'state_chair' && a.status === 'STATE_REVIEW') act += a.views.state_member ? ` <button class="btn btn-sm btn-primary" data-act="decide" data-key="${a.key}">Decide</button>` : ` <span class="chip" title="The file reaches the Chairperson after the member records a view">Awaiting member view</span>`;
      if (up && ROLE === 'state_member' && a.status === 'STATE_REVIEW' && !a.views.state_member) act += ` <button class="btn btn-sm btn-primary" data-act="member-view" data-key="${a.key}">My view</button>`;
      return `<tr><td class="num">${i + 1}</td><td><span class="file">${esc(a.fileNo)}</span></td><td class="name"><b>${esc(a.name)}</b><small>${D(a.district)} · ${catShort(a.cat)} · ${a.type}</small></td><td>${recChip(a.distRec && a.distRec.decision)}</td><td class="num">${nv}/${STATE_MEMBERS.length}</td><td>${deferredHere && !decided ? recChip('Deferred') : decided ? recChip(a.stateRec.decision) : '<span class="chip">Pending</span>'}</td><td class="nowrap">${act}</td></tr>`;
    }).join('');
    const decidedCount = it.filter((a) => a.status === 'STATE_DECIDED').length;
    return `<div class="crumbs"><a href="#/meetings">${icon('arrow-left', 'i-sm')} Meetings</a></div>` +
      pageHead(`Meeting ${m.id} — ${fmt(m.date)}`, `State Level NOC Review Committee · PSBTC HQ, Chandigarh · ${m.status}`,
        (ROLE === 'psbtc_cell' && up ? `<button class="btn" data-act="circulate" data-id="${m.id}">${icon('send')} Circulate agenda to members</button>` : '') +
        (ROLE === 'state_chair' && up ? `<button class="btn btn-primary" data-act="put-up-all" data-id="${m.id}" ${decidedCount ? '' : 'disabled'}>${icon('send')} Approve minutes & put up ${decidedCount} to Hon'ble HM</button>` : '')) +
      `<div class="stack"><div class="stack">${card('Agenda', it.length ? `<div class="table-wrap"><table class="t"><thead><tr><th>#</th><th>File</th><th>Blood centre</th><th>District rec.</th><th>Views</th><th>Decision</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>` : empty('No items on this agenda.'), { tight: true })}
        ${!up ? card('Minutes', `<p class="small">Minutes approved by the Chairperson and anchored on Blood Link.</p><div class="hashbox">${hex64('minutes:' + m.id)}</div>`) : ''}</div>
        <div class="grid g-2">${card('Composition', `<div class="rule">${icon('gavel', 'i-sm')}<span><b>${esc(ROLES.state_chair.name)}</b><br><span class="xs muted">Special Secretary H&FW-cum-Director, PSBTC — Chairperson</span></span></div>${STATE_MEMBERS.map((x) => `<div class="rule">${icon('user', 'i-sm')}<span>${esc(x.name)}<br><span class="xs muted">${esc(x.rep)}</span></span></div>`).join('')}<div class="rule">${icon('inbox', 'i-sm')}<span>${esc(ROLES.psbtc_cell.name)}<br><span class="xs muted">Member Secretary (NOC Cell)</span></span></div>`)}
        ${card('Mandate', `<p class="small">Examines district-scrutinised applications from technical and administrative perspectives and recommends grant / rejection / conditional approval strictly as per NBTC norms. State-level review: up to 2 months.</p>`)}</div></div>`;
  }

  /* ================= Issuance ================= */
  function pageIssuance() {
    const L = DB.apps.filter((a) => a.status === 'NOC_ISSUANCE');
    const draft = L.filter((a) => !a.dates.nocDraft), sign = L.filter((a) => a.dates.nocDraft);
    const recent = DB.apps.filter((a) => a.status === 'NOC_ISSUED').sort((a, b) => (a.dates.issued < b.dates.issued ? 1 : -1)).slice(0, 6);
    return pageHead(ROLE === 'state_chair' ? 'For e-Sign' : 'NOC Issuance', "Final NOC to be issued within 1 month of approval by Hon'ble Health Minister") +
      `<div class="stack">${card('Approved — NOC draft to be generated (NOC Cell)', appTable(draft, { empty: 'Nothing pending.' }), { tight: true })}${card('Draft ready — e-sign by Director, PSBTC', appTable(sign, { empty: 'Nothing pending.' }), { tight: true })}
      ${card('Recently issued', `<div class="table-wrap"><table class="t"><thead><tr><th>NOC no.</th><th>Blood centre</th><th>Issued</th><th>Valid till</th><th></th></tr></thead><tbody>${recent.map((a) => `<tr><td class="file">${esc(a.noc.no)}</td><td class="name"><b>${esc(a.name)}</b><small>${D(a.district)}</small></td><td class="small">${fmt(a.dates.issued)}</td><td class="small">${fmt(a.noc.validTill)}</td><td><a class="btn btn-sm" href="#/noc/${a.key}">View</a></td></tr>`).join('')}</tbody></table></div>`, { tight: true })}</div>`;
  }

  /* ================= Renewal watch ================= */
  function expiringTable() {
    const L = allNocs().map((n) => ({ n, e: expiryOf(n.noc) })).filter((x) => x.e && x.e.st !== 'ok').sort((x, y) => x.e.left - y.e.left);
    if (!L.length) return empty('No NOC is within 8 months of expiry.', 'check-circle');
    return `<div class="table-wrap"><table class="t"><thead><tr><th>NOC no.</th><th>Blood centre</th><th>Valid till</th><th>Status</th><th>Renewal</th><th></th></tr></thead><tbody>${L.map(({ n, e }) => { const ren = renewalFor(n); return `<tr class="exp-tr-${e.st}"><td class="file">${esc(n.noc.no)}</td><td class="name"><b>${esc(n.name)}</b><small>${D(n.district)} · ${catShort(n.cat)}${n.licNo ? ' · ' + esc(n.licNo) : ''}</small></td><td class="small nowrap">${fmt(n.noc.validTill)}</td><td>${expChip(e)}</td><td class="small">${ren ? `<a href="#/app/${ren.key}">${esc(ren.fileNo)}</a><div class="xs muted">${esc(statusLabel(ren))}</div>` : `<span class="muted">Not applied</span><div class="xs muted">Apply by ${fmt(e.red)}</div>`}</td><td class="nowrap"><a class="btn btn-sm" href="#/noc/${n.key}">View</a> ${ren ? '' : `<button class="btn btn-sm" data-act="remind" data-name="${esc(n.name)}">${icon('bell', 'i-sm')} Remind</button>`}</td></tr>`; }).join('')}</tbody></table></div><p class="xs muted" style="padding:8px 14px">Light red: 8 to 6 months left. Full red: 6 months or less — the renewal deadline under Annexure-I C.3.</p>`;
  }
  function pageRenewals() {
    const rows = RENEWAL_WATCH.map((w) => {
      const left = days(TODAY, w.expiry), late = left < 182;
      return `<tr><td class="name"><b>${esc(w.name)}</b><small>${esc(w.lic)}</small></td><td class="small">${D(w.district)}</td><td class="small">${catShort(w.cat)}</td><td class="small">${fmt(w.expiry)}</td><td class="num">${left} d</td><td>${late ? '<span class="chip bad">' + icon('alert') + '6-month window crossed</span>' : '<span class="chip warn">' + icon('clock') + 'Apply by ' + fmt(addDays(w.expiry, -182)) + '</span>'}</td><td><button class="btn btn-sm" data-act="remind" data-name="${esc(w.name)}">${icon('bell', 'i-sm')} Send reminder</button></td></tr>`;
    }).join('');
    return pageHead('Renewal watch', 'NOCs and licences expiring soon. Renewal must be applied ≥ 6 months before expiry (Annexure-I C.3).') +
      card('NOCs expiring — light red at 8 months, full red at 6 months', expiringTable(), { tight: true }) + '<div class="mt"></div>' +
      card('Licences expiring — no NOC renewal filed', `<div class="table-wrap"><table class="t"><thead><tr><th>Blood centre</th><th>District</th><th>Category</th><th>Licence expiry</th><th>Days left</th><th>Status</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`, { tight: true });
  }

  /* ================= MIS ================= */
  function pageMIS() {
    const M = misData(DB.apps);
    const pct = M.closed.length ? Math.round((M.within / M.closed.length) * 100) : 0;
    const issued = DB.apps.filter((a) => a.status === 'NOC_ISSUED').length, rej = DB.apps.filter((a) => a.status === 'REJECTED').length;
    const officers = {};
    M.pending.forEach((a) => { const h = holderOf(a); const k = h.name; officers[k] = officers[k] || { name: h.name, des: h.des, n: 0, oldest: 0, over: 0 }; officers[k].n++; officers[k].oldest = Math.max(officers[k].oldest, days(h.since, TODAY)); if (isOverdue(a)) officers[k].over++; });
    const cats = Object.entries(CATEGORIES).map(([k, c]) => { const l = DB.apps.filter((a) => a.cat === k); return [c.short, l.filter((a) => a.type === 'New').length, l.filter((a) => a.type === 'Renewal').length, l.filter((a) => a.status === 'NOC_ISSUED').length, l.filter((a) => a.status === 'REJECTED').length, l.filter((a) => !CLOSED.includes(a.status)).length]; });
    const expiring = DB.apps.filter((a) => a.status === 'NOC_ISSUED' && a.licExpiry && days(TODAY, a.licExpiry) < 200);
    return pageHead(ROLE === 'oversight' ? 'State MIS Dashboard' : ROLE === 'hm' ? 'State summary' : 'MIS & Reports', 'Blood centre NOC applications — Punjab, April–December 2026', `<button class="btn" data-act="export-csv">${icon('download')} Export Excel (CSV)</button><button class="btn" data-act="print">${icon('printer')} PDF</button>`) +
      `<div class="kpis">${kpi('Applications received', DB.apps.length, 'Apr–Dec 2026', 'file')}${kpi('NOCs issued', issued, `${Math.round((issued / DB.apps.length) * 100)}% of received`, 'badge', 'okk')}${kpi('Rejected', rej, '', 'x-circle')}${kpi('Pending', M.pending.length, '', 'layers')}${kpi('Disposed within 90 days', pct + '%', `${M.within}/${M.closed.length} · avg ${M.avg} days`, 'clock', pct >= 80 ? 'okk' : 'warn')}${kpi('Overdue now', M.pending.filter(isOverdue).length, 'Escalated', 'alert', 'alert')}</div>` +
      `<div class="grid g-2">${card('Received vs disposed — by month', lineChart(M.months, [{ name: 'Received', color: '#257de0', values: M.rec, offset: -6 }, { name: 'Disposed', color: '#f47230', values: M.disp, offset: 8 }], { aria: 'Applications received and disposed per month' }))}${card('Pending by stage', barsH(M.stages, { aria: 'Pending by stage', cols: ['Stage', 'Pending'] }))}
      ${card('District-wise pendency', barsH(M.dist, { aria: 'Pending by district', cols: ['District', 'Pending'], labelW: 140 }))}${card('Officer-wise pendency', `<div class="table-wrap"><table class="t"><thead><tr><th>Holder</th><th class="right">Files</th><th class="right">Oldest (d)</th><th class="right">Overdue</th></tr></thead><tbody>${Object.values(officers).sort((a, b) => b.oldest - a.oldest).map((o) => `<tr><td><b class="small">${esc(o.name)}</b><div class="xs muted">${esc(o.des)}</div></td><td class="right num">${o.n}</td><td class="right num">${o.oldest}</td><td class="right num ${o.over ? 'fail' : ''}">${o.over}</td></tr>`).join('')}</tbody></table></div>`, { tight: true })}
      </div><div class="mt"></div>${card('Delayed applications', appTable(M.pending.filter(isOverdue), { empty: 'None overdue' }), { tight: true })}<div class="grid g-2 mt">${card('Category-wise', `<div class="table-wrap"><table class="t"><thead><tr><th>Category</th><th class="right">New</th><th class="right">Renewal</th><th class="right">Issued</th><th class="right">Rejected</th><th class="right">Pending</th></tr></thead><tbody>${cats.map((r) => `<tr><td>${r[0]}</td>${r.slice(1).map((v) => `<td class="right num">${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`, { tight: true })}
      ${card('NOCs issued by month', barsH(M.months.map((m, i) => ({ label: m + ' 2026', value: DB.apps.filter((a) => a.status === 'NOC_ISSUED' && a.dates.issued.startsWith('2026-' + String(i + 4).padStart(2, '0'))).length })), { aria: 'NOCs issued per month', cols: ['Month', 'NOCs issued'], labelW: 90 }))}</div>` +
      (expiring.length ? `<div class="mt"></div>` + card('NOC holders with licence expiring soon', appTable(expiring, { holder: false }), { tight: true }) : '');
  }

  /* ================= Audit ================= */
  function pageAudit() {
    const all = DB.apps.flatMap((a) => events(a).map((e) => Object.assign({ app: a }, e))).sort((x, y) => (x.at < y.at ? 1 : -1)).slice(0, 60);
    return pageHead('Audit trail', 'Every action, remark and approval with time and user — anchored on Blood Link (tamper-evident). Latest 60 shown.') +
      card('Events', `<div class="table-wrap"><table class="t"><thead><tr><th>Date-time</th><th>File</th><th>Action</th><th>By</th><th>To</th><th>Blood Link tx</th></tr></thead><tbody>${all.map((e) => `<tr class="click" data-href="#/app/${e.app.key}/movement"><td class="small nowrap">${fmt(e.date)} ${e.at.slice(11, 16)}</td><td class="file small">${esc(e.app.fileNo)}</td><td class="small"><b>${esc(e.action)}</b></td><td class="small">${esc(e.who.name)}</td><td class="small">${esc(e.to)}</td><td class="mono xs">${shortHash(e.tx)}</td></tr>`).join('')}</tbody></table></div>`, { tight: true });
  }

  /* ================= Admin ================= */
  function pageCommittees() {
    const rows = Object.entries(DISTRICTS).map(([k, v]) => { const p = DB.apps.filter((a) => a.district === k && DIST_STAGES.includes(a.status)).length; return `<tr><td><b>${v}</b></td><td class="small">${esc(CIVIL_SURGEONS[k])} — Civil Surgeon (Chair)</td><td class="small">${k === 'LDH' ? esc(ROLES.dist_nodal.name) : 'Nodal Officer (DACO/BTS)'}; ${k === 'LDH' ? esc(ROLES.dist_di.name) : 'District Drugs Inspector'}</td><td class="num">${p}</td><td>${k === 'BNL' ? '<span class="chip warn">Chair transferred — reassign</span>' : '<span class="chip ok">Constituted</span>'}</td><td><button class="btn btn-sm" data-act="toast" data-msg="Edit committee — ${v} (prototype)">Edit</button></td></tr>`; }).join('');
    return pageHead('District Level Scrutiny Committees', '23 districts · Chair: Civil Surgeon · Members: District Programme Officer / Nodal Officer (DACO/BTS) and District Drugs Inspector (Annexure-II)') +
      card('Committees', `<div class="table-wrap"><table class="t"><thead><tr><th>District</th><th>Chairperson</th><th>Members</th><th>Pending</th><th>Status</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`, { tight: true });
  }
  function pageRules() {
    const sla = [['District Level Scrutiny (Tier-I)', 30, 'Annexure-II: up to 1 month'], ['State Level Committee review (Tier-II)', 60, 'Annexure-II: up to 2 months'], ["Hon'ble HM approval", '—', 'Not prescribed — to be confirmed'], ['Issuance after HM approval', 30, 'Annexure-II: within 1 month'], ['Overall (NBTC mandate)', 90, 'NBTC D.O. dt 10.12.2025: 3 months']];
    return pageHead('SLA & Rules', 'Timelines, escalation and policy rules used by the workflow engine', `<button class="btn btn-primary" data-act="toast" data-msg="Settings saved (prototype)">Save changes</button>`) +
      `<div class="grid g-2">${card('Stage SLAs (days)', `<div class="table-wrap"><table class="t"><thead><tr><th>Stage</th><th>Days</th><th>Source</th></tr></thead><tbody>${sla.map((s) => `<tr><td>${s[0]}</td><td><input class="input" style="width:80px;min-height:32px" value="${s[1]}" aria-label="${s[0]} days"></td><td class="small muted">${s[2]}</td></tr>`).join('')}</tbody></table></div><div class="alert warn" style="margin:12px">${icon('alert')}<div><b>Open point</b><span class="small">Stage limits in Annexure-II add up to more than the 3-month overall mandate, and the HM approval step has no time limit. PSBTC to confirm.</span></div></div>`, { tight: true })}
      ${card('Escalation', `<div class="rule">${icon('clock', 'i-sm')}<span><b>Amber</b> at 75% of stage SLA — reminder to holder</span></div><div class="rule">${icon('alert', 'i-sm')}<span><b>Red</b> when SLA crossed — alert to holder and reporting officer</span></div><div class="rule">${icon('send', 'i-sm')}<span>Overdue files listed on PSBTC HQ dashboard for <b>monthly monitoring</b> of pendency</span></div><div class="rule">${icon('info', 'i-sm')}<span>Time with applicant (deficiency) excluded from officer SLA</span></div>`)}
      ${card('Policy rules (locked)', `<div class="rule">${icon('lock', 'i-sm')}<span>No NOC for new stand-alone private/charitable blood centres — Para 3(ii)</span></div><div class="rule">${icon('lock', 'i-sm')}<span>Government blood centres exempt from NOC — Para 3(iii)</span></div><div class="rule">${icon('lock', 'i-sm')}<span>District Committee may raise deficiency only once — Annexure-II</span></div><div class="rule">${icon('lock', 'i-sm')}<span>No proposal forwarded to DCGI/CDSCO without written PSBTC NOC</span></div><div class="rule">${icon('lock', 'i-sm')}<span>Renewal to be applied ≥ 6 months before licence expiry — flagged if late</span></div>`)}
      ${card('State Committee schedule', `<div class="field"><label for="mday">Fixed meeting day</label><select id="mday" class="input"><option>Last Monday of every month</option><option>First Monday of every month</option><option>Second Wednesday of every month</option></select><span class="hint">Annexure-II: monthly, on a fixed day to be notified separately.</span></div>`)}</div>`;
  }
  function pageCriteria() {
    const rows = Object.entries(CATEGORIES).map(([k, c]) => `<tr><td><b>${c.label}</b></td><td class="num">${c.minBeds || '—'}</td><td class="num">${num(c.minUnits)}</td><td class="num">${c.vbd}%</td><td class="num">${c.comp}%</td><td>${c.allowNew ? '<span class="chip ok">Yes</span>' : '<span class="chip bad">No</span>'}</td><td>${c.msw ? 'Yes' : '—'}</td></tr>`).join('');
    return pageHead('Criteria master', 'Annexure-I thresholds by category — versioned; changes apply to new applications') +
      card('Mandatory thresholds', `<div class="table-wrap"><table class="t"><thead><tr><th>Category</th><th>Min beds</th><th>Min units/yr</th><th>VBD</th><th>Component sep.</th><th>New allowed</th><th>MSW & Counsellor</th></tr></thead><tbody>${rows}<tr><td><b>Government blood centre</b></td><td colspan="6" class="muted">NOC not required</td></tr></tbody></table></div>`, { tight: true }) +
      `<div class="mt"></div>` + card('Renewal performance indicators (last 5 years)', `<div class="table-wrap"><table class="t"><thead><tr><th>Indicator</th><th>Norm</th></tr></thead><tbody>${PERF_INDICATORS.map((p) => `<tr><td>${p.label}</td><td>${p.norm}</td></tr>`).join('')}<tr><td>Complaints / medico-legal</td><td>No pending unresolved complaint</td></tr><tr><td>Audit of processing charges</td><td>As per current NBTC norms</td></tr></tbody></table></div>`, { tight: true });
  }

  /* ================= Guidelines ================= */
  function pageGuidelines() {
    const t = (rows) => `<div class="table-wrap"><table class="t"><tbody>${rows.map((r) => `<tr><td style="width:40%"><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')}</tbody></table></div>`;
    return pageHead('Criteria & guidelines', 'PSBTC letter No. PSBTC/2026/141 dated 30.03.2026, issued under NBTC D.O. No. IM11016/08/2025-NBTC/BTS dated 10.12.2025') +
      `<div class="grid g-2">${card('Key directions (Para 3)', `<div class="rule">${icon('book', 'i-sm')}<span>(i) Annexure-I criteria apply to private/charitable hospital-based centres and existing stand-alone charitable/voluntary centres.</span></div><div class="rule">${icon('lock', 'i-sm')}<span>(ii) No NOC for establishment of new stand-alone private/charitable blood centres.</span></div><div class="rule">${icon('landmark', 'i-sm')}<span>(iii) Government blood centres (existing and new) do not require a NOC.</span></div><div class="rule">${icon('layers', 'i-sm')}<span>(iv) All applications go through the two-tier scrutiny mechanism (Annexure-II).</span></div><div class="rule">${icon('shield', 'i-sm')}<span>DCGI/CDSCO will not process any grant/renewal without a written PSBTC NOC.</span></div>`)}
      ${card('Timelines (Annexure-II)', t([['District Level Scrutiny', 'Up to 1 month (30 days); deficiency communicated only once'], ['State Level Committee review', 'Up to 2 months; committee meets monthly on a fixed day'], ['Final NOC approval/rejection', "Within 1 month after approval of Hon'ble Health Minister, Punjab"], ['Overall', 'Within three months, as mandated by NBTC']]), { tight: true })}
      ${card('Tier-I: District Level Scrutiny Committee', t([['Chairperson', 'Civil Surgeon concerned'], ['Members', 'District Programme Officer / Nodal Officer (DACO/BTS); District Drugs Inspector'], ['Scrutiny', 'Completeness & eligibility per NBTC norms; documents & undertakings; annual collection; VBD performance; MSW/Counsellor; complaints, suspensions, non-compliance'], ['New proposals', 'Geographic need and avoidance of clustering'], ['Output', 'Forward complete & eligible cases to PSBTC HQ with clear recommendation']]), { tight: true })}
      ${card('Tier-II: State Level NOC Review Committee', t([['Chairperson', 'Special Secretary Health & FW-cum-Director, PSBTC'], ['Members', 'Blood Transfusion Services, Drugs Control Administration, Transfusion Medicine experts'], ['Mandate', 'Technical & administrative examination; recommend grant / rejection / conditional approval strictly per NBTC norms'], ['Monitoring', 'Monthly pendency & disposal review at PSBTC HQ']]), { tight: true })}</div>
      <div class="mt"></div>${pageCriteria().replace(/<div class="page-head">[\s\S]*?<\/div><\/div>/, '')}`;
  }

  /* ================= Notifications ================= */
  function pageNotifications() {
    const L = myNotifs();
    return pageHead('Notifications', 'SMS, e-mail and in-app alerts on every event, deficiency and SLA breach', `<button class="btn" data-act="mark-read">Mark all read</button>`) +
      card('All notifications', L.length ? L.map((n) => `<button class="notif ${n.read ? 'read' : 'unread'}" data-act="notif-open" data-id="${n.id}"><span class="n-dot"></span><span>${esc(n.text)}<small>${fmt(n.at)} · ${n.at.slice(11, 16)} · in-app · SMS · e-mail</small></span></button>`).join('') : empty('No notifications', 'bell'), { tight: true });
  }

  /* ================= Certificate ================= */
  function pageNoc(key) {
    const n = nocByKey(key);
    if (!n) return pageHead('NOC not available') + card('Not issued', empty('No NOC has been issued for this file.', 'badge'));
    if (isApp(ROLE) && n.owner !== R().owner) return pageHead('Access restricted') + card('Not available', empty('Not in your scope.', 'lock'));
    const a = n.app || { key: n.key, name: n.name, address: n.address, cat: n.cat, fac: n.fac, licNo: n.licNo, ondls: 'Migrated record', type: n.type, district: n.district, noc: n.noc, dates: { issued: n.issued } };
    const e = expiryOf(n.noc);
    const cond = ['The blood centre shall continuously comply with the Drugs & Cosmetics Act, 1940, the Rules, 1945 and NBTC/DGHS/PSBTC guidelines.', 'Voluntary blood donation, component separation and discard rates shall be maintained as per Annexure-I norms.', 'Processing charges shall be levied strictly as per NBTC/DGHS norms and displayed with colour coding.', 'Daily stock shall be updated on e-RaktKosh; haemovigilance and EQAS/BEQAS participation shall be 100%.', 'This NOC is not a licence. The licence shall be granted/renewed by the Licensing Authority under the D&C Act.'];
    if (a.stateRec && a.stateRec.conditions) cond.unshift('Special condition: ' + a.stateRec.conditions);
    return `<div class="crumbs no-print">${n.app ? `<a href="#/app/${a.key}">${icon('arrow-left', 'i-sm')} ${esc(a.fileNo)}</a>` : `<a href="${isApp(ROLE) ? '#/certificates' : '#/renewals'}">${icon('arrow-left', 'i-sm')} Back</a>`}</div>
      <div class="flex between no-print" style="margin-bottom:14px"><h1>No Objection Certificate ${expChip(e)}</h1><div class="flex"><a class="btn" href="#/verify/${encodeURIComponent(a.noc.no)}">${icon('qr')} Verify</a><button class="btn btn-primary" data-act="print">${icon('download')} Download PDF</button></div></div>
      <div class="no-print">${expiryAlert(n)}</div>
      <div class="cert-wrap"><article class="cert ${e ? 'exp-' + e.st : ''}">${e && e.st !== 'ok' ? `<div class="exp-ribbon no-print">${e.st === 'expired' ? 'Expired' : e.st === 'red' ? 'Renew now' : 'Expiring soon'}</div>` : ''}
        <div class="cert-head"><span class="brand-mark" style="color:var(--brand-red)">${LOGO}</span><h2>PUNJAB STATE BLOOD TRANSFUSION COUNCIL</h2><p>Department of Health & Family Welfare, Government of Punjab</p><p>Level IV, Prayaas Building, Sector 38-B, Chandigarh</p></div>
        <h3 class="title">No Objection Certificate</h3><p style="text-align:center" class="small muted">for ${a.type === 'New' ? 'grant' : 'renewal'} of licence of Blood Centre</p>
        <div class="meta"><span><b>NOC No.:</b> ${esc(a.noc.no)}</span><span><b>Date:</b> ${fmt(a.dates.issued)}</span></div>
        ${n.migrated ? `<p class="body">This NOC was granted to the following blood centre under the earlier SBTC approval procedure and has been migrated to the PSBTC NOC portal. Its record has been verified and anchored on Blood Link. The Punjab State Blood Transfusion Council has <b>no objection</b> to the renewal of licence of:</p>` : `<p class="body">In pursuance of NBTC D.O. No. IM11016/08/2025-NBTC/BTS dated 10.12.2025 and PSBTC guidelines No. PSBTC/2026/141 dated 30.03.2026, and on the recommendation of the District Level Scrutiny Committee, ${D(a.district)} (${fmt(a.dates.distFwd)}) and the State Level NOC Review Committee (meeting of ${fmt(a.dates.stateDecided)}), as approved by the Hon'ble Health Minister, Punjab on ${fmt(a.dates.hmDecided)}, the Punjab State Blood Transfusion Council has <b>no objection</b> to the ${a.type === 'New' ? 'grant' : 'renewal'} of licence of the following blood centre by the Licensing Authority:</p>`}
        <table class="t"><tbody><tr><th>Blood centre</th><td>${esc(a.name)}</td></tr><tr><th>Address</th><td>${esc(a.address)}</td></tr><tr><th>Category</th><td>${CATEGORIES[a.cat].label}</td></tr><tr><th>Facilities</th><td>${(a.fac || []).join(', ')}</td></tr>${a.licNo ? `<tr><th>Licence no.</th><td>${esc(a.licNo)}</td></tr>` : ''}<tr><th>ONDLS application</th><td>${esc(a.ondls)}</td></tr><tr class="${e && e.st !== 'ok' ? 'exp-row' : ''}"><th>Valid till</th><td>${fmt(a.noc.validTill)} (subject to continued compliance)${e && e.st !== 'ok' ? ` — <b>${e.st === 'expired' ? 'expired' : e.left + ' days left'}</b>` : ''}</td></tr></tbody></table>
        <h4 style="margin-top:16px">Conditions</h4><ol>${cond.map((c) => `<li>${esc(c)}</li>`).join('')}</ol>
        <div class="cert-foot">${qrSvg(a.noc.no, '#/verify/' + encodeURIComponent(a.noc.no))}<div class="xs muted">Scan the QR or visit the PSBTC verification page and enter the NOC number to check authenticity and current status.<div class="mono" style="margin-top:6px">Blood Link tx: ${shortHash(txOf(a.key + 'issued'))}<br>NOC hash: ${shortHash(hex64('noc:' + a.noc.no))}</div></div>
        <div class="esign"><b>Digitally signed</b>${esc(ROLES.state_chair.name)}<br>Special Secretary Health & FW-cum-Director, PSBTC<br>${fmt(a.dates.issued)} · DSC Class 3</div></div>
        <p class="xs muted" style="margin-top:18px">Copy (electronic): Joint Commissioner (Drugs), Punjab · DCGI/CDSCO via ONDLS · Civil Surgeon, ${D(a.district)}</p>
      </article></div>`;
  }

  /* ================= Public verification ================= */
  function verifyResult(q) {
    const noc = q ? decodeURIComponent(q) : '';
    const hit = noc ? (DB.apps.find((x) => x.noc && x.noc.no.toLowerCase() === noc.toLowerCase()) || (DB.legacy || []).find((x) => x.noc.no.toLowerCase() === noc.toLowerCase())) : null;
    const a = hit && !hit.dates ? Object.assign({ status: 'NOC_ISSUED', dates: { issued: hit.issued }, legacyNoc: true }, hit) : hit;
    const samples = DB.apps.filter((x) => x.status === 'NOC_ISSUED').slice(-3).map((x) => x.noc.no);
    let res = '';
    if (noc) {
      if (a) {
        const rej = a.status === 'REJECTED';
        const ex = rej ? null : expiryOf(a.noc), expired = ex && ex.st === 'expired';
        res = `<div class="verify-res ${rej ? 'bad' : ''}"><div class="vr-h">${icon(rej ? 'x-circle' : 'shield')}<div><b style="font-size:17px">${rej ? 'Authentic rejection order — NOC refused' : 'Authentic NOC — matches the Blood Link record'}</b><div class="small">Hash recomputed and matched on-chain · checked ${fmt(TODAY)}</div></div></div>
          <div class="card-b"><div class="kv"><div><span>${rej ? 'Order no.' : 'NOC no.'}</span><b>${esc(a.noc.no)}</b></div><div><span>Blood centre</span><b>${esc(a.name)}</b></div><div><span>District</span><b>${D(a.district)}</b></div><div><span>Issuing authority</span><b>Director, PSBTC</b></div><div><span>Issued on</span><b>${fmt(a.dates.issued)}</b></div>${rej ? '' : `<div><span>Valid till</span><b class="${ex && ex.st !== 'ok' ? 'exp-txt' : ''}">${fmt(a.noc.validTill)}</b></div>`}${a.licNo ? `<div><span>Licence no.</span><b>${esc(a.licNo)}</b></div>` : ''}<div><span>Current status</span><b>${rej ? '<span class="chip bad">Refused</span>' : expChip(ex)}</b></div></div>
          <div class="mt small muted">Blood Link transaction</div><div class="hashbox">${txOf(a.key + 'issued')}</div><p class="xs muted mt">External verifiers see status only. Underlying documents are never shown.</p></div></div>`;
      } else {
        res = `<div class="verify-res bad"><div class="vr-h">${icon('x-circle')}<div><b style="font-size:17px">No matching NOC found</b><div class="small">“${esc(noc)}” is not on the Blood Link record. The document may be forged or mistyped.</div></div></div></div>`;
      }
    }
    return { noc, a, samples, res };
  }
  const verifyForm = (noc, samples) => `<form id="verify-form" class="flex" style="margin:16px 0"><input id="vq" class="input" placeholder="e.g. PSBTC/NOC/2026/0007" value="${esc(noc)}" aria-label="NOC number"><button class="btn btn-primary" type="submit">${icon('search')} Verify</button></form>
      <div class="flex flex-wrap small" style="margin-bottom:18px"><span class="muted">Try:</span>${samples.map((s) => `<a class="tag" href="#/verify/${encodeURIComponent(s)}">${s}</a>`).join('')}<a class="tag" href="#/verify/${encodeURIComponent('PSBTC/NOC/2026/9999')}">PSBTC/NOC/2026/9999 (fake)</a></div>`;
  const VERIFY_WHY = {
    applicant: 'Check that the NOC you received (or one shown by another centre) matches the Blood Link record.',
    dist_chair: 'Check an NOC produced during inspection or in a complaint before relying on it.', dist_nodal: 'Check an NOC produced during verification before relying on it.', dist_di: 'Check the NOC before licence inspection under the Drugs & Cosmetics Rules.',
    psbtc_cell: 'Confirm what was issued, and answer verification requests from hospitals and departments.', state_chair: 'Confirm the NOCs issued under your e-signature.', state_member: 'Check an NOC referred to in an agenda item.',
    hm: 'Check any NOC brought to your notice.', oversight: 'Spot-check any NOC issued in the State.',
    drugs: 'Verify the written PSBTC NOC before processing the licence (Form 27-C) or forwarding to DCGI/CDSCO.', admin: 'Test the verification service.'
  };
  function pageVerify(q) {
    const { noc, a, samples, res } = verifyResult(q);
    const open = a && a.legacyNoc ? (!isApp(ROLE) || a.owner === R().owner ? `<a class="btn btn-sm mt" href="#/noc/${a.key}">${icon('badge', 'i-sm')} Open this NOC</a>` : '') : a && canSee(a) ? `<a class="btn btn-sm mt" href="#/app/${a.key}">${icon('file', 'i-sm')} Open this file</a>` : '';
    return pageHead('Verify NOC', 'Scan the QR on the NOC or enter its number. Checked against the tamper-evident Blood Link record.') +
      `<div class="grid g-main"><div class="stack">${card('Check a NOC', verifyForm(noc, samples) + res + open)}</div><div class="stack">${card('Why you would use this', `<p class="small">${esc(VERIFY_WHY[isApp(ROLE) ? 'applicant' : ROLE] || '')}</p><div class="rule">${icon('shield', 'i-sm')}<span>The same check is open to the public, hospitals and other departments without login — they see status only, never documents.</span></div><div class="rule">${icon('qr', 'i-sm')}<span>Every issued NOC carries a QR code that opens this check.</span></div>`)}</div></div>`;
  }
  function renderVerify(q) {
    const { noc, samples, res } = verifyResult(q);
    return `<div class="pub-top"><span class="brand-mark">${LOGO}</span><div><div class="brand-name">PSBTC · NOC Verification</div><div class="brand-sub" style="color:#AFC1DA">Public service — no login required</div></div><span style="flex:1"></span><a class="btn btn-sm" href="${ROLE ? '#/dashboard' : '#/login'}">${ROLE ? 'Back to portal' : 'Sign in'}</a></div>
      <div class="pub-body"><h1>Verify a blood centre NOC</h1><p class="muted">Scan the QR on the NOC or enter its number. The result is checked against the tamper-evident Blood Link record.</p>
      ${verifyForm(noc, samples)}${res}</div>`;
  }

  /* ================= Modals & toasts ================= */
  /* Hand-off: the moment a step is done, say where the file went and offer that office's login */
  function nextOfficeBox(a, big) {
    const st = guideSteps(a).filter((x) => x.role !== ROLE);
    if (!st.length) return '';
    return st.map((x) => {
      const can = canSeeAs(x.role, a), noc = x.done && a.status === 'NOC_ISSUED';
      const btn = can ? `<button class="btn btn-primary ${big ? 'btn-lg btn-block' : 'btn-block'}" data-act="go-as" data-role="${x.role}" data-key="${a.key}" ${noc ? 'data-page="noc"' : ''}>${icon('user')} Log in as ${esc(ROLES[x.role].label)} ${icon('right')}</button>`
        : `<div class="alert"><span>${icon('info')}</span><div class="small">This office has no demo login (${D(a.district)}). The file waits there.</div></div>`;
      return `<div class="next-office"><div class="no-lbl">${x.done ? 'Last step — go to' : 'Now go to this office'}</div><b class="no-name">${esc(stepLabel(x.role, a))}</b>${personOf(x.role) ? `<div class="small muted">${esc(personOf(x.role))}</div>` : ''}<div class="no-what">${icon('right', 'i-sm')} ${esc(x.what)}</div>${btn}</div>`;
    }).join('');
  }
  /* After an action: confirmation only. Where to go next (with the login button) is shown on the page itself. */
  function handoff(a, msg, sub) {
    const st = guideSteps(a), fin = st.length && st.every((x) => x.done);
    const bad = /disapprov|not recommended|return/i.test(msg);
    const nx = st.find((x) => x.role !== ROLE);
    const me = isApp(ROLE) ? 'Blood Centre' : ROLES[ROLE].label;
    lastFocus = document.activeElement;
    $('#modal-root').innerHTML = `<div class="modal-bg" data-act="modal-bg"><div class="modal handoff" role="dialog" aria-modal="true" aria-labelledby="ho-h1">
      <div class="modal-b ho-done">
        <button type="button" class="icon-btn ho-x" data-act="ho-ok" aria-label="Close">${icon('x')}</button>
        <div class="ho-tick ${bad ? 'warn' : ''}">${icon(bad ? 'undo' : 'check')}</div>
        <h2 id="ho-h1">${esc(msg)}</h2>
        <p class="muted" style="margin:4px 0 16px">Saved, time-stamped and recorded on Blood Link.</p>
        <div class="ho-kv">
          <div><span>File no.</span><b class="mono">${esc(a.fileNo)}</b></div>
          <div><span>Blood centre</span><b>${esc(a.name)}</b></div>
          <div><span>Done by</span><b>${esc(R().name)} · ${esc(me)}</b></div>
          <div><span>Date & time</span><b>${fmt(TODAY)} · ${nowHM()}</b></div>
          ${sub ? `<div><span>Blood Link receipt</span><b class="mono">${esc(sub.replace(/^Blood Link tx /, ''))}</b></div>` : ''}
          ${nx ? `<div><span>${fin ? 'Last step' : 'Sent to'}</span><b>${esc(stepLabel(nx.role, a))}</b></div>` : ''}
        </div>
      </div>
      <div class="modal-f"><button type="button" class="btn btn-primary btn-lg" data-act="ho-ok">OK</button></div></div></div>`;
    const b = $('#modal-root [data-act="ho-ok"].btn-primary');
    if (b) b.focus();
  }
  function toast(msg, sub, next, key) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `${icon('check-circle')}<div>${esc(msg)}${sub ? `<small>${esc(sub)}</small>` : ''}${next ? `<small>Sent to ${esc(ROLES[next].label)} — notified.</small><button class="btn btn-sm mt" data-act="${key ? 'go-as' : 'switch-to'}" data-role="${next}" ${key ? `data-key="${key}"` : ''}>${icon('user', 'i-sm')} Log in as ${esc(ROLES[next].label)}</button>` : ''}</div>`;
    $('#toast-root').appendChild(el);
    setTimeout(() => el.remove(), next ? 9000 : 4200);
  }
  let lastFocus = null;
  function modal({ title, body, submit, cls = 'btn-primary', wide, onSubmit }) {
    lastFocus = document.activeElement;
    $('#modal-root').innerHTML = `<div class="modal-bg" data-act="modal-bg"><form class="modal ${wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-labelledby="mh" novalidate><div class="modal-h"><h2 id="mh">${title}</h2><button type="button" class="icon-btn" data-act="modal-close" aria-label="Close">${icon('x')}</button></div><div class="modal-b">${body}</div><div class="modal-f"><button type="button" class="btn" data-act="modal-close">Cancel</button>${submit ? `<button type="submit" class="btn ${cls}">${submit}</button>` : ''}</div></form></div>`;
    const form = $('#modal-root form');
    const first = form.querySelector('.modal-b input:not([type=hidden]), .modal-b textarea, .modal-b select');
    (first || form.querySelector('button')).focus();
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      $$('[data-req-radio]', form).forEach((g) => {
        const f = g.closest('.field');
        if (!g.querySelector('input:checked')) { ok = false; if (f) f.classList.add('invalid'); } else if (f) f.classList.remove('invalid');
      });
      const chosen = (form.querySelector('[data-req-radio] input:checked') || {}).value;
      $$('[data-req-docs]', form).forEach((g) => {
        const need = !g.dataset.when || JSON.parse(g.dataset.when).includes(chosen);
        const bad = need && !g.querySelector('input:checked');
        if (bad) ok = false; g.classList.toggle('invalid', bad);
      });
      $$('[data-req], [data-req-if]', form).forEach((el) => {
        const f = el.closest('.field');
        if (el.dataset.reqIf && !JSON.parse(el.dataset.reqIf).includes(chosen)) { if (f) f.classList.remove('invalid'); return; }
        const v = el.type === 'checkbox' ? el.checked : String(el.value).trim();
        if (!v) { ok = false; if (f) f.classList.add('invalid'); } else if (f) f.classList.remove('invalid');
      });
      if (!ok) { const bad = form.querySelector('.invalid input, .invalid textarea, .invalid select'); if (bad) { bad.scrollIntoView({ block: 'center' }); bad.focus(); } return; }
      const fd = new FormData(form);
      if (fd.has('remark') && !String(fd.get('remark')).trim()) fd.set('remark', 'No remarks.');
      closeModal();
      onSubmit(fd);
    });
  }
  function closeModal() { $('#modal-root').innerHTML = ''; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  const remarkField = (val, label, o = {}) => `<div class="field"><label for="m-remark">${label || 'Remark'} <span class="muted">${o.req ? '(mandatory)' : o.reqIf ? '(optional if you approve · <b>mandatory if you disapprove</b>)' : '(optional)'}</span></label><textarea id="m-remark" name="remark" class="input" ${o.req ? 'data-req' : o.reqIf ? `data-req-if="${esc(JSON.stringify(o.reqIf))}"` : ''} placeholder="${esc(val ? 'e.g. ' + val : 'Type your remark / reason')}"></textarea><span class="err">${o.reqIf ? 'Give the reason for disapproval — the blood centre will see it.' : 'Please enter a remark.'}</span><button type="button" class="btn btn-ghost btn-sm suggest" data-act="use-suggest" data-text="${esc(val || '')}" ${val ? '' : 'hidden'}>${icon('pen', 'i-sm')} Use suggested text</button></div>`;
  const radios = (name, opts) => `<div class="field radio-field"><div class="radio-cards" data-req-radio="${name}" style="grid-template-columns:1fr 1fr">${opts.map(([v, l, s, dis]) => `<label class="radio-card ${dis ? 'disabled' : ''}"><input type="radio" name="${name}" value="${v}" ${dis ? 'disabled' : ''}><b>${l}</b>${s ? `<small>${s}</small>` : ''}</label>`).join('')}</div><span class="err">Choose one option — nothing is selected for you.</span></div>`;
  const decisionRadios = (name, opts, sel, map) => `<div data-remark-map="${esc(JSON.stringify(map))}">${radios(name, opts, sel)}</div>`;
  /* Shown when the officer disapproves: which documents go back to the blood centre */
  function disDocsField(a, when, nc) {
    const all = docsFor(a);
    const insp = (nc || []).map((x) => `<label class="check"><input type="checkbox" name="dis_doc" value="INS-${x.i}"> <span><b>Inspection</b> · ${esc(x.item)} <span class="chip bad">Non-compliant</span><small class="muted" style="display:block">${esc(x.obs || '')} — blood centre uploads proof of compliance</small></span></label>`).join('');
    const docs = all.filter((d) => !d.na).map((d) => ({ d, bad: (docCheck(a, d, all.indexOf(d), ROLE) || {}).st === 'deficient' })).sort((x, y) => y.bad - x.bad);
    return `<div class="field dis-docs" data-req-docs ${when ? `data-when="${esc(JSON.stringify(when))}" hidden` : ''}><label>Which documents are disapproved? <span class="muted">The blood centre re-uploads these; then the file comes back to you.</span></label>
      <div class="dd-list">${insp}${docs.map(({ d, bad }) => `<label class="check"><input type="checkbox" name="dis_doc" value="${d.code}"> <span><b>${d.code}</b> · ${esc(d.title)}${bad ? ' <span class="chip warn">You marked Not OK</span>' : ''}</span></label>`).join('')}</div>
      <span class="err">Select at least one document to send back.</span></div>`;
  }
  function returnToBC(a, fd) {
    const codes = fd.getAll('dis_doc'), reason = fd.get('remark');
    a.returns = a.returns || [];
    const n = a.returns.length;
    a.ret = { role: ROLE, at: TODAY, reason, items: codes.map((c) => ({ code: c, text: reason })), from: { status: a.status, distStep: a.distStep || null } };
    a.returns.push({ role: ROLE, at: TODAY, reason, items: codes });
    codes.forEach((c) => { a.docState[c] = 'deficient'; });
    a.status = 'RETURNED'; a.stepSince = TODAY;
    notify('applicant', `${ROLE_SHORT[ROLE]} disapproved ${a.fileNo}. Reason: “${reason}”. Please re-upload: ${codes.join(', ')}. After you resubmit, the file goes back to ${ROLE_SHORT[ROLE]}.`, a.key);
    commit(a, 'ret_' + n, reason, 'Disapproved — returned to the blood centre');
  }
  const fileHead = (a) => `<div class="alert" style="margin-bottom:12px">${icon('file')}<div><b>${esc(a.name)}</b><span class="small">${esc(a.fileNo)} · ${D(a.district)} · ${catShort(a.cat)} · ${a.type}</span></div></div>`;

  function commit(a, stamp, notes, msg) {
    if (stamp) { a.times[stamp] = nowHM(); if (notes != null) a.notes[stamp] = notes; }
    save();
    const tx = stamp ? 'Blood Link tx ' + shortHash(txOf(a.key + stamp)) : '';
    const gs = guideSteps(a);
    if (gs.length && !gs.some((x) => x.role === ROLE)) { render(); handoff(a, msg, tx); return; }
    toast(msg, tx);
    render();
  }

  /* ================= Actions ================= */
  const ACT = {
    'login-tab': (el) => { UI.loginTab = el.dataset.tab; UI.otp = false; render(); },
    'pick-bc': (el) => { UI.pickBc = el.dataset.role; UI.otp = false; render(); },
    'pick-role': (el) => { UI.pickRole = el.dataset.role; UI.otp = false; render(); },
    'reset-demo': () => { localStorage.removeItem(STORE_KEY); load(); UI.wiz = null; toast('Demo data reset'); render(); },
    logout: () => { localStorage.removeItem(ROLE_KEY); ROLE = null; UI.bell = false; UI.otp = false; location.hash = '#/login'; },
    'toggle-nav': () => { UI.navOpen = !UI.navOpen; render(); },
    bell: () => { UI.bell = !UI.bell; UI.guide = false; render(); },
    'mark-read': () => { myNotifs().forEach((n) => { n.read = true; }); save(); render(); },
    'notif-open': (el) => { const n = DB.notifs.find((x) => x.id === el.dataset.id); if (n) { n.read = true; save(); UI.bell = false; const tgt = '#/app/' + n.key; if (n.key && appBy(n.key) && canSee(appBy(n.key)) && location.hash !== tgt) location.hash = tgt; else render(); } },
    lang: () => toast('ਪੰਜਾਬੀ interface — planned (GIGW, English + Punjabi)'),
    toast: (el) => toast(el.dataset.msg),
    print: () => window.print(),
    'filter-clear': () => { UI.filters = {}; render(); },
    'modal-close': () => closeModal(),
    'renew-from': (el) => {
      const n = nocByKey(el.dataset.key); if (!n) return;
      wizInit();
      Object.assign(UI.wiz, { type: 'Renewal', cat: n.cat, name: n.name, district: n.district, address: n.address, licNo: n.licNo || '', licExpiry: n.licExpiry || n.noc.validTill, fac: { 'Whole Blood': true, BCSU: (n.fac || []).includes('BCSU'), Apheresis: (n.fac || []).includes('Apheresis') } });
      location.hash = '#/new';
      toast('Renewal application opened', `${n.name} · NOC ${n.noc.no}`);
    },
    'use-suggest': (el) => { const ta = $('#m-remark'); if (ta) { ta.value = el.dataset.text; ta.closest('.field').classList.remove('invalid'); ta.focus(); } },
    'docs-all-ok': () => { $$('#modal-root select[data-docsel]').forEach((x) => { if (!x.value) x.value = 'verified'; x.closest('.field').classList.remove('invalid'); }); },
    guide: () => { UI.guide = !UI.guide; UI.bell = false; render(); },
    'ho-ok': () => {
      closeModal();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const g = $('.guidebar, .nextbar'); if (g) { g.classList.remove('flash'); void g.offsetWidth; g.classList.add('flash'); }
    },
    'guide-close': (el) => { UI.guide = false; const h = el.getAttribute('href'); if (location.hash === h) render(); else location.hash = h; },
    'go-as': (el) => {
      ROLE = el.dataset.role; localStorage.setItem(ROLE_KEY, ROLE); UI.filters = {}; UI.bell = false; UI.guide = false; UI.wiz = null;
      closeModal();
      const h = (el.dataset.page === 'noc' ? '#/noc/' : '#/app/') + el.dataset.key;
      if (location.hash === h) render(); else location.hash = h;
      toast(`Logged in as ${ROLES[ROLE].label}`, 'File opened — the action buttons are on the Overview tab.');
    },
    'switch-to': (el) => { ROLE = el.dataset.role; localStorage.setItem(ROLE_KEY, ROLE); UI.filters = {}; UI.bell = false; render(); toast(`Switched to ${ROLES[ROLE].label}`); },
    'modal-bg': (el, e) => { if (e.target === el) closeModal(); },
    remind: (el) => toast(`Reminder sent to ${el.dataset.name}`, 'SMS + e-mail'),
    circulate: (el) => { ['state_chair', 'state_member'].forEach((r) => notify(r, `Agenda for meeting ${el.dataset.id} circulated by NOC Cell.`)); save(); toast('Agenda circulated to Chairperson and members', 'SMS + e-mail + in-app'); render(); },
    'export-csv': () => {
      const L = ROLE ? (location.hash.includes('applications') ? filterList(visibleApps()) : DB.apps) : [];
      const rows = [['File no', 'ONDLS no', 'Blood centre', 'District', 'Category', 'Type', 'Submitted', 'Status', 'Current holder', 'Days (90-day clock)', 'Overdue']].concat(L.map((a) => [a.fileNo, a.ondls, a.name, D(a.district), catShort(a.cat), a.type, a.dates.submitted, statusLabel(a), holderOf(a).name, overall(a).used, isOverdue(a) ? 'Yes' : 'No']));
      const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
      const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
      const link = document.createElement('a'); link.href = url; link.download = `psbtc-noc-applications-${TODAY}.csv`; link.click(); URL.revokeObjectURL(url);
      toast(`Exported ${L.length} rows`);
    },
    rehash: (el) => { const a = appBy(el.dataset.key); toast(`All ${docsFor(a).filter((d) => !d.na).length} document hashes match the on-chain record`, 'SHA-256 recomputed · 0 mismatches'); },
    'doc-view': (el) => {
      const a = appBy(el.dataset.key); const d = docsFor(a).find((x) => x.code === el.dataset.code); const m = docMeta(a, d);
      modal({ title: `${d.code} · ${esc(d.title)}`, wide: true, body: `<div style="height:260px;border:1px dashed var(--border-strong);border-radius:10px;display:grid;place-items:center;background:#FAFBFD;color:var(--muted-fg)"><div style="text-align:center">${icon('file', 'i-lg')}<div>${esc(m.file)} · ${m.size}</div><div class="xs">Document preview (prototype)</div></div></div><div class="kv mt"><div><span>Version</span><b>v${m.v}</b></div><div><span>Uploaded</span><b>${fmt(m.at)}</b></div><div><span>Status</span><b>${DOC_CHIP[docStatus(a, d, docsFor(a).indexOf(d))]}</b></div></div><div class="small muted mt">SHA-256 (on Blood Link)</div><div class="hashbox">${m.hash}</div>${m.v === 2 ? `<div class="small muted mt">Previous version v1</div><div class="hashbox">${hex64(`${a.key}:${d.code}:v1`)}</div>` : ''}` });
    },
    'doc-verify': (el) => {
      if (!DOC_ROLES.includes(ROLE)) return toast('Document verification is done by the District Committee members (Nodal Officer & Drugs Inspector).');
      const a = appBy(el.dataset.key), code = el.dataset.code, v = el.dataset.st || 'verified';
      a.docChecks = a.docChecks || {}; a.docCheckDone = a.docCheckDone || {};
      (a.docChecks[code] = a.docChecks[code] || {})[ROLE] = { st: v, at: TODAY };
      if (v === 'deficient') a.docState[code] = 'deficient'; else if (['pending', 'resubmitted'].includes(a.docState[code] || '')) a.docState[code] = 'verified';
      if (!docsLeft(a, ROLE)) a.docCheckDone[ROLE] = TODAY;
      if (ROLE === 'dist_nodal') a.dates.verified = a.dates.verified || TODAY;
      save(); toast(`${code} marked ${v === 'deficient' ? 'Not OK' : 'verified'} by ${ROLE_SHORT[ROLE]}`); render();
    },

    /* District */
    accept: (el) => {
      const a = appBy(el.dataset.key);
      modal({ title: 'Accept file & assign members', body: fileHead(a) + `<div class="lbl">Assign committee members</div><label class="check"><input type="checkbox" checked disabled> ${esc(ROLES.dist_nodal.name)} — Nodal Officer (DACO/BTS)</label><label class="check"><input type="checkbox" checked disabled> ${esc(ROLES.dist_di.name)} — District Drugs Inspector</label>` + remarkField('File received complete. Sent to Nodal Officer for document verification, then District Drugs Inspector for inspection.'), submit: 'Accept & send to Nodal Officer',
        onSubmit: (fd) => { a.status = 'DIST_SCRUTINY'; a.dates.accepted = TODAY; a.distStep = 'nodal'; a.stepSince = TODAY; notify('dist_nodal', `${CIVIL_SURGEONS[a.district]} (Civil Surgeon) accepted ${a.fileNo} (${a.name}) and sent it to you. Please verify the documents and approve or disapprove.`, a.key); notify('applicant', `Your application ${a.fileNo} was accepted by the District Committee.`, a.key); commit(a, 'accepted', fd.get('remark'), 'File accepted — sent to Nodal Officer'); } });
    },
    schedule: (el) => {
      const a = appBy(el.dataset.key);
      modal({ title: 'Schedule physical inspection', body: fileHead(a) + `<div class="field"><label for="m-date">Inspection date</label><input id="m-date" name="date" type="date" class="input" value="${(a.inspection && a.inspection.scheduled) || ''}" min="${TODAY}" data-req><span class="err">Choose a date.</span></div>` + remarkField('Joint inspection by committee members; applicant to keep layout plan, registers and equipment records ready.'), submit: 'Schedule & notify',
        onSubmit: (fd) => { a.inspection = Object.assign(a.inspection || {}, { scheduled: fd.get('date') }); a.dates.inspSched = TODAY; notify('applicant', `Inspection of your blood centre scheduled on ${fmt(fd.get('date'))}.`, a.key); ['dist_nodal', 'dist_di'].forEach((r) => notify(r, `Inspection scheduled on ${fmt(fd.get('date'))}: ${a.name}.`, a.key)); commit(a, 'inspSched', fd.get('remark'), 'Inspection scheduled; applicant & members notified'); } });
    },
    inspect: (el) => {
      const a = appBy(el.dataset.key);
      const items = ['Whole Blood area (≥100 sqm)', 'Donor room, bleeding room, testing lab, storage & issue', 'Mandatory equipment (Schedule F)', 'AMC/CAMC of equipment', 'Rate & colour-coding display', 'Records & registers', 'Biomedical waste management', 'MSW / Counsellor'];
      if ((a.fac || []).includes('BCSU')) items.splice(1, 0, 'Component separation area (+50 sqm)');
      modal({ title: 'Physical inspection report', wide: true, body: fileHead(a) + `<div class="row"><div class="field"><label for="m-idate">Date of inspection</label><input id="m-idate" name="date" type="date" class="input" value="${TODAY}" data-req></div><div class="field"><label for="m-wb">Whole blood area (sqm)</label><input id="m-wb" name="wb" type="number" class="input" data-req placeholder="e.g. 118"><span class="err">Enter area.</span></div>${(a.fac || []).includes('BCSU') ? '<div class="field"><label for="m-bc">BCSU area (sqm)</label><input id="m-bc" name="bc" type="number" class="input" placeholder="e.g. 54"></div>' : ''}</div>
        <div class="table-wrap card"><table class="t"><thead><tr><th>Item</th><th>Result</th><th>Observation</th></tr></thead><tbody>${items.map((it, i) => `<tr><td class="small">${it}</td><td><div class="field" style="margin:0"><select class="input" name="r${i}" data-req data-docsel style="min-height:34px"><option value="">— Select —</option><option>Compliant</option><option>Non-compliant</option></select></div></td><td><input class="input" name="o${i}" style="min-height:34px" placeholder="Optional"></td></tr>`).join('')}</tbody></table></div>
        <div class="flex mt">${icon('camera')}<span class="small">6 geo-tagged, time-stamped photos captured on tablet (demo) · signatures of members present</span></div>` + remarkField('Inspection carried out jointly by committee members in presence of the BTO.'), submit: 'Submit inspection report',
        onSubmit: (fd) => { a.inspection = Object.assign(a.inspection || {}, { done: fd.get('date'), scheduled: (a.inspection && a.inspection.scheduled) || fd.get('date'), areaWB: +fd.get('wb'), areaBCSU: fd.get('bc') ? +fd.get('bc') : undefined, photos: 6, geo: '30.90° N, 75.85° E', obs: items.map((it, i) => [it, fd.get('r' + i), fd.get('o' + i) || '']) }); a.dates.inspected = fd.get('date'); notify('dist_chair', `Inspection report filed for ${a.fileNo}.`, a.key); commit(a, 'inspected', fd.get('remark'), 'Inspection report submitted (hash anchored)'); } });
    },
    deficiency: (el) => {
      const a = appBy(el.dataset.key);
      if (el.getAttribute('aria-disabled') === 'true') return toast(el.dataset.reason);
      const docs = docsFor(a).filter((d) => !d.na);
      const row = (i) => `<div class="row" style="grid-template-columns:200px 1fr"><div class="field"><label for="dc${i}">Item ${i + 1}</label><select id="dc${i}" name="code${i}" class="input"><option value="">—</option>${docs.map((d) => `<option value="${d.code}" >${d.code} · ${esc(d.title)}</option>`).join('')}</select></div><div class="field"><label for="dt${i}">Deficiency</label><input id="dt${i}" name="text${i}" class="input" ${i === 0 ? 'data-req placeholder="e.g. AMC/CAMC expired for 2 equipment items; submit renewed contracts."' : ''}><span class="err">Describe at least one deficiency.</span></div></div>`;
      modal({ title: 'Raise one-time deficiency', wide: true, cls: 'btn-primary', body: fileHead(a) + `<div class="alert warn">${icon('alert')}<div><b>This can be done only once</b><span class="small">Annexure-II: any deficiency shall be communicated to the applicant only once within the 30-day period. List every deficiency now in one consolidated memo.</span></div></div>${row(0)}${row(1)}${row(2)}<label class="check field"><input type="checkbox" name="confirm" data-req> I confirm this memo lists all deficiencies found.</label>` + remarkField('Consolidated deficiency memo issued after document verification and inspection.'), submit: 'Send to applicant',
        onSubmit: (fd) => {
          const items = [0, 1, 2].map((i) => ({ code: fd.get('code' + i), text: String(fd.get('text' + i) || '').trim() })).filter((x) => x.text).map((x) => ({ code: x.code || 'GEN', text: x.text }));
          a.deficiency = { by: `District Level Scrutiny Committee, ${D(a.district)}`, items };
          items.forEach((x) => { a.docState[x.code] = 'deficient'; });
          a.status = 'DEFICIENCY'; a.dates.defRaised = TODAY;
          notify('applicant', `One-time deficiency raised on ${a.fileNo} — ${items.length} item(s). Please reply.`, a.key);
          commit(a, 'defRaised', fd.get('remark'), 'Deficiency memo sent; officer clock paused');
        } });
    },
    forward: (el) => {
      const a = appBy(el.dataset.key);
      if (docGate(a)) return toast(docGate(a));
      if (el.getAttribute('aria-disabled') === 'true') return toast(el.dataset.reason);
      const mds = ['dist_nodal', 'dist_di'].map((r) => [r, memberDecOf(a, r)]);
      const anyNo = mds.some(([, m]) => m && m.decision === 'Disapproved');
      const elig = eligOK(a) && !anyNo;
      modal({ title: 'Recommend / Not recommend & forward to PSBTC HQ', wide: true, body: fileHead(a) + `<div class="prereq"><div><span class="${a.inspection && a.inspection.done ? 'y' : 'n'}">${icon(a.inspection && a.inspection.done ? 'check-circle' : 'x-circle', 'i-sm')}</span> ${a.inspection && a.inspection.done ? 'Inspection completed ' + fmt(a.inspection.done) : 'Inspection not done'}</div>${mds.map(([r, m]) => `<div><span class="${!m || m.decision === 'Disapproved' ? 'n' : 'y'}">${icon(!m || m.decision === 'Disapproved' ? 'x-circle' : 'check-circle', 'i-sm')}</span> ${r === 'dist_nodal' ? 'Nodal Officer' : 'Drugs Inspector'}: ${m ? esc(m.decision) : 'not reviewed'}</div>`).join('')}<div><span class="${elig ? 'y' : 'n'}">${icon(elig ? 'check-circle' : 'x-circle', 'i-sm')}</span> Annexure-I thresholds ${elig ? 'met' : 'NOT met'}</div><div><span class="y">${icon('clock', 'i-sm')}</span> District time limit: ${stageSla(a).used}/30 days</div></div>
        ${anyNo ? `<div class="alert warn" style="margin-bottom:12px">${icon('alert')}<div><b>A member has disapproved</b><span class="small">${mds.filter(([, m]) => m && m.decision === 'Disapproved').map(([r, m]) => esc((r === 'dist_nodal' ? 'Nodal Officer' : 'Drugs Inspector') + ': ' + m.remark)).join(' · ')}</span></div></div>` : ''}<div class="lbl">Committee recommendation</div>${decisionRadios('decision', [['Recommended', 'Recommended', 'Complete and eligible'], ['Recommended with conditions', 'Recommended with conditions', 'State conditions below'], ['Not recommended', 'Not recommended — return to blood centre', 'Reason & documents required']], null, { Recommended: 'All criteria verified; documents, performance and inspection found in order. Recommended for NOC.', 'Recommended with conditions': '', 'Not recommended': '' })}
        ${a.type === 'New' ? `<div class="field mt"><label for="m-geo">Geographic need & clustering</label><select id="m-geo" name="geo" class="input" data-req><option value="">— Select —</option><option>No clustering — need justified</option><option>Clustering flagged but need justified</option><option>Clustering — need not justified</option></select></div>` : ''}
        <div class="field mt"><label for="m-cond">Conditions (if any)</label><input id="m-cond" name="cond" class="input"></div>` + remarkField(elig ? 'All criteria verified; documents, performance and inspection found in order. Recommended for NOC.' : anyNo ? '' : 'Mandatory thresholds of Annexure-I not met.', 'Reasons / remarks (shown to the applicant)', { reqIf: ['Not recommended', 'Recommended with conditions'] }) + disDocsField(a, ['Not recommended']), submit: 'Record decision',
        onSubmit: (fd) => { if (fd.get('decision') === 'Not recommended') return returnToBC(a, fd); a.distRec = { decision: fd.get('decision'), remark: [fd.get('remark'), fd.get('cond') ? 'Conditions: ' + fd.get('cond') : '', fd.get('geo') || ''].filter(Boolean).join(' ') }; a.status = 'PSBTC_INTAKE'; a.dates.distFwd = TODAY; notify('psbtc_cell', `District Committee, ${D(a.district)}: ${fd.get('decision')} — ${a.fileNo} (${a.name}). Now you can examine it and list it for the State Committee.`, a.key); notify('applicant', `District Committee, ${D(a.district)}: ${fd.get('decision')} — ${a.fileNo} forwarded to PSBTC HQ. Reason: “${fd.get('remark')}”`, a.key); commit(a, 'distFwd', null, `${fd.get('decision')} — forwarded to PSBTC HQ`); }
      });
    },
    'verify-docs': (el) => {
      if (!DOC_ROLES.includes(ROLE)) return toast('Document verification is done by the District Committee members (Nodal Officer & Drugs Inspector).');
      const a = appBy(el.dataset.key);
      const all = docsFor(a); const pend = all.filter((d, i) => !d.na && !docCheck(a, d, i, ROLE));
      const prev = (d) => DOC_ROLES.filter((r) => r !== ROLE).map((r) => [r, docCheck(a, d, all.indexOf(d), r)]).filter(([, c]) => c).map(([r, c]) => `${c.st === 'verified' ? '✓' : '✗'} ${ROLE_SHORT[r]}`).join(' · ');
      modal({ title: `Verify documents (${pend.length})`, wide: true, body: fileHead(a) + `<div class="flex between flex-wrap" style="margin-bottom:8px"><p class="small muted" style="margin:0">Check each document yourself against the Annexure-I checklist and mark it <b>Verified</b> or <b>Not OK</b> — even if an earlier officer has verified it. Your check is shown to every department.</p><button type="button" class="btn btn-sm" data-act="docs-all-ok">${icon('check', 'i-sm')} Mark all remaining as Verified</button></div>
        <div class="table-wrap card" style="max-height:340px;overflow:auto"><table class="t"><thead><tr><th>Document</th><th style="width:170px">Result</th></tr></thead><tbody>${pend.map((d) => `<tr><td class="small"><b>${d.code}</b> · ${esc(d.title)}<div class="xs muted">${prev(d) ? 'Earlier: ' + esc(prev(d)) : esc(d.desc)}</div></td><td><div class="field" style="margin:0"><select class="input" name="doc_${d.code}" data-docsel data-req style="min-height:34px"><option value="">— Select —</option><option value="verified">Verified</option><option value="deficient">Not OK</option></select></div></td></tr>`).join('')}</tbody></table></div>` + remarkField('Documents verified; annual collection and VBD cross-checked with e-RaktKosh.'), submit: 'Save verification',
        onSubmit: (fd) => {
          let bad = 0; a.docChecks = a.docChecks || {}; a.docCheckDone = a.docCheckDone || {};
          pend.forEach((d) => { const v = fd.get('doc_' + d.code); (a.docChecks[d.code] = a.docChecks[d.code] || {})[ROLE] = { st: v, at: TODAY }; if (v === 'deficient') { bad++; a.docState[d.code] = 'deficient'; } else if (['pending', 'resubmitted'].includes(docStatus(a, d, all.indexOf(d)))) a.docState[d.code] = 'verified'; });
          a.docCheckDone[ROLE] = TODAY;
          if (ROLE === 'dist_nodal') a.dates.verified = a.dates.verified || TODAY;
          commit(a, ROLE === 'dist_nodal' ? 'verified' : 'docs_' + ROLE, fd.get('remark'), bad ? `${pend.length - bad} verified · ${bad} marked Not OK` : `Documents verified by ${ROLE_SHORT[ROLE]}`);
        } });
    },
    concur: (el) => {
      const a = appBy(el.dataset.key);
      if (docGate(a)) return toast(docGate(a));
      if (el.getAttribute('aria-disabled') === 'true') return toast(el.dataset.reason);
      const who = ROLE === 'dist_nodal' ? 'Nodal Officer (DACO/BTS)' : 'District Drugs Inspector';
      const okTxt = 'Documents, undertaking and inspection findings verified and found in order.';
      const nc = ROLE === 'dist_di' ? nonCompliant(a) : [];
      const ncNote = nc.length ? `<div class="alert bad" style="margin-bottom:12px">${icon('alert')}<div><b>Inspection found ${nc.length} item(s) Non-compliant — Approve is not allowed</b><span class="small">${nc.map((x) => `${esc(x.item)}: ${esc(x.obs || 'non-compliant')}`).join(' · ')}</span><span class="small" style="display:block;margin-top:4px">Disapprove and send it back: the blood centre fixes it and uploads proof; the file returns to you for re-inspection (Requirement Note, Stage 4).</span></div></div>` : '';
      modal({ title: 'Approve or disapprove', body: fileHead(a) + `<p class="small muted" style="margin-top:0"><b>Approve</b> → the file moves to the next officer (reason optional). <b>Disapprove</b> → the file goes back to the blood centre with your reason; after they re-upload the documents it comes back to <b>you</b>.</p>` + ncNote + decisionRadios('decision', [['Approved', 'Approve', nc.length ? 'Not allowed — inspection non-compliant' : 'Everything in order', nc.length], ['Approved with observations', 'Approve with observations', nc.length ? 'Not allowed — inspection non-compliant' : 'Write the observations', nc.length], ['Disapproved', 'Disapprove', 'Reason is mandatory']], 'Approved', { Approved: okTxt, 'Approved with observations': '', Disapproved: '' }) + remarkField(okTxt, 'Reason / remarks (shown to the applicant)', { reqIf: ['Disapproved', 'Approved with observations'] }) + disDocsField(a, ['Disapproved'], nc), submit: 'Record decision',
        onSubmit: (fd) => { const dec = fd.get('decision'), rem = fd.get('remark');
          if (nc.length && dec !== 'Disapproved') return toast('Approve is not allowed while inspection items are Non-compliant.');
          if (dec === 'Disapproved') return returnToBC(a, fd); a.concur[ROLE] = TODAY; a.memberDec[ROLE] = { decision: dec, remark: rem }; a.stepSince = TODAY;
          if (ROLE === 'dist_nodal' && dec !== 'Disapproved') { a.distStep = 'di'; notify('dist_di', `${R().name} (Nodal Officer) ${dec.toLowerCase()} ${a.fileNo} (${a.name}): “${rem}”. Now you can inspect and approve or disapprove.`, a.key); }
          else { a.distStep = 'chair'; notify('dist_chair', `${R().name} (${who}) ${dec.toLowerCase()} ${a.fileNo} (${a.name}): “${rem}”. ${dec === 'Disapproved' ? 'Sent to you for decision — raise the one-time deficiency or forward as Not recommended.' : 'Both members have approved. Now you can recommend and forward to PSBTC HQ.'}`, a.key); } notify('applicant', `${who}, ${D(a.district)}: ${dec} on ${a.fileNo} — “${rem}”`, a.key); commit(a, 'concur_' + ROLE, rem, `Decision recorded: ${dec}`); } });
    },

    /* PSBTC HQ */
    'list-agenda': (el) => {
      const a = appBy(el.dataset.key);
      if (docGate(a)) return toast(docGate(a));
      const ms = DB.meetings.filter((m) => m.status === 'Scheduled');
      modal({ title: 'Examine & list in State Committee agenda', body: fileHead(a) + `<div class="field"><label for="m-meet">Meeting</label><select id="m-meet" name="meeting" class="input" data-req><option value="">— Select meeting —</option>${ms.map((m) => `<option value="${m.id}">${m.id} — ${fmt(m.date)} (${weekday(m.date)})</option>`).join('')}</select><span class="hint">State-level SLA ends ${fmt(addDays(a.dates.distFwd, 60))}.</span></div>` + remarkField('Technical & administrative examination done: district recommendation, eligibility and documents in order.', 'Examination note'), submit: 'List in agenda',
        onSubmit: (fd) => { a.status = 'STATE_REVIEW'; a.meeting = fd.get('meeting'); a.dates.listed = TODAY; notify('state_member', `NOC Cell examined ${a.fileNo} (${a.name}) and listed it for meeting ${fd.get('meeting')}. Please review and record your view (approve / disapprove).`, a.key); notify('applicant', `PSBTC HQ examined ${a.fileNo} and listed it for the State Committee meeting of ${fmt((meetingBy(fd.get('meeting')) || {}).date)}.`, a.key); commit(a, 'listed', fd.get('remark'), 'Listed in agenda'); } });
    },
    'draft-noc': (el) => {
      const a = appBy(el.dataset.key);
      modal({ title: isRejectPath(a) ? 'Draft rejection order' : 'Generate NOC draft', body: fileHead(a) + `<div class="kv"><div><span>Template</span><b>${isRejectPath(a) ? 'Rejection order (reasoned)' : 'NOC — ' + a.type}</b></div><div><span>Validity</span><b>${isRejectPath(a) ? '—' : '5 years (to be confirmed)'}</b></div><div><span>Issue by</span><b>${fmt(addDays(a.dates.hmDecided, 30))}</b></div></div>${a.stateRec && a.stateRec.conditions ? `<div class="alert warn mt">${icon('alert')}<div><b>Special condition will be printed</b><span class="small">${esc(a.stateRec.conditions)}</span></div></div>` : ''}` + remarkField('Draft generated from approved template with QR and Blood Link reference; put up for e-sign.'), submit: 'Generate & send for e-sign',
        onSubmit: (fd) => { a.dates.nocDraft = TODAY; notify('state_chair', `Draft ${isRejectPath(a) ? 'rejection order' : 'NOC'} for ${a.name} awaiting your e-sign.`, a.key); commit(a, 'nocDraft', fd.get('remark'), 'Draft sent to Director for e-sign'); } });
    },

    /* State committee */
    'member-view': (el) => {
      const a = appBy(el.dataset.key);
      if (docGate(a)) return toast(docGate(a));
      const cur = a.views.state_member || {};
      modal({ title: 'Record my view', body: fileHead(a) + decisionRadios('view', [['Approve — grant', 'Approve — grant'], ['Approve — conditional', 'Approve — conditional'], ['Disapproved', 'Disapprove — return to blood centre', 'Reason & documents required'], ['Need clarification', 'Need clarification']], null, { 'Approve — grant': 'Technically eligible; indicators within NBTC norms.', 'Approve — conditional': '', Disapproved: '', 'Need clarification': '' }) + remarkField(cur.remark || 'Technically eligible; indicators within NBTC norms.', 'Reason / remarks', { reqIf: ['Disapproved', 'Need clarification', 'Approve — conditional'] }) + disDocsField(a, ['Disapproved']), submit: 'Save view',
        onSubmit: (fd) => { if (fd.get('view') === 'Disapproved') return returnToBC(a, fd); a.views.state_member = { view: fd.get('view'), remark: fd.get('remark') }; notify('state_chair', `${R().name} (State Committee member): ${fd.get('view')} on ${a.fileNo} (${a.name}) — “${fd.get('remark')}”. Now you can record the committee decision.`, a.key); commit(a, 'memberView', null, 'View recorded — sent to Chairperson'); } });
    },
    decide: (el) => {
      const a = appBy(el.dataset.key);
      if (!a.views.state_member) return toast('Waiting for the member’s view — the file reaches you after that.');
      if (docGate(a)) return toast(docGate(a));
      const vs = STATE_MEMBERS.map((x) => `<div class="rule">${icon('user', 'i-sm')}<span><b>${esc(x.name)}</b> (${esc(x.rep)}): ${a.views[x.id] ? esc(a.views[x.id].view) + (a.views[x.id].remark ? ' — ' + esc(a.views[x.id].remark) : '') : '<span class="muted">no view recorded</span>'}</span></div>`).join('');
      modal({ title: 'Record committee decision', wide: true, body: fileHead(a) + `<div class="grid g-2" style="margin-bottom:12px"><div><h4>District recommendation</h4>${recChip(a.distRec.decision)}<p class="small mt">${esc(a.distRec.remark)}</p></div><div><h4>Member views</h4>${vs}</div></div>` + decisionRadios('decision', [['Grant', 'Approve — recommend grant', 'As per NBTC norms'], ['Conditional approval', 'Approve with conditions', 'Specify conditions'], ['Disapproved', 'Disapprove — return to blood centre', 'Documents re-uploaded, then back to you'], ['Rejection', 'Reject (final) — recommend rejection', 'Not eligible; reasons required'], ['Defer', 'Defer to next meeting', 'Clarification needed']], null, { Grant: 'Examined from technical and administrative perspectives; recommendation as per NBTC norms.', 'Conditional approval': '', Disapproved: '', Rejection: '', Defer: '' }) + `<div class="field mt"><label for="m-cond">Conditions (for conditional approval)</label><input id="m-cond" name="cond" class="input"></div>` + remarkField(eligOK(a) ? 'Examined from technical and administrative perspectives; recommendation as per NBTC norms.' : 'Mandatory thresholds of Annexure-I not met.', 'Reasons / remarks (shown to the applicant)', { reqIf: ['Disapproved', 'Rejection', 'Defer', 'Conditional approval'] }) + disDocsField(a, ['Disapproved']), submit: 'Record decision',
        onSubmit: (fd) => {
          const dec = fd.get('decision');
          if (dec === 'Disapproved') return returnToBC(a, fd);
          const m = meetingBy(a.meeting) || nextMeeting();
          if (dec === 'Defer') {
            const next = DB.meetings.filter((x) => x.status === 'Scheduled' && x.date > m.date)[0];
            a.deferrals.push({ meeting: m.id, date: TODAY, remark: 'Deferred — ' + fd.get('remark') });
            a.meeting = next ? next.id : m.id;
            notify('psbtc_cell', `${a.fileNo} deferred to ${a.meeting}.`, a.key);
            save(); toast('Deferred to next meeting'); render(); return;
          }
          a.stateRec = { decision: dec, conditions: dec === 'Conditional approval' ? fd.get('cond') : '', remark: fd.get('remark') };
          a.status = 'STATE_DECIDED'; a.dates.stateDecided = TODAY;
          notify('applicant', `State Level NOC Review Committee: ${dec === 'Grant' ? 'Recommended grant' : dec === 'Rejection' ? 'Recommended rejection' : dec} — ${a.fileNo}. Reason: “${fd.get('remark')}”. Now goes for approval of Hon'ble Health Minister.`, a.key);
          commit(a, 'stateDecided', null, `Decision recorded: ${dec}`);
        } });
    },
    'put-up': (el) => {
      const a = appBy(el.dataset.key);
      modal({ title: "Put up to Hon'ble Health Minister", body: fileHead(a) + `<p>Recommendation: ${recChip(a.stateRec.decision)}</p>` + remarkField('Recommendation of State Level NOC Review Committee put up for kind approval.', 'Note for Hon\'ble HM'), submit: 'Put up',
        onSubmit: (fd) => { a.status = 'HM_APPROVAL'; a.dates.putUp = TODAY; notify('hm', `File put up for approval: ${a.name}.`, a.key); commit(a, 'putUp', fd.get('remark'), "Put up to Hon'ble HM"); } });
    },
    'put-up-all': (el) => {
      const items = meetingItems(meetingBy(el.dataset.id)).filter((a) => a.status === 'STATE_DECIDED');
      modal({ title: 'Approve minutes & put up to Hon\'ble HM', body: `<p>${items.length} decided item(s) will be put up:</p>${items.map((a) => `<div class="rule">${icon('file', 'i-sm')}<span>${esc(a.name)} — ${recChip(a.stateRec.decision)}</span></div>`).join('')}` + remarkField('Minutes approved. Recommendations put up for kind approval.'), submit: 'Approve & put up',
        onSubmit: (fd) => { items.forEach((a) => { a.status = 'HM_APPROVAL'; a.dates.putUp = TODAY; a.times.putUp = nowHM(); a.notes.putUp = fd.get('remark'); }); notify('hm', `${items.length} file(s) put up for approval by Director, PSBTC.`); save(); toast(`${items.length} file(s) put up to Hon'ble HM`, 'Minutes hash anchored on Blood Link'); render(); } });
    },
    esign: (el) => {
      const a = appBy(el.dataset.key);
      const rej = isRejectPath(a);
      modal({ title: rej ? 'E-sign rejection order' : 'E-sign & issue NOC', cls: 'btn-ok', body: fileHead(a) + `<div class="kv"><div><span>Document</span><b>${rej ? 'Rejection order' : 'NOC'} (PDF)</b></div><div><span>Signer</span><b>${esc(R().name)}</b></div><div><span>Certificate</span><b>DSC Class 3 · HSM</b></div></div><div class="field mt"><label for="m-pin">DSC token PIN</label><input id="m-pin" name="pin" type="password" class="input" data-req placeholder="Any 4–6 digits (demo)"><span class="err">Enter PIN.</span></div><p class="small muted">On signing: PDF hash is written to Blood Link, the applicant is notified, the status is pushed to ONDLS and the NOC is forwarded to DCGI/CDSCO and Joint Commissioner (Drugs).</p>` + remarkField(rej ? 'Rejection order signed and issued.' : 'NOC signed and issued.'), submit: rej ? 'Sign & issue order' : 'Sign & issue NOC',
        onSubmit: (fd) => {
          a.status = rej ? 'REJECTED' : 'NOC_ISSUED'; a.dates.issued = TODAY;
          assignNocNumbers(DB.apps);
          notify('applicant', rej ? `Rejection order issued for ${a.fileNo}.` : `NOC ${a.noc.no} issued — download from My NOCs.`, a.key);
          notify('drugs', `${rej ? 'NOC refused' : 'NOC issued'}: ${a.name} (${a.noc.no}).`, a.key);
          notify('psbtc_cell', `${a.noc.no} issued and pushed to ONDLS.`, a.key);
          commit(a, 'issued', fd.get('remark'), rej ? 'Rejection order issued' : `NOC ${a.noc.no} issued`);
        } });
    },
    'hm-approve': (el) => {
      const a = appBy(el.dataset.key);
      if (docGate(a)) return toast(docGate(a));
      modal({ title: 'Approve recommendation', cls: 'btn-ok', body: fileHead(a) + `<p>State Committee recommendation: ${recChip(a.stateRec.decision)}${a.stateRec.conditions ? `<br><span class="small">${esc(a.stateRec.conditions)}</span>` : ''}</p><p class="small muted">PSBTC must issue the final ${isRejectPath(a) ? 'order' : 'NOC'} within 1 month (by ${fmt(addDays(TODAY, 30))}).</p>` + remarkField('Approved as recommended by the State Level NOC Review Committee.'), submit: 'Approve',
        onSubmit: (fd) => { a.status = 'NOC_ISSUANCE'; a.dates.hmDecided = TODAY; a.hmRec = { decision: 'Approved', remark: fd.get('remark') }; notify('applicant', `Hon'ble Health Minister approved the recommendation on ${a.fileNo}. PSBTC will issue the final ${isRejectPath(a) ? 'order' : 'NOC'} within 30 days.`, a.key); notify('psbtc_cell', `Approved by Hon'ble HM: ${a.name} — issue within 30 days.`, a.key); notify('state_chair', `Hon'ble HM approved ${a.fileNo}.`, a.key); commit(a, 'hmDecided', fd.get('remark'), 'Approved — sent to PSBTC for issuance'); } });
    },
    'hm-disapprove': (el) => {
      const a = appBy(el.dataset.key);
      if (docGate(a)) return toast(docGate(a));
      modal({ title: 'Disapprove — return to blood centre', cls: 'btn-danger', body: fileHead(a) + `<p>State Committee recommendation: ${recChip(a.stateRec.decision)}</p><div class="alert warn">${icon('alert')}<div><b>The file goes back to the blood centre</b><span class="small">They see your reason and re-upload the documents you select. The file then comes back to you for approval.</span></div></div>` + disDocsField(a) + remarkField('', 'Reason for disapproval (shown to the blood centre)', { req: true }), submit: 'Disapprove & return',
        onSubmit: (fd) => { if (fd.getAll('dis_doc').length) return returnToBC(a, fd); a.status = 'NOC_ISSUANCE'; a.dates.hmDecided = TODAY; a.hmRec = { decision: 'Disapproved', remark: fd.get('remark') }; notify('applicant', `Hon'ble Health Minister disapproved ${a.fileNo}. Reason: “${fd.get('remark')}”`, a.key); notify('psbtc_cell', `Disapproved by Hon'ble HM: ${a.name} — issue rejection order within 30 days.`, a.key); notify('state_chair', `Hon'ble HM disapproved ${a.fileNo}.`, a.key); commit(a, 'hmDecided', fd.get('remark'), 'Disapproved — rejection order to be issued'); } });
    },
    'hm-return': (el) => {
      const a = appBy(el.dataset.key);
      modal({ title: 'Return to PSBTC with remarks', cls: 'btn-primary', body: fileHead(a) + remarkField('', 'Remarks / clarification sought', { req: true }), submit: 'Return file',
        onSubmit: (fd) => { a.log = a.log || []; a.log.push({ date: a.dates.stateDecided, who: 'committee', to: 'Director, PSBTC', action: `State Committee recommendation: ${a.stateRec.decision} (superseded)`, remark: a.stateRec.remark || '', tone: 'info' }, { date: a.dates.putUp, who: 'director', to: "Hon'ble Health Minister", action: "Put up to Hon'ble Health Minister", remark: a.notes.putUp || 'Put up for approval.', tone: 'info' }); a.status = 'STATE_REVIEW'; a.returned = { date: TODAY, remark: fd.get('remark') }; a.stateRec = undefined; a.dates.stateDecided = undefined; a.dates.putUp = undefined; a.meeting = (nextMeeting() || {}).id; notify('state_chair', `Hon'ble HM returned ${a.fileNo}: ${fd.get('remark')}`, a.key); notify('applicant', `Hon'ble Health Minister returned ${a.fileNo} to the State Committee for clarification.`, a.key); notify('psbtc_cell', `Returned by Hon'ble HM: ${a.fileNo}.`, a.key); commit(a, 'returned', null, 'File returned to State Committee'); } });
    },
    ack: (el) => {
      const a = appBy(el.dataset.key);
      modal({ title: 'Acknowledge NOC', body: fileHead(a) + `<p class="small">NOC ${esc(a.noc.no)} will be taken on record for processing of the licence under Form 27-C.</p>` + remarkField('NOC taken on record for licence processing.'), submit: 'Acknowledge',
        onSubmit: (fd) => { a.dates.ack = TODAY; notify('psbtc_cell', `Drugs Control acknowledged ${a.noc.no}.`, a.key); commit(a, 'ack', fd.get('remark'), 'Acknowledged'); } });
    },

    /* Applicant reply */
    'resp-upload': (el) => { const k = el.dataset.key, c = el.dataset.code; RESP[k] = RESP[k] || {}; RESP[k][c] = `${c}_revised.pdf`; toast(`${c}_revised.pdf uploaded`, 'SHA-256 ' + shortHash(hex64(k + c + 'v2'))); render(); },
    'resp-submit': (el) => {
      const a = appBy(el.dataset.key), r = RESP[a.key] || {};
      if (a.status === 'RETURNED' && a.ret) {
        const ret = a.ret, who = ret.role;
        const miss = ret.items.filter((x) => !r[x.code]);
        if (miss.length) { toast(`Upload the corrected documents for: ${miss.map((x) => x.code).join(', ')}`); return; }
        ret.items.forEach((x) => { a.docState[x.code] = 'resubmitted'; if (a.docChecks) delete a.docChecks[x.code]; });
        a.status = ret.from.status; if (ret.from.distStep) a.distStep = ret.from.distStep; a.stepSince = TODAY;
        if (a.docCheckDone) delete a.docCheckDone[who];
        if (who === 'state_member') delete a.views.state_member;
        if (who === 'dist_di' && a.inspection && a.inspection.done && nonCompliant(a).length) { // Stage 4: re-inspection after compliance
          const nc = nonCompliant(a);
          a.inspection.history = (a.inspection.history || []).concat([{ done: a.inspection.done, obs: a.inspection.obs }]);
          a.log = a.log || []; a.log.push({ date: a.inspection.done, who: 'di', to: 'Blood centre', action: 'Inspection: items non-compliant — re-inspection after compliance', remark: nc.map((x) => `${x.item}: ${x.obs}`).join(' · '), tone: 'warn' });
          a.inspection.done = undefined; a.inspection.obs = [];
        }
        const replies = ret.items.map((x) => r['t_' + x.code]).filter(Boolean).join(' | ');
        const h = a.returns[a.returns.length - 1]; h.resubAt = TODAY; h.reply = replies;
        a.ret = null;
        notify(who, `${a.name} re-uploaded the documents you disapproved on ${a.fileNo} (${h.items.join(', ')}). Please verify them again and approve or disapprove.`, a.key);
        location.hash = '#/app/' + a.key;
        commit(a, 'resub_' + (a.returns.length - 1), replies || 'Corrected documents uploaded.', `Resubmitted — sent back to ${ROLE_SHORT[who]}`);
        return;
      }
      const missing = a.deficiency.items.filter((x) => !r[x.code]);
      if (missing.length) { toast(`Upload revised documents for: ${missing.map((x) => x.code).join(', ')}`); return; }
      a.deficiency.items.forEach((x) => { a.docState[x.code] = 'resubmitted'; if (a.docChecks) delete a.docChecks[x.code]; });
      a.status = 'DIST_SCRUTINY'; a.dates.defReplied = TODAY;
      a.log = a.log || [];
      Object.entries(a.concur).forEach(([r, dt]) => { const m = memberDecOf(a, r); a.log.push({ date: dt, who: r === 'dist_nodal' ? 'nodal' : 'di', to: 'Chairperson', action: `${m.decision === 'Disapproved' ? 'Disapproved' : 'Approved'} by member (before deficiency)`, remark: m.remark, tone: m.decision === 'Disapproved' ? 'bad' : 'ok' }); });
      a.concur = {}; a.memberDec = {}; a.distStep = 'nodal'; a.stepSince = TODAY;
      if (a.inspection && a.inspection.done && nonCompliant(a).length) { // Stage 4: re-inspection after compliance
        const nc = nonCompliant(a);
        a.inspection.history = (a.inspection.history || []).concat([{ done: a.inspection.done, obs: a.inspection.obs }]);
        a.log.push({ date: a.inspection.done, who: 'di', to: 'Chairperson', action: 'Inspection: items non-compliant — re-inspection after compliance', remark: nc.map((x) => `${x.item}: ${x.obs}`).join(' · '), tone: 'warn' });
        a.inspection.done = undefined; a.inspection.obs = [];
      }
      notify('dist_nodal', `Applicant replied to the deficiency on ${a.fileNo} (${a.name}). Please verify the resubmitted documents and approve or disapprove.`, a.key);
      notify('dist_chair', `Deficiency reply received on ${a.fileNo} — sent to Nodal Officer for verification.`, a.key);
      const replies = a.deficiency.items.map((x) => r['t_' + x.code]).filter(Boolean).join(' | ');
      location.hash = '#/app/' + a.key;
      commit(a, 'defReplied', replies || 'Revised documents uploaded against all deficiency points.', 'Reply submitted to District Committee');
    },

    /* Wizard */
    'wiz-next': () => { UI.wiz.step++; render(); window.scrollTo(0, 0); },
    'wiz-back': () => { UI.wiz.step = Math.max(1, UI.wiz.step - 1); render(); },
    'wiz-reset': () => { wizInit(); render(); },
    'wiz-upload': (el) => { UI.wiz.uploads[el.dataset.code] = `${el.dataset.code}.pdf`; render(); },
    'wiz-upload-all': () => { docsFor(wizApp()).filter((d) => !d.na).forEach((d) => { UI.wiz.uploads[d.code] = UI.wiz.uploads[d.code] || `${d.code}.pdf`; }); toast('All documents uploaded and hashed (demo)'); render(); },
    'wiz-submit': () => {
      const w = UI.wiz;
      DB.seq[w.district] = (DB.seq[w.district] || 0) + 1;
      const no = pad(DB.seq[w.district], 4);
      const key = `${w.district.toLowerCase()}-${no}-n`;
      const a = { key, fileNo: `BC-NOC/${w.district}/2026/${no}`, ondls: w.ondls, owner: R().owner, name: w.name, district: w.district, address: w.address, cat: w.cat, type: w.type, fac: Object.keys(w.fac).filter((k) => w.fac[k]), beds: +w.beds || null, units: +w.units, vbd: w.type === 'Renewal' ? +w.vbd : null, comp: w.type === 'Renewal' && w.fac.BCSU ? +w.comp : null, licNo: w.type === 'Renewal' ? w.licNo : undefined, licExpiry: w.type === 'Renewal' ? w.licExpiry : undefined, status: 'SUBMITTED', dates: { submitted: TODAY }, notes: {}, times: { submitted: nowHM() }, docState: {}, views: {}, concur: {}, memberDec: {}, deferrals: [], org: CATEGORIES[w.cat].legal ? { years: +w.orgYears, family: w.family === 'yes', moa: w.moa === 'yes', audited: w.audited === 'yes' } : undefined };
      if (w.type === 'Renewal') a.perf = JSON.parse(JSON.stringify(SEED_APPS[0].perf));
      if (w.type === 'New') a.geo = { nearby: [[`Govt. Blood Centre, Civil Hospital ${D(w.district)}`, 4.5]], population: '—', clustering: 'To be assessed by District Committee' };
      DB.apps.unshift(a);
      notify('dist_chair', `New application ${a.fileNo} (${a.name}) awaiting acceptance.`, a.key);
      notify('applicant', `Application ${a.fileNo} submitted. SMS & e-mail sent with file number.`, a.key);
      UI.wiz = null;
      location.hash = '#/app/' + key;
      save();
      handoff(a, `Submitted — file no. ${a.fileNo}`, 'Blood Link tx ' + shortHash(txOf(key + 'submitted')));
    }
  };

  /* ================= Router ================= */
  function render() {
    const hash = location.hash.replace(/^#\/?/, '') || 'login';
    const [page, p1, p2] = hash.split('/');
    const root = $('#app');
    $('#tip').hidden = true;
    if (page === 'verify' && !ROLE) { root.innerHTML = renderVerify(p1); bindPage(); return; }
    if (!ROLE || page === 'login') {
      if (ROLE && page === 'login') { location.hash = '#/dashboard'; return; }
      root.innerHTML = renderLogin(); bindPage(); return;
    }
    const views = {
      dashboard: () => ({ applicant: dashApplicant, applicant2: dashApplicant, applicant3: dashApplicant, dist_chair: dashDistrict, dist_nodal: dashDistrict, dist_di: dashDistrict, psbtc_cell: dashCell, state_chair: dashStateChair, state_member: dashStateMember, hm: dashHM, oversight: pageMIS, drugs: dashDrugs, admin: dashAdmin }[ROLE])(),
      applications: pageApplications, app: () => pageApp(p1, p2), respond: () => pageRespond(p1), new: pageNew, certificates: pageCertificates,
      inspections: pageInspections, meetings: pageMeetings, meeting: () => pageMeeting(p1), issuance: pageIssuance, renewals: pageRenewals,
      mis: pageMIS, audit: pageAudit, committees: pageCommittees, rules: pageRules, criteria: pageCriteria, guidelines: pageGuidelines,
      notifications: pageNotifications, noc: () => pageNoc(p1), verify: () => pageVerify(p1)
    };
    const fn = views[page] || views.dashboard;
    const navKey = page === 'noc' && isApp(ROLE) ? 'certificates' : page === 'app' || page === 'respond' || page === 'noc' ? 'applications' : page === 'meeting' ? 'meetings' : page;
    root.innerHTML = renderShell(navKey, fn());
    bindPage();
  }

  function bindPage() {
    const lf = $('#login-form');
    if (lf) lf.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!UI.otp) { UI.otp = true; render(); setTimeout(() => { const o = $('#lo'); if (o) o.focus(); }, 0); return; }
      ROLE = UI.loginTab === 'bc' ? UI.pickBc : UI.pickRole;
      localStorage.setItem(ROLE_KEY, ROLE); UI.otp = false; UI.filters = {}; UI.wiz = null;
      location.hash = '#/dashboard';
      toast(`Signed in as ${ROLES[ROLE].label}`);
    });
    const vf = $('#verify-form');
    if (vf) vf.addEventListener('submit', (e) => { e.preventDefault(); const v = $('#vq').value.trim(); location.hash = '#/verify/' + encodeURIComponent(v); });
    const gs = $('#gsearch');
    if (gs) gs.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const q = gs.value.trim().toLowerCase(); if (!q) return;
      const hits = visibleApps().filter((a) => [a.fileNo, a.name, a.ondls].some((s) => s.toLowerCase().includes(q)));
      if (hits.length === 1) location.hash = '#/app/' + hits[0].key;
      else { UI.filters = { q: gs.value.trim() }; location.hash = '#/applications'; render(); }
    });
  }

  /* ---------- Global delegated events ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-act]');
    if (t && ACT[t.dataset.act] && t.tagName !== 'SELECT') {
      if (t.dataset.act !== 'modal-bg') e.preventDefault();
      if (t.getAttribute('aria-disabled') === 'true' && !['deficiency', 'forward', 'concur'].includes(t.dataset.act)) { toast(t.dataset.reason || 'Not available'); return; }
      ACT[t.dataset.act](t, e);
      return;
    }
    const row = e.target.closest('tr[data-href]');
    if (row && !e.target.closest('a,button')) { location.hash = row.dataset.href; return; }
    if (UI.bell && !e.target.closest('.dropdown')) { UI.bell = false; render(); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && $('#modal-root').innerHTML) closeModal();
    if (e.key === 'Enter' && e.target.matches('tr[data-href]')) location.hash = e.target.dataset.href;
  });
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.type === 'radio') { const f = t.closest('.field'); if (f) f.classList.remove('invalid'); }
    if (t.type === 'radio' && t.closest('#modal-root')) $$('#modal-root [data-when]').forEach((g) => { g.hidden = !JSON.parse(g.dataset.when).includes(t.value); });
    if (t.type === 'radio' && t.closest('[data-remark-map]')) { const map = JSON.parse(t.closest('[data-remark-map]').dataset.remarkMap); const ta = $('#m-remark'), sg = $('#modal-root [data-act="use-suggest"]'); if (ta && t.value in map) { ta.placeholder = map[t.value] ? 'e.g. ' + map[t.value] : 'Write the reason — it is shown to the applicant and recorded in the audit trail'; if (sg) { sg.dataset.text = map[t.value]; sg.hidden = !map[t.value]; } } return; }
    if (t.matches('[data-docsel]')) { const f = t.closest('.field'); if (f) f.classList.remove('invalid'); return; }
    if (t.matches('[data-act="switch-role"]')) { ROLE = t.value; localStorage.setItem(ROLE_KEY, ROLE); UI.filters = {}; UI.bell = false; UI.wiz = null; location.hash = '#/dashboard'; render(); toast(`Switched to ${ROLES[ROLE].label}`); return; }
    if (t.matches('[data-filter]') && t.tagName === 'SELECT') { UI.filters[t.dataset.filter] = t.value; const b = $('#list-body'); if (b) b.innerHTML = appTable(filterList(visibleApps())); return; }
    if (t.matches('[data-wiz]') && (t.type === 'radio' || t.tagName === 'SELECT')) { UI.wiz[t.dataset.wiz] = t.value; render(); return; }
    if (t.matches('[data-wiz-fac]')) { UI.wiz.fac[t.dataset.wizFac] = t.checked; render(); return; }
    if (t.matches('[data-wiz-chk]')) { UI.wiz[t.dataset.wizChk] = t.checked; render(); return; }
    if (t.matches('[data-wiz]') && t.type === 'date') { UI.wiz[t.dataset.wiz] = t.value; render(); }
  });
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.matches('[data-filter="q"]')) { UI.filters.q = t.value; const b = $('#list-body'); if (b) b.innerHTML = appTable(filterList(visibleApps())); return; }
    if (t.matches('[data-wiz]') && t.type !== 'radio' && t.type !== 'date' && t.tagName !== 'SELECT') { UI.wiz[t.dataset.wiz] = t.value; const live = $('#elig-live'); if (live) live.innerHTML = wizEligHtml(); return; }
    if (t.matches('[data-resp]')) { const k = (location.hash.split('/')[2]); RESP[k] = RESP[k] || {}; RESP[k]['t_' + t.dataset.resp] = t.value; }
  });
  /* Tooltip */
  const tip = $('#tip');
  document.addEventListener('mouseover', (e) => { const t = e.target.closest('[data-tip]'); if (!t) { tip.hidden = true; return; } tip.textContent = t.getAttribute('data-tip'); tip.hidden = false; });
  document.addEventListener('mousemove', (e) => { if (!tip.hidden) { tip.style.left = Math.min(e.clientX + 14, window.innerWidth - 270) + 'px'; tip.style.top = e.clientY + 14 + 'px'; } });

  window.addEventListener('hashchange', () => { UI.navOpen = false; render(); const m = $('#main'); if (m) m.focus({ preventScroll: true }); window.scrollTo(0, 0); });

  /* ---------- Boot ---------- */
  load();
  window.PSBTC_TEST = { db: () => DB, save }; // used only by the automated demo tests
  ROLE = localStorage.getItem(ROLE_KEY);
  if (ROLE && !ROLES[ROLE]) ROLE = null;
  render();
})();
