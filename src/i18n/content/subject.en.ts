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
  from: { net: 'from your connection', browser: 'from your browser' },
  confidence: 'prediction confidence',
  review: 'UNDER REVIEW',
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
  scoresHint: 'why this score?',
  scores: [
    { kind: 'index', lbl: 'Behavior index', val: '7/10', steps: ['0/10', '1/10', '2/10', '3/10', '4/10', '5/10', '6/10', '7/10'], cells: 10, on: 7, note: 'trend: early refusal', danger: false,
      why: 'It measures how much of you can already be predicted. In 2015, a study showed that a model with 300 Facebook likes knew a person\'s personality better than their spouse did. That was before generative AI. The 3 missing points are what you have not handed over yet.', src: 'Chapter 1' },
    { kind: 'risk', lbl: 'Risk level', val: 'ESCALATING', steps: ['LOW', 'MODERATE', 'HIGH', 'ESCALATING'], cells: 5, on: 5, note: 'reading in progress', danger: true,
      why: 'The risk here is you. To those who watch, the dangerous one is whoever understands how it works, so this bar climbs as you read. On our side the risk is another: apathy is not a side effect of the system, it is the product.', src: 'Conclusion' },
    { kind: 'class', lbl: 'Privacy class', val: 'ABNORMAL', steps: ['NORMAL', 'ATYPICAL', 'ABNORMAL'], cells: 4, on: 4, note: 'requires monitoring', danger: false,
      why: 'Wanting privacy became abnormal. No one had to take it by force: it was handed over at the counter, in exchange for a shorter line and a permission clicked without reading. In this file, "abnormal" is a compliment.', src: 'Chapter 5' },
  ],
  scoresNote: 'The scores are staged. What they describe is not.',
  analystTag: "Analyst's note",
  analystNote:
    'Subject shows early signs of <span class="fica">refusal</span>. Recommend continuous monitoring through a friendly interface: tends to accept terms without reading them, and collection remains <span class="fica">authorized by default</span>. Should the subject finish reading this work, reclassify as <strong>non-cooperative</strong> and reassess the "WILL ACCEPT" prediction.',
};
