// Demonstration missions. These are NOT real challenges, sponsors or prizes.
// They are shown only when the live missions table is empty or unreachable.
export const MISSION_CATEGORIES = [
  'Technology', 'Business', 'Artificial Intelligence', 'Sustainability', 'Social Impact',
  'Design', 'Entrepreneurship', 'Engineering', 'Education', 'Research',
]
export const DIFFICULTIES = ['beginner', 'intermediate', 'advanced']

const inDays = (n) => {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d.toISOString().slice(0, 10)
}

const base = {
  demo: true, verified: false, sponsored: false, status: 'open',
  evaluation: 'Clarity of the problem framing\nQuality and feasibility of the solution\nEvidence of testing with real users\nQuality of the write-up or demo',
  eligibility: 'Open to current students and recent graduates from any institution.',
  deliverables: 'A short written report (2 pages)\nA link to your prototype, repository or slides',
}

export const DEMO_MISSIONS = [
  { ...base, id: 'demo-1', org: 'Sample Climate Collective', category: 'Sustainability', difficulty: 'beginner', deadline: inDays(21),
    title: 'Reduce food waste in a campus canteen',
    summary: 'Design a simple way for a canteen to track and cut daily food waste.',
    problem: 'Campus canteens often prepare more than they sell. Staff have no quick way to see what is wasted or why.',
    objectives: 'Understand where waste happens\nPropose a low-cost tracking method\nSuggest three actions the canteen can take next week',
    requirements: 'Talk to at least 3 canteen users or staff\nWork alone or in a team of up to 4',
    skills: ['Research', 'Data analysis', 'Presentation'] },
  { ...base, id: 'demo-2', org: 'Sample Health Tech Lab', category: 'Artificial Intelligence', difficulty: 'advanced', deadline: inDays(35),
    title: 'Summarise long medical leaflets in plain language',
    summary: 'Prototype a tool that turns dense medicine leaflets into clear, safe summaries.',
    problem: 'Patients struggle to read medicine leaflets. Poor summaries can be harmful, so accuracy and safe wording matter.',
    objectives: 'Build a working prototype\nDefine how you check summaries for errors\nExplain the limits of your approach',
    requirements: 'Use only public sample leaflets\nInclude a clear disclaimer that this is not medical advice',
    skills: ['Python', 'NLP', 'Evaluation'] },
  { ...base, id: 'demo-3', org: 'Sample Rural Learning Trust', category: 'Education', difficulty: 'intermediate', deadline: inDays(14),
    title: 'Offline revision tool for low-bandwidth schools',
    summary: 'Create a revision aid that works without a stable internet connection.',
    problem: 'Many students study with limited or unreliable internet access, which makes most learning apps unusable.',
    objectives: 'Prototype an offline-first revision flow\nKeep it usable on a basic phone\nShow how content can be updated when online',
    requirements: 'Must work offline after first load', skills: ['Web development', 'Product design'] },
  { ...base, id: 'demo-4', org: 'Sample Startup Studio', category: 'Entrepreneurship', difficulty: 'beginner', deadline: inDays(28),
    title: 'Validate a student-run service idea in 2 weeks',
    summary: 'Pick a service students need, test demand cheaply and report what you learned.',
    problem: 'Most student ideas fail because nobody checked whether people want them.',
    objectives: 'Define a clear customer and problem\nRun a quick demand test\nDecide: build, change or stop',
    requirements: 'Evidence from at least 10 real conversations', skills: ['Customer research', 'Business model'] },
  { ...base, id: 'demo-5', org: 'Sample Civic Design Group', category: 'Design', difficulty: 'intermediate', deadline: inDays(18),
    title: 'Redesign a government form to be understandable',
    summary: 'Take a confusing public form and make it simple and accessible.',
    problem: 'Forms with unclear language make people give up or make mistakes on important applications.',
    objectives: 'Identify the top confusing points\nRedesign the layout and wording\nTest with 5 people',
    requirements: 'Use a public sample form', skills: ['UX writing', 'UI design', 'Accessibility'] },
  { ...base, id: 'demo-6', org: 'Sample Engineering Society', category: 'Engineering', difficulty: 'intermediate', deadline: inDays(42),
    title: 'Low-cost air quality sensor for classrooms',
    summary: 'Build and document a cheap sensor setup that shows classroom air quality.',
    problem: 'Poor ventilation affects concentration and health, but monitors are expensive.',
    objectives: 'Build a working prototype\nPublish a parts list and cost\nShow readings from a real room',
    requirements: 'Document safety steps', skills: ['Electronics', 'Arduino', 'Documentation'] },
  { ...base, id: 'demo-7', org: 'Sample Inclusion Network', category: 'Social Impact', difficulty: 'beginner', deadline: inDays(10),
    title: 'Make campus information accessible to everyone',
    summary: 'Audit a campus website or notice board and propose fixes for accessibility.',
    problem: 'Important campus information is often hard to use for students with disabilities.',
    objectives: 'Audit using a simple checklist\nRank issues by impact\nPropose realistic fixes',
    requirements: 'Respect privacy, do not collect personal data', skills: ['Accessibility', 'Research'] },
  { ...base, id: 'demo-8', org: 'Sample Research Forum', category: 'Research', difficulty: 'advanced', deadline: inDays(56),
    title: 'Study how students actually use AI tools for learning',
    summary: 'Design and run a small, ethical survey and write up the findings.',
    problem: 'There is little evidence on how students really use AI, beyond opinions.',
    objectives: 'Design a clear survey\nCollect at least 30 anonymous responses\nReport findings honestly, including limits',
    requirements: 'Anonymous data only, with consent', skills: ['Survey design', 'Statistics', 'Writing'] },
]
