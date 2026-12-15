export const profiles = {
  github: 'https://github.com/saurav-1x',
  linkedin: 'https://www.linkedin.com/in/saurav1x/',
}
export const projects = [
  {
    id: 'codeforge', number: '01', name: 'CodeForge', category: 'Full stack', visual: 'editor',
    kind: 'Team project · Online coding platform',
    description: 'A web app for browsing programming problems, writing code in the browser, and seeing submission results.',
    details: 'The team project brings a React problem browser and Monaco editor together with an Express backend, MongoDB, and a code execution service. The main flow takes a learner from choosing a problem to submitting a solution and reviewing the result.',
    stack: ['React', 'Node.js', 'MongoDB', 'Monaco'],
    repo: 'https://github.com/saurav-1x/CodeForge-Online-Coding-Platform',
    live: 'https://code-forge-online-coding-platform.vercel.app/',
  },
  {
    id: 'exam', number: '02', name: 'Online Examination System', category: 'Java', visual: 'exam',
    kind: 'Java application · Exam workflow',
    description: 'A console-based exam system with student and admin flows, automatic scoring, and results stored in MySQL.',
    details: 'The project connects Core Java to MySQL using JDBC. The workflow covers exam setup, student attempts, input validation and result storage. The repository documents functional test scenarios for reviewing the workflow.',
    stack: ['Core Java', 'JDBC', 'MySQL'],
    repo: 'https://github.com/saurav-1x/Student_examination',
  },
  {
    id: 'ritzz', number: '03', name: 'Ritzz', category: 'Frontend', visual: 'shop',
    kind: 'Frontend project · Clothing storefront',
    description: 'A responsive clothing storefront built with HTML, CSS and JavaScript, focused on clear product browsing.',
    details: 'A storefront prototype for practicing responsive layout and product presentation without a frontend framework.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/saurav-1x/ritzz',
  },
  {
    id: 'portfolio', number: '04', name: 'Personal Portfolio', category: 'Frontend', visual: 'portfolio',
    kind: 'Frontend project · Personal website',
    description: 'A responsive portfolio with project filters, readable case studies and a print-friendly public résumé.',
    details: 'This site uses React and Vite. It is designed for keyboard and mobile use, supports reduced motion, and keeps personal contact details out of the published site.',
    stack: ['React', 'Vite', 'CSS'],
    repo: 'https://github.com/saurav-1x/react-project',
  },
]
export const skillGroups = [
  { name: 'Programming', items: ['Java', 'JavaScript', 'C / C++', 'SQL', 'Apex basics'] },
  { name: 'Web & databases', items: ['React', 'HTML & CSS', 'Tailwind CSS', 'Node.js / Express', 'MySQL', 'MongoDB'] },
  { name: 'Testing & tools', items: ['Test case design', 'Functional testing', 'Git / GitHub', 'Vercel', 'Salesforce Trailhead'] },
]
export const education = [
  { title: 'Master of Computer Applications', school: 'NIET, Greater Noida', time: '2025–2027', detail: 'Software engineering, databases, cloud computing and software testing.' },
  { title: 'Bachelor of Computer Applications', school: 'Patliputra University', time: '2022–2025', detail: 'Completed with 70.7%.' },
]
export const learning = [
  'Responsive Web Design · freeCodeCamp',
  'Introduction to Cybersecurity · Cisco Networking Academy',
  'Linux for Beginners · Infosys Springboard',
  'Agentic AI Fundamentals · FutureSkills Prime',
]
