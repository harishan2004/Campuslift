// =====================================================================
// CAMPUSLIFT DEMONSTRATION DATA
// Every person, university, company, community, event and listing below is
// FICTIONAL sample content used to demonstrate the interface.
// Nothing here is real, verified, or stored on a server.
// =====================================================================

export const UNIVERSITIES = [
  'Northbridge University',
  'Lakeside Institute of Technology',
  'Westfield College',
  'Harbor City University',
]

// The student whose view of CampusLift is shown on the demo screens.
export const PERSONA = {
  id: 'me',
  name: 'Maya Raghavan',
  university: 'Northbridge University',
  course: 'B.Tech Computer Science',
  department: 'Department of Computer Science',
  year: 'Year 3',
  location: 'Northbridge',
  headline: 'Aspiring full-stack developer · hackathon enthusiast',
  completion: 72,
  connections: 128,
}

export const STUDENTS = [
  { id: 's1', name: 'Aarav Sharma', university: 'Northbridge University', course: 'Computer Science', year: 'Year 4', headline: 'Backend developer · open-source contributor', skills: ['Node.js', 'React', 'SQL'], verified: true },
  { id: 's2', name: 'Priya Nair', university: 'Northbridge University', course: 'Data Science', year: 'Year 3', headline: 'Turning messy data into clear stories', skills: ['Python', 'Data Analysis', 'SQL'], verified: false },
  { id: 's3', name: 'Daniel Thomas', university: 'Lakeside Institute of Technology', course: 'Interaction Design', year: 'Year 2', headline: 'UX designer · accessibility advocate', skills: ['Figma', 'UI/UX', 'Prototyping'], verified: true },
  { id: 's4', name: 'Meera Krishnan', university: 'Westfield College', course: 'Information Security', year: 'Year 4', headline: 'Cybersecurity club lead · CTF player', skills: ['Cybersecurity', 'Linux', 'Networking'], verified: false },
  { id: 's5', name: 'Rohan Patel', university: 'Harbor City University', course: 'Business & Entrepreneurship', year: 'Year 3', headline: 'Founder of a campus delivery start-up', skills: ['Entrepreneurship', 'Public Speaking', 'Marketing'], verified: true },
  { id: 's6', name: 'Sarah Williams', university: 'Northbridge University', course: 'Digital Media', year: 'Year 2', headline: 'Content strategist · storyteller', skills: ['Marketing', 'Writing', 'SEO'], verified: false },
  { id: 's7', name: 'Karthik Rao', university: 'Lakeside Institute of Technology', course: 'Electronics Engineering', year: 'Year 3', headline: 'Robotics team captain', skills: ['Embedded Systems', 'Python', 'Robotics'], verified: false },
  { id: 's8', name: 'Ananya Das', university: 'Westfield College', course: 'Biotechnology', year: 'Year 4', headline: 'Undergraduate researcher · science communicator', skills: ['Research', 'Academic Writing', 'Data Analysis'], verified: true },
  { id: 's9', name: 'Liam Carter', university: 'Harbor City University', course: 'Mechanical Engineering', year: 'Year 2', headline: 'Formula student · CAD enthusiast', skills: ['CAD', 'Teamwork', 'Python'], verified: false },
  { id: 's10', name: 'Zara Khan', university: 'Northbridge University', course: 'Psychology', year: 'Year 3', headline: 'Peer mentor · wellbeing advocate', skills: ['Public Speaking', 'Research', 'Mentoring'], verified: false },
  { id: 's11', name: 'Noah Fernandes', university: 'Lakeside Institute of Technology', course: 'Software Engineering', year: 'Year 4', headline: 'Mobile developer · hackathon winner', skills: ['React', 'Flutter', 'Machine Learning'], verified: true },
  { id: 's12', name: 'Isha Menon', university: 'Westfield College', course: 'Economics', year: 'Year 3', headline: 'Debate captain · policy nerd', skills: ['Public Speaking', 'Data Analysis', 'Writing'], verified: false },
]

// Connection requests the persona has received.
export const INITIAL_INCOMING = ['s3', 's4', 's11']

// Starting profile content for the persona (all fictional, editable in the demo).
export const PROFILE_START = {
  headline: PERSONA.headline,
  location: PERSONA.location,
  about:
    'Third-year computer science student who likes turning small campus problems into small useful apps. I am currently learning accessible front-end development and looking for a summer internship and a hackathon team.',
  skills: ['React', 'JavaScript', 'Python', 'Figma', 'Public Speaking'],
}

export const PROFILE_PROJECTS = [
  { id: 'm1', title: 'StudyBuddy', summary: 'Matches classmates into study groups by course and free time slots.', stack: ['React', 'JavaScript'], status: 'Prototype' },
  { id: 'm2', title: 'Hostel Menu Planner', summary: 'Weekly mess-menu voting with a simple results dashboard.', stack: ['Python', 'Figma'], status: 'Published' },
  { id: 'm3', title: 'HackNorth Dashboard', summary: 'Live scoreboard we built for our campus hackathon.', stack: ['React', 'Public Speaking'], status: 'In progress' },
]

export const PROFILE_ACHIEVEMENTS = [
  { id: 'a1', title: 'Finalist · Northbridge Hack Night', badge: 'Hackathon', when: 'Oct 2026' },
  { id: 'a2', title: 'Dean’s list · Semester 4', badge: 'Academic', when: 'May 2026' },
]

export const PROFILE_EDUCATION = [
  { id: 'ed1', place: 'Northbridge University', detail: 'B.Tech Computer Science · 2024 to 2028', icon: 'cap' },
  { id: 'ed2', place: 'Greenfield Senior School', detail: 'Higher secondary · Science stream · 2022 to 2024', icon: 'book' },
]

// Weighted checklist behind the "profile strength" meter. Total 100.
export function profileChecklist(profile, extras = {}) {
  const projects = extras.projects ?? PROFILE_PROJECTS.length
  const achievements = extras.achievements ?? PROFILE_ACHIEVEMENTS.length
  return [
    { id: 'headline', label: 'Add a headline', weight: 12, done: profile.headline.trim().length > 0 },
    { id: 'about', label: 'Write an About summary', weight: 14, done: profile.about.trim().length > 20 },
    { id: 'skills', label: 'List at least 5 skills', weight: 14, done: profile.skills.length >= 5 },
    { id: 'projects', label: 'Showcase a project', weight: 12, done: projects > 0 },
    { id: 'achievements', label: 'Add an achievement', weight: 10, done: achievements > 0 },
    { id: 'education', label: 'Add your education', weight: 10, done: true },
    { id: 'photo', label: 'Add a profile photo (not available in the demo)', weight: 28, done: false },
  ]
}

export function profileCompletion(profile) {
  return profileChecklist(profile).reduce((sum, item) => sum + (item.done ? item.weight : 0), 0)
}

// Students the persona is already connected with (drives the "My Network" feed filter).
export const INITIAL_CONNECTED = ['s1', 's2', 's6', 's10']
// Pending connection requests the persona has already sent.
export const INITIAL_PENDING = ['s7']

export const COMMUNITIES = [
  { id: 'c1', name: 'Code Crew', category: 'Programming', members: 2480, theme: 'ocean', icon: 'code', description: 'Pair programming, code reviews and weekend build sessions for every level.' },
  { id: 'c2', name: 'Startup Garage', category: 'Entrepreneurship', members: 1320, theme: 'sunset', icon: 'sparkle', description: 'Pitch ideas, find co-founders and learn from student founders.' },
  { id: 'c3', name: 'Design Lab', category: 'Design', members: 960, theme: 'violet', icon: 'edit', description: 'Critiques, portfolio reviews and design challenges.' },
  { id: 'c4', name: 'Campus Athletes', category: 'Sports', members: 1710, theme: 'forest', icon: 'trophy', description: 'Training plans, fixtures and inter-college sports news.' },
  { id: 'c5', name: 'Career Compass', category: 'Career', members: 2105, theme: 'ocean', icon: 'compass', description: 'Resume tips, interview prep and career path conversations.' },
  { id: 'c6', name: 'Research Circle', category: 'Academic', members: 640, theme: 'rose', icon: 'book', description: 'Share papers, find lab partners and prepare for postgraduate study.' },
]

export const POSTS = [
  {
    id: 'p1', authorId: 's11', kind: 'achievement', minutesAgo: 35,
    text: 'Our team just took first place at the Inter-College Hackathon! 36 hours, a lot of coffee and one very stubborn bug. Huge thanks to everyone who mentored us along the way.',
    achievement: { title: 'First place · Inter-College Hackathon', badge: 'Hackathon' },
    tags: ['Machine Learning', 'React'], likes: 184, commentCount: 2,
    comments: [
      { id: 'p1c1', authorId: 's1', text: 'Congratulations, well deserved! 🎉', minutesAgo: 20 },
      { id: 'p1c2', authorId: 's2', text: 'Would love to hear how you built the demo.', minutesAgo: 12 },
    ],
  },
  {
    id: 'p2', authorId: 's3', kind: 'project', minutesAgo: 95,
    text: 'Finished the first version of my campus wayfinding app. It helps first-year students find lecture halls and quiet study spots. Feedback welcome!',
    project: { title: 'CampusPath', summary: 'Indoor wayfinding for lecture halls, labs and study spaces.', stack: ['Figma', 'React', 'Accessibility'], status: 'Prototype' },
    tags: ['Figma', 'UI/UX'], likes: 96, commentCount: 1,
    comments: [{ id: 'p2c1', authorId: 's6', text: 'The colour contrast is lovely. Great job.', minutesAgo: 60 }],
  },
  {
    id: 'p3', authorId: 's5', kind: 'discussion', minutesAgo: 150, communityId: 'c2',
    text: 'Question for the Startup Garage: how do you validate an idea before writing any code? We spoke to 30 students before building and it changed everything.',
    tags: ['Entrepreneurship'], likes: 58, commentCount: 14, comments: [],
  },
  {
    id: 'p4', authorId: 's2', kind: 'update', minutesAgo: 240,
    text: 'Week 6 of learning data visualisation: the hardest part is not the charts, it is deciding what the one message should be. Sharing my favourite resources below.',
    tags: ['Data Analysis', 'Python'], likes: 41, commentCount: 0, comments: [],
    media: { theme: 'ocean', icon: 'sparkle', caption: 'Sample image · data storytelling notes' },
  },
  {
    id: 'p5', authorId: 's7', kind: 'project', minutesAgo: 330,
    text: 'Our line-following robot completed the track in 41 seconds today. Next target: obstacle avoidance before the regional contest.',
    project: { title: 'TrackBot', summary: 'Autonomous line-following robot with PID steering.', stack: ['Embedded Systems', 'Python', 'Robotics'], status: 'In progress' },
    tags: ['Robotics', 'Python'], likes: 73, commentCount: 0, comments: [],
  },
  {
    id: 'p6', authorId: 's10', kind: 'update', minutesAgo: 420,
    text: 'Reminder: peer mentoring sessions start next week at the Northbridge student centre. Bring your questions about exams, internships or just surviving third year.',
    tags: ['Mentoring', 'Public Speaking'], likes: 67, commentCount: 0, comments: [],
  },
  {
    id: 'p7', authorId: 's8', kind: 'achievement', minutesAgo: 600,
    text: 'My first poster presentation is done. Explaining my research to people outside my field was harder, and more rewarding, than the lab work.',
    achievement: { title: 'Presented at the Undergraduate Research Symposium', badge: 'Research' },
    tags: ['Research', 'Academic Writing'], likes: 112, commentCount: 0, comments: [],
  },
  {
    id: 'p8', authorId: 's1', kind: 'discussion', minutesAgo: 780, communityId: 'c1',
    text: 'What is one open-source project a beginner could contribute to this month? Looking for friendly maintainers and good first issues.',
    tags: ['React', 'Node.js'], likes: 89, commentCount: 23, comments: [],
  },
  {
    id: 'p9', authorId: 's6', kind: 'update', minutesAgo: 1000,
    text: 'Three lessons from running our faculty newsletter: write for one reader, lead with the useful part, and never bury the date. Happy to share the template.',
    tags: ['Marketing', 'Writing'], likes: 35, commentCount: 0, comments: [],
    media: { theme: 'sunset', icon: 'edit', caption: 'Sample image · newsletter layout' },
  },
  {
    id: 'p10', authorId: 's12', kind: 'achievement', minutesAgo: 1400,
    text: 'Our debate team reached the national quarter-finals. Proud of everyone who stayed up rehearsing rebuttals.',
    achievement: { title: 'National Debate Championship · Quarter-finalist', badge: 'Competition' },
    tags: ['Public Speaking', 'Writing'], likes: 77, commentCount: 0, comments: [],
  },
  {
    id: 'p11', authorId: 's4', kind: 'project', minutesAgo: 1700,
    text: 'Published a beginner-friendly guide to securing your home Wi-Fi, with a checklist you can finish in 20 minutes.',
    project: { title: 'Secure Your Network', summary: 'A short, illustrated checklist for safer home networks.', stack: ['Cybersecurity', 'Networking', 'Linux'], status: 'Published' },
    tags: ['Cybersecurity', 'Networking'], likes: 64, commentCount: 0, comments: [],
  },
  {
    id: 'p12', authorId: 's9', kind: 'update', minutesAgo: 2300,
    text: 'First time using CAD for a real part that actually got machined. Seeing the tolerance you drew show up in metal is a great feeling.',
    tags: ['CAD', 'Teamwork'], likes: 52, commentCount: 0, comments: [],
  },
]

export const OPPORTUNITIES = [
  { id: 'o1', title: 'Frontend Developer Intern', org: 'Brightpath Labs', type: 'Internship', location: 'Remote', note: 'Sample listing' },
  { id: 'o2', title: 'Campus Innovation Hackathon', org: 'Northbridge Tech Society', type: 'Hackathon', location: 'On campus', note: 'Sample listing' },
  { id: 'o3', title: 'Merit Scholarship for Women in STEM', org: 'Lumen Foundation', type: 'Scholarship', location: 'Open to all campuses', note: 'Sample listing' },
  { id: 'o4', title: 'UX Research Fellowship', org: 'Harbor Design Studio', type: 'Fellowship', location: 'Hybrid', note: 'Sample listing' },
  { id: 'o5', title: 'Data Analyst Trainee', org: 'Orbit Analytics', type: 'Job', location: 'Hybrid', note: 'Sample listing' },
]

export const EVENTS = [
  { id: 'e1', title: 'Resume Clinic with Career Compass', inDays: 2, place: 'Student Centre, Room 3' },
  { id: 'e2', title: 'Open-Source Weekend Sprint', inDays: 4, place: 'Online' },
  { id: 'e3', title: 'Startup Pitch Night', inDays: 7, place: 'Harbor City Auditorium' },
  { id: 'e4', title: 'Inter-College Sports Day', inDays: 11, place: 'Westfield Grounds' },
]

export const SPOTLIGHT = {
  studentId: 's5',
  blurb:
    'Rohan built a campus delivery start-up that now serves over 900 students. He mentors first-year founders every Friday.',
}

export const POPULAR_SKILLS = [
  'React', 'Python', 'UI/UX', 'Data Analysis', 'Public Speaking',
  'Machine Learning', 'Figma', 'Entrepreneurship',
]

export const NOTIFICATIONS = [
  { id: 'n1', type: 'connection', actorId: 's3', text: 'Daniel Thomas sent you a connection request.', minutesAgo: 8, to: '/network' },
  { id: 'n2', type: 'like', actorId: 's11', text: 'Noah Fernandes and 12 others liked your post.', minutesAgo: 42, to: '/' },
  { id: 'n3', type: 'comment', actorId: 's2', text: 'Priya Nair commented: "Great write-up!"', minutesAgo: 95, to: '/' },
  { id: 'n4', type: 'community', actorId: null, text: 'Code Crew is hosting a weekend build sprint.', minutesAgo: 180, to: '/circles' },
  { id: 'n5', type: 'opportunity', actorId: null, text: 'New sample listing: Frontend Developer Intern at Brightpath Labs.', minutesAgo: 320, to: '/opportunities' },
  { id: 'n6', type: 'campus', actorId: null, text: 'Resume Clinic starts in 2 days at the Student Centre.', minutesAgo: 600, to: '/discover' },
]

// ---- Messages (fictional conversations with connected students) ----
export const CONVERSATIONS_START = {
  s2: {
    unread: 1,
    messages: [
      { id: 'm1', from: 'me', text: 'Hey Priya, are you free to look at my StudyBuddy wireframes?', minutesAgo: 1500 },
      { id: 'm2', from: 'them', text: 'Of course! Send them over after lunch.', minutesAgo: 1490 },
      { id: 'm3', from: 'them', text: 'Also, are you joining the Code Crew build sprint on Saturday?', minutesAgo: 42 },
    ],
  },
  s6: {
    unread: 1,
    messages: [
      { id: 'm1', from: 'them', text: 'Your hackathon recap post was so clear. Mind if I share it in the writing circle?', minutesAgo: 190 },
    ],
  },
  s1: {
    unread: 0,
    messages: [
      { id: 'm1', from: 'them', text: 'Reminder: mock interview slots open tomorrow at 5 pm.', minutesAgo: 2900 },
      { id: 'm2', from: 'me', text: 'Booked! Thanks Aarav.', minutesAgo: 2880 },
    ],
  },
  s10: {
    unread: 0,
    messages: [
      { id: 'm1', from: 'me', text: 'Great match yesterday, Zara!', minutesAgo: 4300 },
      { id: 'm2', from: 'them', text: 'Thanks! Same time next week?', minutesAgo: 4290 },
    ],
  },
}

// ---- Campus Rides (fictional listings) ----
export const RIDES = [
  { id: 'r1', driverId: 's6', from: 'Northbridge Campus Gate', to: 'Harbor City Station', inDays: 0, time: '17:30', seats: 3, cost: 60, notes: ['Music', 'Small luggage'] },
  { id: 'r2', driverId: 's1', from: 'Harbor City Station', to: 'Northbridge Campus Gate', inDays: 1, time: '08:15', seats: 2, cost: 60, notes: ['Quiet ride'] },
  { id: 'r3', driverId: 's10', from: 'Northbridge Hostel Block C', to: 'Lakeside Tech Park', inDays: 1, time: '09:00', seats: 1, cost: 90, notes: ['Women only', 'AC'] },
  { id: 'r4', driverId: 's2', from: 'Lakeside Tech Park', to: 'Northbridge Hostel Block C', inDays: 1, time: '18:45', seats: 3, cost: 90, notes: ['Music'] },
  { id: 'r5', driverId: 's11', from: 'Northbridge Campus Gate', to: 'City Airport', inDays: 3, time: '05:00', seats: 2, cost: 250, notes: ['Large luggage', 'Early start'] },
  { id: 'r6', driverId: 's9', from: 'Westfield College', to: 'Northbridge Campus Gate', inDays: 2, time: '07:40', seats: 4, cost: 45, notes: ['Weekly commute'] },
]

// ---- Small helpers shared by several screens ----

const studentIndex = Object.fromEntries(STUDENTS.map((student) => [student.id, student]))

export function getStudent(id) {
  return id === PERSONA.id ? PERSONA : studentIndex[id]
}

export function formatAgo(minutes) {
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes}m`
  if (minutes < 60 * 24) return `${Math.round(minutes / 60)}h`
  return `${Math.round(minutes / (60 * 24))}d`
}

export function formatCount(number) {
  return number >= 1000 ? `${(number / 1000).toFixed(1).replace('.0', '')}k` : String(number)
}

export function formatEventDate(inDays) {
  const date = new Date()
  date.setDate(date.getDate() + inDays)
  return {
    day: date.toLocaleDateString('en-US', { day: 'numeric' }),
    month: date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
    long: date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
  }
}

export function formatRideDay(inDays) {
  if (inDays === 0) return 'Today'
  if (inDays === 1) return 'Tomorrow'
  const date = new Date()
  date.setDate(date.getDate() + inDays)
  return date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })
}
