/* ==================================================================
   EDUCATION
   ================================================================== */

export const university = {
  name: 'Mohammad Ali Jinnah University',
  short: 'MAJU',
  city: 'Karachi',
  degree: 'Bachelor of Science in Computer Science',
  start: 'September 2024',
  end: 'September 2028',
  semester: '5th semester',
}

/* Timeline. state: 'done' | 'current' | 'upcoming'
   Update these as you move through the degree. */
export const timeline = [
  {
    period: 'Sep 2024',
    title: 'Started BS Computer Science',
    text: 'Joined Mohammad Ali Jinnah University, Karachi.',
    state: 'done',
  },
  {
    period: '2024 – 2025',
    title: 'Year one: foundations',
    text: 'First year of the degree: building programming and mathematical foundations.',
    state: 'done',
  },
  {
    period: '2025 – 2026',
    title: 'Year two: core computer science',
    text: 'Second year: core computer science courses and more theory.',
    state: 'done',
  },
  {
    period: '2026 – 2027',
    title: 'Year three: 5th semester, now',
    text: 'Operating Systems this semester, while going deeper into machine learning and deep learning on my own.',
    state: 'current',
  },
  {
    period: 'Sep 2028',
    title: 'Expected graduation',
    text: 'Completing the BS in Computer Science.',
    state: 'upcoming',
  },
] as const

/* Courses I have taken. current: true marks this semester's courses. */
export const courses = [
  { name: 'Computer Programming', area: 'Programming' },
  { name: 'Object-Oriented Programming (C++)', area: 'Programming' },
  { name: 'Operating Systems', area: 'Systems', current: true },
  { name: 'Theory of Automata', area: 'Theory' },
  { name: 'Discrete Structures', area: 'Theory' },
  { name: 'Statistics and Probability', area: 'Mathematics' },
  { name: 'Mathematics', area: 'Mathematics' },
  { name: 'Applied Physics', area: 'Science' },
]
