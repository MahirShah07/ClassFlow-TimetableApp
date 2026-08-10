import type { Lecture } from '../types';

// ─── Color Palette ────────────────────────────────────────────────────────────
const COLORS = {
  LA:     '#eb2f96', // Linear Algebra         — pink
  PS:     '#52c41a', // Probability & Stats     — green
  IC:     '#722ed1', // Integral Calculus       — purple
  DBMS:   '#f5222d', // Database Mgmt Systems   — red
  ADA:    '#1677ff', // Analysis & Design Algo  — blue
  JAVA:   '#faad14', // Introduction to JAVA    — gold
  MM:     '#2f54eb', // Mind Mapping            — indigo
  EE:     '#13c2c2', // Engineering Economics   — teal
  LUNCH:  '#fa8c16', // Lunch Break             — orange
  SPORTS: '#13c2c2', // Sports                  — teal
  CLUB:   '#fa541c', // Club Activity           — volcano
};

// ─── Helper ────────────────────────────────────────────────────────────────────
function mk(
  id: string,
  subject: string,
  faculty: string,
  startTime: string,
  endTime: string,
  room: string,
  floor: number,
  building: string,
  type: 'Theory' | 'Practical' | 'Break' | 'Tutorial',
  day: string,
  semester: string,
  division: string,
  color: string
): Lecture {
  return { id, subject, faculty, startTime, endTime, room, floor, building, type, day, semester, division, color };
}

const LUNCH = (id: string, day: string, div: string): Lecture =>
  mk(id, 'Lunch Break', '—', '11:10', '12:00', '—', 0, '—', 'Break', day, '3', div, COLORS.LUNCH);

// ═══════════════════════════════════════════════════════════════════════════════
// CSAM-A — Semester III
// Sub-groups: A1, A2, A3
// Common faculty:
//   AB  = Dr. Ashlesha Bhise      (LA)
//   YS  = Dr. Yogendra Singh      (PS)
//   VM  = Dr. Vandana Maurya      (IC)
//   AM  = Mr. Atul Makwana        (DBMS)
//   KH  = Dr. Krishna Hingrajiya  (ADA)
//   AND = Ms. Aneri Dave          (JAVA)
//   VR  = Dr. Vaishnavee Rathod   (MM)
//   MR  = Dr. Manju Raisinghani   (EE)
//   MB  = Mr. Mitesh Bhavsar      (PS Tutorial)
// ═══════════════════════════════════════════════════════════════════════════════

// ─── Shared CSAM-A lectures (same for A1, A2, A3) ────────────────────────────
// These are cloned with the correct division per sub-group below.

function csamAShared(div: string): Lecture[] {
  return [
    // MONDAY
    mk(`${div}-mon-la`,    'Linear Algebra',               'Dr. Ashlesha Bhise',     '09:10','10:00','503',3,'Main Block','Theory',  'Monday',   '3',div,COLORS.LA),
    mk(`${div}-mon-ic`,    'Integral Calculus',             'Dr. Vandana Maurya',     '10:10','11:00','503',5,'Main Block','Theory',  'Monday',   '3',div,COLORS.IC),
    LUNCH(`${div}-mon-ln`, 'Monday', div),
    mk(`${div}-mon-dbms`,  'Database Management Systems',   'Mr. Atul Makwana',       '12:10','13:00','302',3,'Main Block','Theory',  'Monday',   '3',div,COLORS.DBMS),
    // TUESDAY
    mk(`${div}-tue-ps`,    'Probability and Statistics',    'Dr. Yogendra Singh',     '09:10','10:00','503',5,'Main Block','Theory',  'Tuesday',  '3',div,COLORS.PS),
    mk(`${div}-tue-ada`,   'Analysis and Design Algorithms','Dr. Krishna Hingrajiya', '10:10','11:00','503',5,'Main Block','Theory',  'Tuesday',  '3',div,COLORS.ADA),
    LUNCH(`${div}-tue-ln`, 'Tuesday', div),
    mk(`${div}-tue-ee`,    'Engineering Economics',         'Dr. Manju Raisinghani',  '12:10','13:00','301',3,'Main Block','Theory',  'Tuesday',  '3',div,COLORS.EE),
    mk(`${div}-tue-java`,  'Introduction to JAVA',          'Ms. Aneri Dave',         '13:10','14:00','302',3,'Main Block','Theory',  'Tuesday',  '3',div,COLORS.JAVA),
    // WEDNESDAY
    mk(`${div}-wed-la`,    'Linear Algebra',               'Dr. Ashlesha Bhise',     '09:10','10:00','503',5,'Main Block','Theory',  'Wednesday','3',div,COLORS.LA),
    mk(`${div}-wed-ps`,    'Probability and Statistics',    'Dr. Yogendra Singh',     '10:10','11:00','503',5,'Main Block','Theory',  'Wednesday','3',div,COLORS.PS),
    LUNCH(`${div}-wed-ln`, 'Wednesday', div),
    mk(`${div}-wed-dbms`,  'Database Management Systems',   'Mr. Atul Makwana',       '12:10','13:00','306',3,'Main Block','Theory',  'Wednesday','3',div,COLORS.DBMS),
    mk(`${div}-wed-ada`,   'Analysis and Design Algorithms','Dr. Krishna Hingrajiya', '13:10','14:00','404',4,'Main Block','Theory',  'Wednesday','3',div,COLORS.ADA),
    // THURSDAY
    mk(`${div}-thu-la`,    'Linear Algebra',               'Dr. Ashlesha Bhise',     '09:10','10:00','503',5,'Main Block','Theory',  'Thursday', '3',div,COLORS.LA),
    mk(`${div}-thu-ic`,    'Integral Calculus',             'Dr. Vandana Maurya',     '10:10','11:00','503',5,'Main Block','Theory',  'Thursday', '3',div,COLORS.IC),
    LUNCH(`${div}-thu-ln`, 'Thursday', div),
    mk(`${div}-thu-dbms`,  'Database Management Systems',   'Mr. Atul Makwana',       '12:10','13:00','301',3,'Main Block','Theory',  'Thursday', '3',div,COLORS.DBMS),
    mk(`${div}-thu-ada`,   'Analysis and Design Algorithms','Dr. Krishna Hingrajiya', '13:10','14:00','404',4,'Main Block','Theory',  'Thursday', '3',div,COLORS.ADA),
    mk(`${div}-thu-ps`,    'Probability and Statistics',    'Dr. Yogendra Singh',     '16:10','17:00','304',3,'Main Block','Theory',  'Thursday', '3',div,COLORS.PS),
    // FRIDAY
    LUNCH(`${div}-fri-ln`, 'Friday', div),
    mk(`${div}-fri-ee`,    'Engineering Economics',         'Dr. Manju Raisinghani',  '12:10','13:00','304',3,'Main Block','Theory',  'Friday',   '3',div,COLORS.EE),
    mk(`${div}-fri-dbms`,  'Database Management Systems',   'Mr. Atul Makwana',       '13:10','14:00','305',3,'Main Block','Theory',  'Friday',   '3',div,COLORS.DBMS),
    mk(`${div}-fri-java`,  'Introduction to JAVA',          'Ms. Aneri Dave',         '15:10','16:00','305',3,'Main Block','Theory',  'Friday',   '3',div,COLORS.JAVA),
    mk(`${div}-fri-mm`,    'Mind Mapping',                  'Dr. Vaishnavee Rathod',  '16:10','18:00','302',3,'Main Block','Theory',  'Friday',   '3',div,COLORS.MM),
  ];
}

// ─── CSAM-A1 ──────────────────────────────────────────────────────────────────
const csamA1Lectures: Lecture[] = [
  ...csamAShared('CSAM-A1'),
  // MONDAY — group specific
  mk('a1-mon-pstut','Probability and Statistics (Tutorial)','Mr. Mitesh Bhavsar','13:10','14:00','304',3,'Main Block','Tutorial','Monday','3','CSAM-A1',COLORS.PS),
  mk('a1-mon-java-lab','Introduction to JAVA (Lab)','Ms. Aneri Dave','14:10','16:00','3B',3,'Computer Lab','Practical','Monday','3','CSAM-A1',COLORS.JAVA),
  // TUESDAY — group specific
  mk('a1-tue-dbms-lab','Database Management Systems (Lab)','Mr. Atul Makwana','14:10','16:00','5A',5,'Computer Lab','Practical','Tuesday','3','CSAM-A1',COLORS.DBMS),
  // WEDNESDAY — group specific
  mk('a1-wed-la2','Linear Algebra','Dr. Ashlesha Bhise','14:10','15:00','302',3,'Main Block','Theory','Wednesday','3','CSAM-A1',COLORS.LA),
  mk('a1-wed-ic2','Integral Calculus','Dr. Vandana Maurya','15:10','16:00','303A',3,'Main Block','Theory','Wednesday','3','CSAM-A1',COLORS.IC),
  // THURSDAY — group specific
  mk('a1-thu-ada-lab','Analysis and Design Algorithms (Lab)','Dr. Krishna Hingrajiya','14:10','16:00','5C',5,'Computer Lab','Practical','Thursday','3','CSAM-A1',COLORS.ADA),
  // FRIDAY — A1 has no morning group slot (A3 has DBMS lab, A2 has PS tut at 10-11)
];

// ─── CSAM-A2 ──────────────────────────────────────────────────────────────────
const csamA2Lectures: Lecture[] = [
  ...csamAShared('CSAM-A2'),
  // MONDAY — group specific
  mk('a2-mon-dbms-lab','Database Management Systems (Lab)','Mr. Atul Makwana','14:10','16:00','5A',5,'Computer Lab','Practical','Monday','3','CSAM-A2',COLORS.DBMS),
  // TUESDAY — group specific
  mk('a2-tue-ic2','Integral Calculus','Dr. Vandana Maurya','14:10','15:00','303A',3,'Main Block','Theory','Tuesday','3','CSAM-A2',COLORS.IC),
  mk('a2-tue-la2','Linear Algebra','Dr. Ashlesha Bhise','15:10','16:00','302',3,'Main Block','Theory','Tuesday','3','CSAM-A2',COLORS.LA),
  // WEDNESDAY — group specific
  mk('a2-wed-ada-lab','Analysis and Design Algorithms (Lab)','Dr. Krishna Hingrajiya','14:10','16:00','2A',2,'Computer Lab','Practical','Wednesday','3','CSAM-A2',COLORS.ADA),
  // THURSDAY — group specific
  mk('a2-thu-java-lab','Introduction to JAVA (Lab)','Ms. Aneri Dave','14:10','16:00','2C',2,'Computer Lab','Practical','Thursday','3','CSAM-A2',COLORS.JAVA),
  // FRIDAY — group specific
  mk('a2-fri-pstut','Probability and Statistics (Tutorial)','Mr. Mitesh Bhavsar','10:10','11:00','303A',3,'Main Block','Tutorial','Friday','3','CSAM-A2',COLORS.PS),
];

// ─── CSAM-A3 ──────────────────────────────────────────────────────────────────
const csamA3Lectures: Lecture[] = [
  ...csamAShared('CSAM-A3'),
  // MONDAY — group specific
  mk('a3-mon-ic2','Integral Calculus','Dr. Vandana Maurya','13:10','14:00','504',5,'Main Block','Theory','Monday','3','CSAM-A3',COLORS.IC),
  mk('a3-mon-ada-lab','Analysis and Design Algorithms (Lab)','Dr. Krishna Hingrajiya','14:10','16:00','2A',2,'Computer Lab','Practical','Monday','3','CSAM-A3',COLORS.ADA),
  // WEDNESDAY — group specific
  mk('a3-wed-java-lab','Introduction to JAVA (Lab)','Ms. Aneri Dave','14:10','16:00','2C',2,'Computer Lab','Practical','Wednesday','3','CSAM-A3',COLORS.JAVA),
  // THURSDAY — group specific
  mk('a3-thu-la2','Linear Algebra','Dr. Ashlesha Bhise','15:10','16:00','303A',3,'Main Block','Theory','Thursday','3','CSAM-A3',COLORS.LA),
  // FRIDAY — group specific
  mk('a3-fri-dbms-lab','Database Management Systems (Lab)','Mr. Atul Makwana','09:10','11:00','3C',3,'Computer Lab','Practical','Friday','3','CSAM-A3',COLORS.DBMS),
  mk('a3-fri-pstut','Probability and Statistics (Tutorial)','Mr. Mitesh Bhavsar','14:10','15:00','303A',3,'Main Block','Tutorial','Friday','3','CSAM-A3',COLORS.PS),
];

// ═══════════════════════════════════════════════════════════════════════════════
// CSAM-B — Semester III
// Sub-groups: B1, B2, B3
// Common faculty:
//   AB  = Dr. Ashlesha Bhise      (LA)
//   YS  = Dr. Yogendra Singh      (PS)
//   NB  = Mr. Naimesh Bhavsar     (PS theory slots)
//   VM  = Dr. Vandana Maurya      (IC)
//   AND = Ms. Aneri Dave          (DBMS)
//   AG  = Ms. Ati Garg            (ADA)
//   VC  = Dr. Vaishali Chourey    (JAVA)
//   AR  = Ms. Alpa Rupala         (JAVA Lab)
//   JS  = Mr. Jayesh Solanki      (MM)
//   MR  = Dr. Manju Raisinghani   (EE)
//   KH  = Dr. Krishna Hingrajiya  (ADA-B1 Lab on Mon)
//   AM  = Mr. Atul Makwana        (ADA-B2 Lab on Tue, ADA-B3 Lab on Wed)
// ═══════════════════════════════════════════════════════════════════════════════

function csamBShared(div: string): Lecture[] {
  return [
    // MONDAY — afternoon theory (shared, after individual morning labs)
    LUNCH(`${div}-mon-ln`,  'Monday', div),
    mk(`${div}-mon-ic`,   'Integral Calculus',              'Dr. Vandana Maurya',    '12:10','13:00','403',4,'Main Block','Theory',  'Monday',   '3',div,COLORS.IC),
    mk(`${div}-mon-ada`,  'Analysis and Design Algorithms', 'Ms. Ati Garg',          '13:10','14:00','305',3,'Main Block','Theory',  'Monday',   '3',div,COLORS.ADA),
    mk(`${div}-mon-la`,   'Linear Algebra',                'Dr. Ashlesha Bhise',    '14:10','15:00','305',3,'Main Block','Theory',  'Monday',   '3',div,COLORS.LA),
    mk(`${div}-mon-ps`,   'Probability and Statistics',     'Mr. Naimesh Bhavsar',   '15:10','16:00','305',3,'Main Block','Theory',  'Monday',   '3',div,COLORS.PS),
    // TUESDAY — afternoon theory (shared, after individual morning labs)
    LUNCH(`${div}-tue-ln`,  'Tuesday', div),
    mk(`${div}-tue-dbms`, 'Database Management Systems',    'Ms. Aneri Dave',        '12:10','13:00','403',4,'Main Block','Theory',  'Tuesday',  '3',div,COLORS.DBMS),
    mk(`${div}-tue-ps`,   'Probability and Statistics',     'Mr. Naimesh Bhavsar',   '13:10','14:00','401',4,'Main Block','Theory',  'Tuesday',  '3',div,COLORS.PS),
    mk(`${div}-tue-ada`,  'Analysis and Design Algorithms', 'Ms. Ati Garg',          '14:10','15:00','501',5,'Main Block','Theory',  'Tuesday',  '3',div,COLORS.ADA),
    // WEDNESDAY — afternoon theory (shared, after individual morning labs)
    LUNCH(`${div}-wed-ln`,  'Wednesday', div),
    mk(`${div}-wed-dbms`, 'Database Management Systems',    'Ms. Aneri Dave',        '12:10','13:00','403',4,'Main Block','Theory',  'Wednesday','3',div,COLORS.DBMS),
    mk(`${div}-wed-la`,   'Linear Algebra',                'Dr. Ashlesha Bhise',    '13:10','14:00','305',3,'Main Block','Theory',  'Wednesday','3',div,COLORS.LA),
    mk(`${div}-wed-ic`,   'Integral Calculus',              'Dr. Vandana Maurya',    '14:10','15:00','305',3,'Main Block','Theory',  'Wednesday','3',div,COLORS.IC),
    mk(`${div}-wed-java`, 'Introduction to JAVA',           'Dr. Vaishali Chourey',  '15:10','16:00','305',3,'Main Block','Theory',  'Wednesday','3',div,COLORS.JAVA),
    // THURSDAY — full day (mostly shared, MM is group-labelled but same time/room)
    mk(`${div}-thu-dbms`, 'Database Management Systems',    'Ms. Aneri Dave',        '09:10','10:00','504',5,'Main Block','Theory',  'Thursday', '3',div,COLORS.DBMS),
    mk(`${div}-thu-java`, 'Introduction to JAVA',           'Dr. Vaishali Chourey',  '10:10','11:00','504',5,'Main Block','Theory',  'Thursday', '3',div,COLORS.JAVA),
    LUNCH(`${div}-thu-ln`,  'Thursday', div),
    mk(`${div}-thu-ps`,   'Probability and Statistics',     'Mr. Naimesh Bhavsar',   '12:10','13:00','403',4,'Main Block','Theory',  'Thursday', '3',div,COLORS.PS),
    mk(`${div}-thu-la`,   'Linear Algebra',                'Dr. Ashlesha Bhise',    '13:10','14:00','305',3,'Main Block','Theory',  'Thursday', '3',div,COLORS.LA),
    mk(`${div}-thu-ee`,   'Engineering Economics',          'Dr. Manju Raisinghani', '14:10','15:00','304',3,'Main Block','Theory',  'Thursday', '3',div,COLORS.EE),
    mk(`${div}-thu-mm`,   'Mind Mapping',                  'Mr. Jayesh Solanki',    '15:10','17:00','504',5,'Main Block','Theory',  'Thursday', '3',div,COLORS.MM),
    // FRIDAY — shared afternoon
    LUNCH(`${div}-fri-ln`,  'Friday', div),
    mk(`${div}-fri-dbms`, 'Database Management Systems',    'Ms. Aneri Dave',        '12:10','13:00','501',5,'Main Block','Theory',  'Friday',   '3',div,COLORS.DBMS),
    mk(`${div}-fri-ee`,   'Engineering Economics',          'Dr. Manju Raisinghani', '13:10','14:00','501',5,'Main Block','Theory',  'Friday',   '3',div,COLORS.EE),
    mk(`${div}-fri-ada`,  'Analysis and Design Algorithms', 'Ms. Ati Garg',          '14:10','15:00','403',4,'Main Block','Theory',  'Friday',   '3',div,COLORS.ADA),
  ];
}

// ─── CSAM-B1 ──────────────────────────────────────────────────────────────────
const csamB1Lectures: Lecture[] = [
  ...csamBShared('CSAM-B1'),
  // MONDAY — morning lab
  mk('b1-mon-ada-lab','Analysis and Design Algorithms (Lab)','Dr. Krishna Hingrajiya','09:10','11:00','2B',2,'Computer Lab','Practical','Monday','3','CSAM-B1',COLORS.ADA),
  // TUESDAY — morning lab
  mk('b1-tue-dbms-lab','Database Management Systems (Lab)','Ms. Aneri Dave','09:10','11:00','3C',3,'Computer Lab','Practical','Tuesday','3','CSAM-B1',COLORS.DBMS),
  // WEDNESDAY — morning lab
  mk('b1-wed-java-lab','Introduction to JAVA (Lab)','Ms. Alpa Rupala','09:10','11:00','2C',2,'Computer Lab','Practical','Wednesday','3','CSAM-B1',COLORS.JAVA),
  // FRIDAY — morning theory (B1-specific)
  mk('b1-fri-ic','Integral Calculus','Dr. Vandana Maurya','09:10','10:00','301',3,'Main Block','Theory','Friday','3','CSAM-B1',COLORS.IC),
  mk('b1-fri-la','Linear Algebra','Dr. Ashlesha Bhise','10:10','11:00','301',3,'Main Block','Theory','Friday','3','CSAM-B1',COLORS.LA),
  // FRIDAY — afternoon group slot
  mk('b1-fri-ps','Probability and Statistics','Dr. Yogendra Singh','15:10','16:00','303B',3,'Main Block','Theory','Friday','3','CSAM-B1',COLORS.PS),
];

// ─── CSAM-B2 ──────────────────────────────────────────────────────────────────
const csamB2Lectures: Lecture[] = [
  ...csamBShared('CSAM-B2'),
  // MONDAY — morning lab
  mk('b2-mon-java-lab','Introduction to JAVA (Lab)','Ms. Alpa Rupala','09:10','11:00','2C',2,'Computer Lab','Practical','Monday','3','CSAM-B2',COLORS.JAVA),
  // TUESDAY — morning lab
  mk('b2-tue-ada-lab','Analysis and Design Algorithms (Lab)','Mr. Atul Makwana','09:10','11:00','2B',2,'Computer Lab','Practical','Tuesday','3','CSAM-B2',COLORS.ADA),
  // WEDNESDAY — morning lab
  mk('b2-wed-dbms-lab','Database Management Systems (Lab)','Ms. Aneri Dave','09:10','11:00','3B',3,'Computer Lab','Practical','Wednesday','3','CSAM-B2',COLORS.DBMS),
  // FRIDAY — morning theory (B2-specific)
  mk('b2-fri-la','Linear Algebra','Dr. Ashlesha Bhise','09:10','10:00','304',3,'Main Block','Theory','Friday','3','CSAM-B2',COLORS.LA),
  mk('b2-fri-ps','Probability and Statistics','Dr. Yogendra Singh','10:10','11:00','304',3,'Main Block','Theory','Friday','3','CSAM-B2',COLORS.PS),
  // FRIDAY — afternoon group slot
  mk('b2-fri-ic','Integral Calculus','Dr. Vandana Maurya','15:10','16:00','202',2,'Main Block','Theory','Friday','3','CSAM-B2',COLORS.IC),
];

// ─── CSAM-B3 ──────────────────────────────────────────────────────────────────
const csamB3Lectures: Lecture[] = [
  ...csamBShared('CSAM-B3'),
  // MONDAY — morning lab
  mk('b3-mon-dbms-lab','Database Management Systems (Lab)','Ms. Aneri Dave','09:10','11:00','5B',5,'Computer Lab','Practical','Monday','3','CSAM-B3',COLORS.DBMS),
  // TUESDAY — morning lab
  mk('b3-tue-java-lab','Introduction to JAVA (Lab)','Ms. Alpa Rupala','09:10','11:00','2C',2,'Computer Lab','Practical','Tuesday','3','CSAM-B3',COLORS.JAVA),
  // WEDNESDAY — morning lab
  mk('b3-wed-ada-lab','Analysis and Design Algorithms (Lab)','Mr. Atul Makwana','09:10','11:00','3C',3,'Computer Lab','Practical','Wednesday','3','CSAM-B3',COLORS.ADA),
  // FRIDAY — morning theory (B3-specific)
  mk('b3-fri-ps','Probability and Statistics','Dr. Yogendra Singh','09:10','10:00','305',3,'Main Block','Theory','Friday','3','CSAM-B3',COLORS.PS),
  mk('b3-fri-ic','Integral Calculus','Dr. Vandana Maurya','10:10','11:00','305',3,'Main Block','Theory','Friday','3','CSAM-B3',COLORS.IC),
  // FRIDAY — afternoon group slot
  mk('b3-fri-la','Linear Algebra','Dr. Ashlesha Bhise','15:10','16:00','303A',3,'Main Block','Theory','Friday','3','CSAM-B3',COLORS.LA),
];

// ═══════════════════════════════════════════════════════════════════════════════
// Exports
// ═══════════════════════════════════════════════════════════════════════════════

export type BatchId = 'CSAMA1' | 'CSAMA2' | 'CSAMA3' | 'CSAMB1' | 'CSAMB2' | 'CSAMB3';

export interface BatchInfo {
  id: BatchId;
  batch: 'CSAMA' | 'CSAMB';
  section: string;
  label: string;
  shortLabel: string;
  color: string;
}

export const BATCH_CONFIG: Record<BatchId, BatchInfo> = {
  CSAMA1: { id: 'CSAMA1', batch: 'CSAMA', section: 'A1', label: 'CSAM-A · Section A1', shortLabel: 'A1', color: '#1677ff' },
  CSAMA2: { id: 'CSAMA2', batch: 'CSAMA', section: 'A2', label: 'CSAM-A · Section A2', shortLabel: 'A2', color: '#722ed1' },
  CSAMA3: { id: 'CSAMA3', batch: 'CSAMA', section: 'A3', label: 'CSAM-A · Section A3', shortLabel: 'A3', color: '#eb2f96' },
  CSAMB1: { id: 'CSAMB1', batch: 'CSAMB', section: 'B1', label: 'CSAM-B · Section B1', shortLabel: 'B1', color: '#52c41a' },
  CSAMB2: { id: 'CSAMB2', batch: 'CSAMB', section: 'B2', label: 'CSAM-B · Section B2', shortLabel: 'B2', color: '#fa8c16' },
  CSAMB3: { id: 'CSAMB3', batch: 'CSAMB', section: 'B3', label: 'CSAM-B · Section B3', shortLabel: 'B3', color: '#f5222d' },
};

export const ALL_TIMETABLES: Record<BatchId, Lecture[]> = {
  CSAMA1: csamA1Lectures,
  CSAMA2: csamA2Lectures,
  CSAMA3: csamA3Lectures,
  CSAMB1: csamB1Lectures,
  CSAMB2: csamB2Lectures,
  CSAMB3: csamB3Lectures,
};

/** Parse URL params into a BatchId. Returns null if invalid.
 *  Handles URLs like /CSAMB/B2 → batch="CSAMB", section="B2" → CSAMB2
 */
export function parseBatchId(batch?: string, section?: string): BatchId | null {
  if (!batch || !section) return null;
  const batchUp = batch.toUpperCase();
  const sectionUp = section.toUpperCase();
  // Try direct reverse lookup against known batch/section combos
  for (const [id, info] of Object.entries(BATCH_CONFIG)) {
    if (info.batch.toUpperCase() === batchUp && info.section.toUpperCase() === sectionUp) {
      return id as BatchId;
    }
  }
  return null;
}

/** Build the base URL path for a given batch */
export function buildBatchPath(batchId: BatchId): string {
  const { batch, section } = BATCH_CONFIG[batchId];
  return `/${batch}/${section}`;
}
