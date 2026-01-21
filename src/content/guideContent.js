/*
  Source of truth for all copy/structure.

  TODO: Replace placeholder titles/body with exact text taken from the PDF pages.
  Mapping:
  - Each object in `previewSections` corresponds to a “preview/intro” PDF page or spread.
  - Each object in `guideSections` corresponds to a full guide page/section.
*/

export const guideMeta = {
  title: 'China Lifts',
  subtitle: 'Workout e‑guide (web edition)',
  promise: 'Train with structure. Track progress. Build confidence.',
  disclaimer: 'TODO: Add the PDF’s disclaimer/warning text verbatim.',
};

export const previewSections = [
  {
    id: 'what-you-get',
    kicker: 'Inside the guide',
    title: 'What you’ll get',
    body: [
      'TODO: Replace with exact bullets from PDF (program length, weekly split, equipment, etc.).',
    ],
    bullets: [
      { title: 'Program structure', body: 'TODO: exact promise/structure from PDF.' },
      { title: 'Technique cues', body: 'TODO: cues/tips wording from PDF.' },
      { title: 'Progression', body: 'TODO: progression model and tracking guidance.' },
    ],
  },
  {
    id: 'how-to-use',
    kicker: 'Start here',
    title: 'How to use this guide',
    body: [
      'TODO: Replace with the PDF’s “read this first” instructions.',
    ],
  },
];

export const sampleWorkouts = [
  {
    title: 'Sample Workout — Lower Body',
    rows: [
      { exercise: 'Squat (variation)', sets: '4', reps: '6–10', rest: '90s' },
      { exercise: 'RDL / Hip hinge', sets: '3', reps: '8–12', rest: '75s' },
      { exercise: 'Leg press / lunge', sets: '3', reps: '10–15', rest: '60s' },
      { exercise: 'Glute bridge (variation)', sets: '3', reps: '10–15', rest: '60s' },
    ],
    note: 'TODO: Replace with any notes/cues from the PDF page for this workout.',
  },
  {
    title: 'Sample Workout — Upper Body',
    rows: [
      { exercise: 'Press (variation)', sets: '4', reps: '6–10', rest: '90s' },
      { exercise: 'Row (variation)', sets: '4', reps: '8–12', rest: '75s' },
      { exercise: 'Lat pull / pull-up', sets: '3', reps: '8–12', rest: '75s' },
      { exercise: 'Accessory superset', sets: '3', reps: '12–15', rest: '45s' },
    ],
    note: 'TODO: Replace with any notes/cues from the PDF page for this workout.',
  },
];

export const guideSections = [
  {
    id: 'intro',
    pageLabel: 'INTRO',
    kicker: 'Welcome',
    title: 'Read this first',
    body: [
      'TODO: Paste exact intro page copy from the PDF.',
      'TODO: Add any rules, expectations, who the plan is for, and how to progress (verbatim).',
    ],
  },
  {
    id: 'warmup',
    pageLabel: 'WARM UP',
    kicker: 'Before every session',
    title: 'Warm‑up template',
    body: ['TODO: Add warm-up steps and timing from the PDF.'],
  },
  {
    id: 'workouts',
    pageLabel: 'WORKOUTS',
    kicker: 'Training',
    title: 'Workout templates',
    body: ['Below are sample tables. Replace exercises/sets/reps/rest with the exact PDF tables.'],
  },
  {
    id: 'faq',
    pageLabel: 'FAQ',
    kicker: 'Questions',
    title: 'FAQ',
    body: ['TODO: Replace with the PDF FAQ if present. Otherwise keep as placeholder.'],
  },
];
