// All site content lives here. Edit text in this file; components stay presentational.

export const profile = {
  name: 'Dhanalakshmi R',
  logo: 'Dhanalakshmi.',
  email: 'dhanalakshmir1106@gmail.com',
  location: 'Madurai, Tamil Nadu, India',
  github: 'https://github.com/dhanalaksmi-r',
  linkedin: 'https://www.linkedin.com/in/dhanalakshmi-radhaganesan-8b77b4358/',
  resumePath: '/resume.pdf', // place your resume at public/resume.pdf
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const heroFloatingTech = ['React.js', 'Node.js', 'Java', 'MongoDB'];

export const about = {
  paragraph:
    "I'm Dhanalakshmi, a Computer Science and Engineering student at Thiagarajar College of Engineering, Madurai. I am passionate about developing full-stack web applications and exploring cloud technologies. I enjoy working across the frontend and backend, building practical solutions, and continuously improving my technical skills.",
  education: {
    degree: 'B.E. Computer Science and Engineering',
    school: 'Thiagarajar College of Engineering',
    period: '2024–2028',
    cgpa: 'CGPA: 8.89',
  },
  interests: ['Full Stack Web Development', 'Cloud Computing'],
  achievements: [
    '98.16% in Higher Secondary',
    'AI Consortium Hackathon – TCE',
    'Technical Club Office Bearer – AlgoGeeks',
  ],
};

export const skillGroups = [
  { title: 'Programming Languages', icon: 'Code2', items: ['C', 'Java', 'Python'] },
  { title: 'Frontend Development', icon: 'Layout', items: ['React.js', 'HTML', 'CSS', 'JavaScript'] },
  { title: 'Backend Development', icon: 'Server', items: ['Node.js', 'Express.js'] },
  { title: 'Databases', icon: 'Database', items: ['MongoDB', 'MySQL', 'PostgreSQL'] },
  { title: 'Tools & Technologies', icon: 'Wrench', items: ['Git', 'GitHub', 'Postman', 'Supabase', 'Socket.IO', 'REST APIs'] },
];

export const projects = [
  {
    id: 'adaptive-learning',
    name: 'AI-Powered Adaptive Learning Platform',
    category: 'Intern Project',
    duration: 'June 2026 – July 2026',
    visual: 'flow',
    description:
      'An intelligent learning platform that personalizes the learning journey by analyzing quiz performance, identifying knowledge gaps, and dynamically adapting learning paths.',
    features: [
      'Adaptive learning engine',
      'Knowledge gap identification',
      'Dynamic learning path resequencing',
      'Real-time analytics',
      'Secure data access using Row Level Security',
    ],
    tech: ['React.js', 'Supabase', 'PostgreSQL', 'React Flow', 'Groq LLM', 'Serper API'],
    highlight: 'Reduced study time by 35%.',
    github: '', // add a URL here only when you have one
    demo: '',
  },
  {
    id: 'incident-platform',
    name: 'Incident Report and Resolution Platform',
    category: 'Academic Project',
    duration: 'January 2026 – March 2026',
    visual: 'dashboard',
    description:
      'A full-stack incident management application that streamlines incident reporting, assignment, tracking, and resolution through role-based dashboards.',
    features: [
      'Four role-based access levels',
      'JWT authentication and authorization',
      'More than 10 REST APIs',
      'Real-time notifications using Socket.IO',
      'Email verification and password recovery',
      'Analytics dashboards using Recharts',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Socket.IO', 'Recharts'],
    highlight: null,
    github: '',
    demo: '',
  },
];

export const experience = {
  company: 'AMU Software Technologies Private Ltd',
  role: 'Student Intern',
  location: 'Namakkal',
  duration: 'June 2026 – July 2026',
  description:
    'Developed and deployed an AI-powered adaptive learning platform using React, Supabase, PostgreSQL, and Groq, implementing secure data access, real-time analytics, and AI-driven learning path optimization.',
};

export const certifications = [
  { title: 'C Programming Bootcamp', issuer: 'Udemy' },
  { title: 'The Complete Full Stack Web Development', issuer: 'Udemy' },
  { title: 'Introduction to Databases', issuer: 'Coursera' },
  { title: 'Python for Data Science, AI & Development', issuer: 'Coursera' },
  { title: 'AI Consortium Hackathon', issuer: 'TCE' },
];

export const leadership = {
  title: 'Technical Club Office Bearer',
  org: 'AlgoGeeks',
  description:
    'Contributing to technical club activities, organizing events, and encouraging technical learning and collaboration among students.',
};
