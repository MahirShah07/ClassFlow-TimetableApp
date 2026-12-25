import type { Lecture } from '../types';

// ─── Color Palette ────────────────────────────────────────────────────────────
const COLORS = {
  GT:    '#eb2f96', // Graph Theory                                   — pink
  PDE:   '#52c41a', // Partial Differential Equations                 — green
  IC:    '#722ed1', // Ideation & Conceptualization                      — purple
  CAOS:  '#1677ff', // Computer Architecture & Operating Systems      — blue
  DCCN:  '#f5222d', // Data Communication & Computer Networks         — red
  CONM:  '#faad14', // Computer Oriented Numerical Methods            — gold
  QST:   '#13c2c2', // Basics of Quantum Science and Technology       — teal
  LUNCH: '#fa8c16', // Lunch Break                                    — orange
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

const LUNCH = (id: string, day: string, div: string, startTime = '12:10', endTime = '13:00'): Lecture =>
  mk(id, 'Lunch Break', '-', startTime, endTime, '-', 0, '-', 'Break', day, '4', div, COLORS.LUNCH);

// ═══════════════════════════════════════════════════════════════════════════════
// CSAM-A — Semester IV (w.e.f. 28/12/2026)
// Sub-groups: A1, A2, A3
// Faculty:
//   AB  = Dr. Ashlesha Bhise     (GT)
//   YS  = Dr. Yogendra Singh     (PDE)
//   ROP = Dr. Ronak Patel        (CAOS)
//   SR  = Dr. Shweta Redkar      (DCCN)
//   AKT = Dr. Ankit Sharma       (CONM)
//   RUP = Ms. Rucha Patel        (DCCN Lab)
//   JUT = Mr. Jay Tanna          (QST)
//   MB  = Mr. Mitesh Bhavsar     (CONM Lab)
//   HP  = Ms. Himani Prajapati   (IC)
// ═══════════════════════════════════════════════════════════════════════════════

function csamAShared(div: string): Lecture[] {
  return [
    // MONDAY
    mk(`${div}-mon-pde`,  'Partial Differential Equations',            'Dr. Yogendra Singh',   '09:10', '10:00', '306',   3, 'Main Block',       'Theory', 'Monday',    '4', div, COLORS.PDE),
    mk(`${div}-mon-qst`,  'Basics of Quantum Science and Technology',  'Mr. Jay Tanna',        '10:10', '11:00', '306',   3, 'Main Block',       'Theory', 'Monday',    '4', div, COLORS.QST),
    mk(`${div}-mon-dccn`, 'Data Communication & Computer Networks',    'Dr. Shweta Redkar',    '11:10', '12:00', '306',   3, 'Main Block',       'Theory', 'Monday',    '4', div, COLORS.DCCN),
    LUNCH(`${div}-mon-ln`, 'Monday', div),
    mk(`${div}-mon-caos`, 'Computer Architecture and Operating Systems','Dr. Ronak Patel',     '13:10', '14:00', '306',   3, 'Main Block',       'Theory', 'Monday',    '4', div, COLORS.CAOS),
    // TUESDAY
    mk(`${div}-tue-pde`,  'Partial Differential Equations',            'Dr. Yogendra Singh',   '11:10', '12:00', '502',   5, 'Main Block',       'Theory', 'Tuesday',   '4', div, COLORS.PDE),
    LUNCH(`${div}-tue-ln`, 'Tuesday', div),
    mk(`${div}-tue-caos`, 'Computer Architecture and Operating Systems','Dr. Ronak Patel',     '13:10', '14:00', '502',   5, 'Main Block',       'Theory', 'Tuesday',   '4', div, COLORS.CAOS),
    mk(`${div}-tue-gt`,   'Graph Theory',                              'Dr. Ashlesha Bhise',   '14:10', '15:00', '502',   5, 'Main Block',       'Theory', 'Tuesday',   '4', div, COLORS.GT),
    // WEDNESDAY
    mk(`${div}-wed-dccn`, 'Data Communication & Computer Networks',    'Dr. Shweta Redkar',    '09:10', '10:00', 'IN201', 2, 'INSPIRE Building', 'Theory', 'Wednesday', '4', div, COLORS.DCCN),
    mk(`${div}-wed-qst`,  'Basics of Quantum Science and Technology',  'Mr. Jay Tanna',        '10:10', '11:00', 'IN201', 2, 'INSPIRE Building', 'Theory', 'Wednesday', '4', div, COLORS.QST),
    mk(`${div}-wed-caos`, 'Computer Architecture and Operating Systems','Dr. Ronak Patel',     '11:10', '12:00', 'IN201', 2, 'INSPIRE Building', 'Theory', 'Wednesday', '4', div, COLORS.CAOS),
    LUNCH(`${div}-wed-ln`, 'Wednesday', div),
    // THURSDAY
    mk(`${div}-thu-gt`,   'Graph Theory',                              'Dr. Ashlesha Bhise',   '11:10', '12:00', '202',   2, 'Main Block',       'Theory', 'Thursday',  '4', div, COLORS.GT),
    LUNCH(`${div}-thu-ln`, 'Thursday', div),
    // FRIDAY (Lunch is 13:10 - 14:00 after 2-hour IC)
    mk(`${div}-fri-conm`, 'Computer Oriented Numerical Methods',       'Dr. Ankit Sharma',     '09:10', '10:00', 'IN201', 2, 'INSPIRE Building', 'Theory', 'Friday',    '4', div, COLORS.CONM),
    mk(`${div}-fri-dccn`, 'Data Communication & Computer Networks',    'Dr. Shweta Redkar',    '10:10', '11:00', 'IN201', 2, 'INSPIRE Building', 'Theory', 'Friday',    '4', div, COLORS.DCCN),
    mk(`${div}-fri-ic`,   'Ideation & Conceptualization',                 'Ms. Himani Prajapati', '11:10', '13:00', 'IN201', 2, 'INSPIRE Building', 'Theory', 'Friday',    '4', div, COLORS.IC),
    LUNCH(`${div}-fri-ln`, 'Friday', div, '13:10', '14:00'),
  ];
}

// ─── CSAM-A1 ──────────────────────────────────────────────────────────────────
const csamA1Lectures: Lecture[] = [
  ...csamAShared('CSAM-A1'),
  // TUESDAY — morning lab
  mk('a1-tue-conm-lab', 'Computer Oriented Numerical Methods (Lab)',       'Mr. Mitesh Bhavsar', '09:10', '11:00', '5B',   5, 'Computer Lab', 'Practical', 'Tuesday',   '4', 'CSAM-A1', COLORS.CONM),
  // WEDNESDAY — afternoon tutorial
  mk('a1-wed-gt-tut',   'Graph Theory',                                    'Dr. Ashlesha Bhise', '13:10', '14:00', '303B', 3, 'Main Block',   'Tutorial',  'Wednesday', '4', 'CSAM-A1', COLORS.GT),
  mk('a1-wed-pde-tut',  'Partial Differential Equations',                  'Dr. Yogendra Singh', '14:10', '15:00', '303B', 3, 'Main Block',   'Tutorial',  'Wednesday', '4', 'CSAM-A1', COLORS.PDE),
  // THURSDAY — morning & afternoon labs
  mk('a1-thu-caos-lab', 'Computer Architecture and Operating Systems (Lab)','Dr. Ronak Patel',   '09:10', '11:00', '5A',   5, 'Computer Lab', 'Practical', 'Thursday',  '4', 'CSAM-A1', COLORS.CAOS),
  mk('a1-thu-dccn-lab', 'Data Communication & Computer Networks (Lab)',    'Dr. Shweta Redkar',  '13:10', '15:00', '5B',   5, 'Computer Lab', 'Practical', 'Thursday',  '4', 'CSAM-A1', COLORS.DCCN),
];

// ─── CSAM-A2 ──────────────────────────────────────────────────────────────────
const csamA2Lectures: Lecture[] = [
  ...csamAShared('CSAM-A2'),
  // TUESDAY — morning lab
  mk('a2-tue-dccn-lab', 'Data Communication & Computer Networks (Lab)',    'Ms. Rucha Patel',    '09:10', '11:00', '3C',   3, 'Computer Lab', 'Practical', 'Tuesday',   '4', 'CSAM-A2', COLORS.DCCN),
  // WEDNESDAY — afternoon lab
  mk('a2-wed-conm-lab', 'Computer Oriented Numerical Methods (Lab)',       'Mr. Mitesh Bhavsar', '13:10', '15:00', '5C',   5, 'Computer Lab', 'Practical', 'Wednesday', '4', 'CSAM-A2', COLORS.CONM),
  // THURSDAY — morning tutorial & afternoon lab
  mk('a2-thu-pde-tut',  'Partial Differential Equations',                  'Dr. Yogendra Singh', '09:10', '10:00', '303A', 3, 'Main Block',   'Tutorial',  'Thursday',  '4', 'CSAM-A2', COLORS.PDE),
  mk('a2-thu-gt-tut',   'Graph Theory',                                    'Dr. Ashlesha Bhise', '10:10', '11:00', '303A', 3, 'Main Block',   'Tutorial',  'Thursday',  '4', 'CSAM-A2', COLORS.GT),
  mk('a2-thu-caos-lab', 'Computer Architecture and Operating Systems (Lab)','Dr. Ronak Patel',   '13:10', '15:00', '5A',   5, 'Computer Lab', 'Practical', 'Thursday',  '4', 'CSAM-A2', COLORS.CAOS),
];

// ─── CSAM-A3 ──────────────────────────────────────────────────────────────────
const csamA3Lectures: Lecture[] = [
  ...csamAShared('CSAM-A3'),
  // TUESDAY — morning lab
  mk('a3-tue-caos-lab', 'Computer Architecture and Operating Systems (Lab)','Dr. Ronak Patel',   '09:10', '11:00', '2A',   2, 'Computer Lab', 'Practical', 'Tuesday',   '4', 'CSAM-A3', COLORS.CAOS),
  // WEDNESDAY — afternoon lab
  mk('a3-wed-dccn-lab', 'Data Communication & Computer Networks (Lab)',    'Dr. Shweta Redkar',  '13:10', '15:00', '4B',   4, 'Computer Lab', 'Practical', 'Wednesday', '4', 'CSAM-A3', COLORS.DCCN),
  // THURSDAY — morning lab & afternoon tutorial
  mk('a3-thu-conm-lab', 'Computer Oriented Numerical Methods (Lab)',       'Mr. Mitesh Bhavsar', '09:10', '11:00', '5B',   5, 'Computer Lab', 'Practical', 'Thursday',  '4', 'CSAM-A3', COLORS.CONM),
  mk('a3-thu-gt-tut',   'Graph Theory',                                    'Dr. Ashlesha Bhise', '13:10', '14:00', '303A', 3, 'Main Block',   'Tutorial',  'Thursday',  '4', 'CSAM-A3', COLORS.GT),
  mk('a3-thu-pde-tut',  'Partial Differential Equations',                  'Dr. Yogendra Singh', '14:10', '15:00', '303A', 3, 'Main Block',   'Tutorial',  'Thursday',  '4', 'CSAM-A3', COLORS.PDE),
];

// ═══════════════════════════════════════════════════════════════════════════════
// CSAM-B — Semester IV (w.e.f. 28/12/2026)
// Sub-groups: B1, B2, B3
// Faculty:
//   SJ  = Dr. Sunil Jha          (QST)
//   AB  = Dr. Ashlesha Bhise     (GT)
//   YS  = Dr. Yogendra Singh     (PDE)
//   DT  = Dr. Dipti Trivedi      (DCCN)
//   AKT = Dr. Ankit Sharma       (CONM)
//   VP  = Dr. Vishal Pandey      (IC)
//   RUP = Ms. Rucha Patel        (DCCN Lab - B3)
//   SK  = Dr. Swati K            (CAOS)
// ═══════════════════════════════════════════════════════════════════════════════

function csamBShared(div: string): Lecture[] {
  return [
    // MONDAY
    mk(`${div}-mon-gt`,   'Graph Theory',                              'Dr. Ashlesha Bhise', '11:10', '12:00', '304',   3, 'Main Block',       'Theory', 'Monday',    '4', div, COLORS.GT),
    LUNCH(`${div}-mon-ln`, 'Monday', div),
    mk(`${div}-mon-ic`,   'Ideation & Conceptualization',                 'Dr. Vishal Pandey',  '13:10', '15:00', 'IN201', 2, 'INSPIRE Building', 'Theory', 'Monday',    '4', div, COLORS.IC),
    // TUESDAY
    mk(`${div}-tue-qst`,  'Basics of Quantum Science and Technology',  'Dr. Sunil Jha',      '11:10', '12:00', '503',   5, 'Main Block',       'Theory', 'Tuesday',   '4', div, COLORS.QST),
    LUNCH(`${div}-tue-ln`, 'Tuesday', div),
    mk(`${div}-tue-gt`,   'Graph Theory',                              'Dr. Ashlesha Bhise', '13:10', '14:00', '201',   2, 'Main Block',       'Theory', 'Tuesday',   '4', div, COLORS.GT),
    mk(`${div}-tue-dccn`, 'Data Communication & Computer Networks',    'Dr. Dipti Trivedi',  '14:10', '15:00', '305',   3, 'Main Block',       'Theory', 'Tuesday',   '4', div, COLORS.DCCN),
    // WEDNESDAY
    mk(`${div}-wed-qst`,  'Basics of Quantum Science and Technology',  'Dr. Sunil Jha',      '11:10', '12:00', '504',   5, 'Main Block',       'Theory', 'Wednesday', '4', div, COLORS.QST),
    LUNCH(`${div}-wed-ln`, 'Wednesday', div),
    mk(`${div}-wed-dccn`, 'Data Communication & Computer Networks',    'Dr. Dipti Trivedi',  '13:10', '14:00', 'IN201', 2, 'INSPIRE Building', 'Theory', 'Wednesday', '4', div, COLORS.DCCN),
    mk(`${div}-wed-caos`, 'Computer Architecture and Operating Systems','Dr. Swati K',       '14:10', '15:00', 'IN201', 2, 'INSPIRE Building', 'Theory', 'Wednesday', '4', div, COLORS.CAOS),
    // THURSDAY
    mk(`${div}-thu-conm`, 'Computer Oriented Numerical Methods',       'Dr. Ankit Sharma',   '09:10', '10:00', '502',   5, 'Main Block',       'Theory', 'Thursday',  '4', div, COLORS.CONM),
    mk(`${div}-thu-caos`, 'Computer Architecture and Operating Systems','Dr. Swati K',       '10:10', '11:00', '502',   5, 'Main Block',       'Theory', 'Thursday',  '4', div, COLORS.CAOS),
    mk(`${div}-thu-pde`,  'Partial Differential Equations',            'Dr. Yogendra Singh', '11:10', '12:00', '502',   5, 'Main Block',       'Theory', 'Thursday',  '4', div, COLORS.PDE),
    LUNCH(`${div}-thu-ln`, 'Thursday', div),
    mk(`${div}-thu-dccn`, 'Data Communication & Computer Networks',    'Dr. Dipti Trivedi',  '13:10', '14:00', '401',   4, 'Main Block',       'Theory', 'Thursday',  '4', div, COLORS.DCCN),
    // FRIDAY
    mk(`${div}-fri-caos`, 'Computer Architecture and Operating Systems','Dr. Swati K',       '11:10', '12:00', '302',   3, 'Main Block',       'Theory', 'Friday',    '4', div, COLORS.CAOS),
    LUNCH(`${div}-fri-ln`, 'Friday', div),
    mk(`${div}-fri-pde`,  'Partial Differential Equations',            'Dr. Yogendra Singh', '13:10', '14:00', '302',   3, 'Main Block',       'Theory', 'Friday',    '4', div, COLORS.PDE),
  ];
}

// ─── CSAM-B1 ──────────────────────────────────────────────────────────────────
const csamB1Lectures: Lecture[] = [
  ...csamBShared('CSAM-B1'),
  // MONDAY — morning lab
  mk('b1-mon-conm-lab', 'Computer Oriented Numerical Methods (Lab)',       'Dr. Ankit Sharma',   '09:10', '11:00', '5A',  5, 'Computer Lab', 'Practical', 'Monday',    '4', 'CSAM-B1', COLORS.CONM),
  // TUESDAY — morning lab
  mk('b1-tue-caos-lab', 'Computer Architecture and Operating Systems (Lab)','Dr. Swati K',       '09:10', '11:00', '4A',  4, 'Computer Lab', 'Practical', 'Tuesday',   '4', 'CSAM-B1', COLORS.CAOS),
  // WEDNESDAY — morning lab
  mk('b1-wed-dccn-lab', 'Data Communication & Computer Networks (Lab)',    'Dr. Dipti Trivedi',  '09:10', '11:00', '5B',  5, 'Computer Lab', 'Practical', 'Wednesday', '4', 'CSAM-B1', COLORS.DCCN),
  // FRIDAY — morning tutorial
  mk('b1-fri-pde-tut',  'Partial Differential Equations',                  'Dr. Yogendra Singh', '09:10', '10:00', '302', 3, 'Main Block',   'Tutorial',  'Friday',    '4', 'CSAM-B1', COLORS.PDE),
  mk('b1-fri-gt-tut',   'Graph Theory',                                    'Dr. Ashlesha Bhise', '10:10', '11:00', '302', 3, 'Main Block',   'Tutorial',  'Friday',    '4', 'CSAM-B1', COLORS.GT),
];

// ─── CSAM-B2 ──────────────────────────────────────────────────────────────────
const csamB2Lectures: Lecture[] = [
  ...csamBShared('CSAM-B2'),
  // MONDAY — morning tutorial
  mk('b2-mon-gt-tut',   'Graph Theory',                                    'Dr. Ashlesha Bhise', '09:10', '10:00', '303B', 3, 'Main Block',   'Tutorial',  'Monday',    '4', 'CSAM-B2', COLORS.GT),
  mk('b2-mon-pde-tut',  'Partial Differential Equations',                  'Dr. Yogendra Singh', '10:10', '11:00', '303B', 3, 'Main Block',   'Tutorial',  'Monday',    '4', 'CSAM-B2', COLORS.PDE),
  // TUESDAY — morning lab
  mk('b2-tue-dccn-lab', 'Data Communication & Computer Networks (Lab)',    'Dr. Dipti Trivedi',  '09:10', '11:00', '4C',   4, 'Computer Lab', 'Practical', 'Tuesday',   '4', 'CSAM-B2', COLORS.DCCN),
  // WEDNESDAY — morning lab
  mk('b2-wed-conm-lab', 'Computer Oriented Numerical Methods (Lab)',       'Dr. Ankit Sharma',   '09:10', '11:00', '5A',   5, 'Computer Lab', 'Practical', 'Wednesday', '4', 'CSAM-B2', COLORS.CONM),
  // FRIDAY — morning lab
  mk('b2-fri-caos-lab', 'Computer Architecture and Operating Systems (Lab)','Dr. Swati K',       '09:10', '11:00', '5A',   5, 'Computer Lab', 'Practical', 'Friday',    '4', 'CSAM-B2', COLORS.CAOS),
];

// ─── CSAM-B3 ──────────────────────────────────────────────────────────────────
const csamB3Lectures: Lecture[] = [
  ...csamBShared('CSAM-B3'),
  // MONDAY — morning lab
  mk('b3-mon-caos-lab', 'Computer Architecture and Operating Systems (Lab)','Dr. Swati K',       '09:10', '11:00', '5B',   5, 'Computer Lab', 'Practical', 'Monday',    '4', 'CSAM-B3', COLORS.CAOS),
  // TUESDAY — morning lab
  mk('b3-tue-conm-lab', 'Computer Oriented Numerical Methods (Lab)',       'Dr. Ankit Sharma',   '09:10', '11:00', '5A',   5, 'Computer Lab', 'Practical', 'Tuesday',   '4', 'CSAM-B3', COLORS.CONM),
  // WEDNESDAY — morning tutorial
  mk('b3-wed-gt-tut',   'Graph Theory',                                    'Dr. Ashlesha Bhise', '09:10', '10:00', '303A', 3, 'Main Block',   'Tutorial',  'Wednesday', '4', 'CSAM-B3', COLORS.GT),
  mk('b3-wed-pde-tut',  'Partial Differential Equations',                  'Dr. Yogendra Singh', '10:10', '11:00', '303A', 3, 'Main Block',   'Tutorial',  'Wednesday', '4', 'CSAM-B3', COLORS.PDE),
  // FRIDAY — morning lab
  mk('b3-fri-dccn-lab', 'Data Communication & Computer Networks (Lab)',    'Ms. Rucha Patel',    '09:10', '11:00', '5B',   5, 'Computer Lab', 'Practical', 'Friday',    '4', 'CSAM-B3', COLORS.DCCN),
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
