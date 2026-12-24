/* Static demo data for the PSBTC Blood Centre NOC prototype.
   All blood centres, officers and figures are fictitious.
   Rules and criteria follow: Letter No. PSBTC/2026/141 dt 30.03.2026,
   Annexure-I (Criteria for NOC) and Annexure-II (Two-Tier Scrutiny Mechanism). */

window.TODAY_ISO = '2026-12-24';

window.DISTRICTS = {
  ASR: 'Amritsar', BNL: 'Barnala', BTI: 'Bathinda', FDK: 'Faridkot', FGS: 'Fatehgarh Sahib',
  FZK: 'Fazilka', FZR: 'Ferozepur', GSP: 'Gurdaspur', HSP: 'Hoshiarpur', JAL: 'Jalandhar',
  KPT: 'Kapurthala', LDH: 'Ludhiana', MLK: 'Malerkotla', MNS: 'Mansa', MGA: 'Moga',
  PTK: 'Pathankot', PTA: 'Patiala', RPR: 'Rupnagar', SAS: 'SAS Nagar (Mohali)', SBS: 'SBS Nagar',
  SGR: 'Sangrur', SMS: 'Sri Muktsar Sahib', TTN: 'Tarn Taran'
};

/* Fictitious Civil Surgeons (Chairpersons, District Level Scrutiny Committees) */
window.CIVIL_SURGEONS = {
  ASR: 'Dr. Kuldeep Singh Bains', BNL: 'Dr. Anita Goyal', BTI: 'Dr. Jaswinder Singh Gill', FDK: 'Dr. Meenu Arora',
  FGS: 'Dr. Paramjit Kaur', FZK: 'Dr. Rakesh Bhatia', FZR: 'Dr. Navdeep Sidhu', GSP: 'Dr. Harbhajan Lal',
  HSP: 'Dr. Sunita Rana', JAL: 'Dr. Amarjit Singh Cheema', KPT: 'Dr. Ritu Malhotra', LDH: 'Dr. Rajinder Pal Singh',
  MLK: 'Dr. Iqbal Mohammad', MNS: 'Dr. Gurmeet Kaur Brar', MGA: 'Dr. Sanjeev Kumar', PTK: 'Dr. Vandana Sharma',
  PTA: 'Dr. Manpreet Singh Virk', RPR: 'Dr. Neelam Jain', SAS: 'Dr. Ashok Kumar Thakur', SBS: 'Dr. Balwinder Singh',
  SGR: 'Dr. Kamaljit Kaur', SMS: 'Dr. Ranjit Singh Dhillon', TTN: 'Dr. Pooja Mehta'
};

window.ROLES = {
  applicant: {
    group: 'Blood Centre', label: 'Blood Centre 1 — Sunrise Multispeciality', icon: 'droplet',
    name: 'Dr. Harpreet Kaur', initials: 'HK', designation: 'Blood Transfusion Officer (In-charge)',
    office: 'Sunrise Multispeciality Hospital Blood Centre', district: 'LDH', user: 'sunrise.bc.ldh', owner: 'sunrise',
    tagline: 'Private hospital-based · Licence PB/LDH/BC/2017/031'
  },
  applicant2: {
    group: 'Blood Centre', label: 'Blood Centre 2 — Ludhiana Lifecare', icon: 'droplet',
    name: 'Dr. Navdeep Gill', initials: 'NG', designation: 'Blood Transfusion Officer',
    office: 'Ludhiana Lifecare Hospital Blood Centre', district: 'LDH', user: 'lifecare.bc.ldh', owner: 'lifecare',
    tagline: 'Private hospital-based · Licence PB/LDH/BC/2018/057',
    centre: { cat: 'PVT_HOSP', type: 'Renewal', name: 'Ludhiana Lifecare Hospital Blood Centre', address: 'Pakhowal Road, Ludhiana – 141002', ondls: 'ONDLS/PB/27C/2026/12251', licNo: 'PB/LDH/BC/2018/057', licExpiry: '2027-07-31', fac: { 'Whole Blood': true, BCSU: true, Apheresis: true }, beds: 200, units: 5120, vbd: 94.1, comp: 91.0 }
  },
  applicant3: {
    group: 'Blood Centre', label: 'Blood Centre 3 — Sarbat Sehat Charitable', icon: 'droplet',
    name: 'Sh. Gurdeep Singh Grewal', initials: 'GG', designation: 'Secretary, Sarbat Sehat Charitable Trust',
    office: 'Sarbat Sehat Charitable Hospital Blood Centre', district: 'LDH', user: 'sarbat.bc.khanna', owner: 'sarbat',
    tagline: 'Charitable hospital-based · applying for a new blood centre',
    centre: { cat: 'CHAR_HOSP', type: 'New', name: 'Sarbat Sehat Charitable Hospital Blood Centre', address: 'GT Road, Khanna, Ludhiana – 141401', ondls: 'ONDLS/PB/27C/2026/12252', licNo: '', licExpiry: '', fac: { 'Whole Blood': true, BCSU: false, Apheresis: false }, beds: 75, units: 2400, orgYears: 6 }
  },
  dist_chair: {
    group: 'District Level Scrutiny Committee (Tier-I)', label: 'Civil Surgeon — Chairperson', icon: 'landmark',
    name: 'Dr. Rajinder Pal Singh', initials: 'RS', designation: 'Civil Surgeon, Ludhiana',
    office: 'District Level Scrutiny Committee, Ludhiana', district: 'LDH', user: 'cs.ludhiana'
  },
  dist_nodal: {
    group: 'District Level Scrutiny Committee (Tier-I)', label: 'Nodal Officer (DACO/BTS) — Member', icon: 'clipboard',
    name: 'Dr. Simranjit Kaur', initials: 'SK', designation: 'District Programme Officer / Nodal Officer (DACO/BTS), Ludhiana',
    office: 'District Level Scrutiny Committee, Ludhiana', district: 'LDH', user: 'nodal.bts.ludhiana'
  },
  dist_di: {
    group: 'District Level Scrutiny Committee (Tier-I)', label: 'District Drugs Inspector — Member', icon: 'shield',
    name: 'Mr. Gurpreet Singh Sandhu', initials: 'GS', designation: 'District Drugs Inspector, Ludhiana',
    office: 'District Level Scrutiny Committee, Ludhiana', district: 'LDH', user: 'di.ludhiana'
  },
  psbtc_cell: {
    group: 'PSBTC Headquarters', label: 'NOC Cell, PSBTC HQ', icon: 'inbox',
    name: 'Ms. Neha Sharma', initials: 'NS', designation: 'Deputy Director (BTS), NOC Cell',
    office: 'PSBTC Headquarters, Chandigarh', user: 'noc.cell.psbtc'
  },
  state_chair: {
    group: 'State Level NOC Review Committee (Tier-II)', label: 'Spl. Secretary H&FW-cum-Director PSBTC — Chairperson', icon: 'gavel',
    name: 'Sh. Arvind K. Mehra, IAS', initials: 'AM', designation: 'Special Secretary Health & FW-cum-Director, PSBTC',
    office: 'State Level NOC Review Committee, PSBTC HQ', user: 'director.psbtc'
  },
  state_member: {
    group: 'State Level NOC Review Committee (Tier-II)', label: 'Expert Member — Transfusion Medicine', icon: 'users',
    name: 'Dr. Kavita Bansal', initials: 'KB', designation: 'Professor & Head, Transfusion Medicine (Expert Member)',
    office: 'State Level NOC Review Committee, PSBTC HQ', user: 'member.tm'
  },
  hm: {
    group: 'Government of Punjab', label: "Hon'ble Health Minister, Punjab", icon: 'badge',
    name: "Hon'ble Health Minister", initials: 'HM', designation: 'Health Minister, Punjab (Approving Authority)',
    office: "Office of the Hon'ble Health Minister, Punjab", user: 'hm.office'
  },
  oversight: {
    group: 'Government of Punjab', label: 'Principal Secretary Health & FW (view only)', icon: 'chart',
    name: 'Office of PSHFW', initials: 'PS', designation: 'Principal Secretary, Health & Family Welfare',
    office: 'Department of Health & Family Welfare, Punjab', user: 'pshfw'
  },
  drugs: {
    group: 'Drugs Control Administration', label: 'Joint Commissioner (Drugs) — Licensing', icon: 'file-check',
    name: 'Office of Joint Commissioner (Drugs)', initials: 'JC', designation: 'Joint Commissioner (Drugs), Punjab',
    office: 'Drugs Control Administration, Punjab', user: 'jc.drugs'
  },
  admin: {
    group: 'System', label: 'Super Admin (PSBTC IT Cell)', icon: 'settings',
    name: 'PSBTC IT Cell', initials: 'IT', designation: 'System Administrator',
    office: 'PSBTC Headquarters, Chandigarh', user: 'admin.psbtc'
  }
};

/* Other State Committee members (views recorded in meetings) */
window.STATE_MEMBERS = [
  { id: 'state_member', name: 'Dr. Kavita Bansal', rep: 'Transfusion Medicine expert' },
  { id: 'dc_rep', name: 'Sh. Harish Kumar', rep: 'Drugs Control Administration' },
  { id: 'bts_rep', name: 'Dr. Inderjit Kaur', rep: 'Blood Transfusion Services (PSACS)' }
];

window.CATEGORIES = {
  PVT_HOSP: {
    label: 'Private Hospital-based Blood Centre', short: 'Private hospital-based',
    allowNew: true, allowRenewal: true, minBeds: 50, minUnits: 2000, vbd: 90, comp: 80,
    legal: false, msw: false, annex: 'Annexure-I (Part 1)'
  },
  CHAR_HOSP: {
    label: 'Charitable Hospital-based Blood Centre', short: 'Charitable hospital-based',
    allowNew: true, allowRenewal: true, minBeds: 50, minUnits: 2000, vbd: 90, comp: 80,
    legal: true, msw: true, annex: 'Annexure-I (Part 2)'
  },
  SA_NGO: {
    label: 'Stand-alone Blood Centre (Charitable / Voluntary NGO)', short: 'Stand-alone (NGO)',
    allowNew: false, allowRenewal: true, minBeds: null, minUnits: 2000, vbd: 95, comp: 80,
    legal: true, msw: true, annex: 'Annexure-I (Part 3)'
  }
};

/* Annexure-I B: criteria 1–24 for hospital-based centres */
window.CRITERIA_HOSP = [
  ['B1', 'Institutional capacity & clinical workload', 'Min. 50 beds; bed occupancy & overall clinical workload'],
  ['B2', 'Availability of clinical specialties', 'Medicine, Surgery, OBG, Anaesthesia, Orthopaedics, Emergency/Trauma'],
  ['B3', 'Qualified hospital manpower', 'Registered Surgeons, Anaesthetists, Physicians, Nursing staff'],
  ['B4', 'Projected requirement of blood & components', 'Min. 2000 units annually (patient load, occupancy, surgical workload)'],
  ['B5', 'Blood centre medical & technical staff', 'MO (In-charge), Technical Supervisor, Lab Technicians, Nursing/support staff'],
  ['B6', 'Infrastructure & area requirements', 'Layout plan; Whole Blood ≥100 sqm, BCSU +50 sqm, Apheresis +10 sqm'],
  ['B7', 'Equipment availability', 'Mandatory equipment as per D&C Rules with supporting proof'],
  ['B8', 'Blood Component Separation Unit (if applicable)', 'Equipment as per Schedule F, D&C Act'],
  ['B9', 'Apheresis facility (if proposed)', 'Machine details, trained manpower, SOPs, safety arrangements'],
  ['B10', 'Standard Operating Procedures', 'Donor selection, collection, TTI testing, storage, issue, haemovigilance, cold chain, QC'],
  ['B11', 'Surgical load indicators', 'Major & minor surgeries — monthly and annual'],
  ['B12', 'Biomedical waste management', 'Valid authorisation & agreement with authorised agency'],
  ['B13', 'Processing charges compliance', 'As per NBTC/DGHS norms'],
  ['B14', 'Compliance undertaking', 'Adherence to NBTC/DGHS/PSBTC directions'],
  ['B15', 'Legal status of hospital', 'Valid ownership/registration documents'],
  ['B16', 'Building status', 'Ownership/lease documents of premises'],
  ['B17', 'Records & registers', 'Maintained as per D&C Rules'],
  ['B18', 'AMC/CAMC of equipment', 'Valid maintenance contracts'],
  ['B19', 'Display requirements', 'Colour coding and rate display as per norms'],
  ['B20', 'Location & accessibility', 'Complete address with connectivity details'],
  ['B21', 'Nearby blood centres', 'Details with distance from existing centres'],
  ['B22', 'Population coverage', 'Population data of service area'],
  ['B23', 'Public need justification', 'Patient-care needs (and avoidance of clustering)'],
  ['B24', 'Statutory compliance & readiness', 'Full compliance and operational readiness']
];

/* Annexure-I Part 3 B: criteria for existing stand-alone NGO blood centres */
window.CRITERIA_SA = [
  ['S1', 'Institutional capacity & service area', 'Defined service area; evidence of regular supply to hospitals'],
  ['S2', 'Voluntary blood donation network', 'Outdoor camps; engagement with NGOs, institutions, industry'],
  ['S3', 'Blood centre medical & technical staff', 'MO, Technical Supervisor, Lab Technicians, Nursing, MSW & Counsellor'],
  ['S4', 'Infrastructure & area requirements', 'Layout plan; Whole Blood ≥100 sqm, BCSU +50, Apheresis +10'],
  ['S5', 'Equipment availability', 'Mandatory equipment as per D&C Rules'],
  ['S6', 'BCSU (if applicable)', 'Equipment, or undertaking to establish within 2 years'],
  ['S7', 'Apheresis facility (if applicable)', 'Machine details, trained manpower, SOPs'],
  ['S8', 'Standard Operating Procedures', 'Donor selection to QC'],
  ['S9', 'Blood collection & supply indicators', 'Annual collection ≥2000; supply records'],
  ['S10', 'Biomedical waste management', 'Valid authorisation & agreement'],
  ['S11', 'Processing charges compliance', 'As per NBTC/DGHS norms / subsidised'],
  ['S12', 'Compliance undertaking', 'Adherence to NBTC/DGHS/PSBTC directions'],
  ['S13', 'Legal status of organisation', 'Valid registration documents'],
  ['S14', 'Building status', 'Ownership/lease documents'],
  ['S15', 'Records & registers', 'As per D&C Rules'],
  ['S16', 'AMC/CAMC of equipment', 'Valid maintenance contracts'],
  ['S17', 'Display requirements', 'Colour coding and rate display'],
  ['S18', 'Location & accessibility', 'Address with connectivity details'],
  ['S19', 'Nearby blood centres', 'Distance from existing centres'],
  ['S20', 'Population coverage', 'Population data of service area'],
  ['S21', 'Public need justification', 'Demand–supply gap; avoidance of clustering'],
  ['S22', 'Linkages with hospitals', 'MoUs/arrangements for supply'],
  ['S23', 'Statutory compliance & readiness', 'Full compliance and operational readiness'],
  ['S24', 'Timely submission of application', 'At least 6 months prior to licence expiry']
];

window.CHARITABLE_LEGAL = [
  ['L1', 'Registration as charitable/voluntary organisation', 'Registration certificate under applicable law'],
  ['L2', 'Organisation age ≥ 2 years; not family-controlled', 'Declaration with list of trustees/members'],
  ['L3', 'Memorandum of Association', 'Objectives include healthcare / blood transfusion services'],
  ['L4', 'Audited financial statements (last 2 years)', 'Showing social-accountability activities']
];

window.COMMON_DOCS = [
  ['F27C', 'ONDLS Form 27-C acknowledgement', 'Licence application reference on statedrugs.gov.in'],
  ['UND', 'Undertaking on letterhead', 'Willingness to abide by Annexure-I conditions'],
  ['LIC', 'Current blood centre licence', 'Renewal only'],
  ['PI', 'Performance indicators report (last 5 years)', 'Renewal only — Annexure-I C.2']
];

/* Renewal performance indicators (Annexure-I C.2 / Part 3 B.25) */
window.PERF_INDICATORS = [
  { k: 'collection', label: 'Annual blood & component collection', norm: '≥ 2000 units', test: (v) => v >= 2000, fmt: (v) => v.toLocaleString('en-IN') },
  { k: 'vbd', label: 'Voluntary blood donation', norm: '≥ 90% (95% stand-alone)', test: (v, c) => v >= (c === 'SA_NGO' ? 95 : 90), fmt: (v) => v + '%' },
  { k: 'comp', label: 'Component separation', norm: '≥ 80%', test: (v) => v >= 80, fmt: (v) => v + '%' },
  { k: 'tti', label: 'TTI sero-reactivity', norm: '≤ national benchmark (1.5%)*', test: (v) => v <= 1.5, fmt: (v) => v + '%' },
  { k: 'discardWB', label: 'Discard rate — whole blood', norm: '≤ 5%', test: (v) => v <= 5, fmt: (v) => v + '%' },
  { k: 'discardComp', label: 'Discard rate — components', norm: '≤ 7%', test: (v) => v <= 7, fmt: (v) => v + '%' },
  { k: 'counsel', label: 'Counselling & referral of sero-reactive donors', norm: '100%', test: (v) => v >= 100, fmt: (v) => v + '%' },
  { k: 'bcsu', label: 'BCSU utilisation', norm: '≥ 80%', test: (v) => v >= 80, fmt: (v) => v + '%' },
  { k: 'haemo', label: 'Haemovigilance compliance', norm: '100%', test: (v) => v >= 100, fmt: (v) => v + '%' },
  { k: 'erk', label: 'e-RaktKosh reporting & daily stock updation', norm: '100%', test: (v) => v >= 100, fmt: (v) => v + '%' },
  { k: 'eqas', label: 'EQAS/BEQAS participation', norm: '100%', test: (v) => v >= 100, fmt: (v) => v + '%' }
];

function perf(collection, vbd, comp, erk) {
  return {
    years: [2021, 2022, 2023, 2024, 2025],
    collection, vbd, comp,
    tti: [1.1, 0.9, 1.0, 0.8, 0.9], discardWB: [3.9, 3.5, 3.2, 3.0, 2.8], discardComp: [6.1, 5.8, 5.2, 4.9, 4.6],
    counsel: [100, 100, 100, 100, 100], bcsu: [81, 83, 84, 85, 86], haemo: [100, 100, 100, 100, 100],
    erk: erk || [100, 100, 100, 100, 100], eqas: [100, 100, 100, 100, 100],
    complaints: 'No pending unresolved complaint', audit: 'Processing charges audited — as per NBTC norms'
  };
}

const LDH_INSPECTION_OBS = [
  ['Whole Blood area (≥100 sqm)', 'Compliant', 'Measured 126 sqm'],
  ['Component separation area (+50 sqm)', 'Compliant', 'Measured 58 sqm'],
  ['Donor room, bleeding room, testing lab, storage & issue', 'Compliant', 'As per layout plan'],
  ['Mandatory equipment (Schedule F)', 'Compliant', 'Equipment list verified on site'],
  ['AMC/CAMC of equipment', 'Non-compliant', '2 contracts expired on 31.10.2026'],
  ['Rate & colour-coding display', 'Non-compliant', 'Rate display not found at issue counter'],
  ['Records & registers', 'Compliant', 'Donor, issue & discard registers up to date'],
  ['Biomedical waste management', 'Compliant', 'Authorisation valid till 2028'],
  ['MSW / Counsellor', 'Compliant', 'Counsellor available (full-time)']
];

/* Detailed demo applications */
window.SEED_APPS = [
  {
    key: 'ldh-0042', fileNo: 'BC-NOC/LDH/2026/0042', ondls: 'ONDLS/PB/27C/2026/11873', owner: 'satguru',
    name: 'Satguru Multispeciality Hospital Blood Centre', district: 'LDH', address: 'Chandigarh Road, Ludhiana – 141010',
    cat: 'PVT_HOSP', type: 'Renewal', fac: ['Whole Blood', 'BCSU'], beds: 120, units: 3480, vbd: 92.4, comp: 86.1,
    licNo: 'PB/LDH/BC/2016/022', licExpiry: '2027-06-30', status: 'DEFICIENCY',
    dates: { submitted: '2026-11-28', accepted: '2026-11-30', verified: '2026-12-06', inspected: '2026-12-10', defRaised: '2026-12-12' },
    inspection: { scheduled: '2026-12-10', done: '2026-12-10', areaWB: 126, areaBCSU: 58, photos: 6, geo: '30.8851° N, 75.8170° E', obs: LDH_INSPECTION_OBS },
    deficiency: {
      by: 'District Level Scrutiny Committee, Ludhiana',
      items: [
        { code: 'B18', text: 'AMC/CAMC: contracts for Refrigerated Centrifuge and Plasma Expressor expired on 31.10.2026. Submit renewed AMC/CAMC.' },
        { code: 'PI', text: 'e-RaktKosh daily stock updation reported at 93% for 2024 (norm 100%). Submit explanation and corrective action report.' },
        { code: 'B19', text: 'Rate display as per NBTC processing charges not found at issue counter. Submit geo-tagged photograph after display.' }
      ]
    },
    perf: perf([2860, 3010, 3190, 3320, 3480], [90.8, 91.5, 92.0, 91.9, 92.4], [82, 84, 85, 86, 86.1], [100, 100, 98, 93, 100]),
    concur: {}
  },
  {
    key: 'ldh-0039', fileNo: 'BC-NOC/LDH/2026/0039', ondls: 'ONDLS/PB/27C/2026/11902', owner: 'pakhowal',
    name: 'Pakhowal Heart & Multispeciality Hospital Blood Centre', district: 'LDH', address: 'Sarabha Nagar, Ludhiana – 141001',
    cat: 'PVT_HOSP', type: 'Renewal', fac: ['Whole Blood', 'BCSU', 'Apheresis'], beds: 200, units: 5120, vbd: 94.1, comp: 91.0,
    licNo: 'PB/LDH/BC/2018/061', licExpiry: '2027-07-31', status: 'DIST_SCRUTINY',
    dates: { submitted: '2026-12-02', accepted: '2026-12-03' },
    inspection: { scheduled: '2026-12-28' }, verifiedCount: 14,
    perf: perf([4380, 4560, 4790, 4950, 5120], [92.2, 93.0, 93.5, 94.0, 94.1], [88, 89, 90, 90, 91]),
    concur: {}
  },
  {
    key: 'ldh-0045', fileNo: 'BC-NOC/LDH/2026/0045', ondls: 'ONDLS/PB/27C/2026/12160', owner: 'khannasewa',
    name: 'Khanna Sewa Charitable Hospital Blood Centre', district: 'LDH', address: 'Samrala Road, Khanna, Ludhiana – 141401',
    cat: 'CHAR_HOSP', type: 'New', fac: ['Whole Blood'], beds: 75, units: 2400, vbd: null, comp: null,
    org: { years: 6, family: false, moa: true, audited: true }, status: 'SUBMITTED',
    dates: { submitted: '2026-12-20' },
    geo: { nearby: [['Govt. Blood Centre, SDH Khanna', 3.4], ['Khanna City Hospital Blood Centre (Pvt.)', 5.8], ['Govt. Blood Centre, CH Samrala', 21.0]], population: '2.41 lakh (Khanna sub-division)', clustering: 'One licensed centre within 5 km' },
    concur: {}
  },
  {
    key: 'ldh-0031', fileNo: 'BC-NOC/LDH/2026/0031', ondls: 'ONDLS/PB/27C/2026/11214',
    name: 'Punjab Voluntary Blood Donors Society Blood Centre', district: 'LDH', address: 'Civil Lines, Ludhiana – 141001',
    cat: 'SA_NGO', type: 'Renewal', fac: ['Whole Blood', 'BCSU'], beds: null, units: 6450, vbd: 98.2, comp: 88.0,
    org: { years: 22, family: false, moa: true, audited: true },
    licNo: 'PB/LDH/BC/2012/009', licExpiry: '2027-05-31', status: 'DIST_SCRUTINY',
    dates: { submitted: '2026-11-10', accepted: '2026-11-13', verified: '2026-11-27', inspected: '2026-12-05' },
    inspection: { scheduled: '2026-12-05', done: '2026-12-05', areaWB: 140, areaBCSU: 62, photos: 8, geo: '30.9120° N, 75.8461° E',
      obs: [['Whole Blood area (≥100 sqm)', 'Compliant', '140 sqm'], ['Component separation area', 'Compliant', '62 sqm'], ['MSW & Counsellor', 'Compliant', 'Both in position'], ['Outdoor camp records', 'Compliant', '212 camps in 2025'], ['MoUs with hospitals', 'Compliant', '14 hospitals linked']] },
    perf: perf([5810, 6020, 6190, 6300, 6450], [97.6, 97.9, 98.0, 98.1, 98.2], [84, 85, 86, 87, 88]),
    concur: { dist_nodal: '2026-12-08', dist_di: '2026-12-08' }
  },
  {
    key: 'ldh-0028', fileNo: 'BC-NOC/LDH/2026/0028', ondls: 'ONDLS/PB/27C/2026/10388',
    name: 'Ludhiana Medicare Hospital Blood Centre', district: 'LDH', address: 'Dugri Road, Ludhiana – 141013',
    cat: 'PVT_HOSP', type: 'New', fac: ['Whole Blood', 'BCSU'], beds: 150, units: 2600, vbd: null, comp: null, status: 'STATE_REVIEW',
    dates: { submitted: '2026-10-05', accepted: '2026-10-07', verified: '2026-10-16', inspected: '2026-10-22', distFwd: '2026-11-02', listed: '2026-11-10' },
    meeting: 'SC-2026-12', distRec: { decision: 'Recommended', remark: 'Eligible; nearest blood centre 4.1 km; projected requirement 2,600 units supported by surgical load data.' },
    geo: { nearby: [['DMC-area Blood Centre (Pvt.)', 4.1], ['Govt. Blood Centre, Civil Hospital Ludhiana', 6.3]], population: '4.8 lakh (south Ludhiana)', clustering: 'No clustering' },
    inspection: { done: '2026-10-22', areaWB: 112, areaBCSU: 54, photos: 5, obs: [['Whole Blood area', 'Compliant', '112 sqm'], ['BCSU area', 'Compliant', '54 sqm']] },
    views: { state_member: { view: 'Concur — grant', remark: 'Surgical load justifies requirement.' } },
    concur: { dist_nodal: '2026-10-28', dist_di: '2026-10-28' }
  },
  {
    key: 'asr-0017', fileNo: 'BC-NOC/ASR/2026/0017', ondls: 'ONDLS/PB/27C/2026/10811',
    name: 'Amrit Care Hospital Blood Centre', district: 'ASR', address: 'Majitha Road, Amritsar – 143001',
    cat: 'PVT_HOSP', type: 'Renewal', fac: ['Whole Blood', 'BCSU'], beds: 180, units: 4210, vbd: 91.3, comp: 84.0,
    licNo: 'PB/ASR/BC/2016/012', licExpiry: '2027-05-15', status: 'PSBTC_INTAKE',
    dates: { submitted: '2026-11-02', accepted: '2026-11-04', verified: '2026-11-14', inspected: '2026-11-20', distFwd: '2026-12-01' },
    distRec: { decision: 'Recommended', remark: 'All 24 criteria verified; 5-year indicators within norms.' },
    perf: perf([3720, 3880, 4010, 4105, 4210], [90.2, 90.6, 91.0, 91.1, 91.3], [81, 82, 83, 84, 84]),
    concur: { dist_nodal: '2026-11-25', dist_di: '2026-11-26' }
  },
  {
    key: 'sbs-0005', fileNo: 'BC-NOC/SBS/2026/0005', ondls: 'ONDLS/PB/27C/2026/11466',
    name: 'Doaba Charitable Hospital Blood Centre', district: 'SBS', address: 'Banga Road, Nawanshahr – 144514',
    cat: 'CHAR_HOSP', type: 'Renewal', fac: ['Whole Blood'], beds: 90, units: 2310, vbd: 93.0, comp: null,
    org: { years: 31, family: false, moa: true, audited: true },
    licNo: 'PB/SBS/BC/2015/002', licExpiry: '2027-06-20', status: 'PSBTC_INTAKE',
    dates: { submitted: '2026-11-16', accepted: '2026-11-18', verified: '2026-11-28', inspected: '2026-12-04', distFwd: '2026-12-16' },
    distRec: { decision: 'Recommended with conditions', remark: 'BCSU not available — undertaking to establish within 2 years submitted (Annex-I Part 2, B.8).' },
    perf: perf([2120, 2180, 2230, 2270, 2310], [92.1, 92.4, 92.8, 92.9, 93.0], [0, 0, 0, 0, 0]),
    concur: { dist_nodal: '2026-12-10', dist_di: '2026-12-11' }
  },
  {
    key: 'jal-0022', fileNo: 'BC-NOC/JAL/2026/0022', ondls: 'ONDLS/PB/27C/2026/09917',
    name: 'Doaba Heart & Trauma Centre Blood Centre', district: 'JAL', address: 'Model Town, Jalandhar – 144003',
    cat: 'PVT_HOSP', type: 'New', fac: ['Whole Blood', 'BCSU'], beds: 110, units: 2150, vbd: null, comp: null, status: 'STATE_REVIEW',
    dates: { submitted: '2026-09-28', accepted: '2026-09-30', verified: '2026-10-08', inspected: '2026-10-14', distFwd: '2026-10-26', listed: '2026-11-05' },
    deferrals: [{ meeting: 'SC-2026-11', date: '2026-11-30', remark: 'Deferred — clarification sought on clustering (3 blood centres within 4 km).' }],
    meeting: 'SC-2026-12', distRec: { decision: 'Recommended', remark: 'Trauma workload high; projected 2,150 units.' },
    geo: { nearby: [['Model Town Blood Centre (Pvt.)', 1.9], ['Govt. Blood Centre, Civil Hospital Jalandhar', 3.2], ['City Charitable Blood Centre', 3.8]], population: '3.1 lakh (Jalandhar urban – west)', clustering: '3 centres within 4 km — flagged' },
    views: { state_member: { view: 'Need clarification', remark: 'Clustering reply received on 15.12.2026; acceptable.' }, dc_rep: { view: 'Concur — grant', remark: '' } },
    concur: { dist_nodal: '2026-10-20', dist_di: '2026-10-21' }
  },
  {
    key: 'kpt-0003', fileNo: 'BC-NOC/KPT/2026/0003', ondls: 'ONDLS/PB/27C/2026/10544',
    name: 'Harmony Ortho & Trauma Hospital Blood Centre', district: 'KPT', address: 'Jalandhar Road, Kapurthala – 144601',
    cat: 'PVT_HOSP', type: 'Renewal', fac: ['Whole Blood', 'BCSU'], beds: 85, units: 2240, vbd: 90.4, comp: 81.2,
    licNo: 'PB/KPT/BC/2017/003', licExpiry: '2027-04-30', status: 'STATE_REVIEW',
    dates: { submitted: '2026-10-19', accepted: '2026-10-21', verified: '2026-10-30', inspected: '2026-11-04', distFwd: '2026-11-12', listed: '2026-11-20' },
    meeting: 'SC-2026-12', distRec: { decision: 'Recommended', remark: 'Indicators marginally above thresholds; monitoring advised.' },
    perf: perf([2010, 2060, 2120, 2180, 2240], [90.1, 90.2, 90.3, 90.2, 90.4], [80.2, 80.6, 81.0, 81.1, 81.2]),
    concur: { dist_nodal: '2026-11-08', dist_di: '2026-11-09' }
  },
  {
    key: 'bti-0011', fileNo: 'BC-NOC/BTI/2026/0011', ondls: 'ONDLS/PB/27C/2026/08835',
    name: 'Malwa Lifeline Hospital Blood Centre', district: 'BTI', address: 'Mansa Road, Bathinda – 151001',
    cat: 'PVT_HOSP', type: 'New', fac: ['Whole Blood', 'BCSU'], beds: 130, units: 2480, vbd: null, comp: null, status: 'HM_APPROVAL',
    dates: { submitted: '2026-08-24', accepted: '2026-08-26', verified: '2026-09-05', inspected: '2026-09-12', distFwd: '2026-09-21', listed: '2026-09-29', stateDecided: '2026-11-30', putUp: '2026-12-03' },
    deferrals: [{ meeting: 'SC-2026-10', date: '2026-10-26', remark: 'Deferred — revised layout plan sought for component area.' }],
    distRec: { decision: 'Recommended', remark: 'Eligible; serves Mansa–Bathinda highway trauma belt.' },
    stateRec: { decision: 'Grant', remark: 'Revised layout plan found compliant (BCSU area 52 sqm).' },
    geo: { nearby: [['Govt. Blood Centre, Civil Hospital Bathinda', 5.6], ['AIIMS-area Blood Centre', 9.2]], population: '3.6 lakh', clustering: 'No clustering' },
    concur: { dist_nodal: '2026-09-15', dist_di: '2026-09-16' }
  },
  {
    key: 'pta-0019', fileNo: 'BC-NOC/PTA/2026/0019', ondls: 'ONDLS/PB/27C/2026/10402',
    name: 'Sewa Sadan Charitable Hospital Blood Centre', district: 'PTA', address: 'Sirhind Road, Patiala – 147001',
    cat: 'CHAR_HOSP', type: 'Renewal', fac: ['Whole Blood', 'BCSU'], beds: 160, units: 3890, vbd: 94.6, comp: 85.0,
    org: { years: 41, family: false, moa: true, audited: true },
    licNo: 'PB/PTA/BC/2014/006', licExpiry: '2027-04-15', status: 'HM_APPROVAL',
    dates: { submitted: '2026-10-05', accepted: '2026-10-07', verified: '2026-10-16', inspected: '2026-10-21', distFwd: '2026-10-30', listed: '2026-11-06', stateDecided: '2026-11-30', putUp: '2026-12-03' },
    distRec: { decision: 'Recommended', remark: 'Strong VBD network (outdoor camps 71%).' },
    stateRec: { decision: 'Grant', remark: 'All performance indicators met for 5 years.' },
    perf: perf([3410, 3560, 3700, 3810, 3890], [93.8, 94.0, 94.2, 94.5, 94.6], [82, 83, 84, 84, 85]),
    concur: { dist_nodal: '2026-10-26', dist_di: '2026-10-27' }
  },
  {
    key: 'sas-0008', fileNo: 'BC-NOC/SAS/2026/0008', ondls: 'ONDLS/PB/27C/2026/10290',
    name: 'Ojas Super Speciality Hospital Blood Centre', district: 'SAS', address: 'Sector 69, SAS Nagar – 160062',
    cat: 'PVT_HOSP', type: 'New', fac: ['Whole Blood', 'BCSU', 'Apheresis'], beds: 210, units: 3100, vbd: null, comp: null, status: 'NOC_ISSUANCE',
    dates: { submitted: '2026-10-01', accepted: '2026-10-03', verified: '2026-10-12', inspected: '2026-10-19', distFwd: '2026-10-27', listed: '2026-11-03', stateDecided: '2026-11-30', putUp: '2026-12-02', hmDecided: '2026-12-10', nocDraft: '2026-12-15' },
    distRec: { decision: 'Recommended', remark: 'All infrastructure incl. apheresis (12 sqm) verified.' },
    stateRec: { decision: 'Conditional approval', conditions: 'Apheresis to be operationalised only after trained manpower certification is submitted to PSBTC.', remark: '' },
    hmRec: { decision: 'Approved', remark: '' },
    geo: { nearby: [['Govt. Blood Centre, Civil Hospital Phase-6', 4.4], ['Sector 71 Blood Centre (Pvt.)', 2.7]], population: '5.2 lakh', clustering: 'No clustering' },
    concur: { dist_nodal: '2026-10-22', dist_di: '2026-10-22' }
  },
  {
    key: 'asr-0012', fileNo: 'BC-NOC/ASR/2026/0012', ondls: 'ONDLS/PB/27C/2026/09140',
    name: 'Amritsar Voluntary Blood Donors Society Blood Centre', district: 'ASR', address: 'Lawrence Road, Amritsar – 143001',
    cat: 'SA_NGO', type: 'Renewal', fac: ['Whole Blood', 'BCSU'], beds: null, units: 5980, vbd: 97.1, comp: 86.0,
    org: { years: 28, family: false, moa: true, audited: true },
    licNo: 'PB/ASR/BC/2011/004', licExpiry: '2027-03-31', status: 'NOC_ISSUED',
    dates: { submitted: '2026-09-07', accepted: '2026-09-09', verified: '2026-09-18', inspected: '2026-09-24', distFwd: '2026-10-05', listed: '2026-10-12', stateDecided: '2026-10-26', putUp: '2026-10-29', hmDecided: '2026-11-06', nocDraft: '2026-11-16', issued: '2026-11-20' },
    distRec: { decision: 'Recommended', remark: 'VBD 97.1%; 186 outdoor camps.' }, stateRec: { decision: 'Grant', remark: '' }, hmRec: { decision: 'Approved', remark: '' },
    perf: perf([5400, 5600, 5750, 5860, 5980], [96.4, 96.7, 96.9, 97.0, 97.1], [83, 84, 85, 85, 86]),
    concur: { dist_nodal: '2026-09-29', dist_di: '2026-09-30' }
  },
  {
    key: 'jal-0014', fileNo: 'BC-NOC/JAL/2026/0014', ondls: 'ONDLS/PB/27C/2026/08120',
    name: 'Lifeline Voluntary Blood Centre', district: 'JAL', address: 'Nakodar Road, Jalandhar – 144001',
    cat: 'SA_NGO', type: 'Renewal', fac: ['Whole Blood', 'BCSU'], beds: null, units: 4120, vbd: 96.2, comp: 83.0,
    org: { years: 19, family: false, moa: true, audited: true },
    licNo: 'PB/JAL/BC/2013/007', licExpiry: '2027-02-28', status: 'NOC_ISSUED',
    dates: { submitted: '2026-07-27', accepted: '2026-07-29', verified: '2026-08-07', inspected: '2026-08-13', distFwd: '2026-08-24', listed: '2026-09-01', stateDecided: '2026-09-28', putUp: '2026-10-01', hmDecided: '2026-10-09', nocDraft: '2026-10-16', issued: '2026-10-21', ack: '2026-10-23' },
    distRec: { decision: 'Recommended', remark: '' }, stateRec: { decision: 'Grant', remark: '' }, hmRec: { decision: 'Approved', remark: '' },
    perf: perf([3700, 3850, 3960, 4050, 4120], [95.6, 95.8, 96.0, 96.1, 96.2], [80, 81, 82, 82, 83]),
    concur: { dist_nodal: '2026-08-18', dist_di: '2026-08-19' }
  },
  {
    key: 'hsp-0006', fileNo: 'BC-NOC/HSP/2026/0006', ondls: 'ONDLS/PB/27C/2026/07311',
    name: 'Shivalik Multispecialty Hospital Blood Centre', district: 'HSP', address: 'Jalandhar Road, Hoshiarpur – 146001',
    cat: 'PVT_HOSP', type: 'Renewal', fac: ['Whole Blood', 'BCSU'], beds: 140, units: 3020, vbd: 91.8, comp: 84.5,
    licNo: 'PB/HSP/BC/2016/005', licExpiry: '2026-12-31', status: 'NOC_ISSUED',
    dates: { submitted: '2026-06-22', accepted: '2026-06-24', verified: '2026-07-02', inspected: '2026-07-08', distFwd: '2026-07-20', listed: '2026-07-24', stateDecided: '2026-08-31', putUp: '2026-09-02', hmDecided: '2026-09-09', nocDraft: '2026-09-12', issued: '2026-09-15', ack: '2026-09-17' },
    distRec: { decision: 'Recommended', remark: '' }, stateRec: { decision: 'Grant', remark: '' }, hmRec: { decision: 'Approved', remark: '' },
    perf: perf([2700, 2790, 2880, 2950, 3020], [90.6, 91.0, 91.4, 91.6, 91.8], [81, 82, 83, 84, 84.5]),
    concur: { dist_nodal: '2026-07-14', dist_di: '2026-07-14' }
  },
  {
    key: 'pta-0009', fileNo: 'BC-NOC/PTA/2026/0009', ondls: 'ONDLS/PB/27C/2026/07902',
    name: 'Patiala Mother & Child Hospital (proposed Blood Centre)', district: 'PTA', address: 'Tripuri, Patiala – 147004',
    cat: 'PVT_HOSP', type: 'New', fac: ['Whole Blood'], beds: 38, units: 1240, vbd: null, comp: null, status: 'REJECTED',
    dates: { submitted: '2026-07-20', accepted: '2026-07-22', verified: '2026-07-30', inspected: '2026-08-05', distFwd: '2026-08-14', listed: '2026-08-21', stateDecided: '2026-08-31', putUp: '2026-09-03', hmDecided: '2026-09-11', nocDraft: '2026-09-14', issued: '2026-09-16' },
    distRec: { decision: 'Not recommended', remark: 'Functional beds 38 (< 50) and projected requirement 1,240 units (< 2,000) — mandatory thresholds not met (Annex-I A.1, A.2).' },
    stateRec: { decision: 'Rejection', remark: 'Mandatory eligibility thresholds not met.' }, hmRec: { decision: 'Approved', remark: '' },
    geo: { nearby: [['Govt. Blood Centre, Rajindra-area Hospital', 2.2], ['Patiala City Blood Centre (Pvt.)', 1.6]], population: '1.9 lakh', clustering: '2 centres within 2.5 km — flagged' },
    concur: { dist_nodal: '2026-08-10', dist_di: '2026-08-10' }
  },
  {
    key: 'mga-0005', fileNo: 'BC-NOC/MGA/2026/0005', ondls: 'ONDLS/PB/27C/2026/11690',
    name: 'Pind Sehat Charitable Trust Hospital Blood Centre', district: 'MGA', address: 'Kotkapura Road, Moga – 142001',
    cat: 'CHAR_HOSP', type: 'Renewal', fac: ['Whole Blood', 'BCSU'], beds: 70, units: 2180, vbd: 91.0, comp: 80.4,
    org: { years: 12, family: false, moa: true, audited: true },
    licNo: 'PB/MGA/BC/2016/002', licExpiry: '2027-07-10', status: 'DIST_SCRUTINY',
    dates: { submitted: '2026-12-09', accepted: '2026-12-10' }, verifiedCount: 18,
    perf: perf([2010, 2050, 2100, 2140, 2180], [90.3, 90.5, 90.8, 90.9, 91.0], [80.1, 80.2, 80.3, 80.4, 80.4]),
    inspection: { scheduled: '2026-12-29' }, concur: {}
  },
  {
    key: 'sgr-0007', fileNo: 'BC-NOC/SGR/2026/0007', ondls: 'ONDLS/PB/27C/2026/11655',
    name: 'Dhaliwal Women & Child Hospital Blood Centre', district: 'SGR', address: 'Patiala Road, Sangrur – 148001',
    cat: 'PVT_HOSP', type: 'New', fac: ['Whole Blood'], beds: 62, units: 2050, vbd: null, comp: null, status: 'DEFICIENCY',
    dates: { submitted: '2026-12-01', accepted: '2026-12-03', verified: '2026-12-12', defRaised: '2026-12-18' },
    deficiency: { by: 'District Level Scrutiny Committee, Sangrur', items: [
      { code: 'B6', text: 'Layout plan does not show separate donor rest/refreshment area. Submit revised layout plan.' },
      { code: 'B11', text: 'Surgical load data for last 12 months not certified by Medical Superintendent.' }
    ] },
    geo: { nearby: [['Govt. Blood Centre, Civil Hospital Sangrur', 2.8]], population: '2.2 lakh', clustering: 'No clustering' },
    concur: {}
  },
  {
    key: 'rpr-0002', fileNo: 'BC-NOC/RPR/2026/0002', ondls: 'ONDLS/PB/27C/2026/11290',
    name: 'Satluj Valley Hospital Blood Centre', district: 'RPR', address: 'Chandigarh Road, Rupnagar – 140001',
    cat: 'PVT_HOSP', type: 'Renewal', fac: ['Whole Blood', 'BCSU'], beds: 95, units: 2290, vbd: 90.6, comp: 82.0,
    licNo: 'PB/RPR/BC/2017/001', licExpiry: '2027-05-20', status: 'DIST_SCRUTINY',
    dates: { submitted: '2026-11-12', accepted: '2026-11-19', verified: '2026-12-04' }, verifiedCount: 28,
    inspection: { scheduled: '2026-12-30' },
    perf: perf([2080, 2150, 2200, 2250, 2290], [90.1, 90.3, 90.4, 90.5, 90.6], [80.5, 81, 81.4, 81.8, 82]),
    concur: {}
  },
  {
    key: 'gsp-0004', fileNo: 'BC-NOC/GSP/2026/0004', ondls: 'ONDLS/PB/27C/2026/06930',
    name: 'Raavi Medicity Blood Centre', district: 'GSP', address: 'Jail Road, Gurdaspur – 143521',
    cat: 'PVT_HOSP', type: 'Renewal', fac: ['Whole Blood', 'BCSU'], beds: 120, units: 2560, vbd: 90.9, comp: 82.5,
    licNo: 'PB/GSP/BC/2016/001', licExpiry: '2026-12-15', status: 'NOC_ISSUED',
    dates: { submitted: '2026-05-25', accepted: '2026-05-27', verified: '2026-06-05', inspected: '2026-06-10', distFwd: '2026-06-22', listed: '2026-06-25', stateDecided: '2026-07-27', putUp: '2026-07-30', hmDecided: '2026-08-10', nocDraft: '2026-08-17', issued: '2026-08-20', ack: '2026-08-24' },
    distRec: { decision: 'Recommended', remark: '' }, stateRec: { decision: 'Grant', remark: '' }, hmRec: { decision: 'Approved', remark: '' },
    perf: perf([2300, 2360, 2440, 2500, 2560], [90.2, 90.4, 90.6, 90.8, 90.9], [80.4, 81, 81.6, 82, 82.5]),
    concur: { dist_nodal: '2026-06-16', dist_di: '2026-06-17' }
  },
  {
    key: 'fzk-0003', fileNo: 'BC-NOC/FZK/2026/0003', ondls: 'ONDLS/PB/27C/2026/06511',
    name: 'Sanjeevani Charitable Hospital Blood Centre', district: 'FZK', address: 'Abohar Road, Fazilka – 152123',
    cat: 'CHAR_HOSP', type: 'New', fac: ['Whole Blood'], beds: 64, units: 2080, vbd: null, comp: null,
    org: { years: 9, family: false, moa: true, audited: true }, status: 'NOC_ISSUED',
    dates: { submitted: '2026-05-04', accepted: '2026-05-06', verified: '2026-05-15', inspected: '2026-05-21', distFwd: '2026-06-01', listed: '2026-06-05', stateDecided: '2026-06-29', putUp: '2026-07-02', hmDecided: '2026-07-14', nocDraft: '2026-07-22', issued: '2026-07-28', ack: '2026-07-31' },
    distRec: { decision: 'Recommended with conditions', remark: 'Only blood centre in a 35 km border belt.' },
    stateRec: { decision: 'Conditional approval', conditions: 'BCSU to be established within 2 years (Annex-I Part 2, B.8).', remark: '' }, hmRec: { decision: 'Approved', remark: '' },
    geo: { nearby: [['Govt. Blood Centre, Civil Hospital Fazilka', 35.0]], population: '1.7 lakh (border belt)', clustering: 'No clustering — under-served area' },
    concur: { dist_nodal: '2026-05-26', dist_di: '2026-05-27' }
  }
];

/* Compact historical (closed) applications — used for MIS trends */
window.SEED_HISTORY = [
  ['ptk-0002', 'Green Hills Hospital Blood Centre', 'PTK', 'PVT_HOSP', 'Renewal', '2026-04-08', 'ISSUED', 71],
  ['ldh-0007', 'Kailash Ortho & Spine Hospital Blood Centre', 'LDH', 'PVT_HOSP', 'Renewal', '2026-04-15', 'ISSUED', 78],
  ['asr-0003', 'Golden City Multispeciality Hospital', 'ASR', 'PVT_HOSP', 'New', '2026-04-20', 'REJECTED', 64],
  ['jal-0005', 'Jalandhar Voluntary Blood Bank Society', 'JAL', 'SA_NGO', 'Renewal', '2026-05-04', 'ISSUED', 82],
  ['pta-0004', 'Royal City Hospital Blood Centre', 'PTA', 'PVT_HOSP', 'Renewal', '2026-05-11', 'ISSUED', 75],
  ['sas-0002', 'Tricity Heart Institute Blood Centre', 'SAS', 'PVT_HOSP', 'New', '2026-05-18', 'ISSUED', 88],
  ['bti-0004', 'Malwa Charitable Hospital Trust Blood Centre', 'BTI', 'CHAR_HOSP', 'Renewal', '2026-06-01', 'ISSUED', 69],
  ['fzr-0002', 'Border Area Charitable Hospital Blood Centre', 'FZR', 'CHAR_HOSP', 'New', '2026-06-09', 'ISSUED', 96],
  ['hsp-0003', 'Kandi Area Hospital Blood Centre', 'HSP', 'PVT_HOSP', 'Renewal', '2026-06-22', 'ISSUED', 80],
  ['mns-0001', 'Mansa Lifecare Hospital', 'MNS', 'PVT_HOSP', 'New', '2026-07-06', 'REJECTED', 58],
  ['ldh-0015', 'Industrial Town Hospital Blood Centre', 'LDH', 'PVT_HOSP', 'Renewal', '2026-07-13', 'ISSUED', 84],
  ['ttn-0001', 'Majha Charitable Hospital Blood Centre', 'TTN', 'CHAR_HOSP', 'Renewal', '2026-07-27', 'ISSUED', 77],
  ['sgr-0003', 'Sangrur Civil Lines Hospital Blood Centre', 'SGR', 'PVT_HOSP', 'Renewal', '2026-08-03', 'ISSUED', 86],
  ['pta-0011', 'Patiala Voluntary Blood Donors Council', 'PTA', 'SA_NGO', 'Renewal', '2026-08-10', 'ISSUED', 79],
  ['jal-0011', 'Doaba Ortho Centre', 'JAL', 'PVT_HOSP', 'New', '2026-08-17', 'REJECTED', 73],
  ['sas-0005', 'Mohali Multispecialty Hospital Blood Centre', 'SAS', 'PVT_HOSP', 'Renewal', '2026-08-31', 'ISSUED', 81]
];

/* State Level NOC Review Committee — meets on the last Monday of every month (fixed day) */
window.SEED_MEETINGS = [
  { id: 'SC-2026-04', date: '2026-04-27', status: 'Held' },
  { id: 'SC-2026-05', date: '2026-05-25', status: 'Held' },
  { id: 'SC-2026-06', date: '2026-06-29', status: 'Held' },
  { id: 'SC-2026-07', date: '2026-07-27', status: 'Held' },
  { id: 'SC-2026-08', date: '2026-08-31', status: 'Held' },
  { id: 'SC-2026-09', date: '2026-09-28', status: 'Held' },
  { id: 'SC-2026-10', date: '2026-10-26', status: 'Held' },
  { id: 'SC-2026-11', date: '2026-11-30', status: 'Held' },
  { id: 'SC-2026-12', date: '2026-12-28', status: 'Scheduled' },
  { id: 'SC-2027-01', date: '2027-01-25', status: 'Scheduled' }
];

/* Licences expiring soon where no NOC renewal application has been filed */
window.RENEWAL_WATCH = [
  { name: 'Green Valley Hospital Blood Centre', district: 'PTK', cat: 'PVT_HOSP', expiry: '2027-04-30', lic: 'PB/PTK/BC/2017/002' },
  { name: 'Bharosa Charitable Hospital Blood Centre', district: 'FDK', cat: 'CHAR_HOSP', expiry: '2027-03-15', lic: 'PB/FDK/BC/2016/001' },
  { name: 'Hope Voluntary Blood Centre Society', district: 'BTI', cat: 'SA_NGO', expiry: '2027-08-10', lic: 'PB/BTI/BC/2017/006' },
  { name: 'Kartar Hospital Blood Centre', district: 'FZR', cat: 'PVT_HOSP', expiry: '2027-05-31', lic: 'PB/FZR/BC/2017/003' }
];

window.SEED_NOTIFS = [
  { role: 'dist_chair', text: 'New application BC-NOC/LDH/2026/0045 (Khanna Sewa Charitable Hospital) awaiting acceptance.', at: '2026-12-20T12:40', key: 'ldh-0045' },
  { role: 'dist_chair', text: 'Overdue: BC-NOC/LDH/2026/0031 has crossed the 30-day district scrutiny limit.', at: '2026-12-11T09:00', key: 'ldh-0031' },
  { role: 'dist_chair', text: 'Members concurred on BC-NOC/LDH/2026/0031 — ready for recommendation.', at: '2026-12-08T17:30', key: 'ldh-0031' },
  { role: 'dist_nodal', text: 'Inspection of Pakhowal Heart & Multispeciality Hospital Blood Centre scheduled on 28 Dec 2026.', at: '2026-12-15T10:00', key: 'ldh-0039' },
  { role: 'dist_di', text: 'Inspection of Pakhowal Heart & Multispeciality Hospital Blood Centre scheduled on 28 Dec 2026.', at: '2026-12-15T10:00', key: 'ldh-0039' },
  { role: 'psbtc_cell', text: 'Doaba Charitable Hospital (SBS Nagar) recommended by District Committee — received at HQ.', at: '2026-12-16T14:15', key: 'sbs-0005' },
  { role: 'psbtc_cell', text: 'Approved by Hon\'ble Health Minister: Ojas Super Speciality Hospital — issue NOC within 30 days.', at: '2026-12-10T18:05', key: 'sas-0008', read: true },
  { role: 'psbtc_cell', text: 'Escalation: Malwa Lifeline Hospital has crossed the 90-day NBTC timeline.', at: '2026-11-23T09:00', key: 'bti-0011' },
  { role: 'state_chair', text: 'NOC draft for Ojas Super Speciality Hospital awaiting your e-sign.', at: '2026-12-15T12:30', key: 'sas-0008' },
  { role: 'state_chair', text: 'Agenda for State Committee meeting on 28 Dec 2026 circulated (3 items).', at: '2026-12-18T11:00' },
  { role: 'state_member', text: 'Agenda for State Committee meeting on 28 Dec 2026 circulated (3 items).', at: '2026-12-18T11:00' },
  { role: 'hm', text: '2 files put up for approval by Director, PSBTC.', at: '2026-12-03T16:45' },
  { role: 'drugs', text: 'NOC issued to Amritsar Voluntary Blood Donors Society — acknowledgement pending.', at: '2026-11-20T15:30', key: 'asr-0012' },
  { role: 'oversight', text: 'Monthly pendency report (November 2026) generated.', at: '2026-12-01T09:00' },
  { role: 'admin', text: 'Civil Surgeon, Barnala transferred — reassign District Committee chair.', at: '2026-12-19T10:20' }
];

/* Earlier NOCs migrated to the portal (requirement note, open question 11: past NOC files to migrate).
   Chosen so that expiry colours can be seen on the demo date 24 Dec 2026. */
window.SEED_LEGACY_NOCS = [
  { key: 'noc-ldh-sunrise', owner: 'sunrise', name: 'Sunrise Multispeciality Hospital Blood Centre', district: 'LDH', address: 'Ferozepur Road, Ludhiana – 141001', cat: 'PVT_HOSP', type: 'Renewal', fac: ['Whole Blood', 'BCSU'], licNo: 'PB/LDH/BC/2017/031', licExpiry: '2027-06-30', issued: '2022-07-01', noc: { no: 'PSBTC/NOC/2022/0118', validTill: '2027-06-30' } },
  { key: 'noc-ldh-sunrise-khanna', owner: 'sunrise', name: 'Sunrise Hospital Blood Centre, Khanna', district: 'LDH', address: 'GT Road, Khanna, Ludhiana – 141401', cat: 'PVT_HOSP', type: 'Renewal', fac: ['Whole Blood'], licNo: 'PB/LDH/BC/2018/044', licExpiry: '2027-05-15', issued: '2022-05-16', noc: { no: 'PSBTC/NOC/2022/0131', validTill: '2027-05-15' } },
  { key: 'noc-ldh-lifecare', owner: 'lifecare', name: 'Ludhiana Lifecare Hospital Blood Centre', district: 'LDH', address: 'Pakhowal Road, Ludhiana – 141002', cat: 'PVT_HOSP', type: 'Renewal', fac: ['Whole Blood', 'BCSU', 'Apheresis'], licNo: 'PB/LDH/BC/2018/057', licExpiry: '2027-07-31', issued: '2022-08-01', noc: { no: 'PSBTC/NOC/2022/0127', validTill: '2027-07-31' } },
  { key: 'noc-pta-gurukirpa', owner: 'gurukirpa', name: 'Guru Kirpa Charitable Hospital Blood Centre', district: 'PTA', address: 'Rajpura Road, Patiala – 147001', cat: 'CHAR_HOSP', type: 'Renewal', fac: ['Whole Blood', 'BCSU'], licNo: 'PB/PTA/BC/2017/012', licExpiry: '2027-08-12', issued: '2022-08-13', noc: { no: 'PSBTC/NOC/2022/0142', validTill: '2027-08-12' } },
  { key: 'noc-asr-cityhosp', owner: 'cityasr', name: 'Amritsar City Hospital Blood Centre', district: 'ASR', address: 'Majitha Road, Amritsar – 143001', cat: 'PVT_HOSP', type: 'Renewal', fac: ['Whole Blood', 'BCSU'], licNo: 'PB/ASR/BC/2017/007', licExpiry: '2027-03-31', issued: '2022-04-01', noc: { no: 'PSBTC/NOC/2022/0097', validTill: '2027-03-31' } }
];
