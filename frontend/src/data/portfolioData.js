import {
  FiActivity,
  FiCheckCircle,
  FiCode,
  FiDatabase,
  FiFigma,
  FiGitBranch,
  FiGlobe,
  FiLayers,
  FiLayout,
  FiSearch,
  FiServer,
  FiShield,
  FiTool
} from 'react-icons/fi';

// Central content file: update this file later when you want to replace placeholders
// with richer resume data, personal branding copy, portfolio links, or media.
export const portfolioData = {
  name: 'Mohammed Tabrez',
  role: 'Quality-Driven Full Stack Engineer',
  location: 'Bengaluru, Karnataka, India',
  email: 'mdtabrezk281@gmail.com',
  phone: '+91 7204505825',
  github: 'https://github.com/MohammedTabrez237',
  linkedin: 'https://linkedin.com/in/mohammed-tabrez-3a644a234',
  tagline: 'I build software like a developer and break it like a tester, so products ship faster, cleaner, and more reliable.',
  heroBlurb:
    'Hybrid engineer combining QA execution, API validation, regression discipline, accessibility awareness, and MERN-stack development to improve product quality end to end.',
  about:
    'I approach software as a complete system, not just a feature build. My background spans manual testing, API and regression validation, automation fundamentals, and full-stack product development. That combination helps me think across implementation quality, edge cases, usability, and release confidence.',
  availability: 'Open to QA engineering, SDET-track, frontend, backend, and full-stack product engineering opportunities.',
  stats: [
    { value: 'QA + Dev', label: 'Dual Discipline' },
    { value: 'Web + Mobile', label: 'Testing Scope' },
    { value: 'MERN', label: 'Build Stack' }
  ],
  nav: ['About', 'Skills', 'Projects', 'Experience', 'Resume', 'Contact'],
  skills: [
    { name: 'Manual Testing', icon: FiCheckCircle, level: 90, group: 'QA' },
    { name: 'Regression Testing', icon: FiActivity, level: 90, group: 'QA' },
    { name: 'API Testing', icon: FiSearch, level: 75, group: 'QA' },
    { name: 'Selenium / Playwright', icon: FiTool, level: 30, group: 'Automation' },
    { name: 'React', icon: FiLayout, level: 30, group: 'Frontend' },
    { name: 'JavaScript', icon: FiCode, level: 60, group: 'Core' },
    { name: 'Node.js / Express', icon: FiServer, level: 50, group: 'Backend' },
    { name: 'MongoDB / MySQL', icon: FiDatabase, level: 40, group: 'Database' },
    { name: 'Git / GitHub / Jira', icon: FiGitBranch, level: 84, group: 'Workflow' },
    { name: 'Accessibility Basics', icon: FiShield, level: 70, group: 'Quality' }
  ],
  highlights: [
    'I test with a developer mindset, which helps me isolate root causes instead of only reporting symptoms.',
    'I build with a QA mindset, which means validation, usability, and release confidence are part of the product from the start.',
    'My experience spans web applications, mobile validation, API flows, regression cycles, authentication systems, and real-time product behavior.'
  ],
  pillars: [
    {
      title: 'Quality Engineering',
      icon: FiShield,
      text: 'Manual testing, regression coverage, accessibility checks, defect reporting, and sprint-ready validation.'
    },
    {
      title: 'Full-Stack Development',
      icon: FiLayers,
      text: 'Responsive frontend work, Node.js APIs, MongoDB-backed flows, authentication, and product-facing UI delivery.'
    },
    {
      title: 'System Thinking',
      icon: FiGlobe,
      text: 'A practical view across user journeys, backend behavior, API contracts, and release reliability.'
    }
  ],
  projects: [
    {
      title: 'Healthcare Application Testing',
      type: 'QA Project',
      blurb:
        'Performed end-to-end manual testing for healthcare web and mobile workflows, covering patient management, appointment booking, and core clinical scenarios.',
      stack: ['Manual Testing', 'API Testing', 'Regression', 'Bug Reporting', 'Cross-Device Validation'],
      demo: '#',
      repo: '#',
      accent: 'from-emerald-400/35 via-cyan-400/25 to-blue-500/30'
    },
    {
      title: 'Brands / Ecommerce Platform Testing',
      type: 'QA Project',
      blurb:
        'Validated loyalty, rewards, receipt-scanning, and redemption flows across web and mobile surfaces with a strong focus on API behavior and edge cases.',
      stack: ['Functional Testing', 'Regression', 'Postman', 'Agile QA', 'Ecommerce Flows'],
      demo: '#',
      repo: '#',
      accent: 'from-pink-500/35 via-violet-500/25 to-cyan-400/25'
    },
    {
      title: 'School Management Platform Testing',
      type: 'QA Project',
      blurb:
        'Designed and executed test cases for forms, validations, student data handling, and admin workflows, then reran regression cycles after feature updates.',
      stack: ['Manual Testing', 'Validation Testing', 'Regression', 'UI Defects'],
      demo: '#',
      repo: '#',
      accent: 'from-amber-400/30 via-orange-500/25 to-rose-500/25'
    },
    {
      title: 'Social Media Management Automation',
      type: 'QA Automation',
      blurb:
        'Wrote and executed basic Selenium automation while expanding coverage toward Playwright for scheduling, posting, and analytics-related workflows.',
      stack: ['Selenium', 'Playwright Basics', 'Automation Testing', 'User Flow Validation'],
      demo: '#',
      repo: '#',
      accent: 'from-cyan-400/30 via-sky-500/25 to-indigo-500/30'
    },
    {
      title: 'MERN Authentication System',
      type: 'Development Project',
      blurb:
        'Secure full-stack authentication platform with registration, login, email verification, password reset, and JWT-based authorization.',
      stack: ['MongoDB', 'Express', 'React-ready APIs', 'Node.js', 'JWT', 'Nodemailer'],
      demo: '#',
      repo: 'https://github.com/MohammedTabrez237',
      accent: 'from-neon-pink/40 via-neon-violet/30 to-neon-blue/30'
    },
    {
      title: 'CampusLink',
      type: 'Development Project',
      blurb:
        'A web-based university management and collaboration platform designed to streamline communication, events, and campus resources.',
      stack: ['React', 'Node.js', 'MongoDB', 'Community Platform'],
      demo: '#',
      repo: 'https://github.com/MohammedTabrez237',
      accent: 'from-neon-blue/40 via-cyan-400/30 to-neon-violet/30'
    },
    {
      title: 'Real-Time Tracking App',
      type: 'Development Project',
      blurb:
        'Interactive live-tracking product with real-time updates, responsive design, and dynamic templating for seamless monitoring.',
      stack: ['JavaScript', 'CSS', 'EJS', 'WebSockets'],
      demo: '#',
      repo: 'https://github.com/MohammedTabrez237',
      accent: 'from-cyan-400/40 via-neon-blue/30 to-neon-pink/30'
    },
    {
      title: 'E-Commerce Frontend',
      type: 'Development Project',
      blurb:
        'Responsive storefront UI focused on clean shopping flows, accessibility, and modern interaction design across devices.',
      stack: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
      demo: '#',
      repo: 'https://github.com/MohammedTabrez237',
      accent: 'from-fuchsia-500/40 via-sky-500/30 to-emerald-400/25'
    },
  ],
  experience: [
    {
      title: 'Associate Software Tester',
      company: 'Teknotrait Solutions',
      period: 'Jan 2026 - Present',
      description:
        'Designing and executing test cases for web and mobile products, performing manual and regression testing, validating APIs with Postman, supporting accessibility checks, and collaborating with developers in Agile cycles to verify fixes and improve release confidence.'
    },
    {
      title: 'Manual Tester Intern',
      company: 'Teknotrait Solutions',
      period: 'Sep 2025 - Dec 2025',
      description:
        'Supported test case preparation, regression execution, defect tracking, and quality workflows while building hands-on familiarity with SDLC, STLC, Agile delivery, API testing basics, and automation concepts.'
    },
    {
      title: 'Frontend / Backend Intern',
      company: 'Nekhop',
      period: 'Jan 2025 - May 2025',
      description:
        'Contributed to web product development using HTML, CSS, JavaScript, Node.js, and MongoDB, gaining hands-on exposure to implementation details, teamwork, and practical development workflows.'
    },
    {
      title: 'Tech Tribe Club Member',
      company: 'FSD Club, Dayananda Sagar University',
      period: '2023 - 2025',
      description:
        'Collaborated on MERN-oriented projects, workshops, and peer learning activities that strengthened both technical execution and communication.'
    }
  ],
  education: [
    {
      title: 'B.Tech in Computer Science',
      institution: 'Dayananda Sagar University, Bengaluru',
      period: '2021 - 2025'
    },
    {
      title: 'Pre-University [PCMC]',
      institution: 'DAV Public School, ACC Wadi',
      period: '2021'
    }
  ],
  certifications: [
    'Manual Testing Internship - Teknotrait Solutions Pvt. Ltd.',
    'Hands-on QA exposure in manual, regression, and API validation workflows'
  ],
  resumeUrl: '/assets/resume-qa.pdf'
};
