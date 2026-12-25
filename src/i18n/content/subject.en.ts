// Subject record (home) — EN. Sprint D3.
import type { SubjectContent } from './subject.pt';

export const subject: SubjectContent = {
  subject: 'SUBJECT',
  placeholder: 'SUBJECT No. 0001',
  you: '"you"',
  location: 'ESTIMATED LOCATION',
  carrier: 'CARRIER / EXIT NODE',
  device: 'DEVICE',
  ip: 'IP ADDRESS',
  prediction: 'BEHAVIORAL PREDICTION',
  predictionValue: 'WILL ACCEPT THE TERMS WITHOUT READING',
  source: 'Your browser and your connection gave this away on their own. We do not store it.',
  mugCap: 'automatic capture · no consent',
  capture: {
    matching: 'MATCHING FACES',
    none: 'NO MATCH FOUND',
    noneNote: 'these faces do not exist',
    searching: 'SEARCHING THE STREETS',
    local: 'local time',
  },
  captureNote: 'Faces made by AI. The streets are real, recorded minutes ago. The markers follow movement and identify no one. Your camera was not turned on.',
  scores: [
    { lbl: 'Behavior index', val: '7/10', bars: '████████░░', note: 'trend: early refusal', danger: false },
    { lbl: 'Risk level', val: 'ESCALATING', bars: '▲ ▲ ▲', note: 'reading in progress', danger: true },
    { lbl: 'Privacy class', val: 'ABNORMAL', bars: '! !', note: 'requires monitoring', danger: false },
  ],
  analystTag: "Analyst's note",
  analystNote:
    'Subject shows early signs of refusal. Recommend continuous monitoring through a friendly interface: tends to accept terms without reading them, and collection remains authorized by default. Should the subject finish reading this work, reclassify as <strong>non-cooperative</strong> and reassess the "WILL ACCEPT" prediction.',
};
