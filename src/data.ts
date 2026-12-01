/**
 * Portfolio content. Prince is a full-stack (MERN) developer who is now learning
 * cloud & DevOps as a beginner. Keep claims modest and true; the résumé holds the details.
 */

export const PROFILE = {
  name: 'Prince Kumar',
  greeting: "Hi, I'm",
  /** cycled by the typewriter in the hero */
  roles: ['A Full Stack Developer', 'MERN Stack Developer', 'Learning Cloud & DevOps'],
  location: 'Patna, India',
  email: 'pkryadav9304@gmail.com',
  resume: 'Prince_Kumar_Resume.pdf',
  photo: 'img/prince.webp',
}

export const SOCIAL = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/callmeprinceyadav', icon: 'linkedin' },
  { name: 'GitHub', href: 'https://github.com/callmeprinceyadav', icon: 'github' },
  { name: 'Instagram', href: 'https://www.instagram.com/callmeprinceyadav', icon: 'instagram' },
] as const

export const ABOUT = [
  "I'm a full-stack developer who enjoys building complete web apps — from the React screens people click on to the Node.js and Express APIs and MongoDB data behind them.",
  'I learned my craft through the Career Accelerator Programme at Prepleaf by Masai, and I’m now pursuing a B.Tech in Computer Science at Sandip University. Along the way I worked as a backend developer intern, which got me curious about what happens after the code is written: deploying it, running it and keeping it healthy.',
  'That curiosity is where I am now — taking my first steps into cloud and DevOps, learning AWS, Docker, Linux and CI/CD while I keep building full-stack projects.',
]

/** brand icons come from the Simple Icons CDN (same approach the original site used) */
export const SKILLS = [
  { name: 'HTML5', slug: 'html5', color: 'E34F26' },
  { name: 'CSS3', slug: 'css', color: '663399' },
  { name: 'JavaScript', slug: 'javascript', color: 'D4B400' },
  { name: 'TypeScript', slug: 'typescript', color: '3178C6' },
  { name: 'React', slug: 'react', color: '149ECA' },
  { name: 'Node.js', slug: 'nodedotjs', color: '5FA04E' },
  { name: 'Express.js', slug: 'express', color: '222222' },
  { name: 'MongoDB', slug: 'mongodb', color: '47A248' },
  { name: 'SQL', slug: 'mysql', color: '4479A1' },
  { name: 'Tailwind CSS', slug: 'tailwindcss', color: '06B6D4' },
  { name: 'REST APIs', slug: 'openapiinitiative', color: '6BA539' },
  { name: 'JWT', slug: 'jsonwebtokens', color: 'D63AFF' },
]

/** currently learning — shown separately and labelled as such */
export const LEARNING = [
  { name: 'AWS (basics)', slug: 'amazonwebservices', color: 'FF9900' },
  { name: 'Docker', slug: 'docker', color: '2496ED' },
  { name: 'Linux', slug: 'linux', color: '222222' },
  { name: 'CI/CD', slug: 'githubactions', color: '2088FF' },
]

export const TOOLS = [
  { name: 'VS Code', slug: 'vscodium', color: '2F80ED' },
  { name: 'Git', slug: 'git', color: 'F05032' },
  { name: 'GitHub', slug: 'github', color: '181717' },
  { name: 'Postman', slug: 'postman', color: 'FF6C37' },
  { name: 'npm', slug: 'npm', color: 'CB3837' },
  { name: 'Netlify', slug: 'netlify', color: '00C7B7' },
  { name: 'Vercel', slug: 'vercel', color: '000000' },
  { name: 'MongoDB Atlas', slug: 'mongodb', color: '47A248' },
]

export const GITHUB_USER = 'callmeprinceyadav'

export interface Project {
  name: string
  blurb: string
  stack: string[]
  live?: string
  code: string
  /** real screenshot, or a designed cover when no screenshot exists */
  img?: string
  cover?: { from: string; to: string; glyph: string }
}

export const PROJECTS: Project[] = [
  {
    name: 'AI Finance Tracker',
    blurb: 'Upload a bank statement (PDF/CSV) and see your spending sorted into categories on a dashboard.',
    stack: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
    live: 'https://ft-frontend-inky.vercel.app/',
    code: 'https://github.com/callmeprinceyadav/Finance_Tracker',
    cover: { from: '#6d5dfc', to: '#2a1f6e', glyph: '₹' },
  },
  {
    name: 'Travel Booking',
    blurb: 'A trip booking site with listings, bookings and separate logins for travellers and organisers.',
    stack: ['React', 'Tailwind', 'Express', 'MongoDB'],
    code: 'https://github.com/callmeprinceyadav/Travel-web',
    cover: { from: '#18b3a3', to: '#0c4d63', glyph: '✈' },
  },
  {
    name: 'Bluefly',
    blurb: 'Front-end build of a luxury fashion store.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://bluefly-check.netlify.app/',
    code: 'https://github.com/callmeprinceyadav/BlueFly',
    img: 'img/bluefly.webp',
  },
  {
    name: 'Myntra Clone',
    blurb: 'Front-end clone of the Myntra shopping site.',
    stack: ['React', 'CSS'],
    live: 'https://myntra-frontend-henna.vercel.app/',
    code: 'https://github.com/callmeprinceyadav/Myntra-Frontend',
    img: 'img/myntra.webp',
  },
]
