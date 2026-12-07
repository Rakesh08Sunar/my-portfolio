/**
 * Central profile data for the portfolio.
 *
 * All personal content lives here so the section components stay presentational
 * and easy to maintain. Update the values below to change the site copy.
 */

export const PROFILE = {
  name: 'Rakesh Sunar',
  shortName: 'Rakesh Sunar',
  initials: 'RS',
  title: 'Software Developer | React.js Developer',
  heroTitle: 'React.js Developer | Frontend Engineer',
  tagline: 'Building Scalable, Accessible & High-Performance Web Applications.',
  experienceYears: '3.5+',
  company: 'Idealake Information Technologies',
  location: 'Mumbai, India',
  email: 'rakeshsonar0810@gmail.com',
  phone: '+91 9619438148',
  // TODO: Replace these placeholders with Rakesh's real profile URLs.
  // They are intentionally obvious so they never point at someone else's profile.
  github: 'https://github.com/YOUR-GITHUB-USERNAME',
  linkedin: 'https://www.linkedin.com/in/YOUR-LINKEDIN-HANDLE',
  resumeUrl: '/Rakesh_Sunar_ReactJS_Developer_Resume.pdf',
  resumeFileName: 'Rakesh_Sunar_ReactJS_Developer_Resume.pdf',
  availability: 'Open to React.js & Frontend Opportunities',
  summary:
    'ReactJS Developer with 3.5+ years of experience building scalable, secure, and high-performance web applications in the banking and financial domain. Skilled in JavaScript (ES6+), React.js, Next.js, Redux, and Node.js, with expertise in REST API integration, Firebase, and performance optimization. Proven ability to develop reusable components, enhance application efficiency, and deliver robust solutions through effective cross-functional collaboration.',
  roles: [
    'React.js Developer',
    'Frontend Engineer',
    'Next.js Developer',
    'Accessibility-Focused UI Developer',
  ],
  highlights: [
    { label: 'Experience', value: '3.5+ Years', detail: 'Frontend Development' },
    { label: 'Domain', value: 'Banking & Finance', detail: 'Enterprise Applications' },
    { label: 'Core Stack', value: 'React.js & Next.js', detail: 'JavaScript, Redux, Node.js' },
    { label: 'Focus', value: 'Accessibility', detail: 'WCAG & Semantic UI' },
  ],
};

export const NAV_LINKS = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_CARDS = [
  {
    icon: 'Clock',
    title: '3.5+ Years Experience',
    description: 'Building responsive, production-grade web applications.',
  },
  {
    icon: 'Landmark',
    title: 'Banking & Financial Domain',
    description: 'Financial calculators and business-critical banking modules.',
  },
  {
    icon: 'Code2',
    title: 'React.js & Next.js Development',
    description: 'Reusable component architecture with Redux and Node.js.',
  },
  {
    icon: 'Accessibility',
    title: 'Web Accessibility & WCAG',
    description: 'Semantic HTML, ARIA, keyboard and screen-reader support.',
  },
  {
    icon: 'Boxes',
    title: 'Reusable Component Development',
    description: 'Shared UI building blocks for speed and consistency.',
  },
  {
    icon: 'Plug',
    title: 'REST API Integration',
    description: 'RESTful APIs and Firebase for real-time data and auth.',
  },
];

export const EXPERIENCE = [
  {
    id: 'idealake',
    role: 'Software Developer',
    company: 'Idealake Information Technologies',
    period: 'July 2022 – Present',
    duration: '3.5+ Years',
    location: 'Mumbai, India',
    current: true,
    achievements: [
      'Developed and maintained responsive web applications using Next.js, React.js, Redux, and Node.js, enhancing application performance and scalability.',
      'Implemented reusable UI components to improve code maintainability, consistency, and development efficiency.',
      'Optimized frontend performance through best practices such as lazy loading and code-splitting.',
      'Integrated RESTful APIs and Firebase for real-time data handling and secure authentication.',
      'Contributed to the architecture and logic development of financial calculators and business-critical modules.',
      'Collaborated with cross-functional teams including design, backend, and QA to deliver seamless user experiences and high-quality functionality.',
    ],
    tech: [
      'React.js',
      'Next.js',
      'Redux',
      'Node.js',
      'JavaScript (ES6+)',
      'TypeScript',
      'REST APIs',
      'Firebase',
    ],
  },
];

export const PROJECT_CATEGORIES = ['All', 'Corporate Web', 'Banking & FinTech', 'Accessibility'];

export const PROJECTS = [
  {
    id: 'idealake-2024-website',
    title: 'Idealake 2024 Website',
    client: 'Idealake Information Technologies',
    category: 'Corporate Web',
    featured: true,
    accent: 'from-[#8B5CF6] to-[#2DD4BF]',
    visualLabel: '2024',
    visualIcon: 'Globe2',
    shortDescription:
      'A professional website showcasing company services and portfolio, built for performance and scalability.',
    overview:
      'A professional company website aimed at showcasing services and portfolio work. Developed with Next.js and headless API integration so content and presentation stay decoupled and maintainable.',
    highlights: [
      'Developed the company website using Next.js.',
      'Integrated headless APIs to render dynamic, editable content.',
      'Improved website performance and scalability.',
    ],
    tech: ['Next.js', 'Headless APIs', 'REST APIs', 'JavaScript (ES6+)'],
  },
  {
    id: 'hdfc-revamp',
    title: 'HDFC Revamp Project',
    client: 'HDFC',
    category: 'Banking & FinTech',
    featured: false,
    accent: 'from-[#5EEAD4] to-[#8B5CF6]',
    visualLabel: 'HDFC',
    visualIcon: 'Calculator',
    shortDescription:
      'Financial tools that help clients estimate and understand their loan and investment calculations.',
    overview:
      'Part of the HDFC revamp initiative, this work added JavaScript-based financial calculators and functionality enhancements to the client website.',
    highlights: [
      'Implemented multiple JavaScript-based financial calculators.',
      'Enhanced client website functionality.',
    ],
    tech: ['JavaScript (ES6+)', 'HTML', 'CSS'],
  },
  {
    id: 'hhfl-application',
    title: 'HHFL Application',
    client: 'HHFL',
    category: 'Banking & FinTech',
    featured: false,
    accent: 'from-[#A78BFA] to-[#2DD4BF]',
    visualLabel: 'HHFL',
    visualIcon: 'LayoutDashboard',
    shortDescription:
      'An application focused on enhancing user engagement and day-to-day efficiency.',
    overview:
      'Worked across the HHFL application to keep APIs current and refine the user interface, using React.js on the frontend and Node.js on the server side.',
    highlights: [
      'Managed API updates across the application.',
      'Improved user interfaces for a clearer, more efficient experience.',
      'Worked with React.js and Node.js.',
    ],
    tech: ['React.js', 'Node.js', 'REST APIs'],
  },
  {
    id: 'indusind-bank-accessibility',
    title: 'IndusInd Bank',
    client: 'IndusInd Bank',
    category: 'Accessibility',
    featured: true,
    accent: 'from-[#2DD4BF] to-[#A78BFA]',
    visualLabel: 'IndusInd',
    visualIcon: 'Accessibility',
    shortDescription:
      'Accessibility improvements across banking applications, aligned with WCAG guidelines.',
    overview:
      'Improved the accessibility of banking applications following WCAG guidelines, making critical customer journeys usable with screen readers, keyboards, and other assistive technologies.',
    highlights: [
      'Implemented accessibility improvements following WCAG guidelines.',
      'Improved screen-reader compatibility and keyboard navigation.',
      'Conducted accessibility audits across banking application flows.',
      'Resolved ARIA attribute, focus management, and color contrast issues.',
    ],
    tech: ['WCAG', 'ARIA', 'Semantic HTML', 'Keyboard Navigation', 'Screen Readers'],
  },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    icon: 'Code2',
    accent: 'brand',
    skills: ['HTML', 'CSS', 'JavaScript (ES6+)', 'React.js', 'Next.js', 'TypeScript'],
  },
  {
    title: 'State Management',
    icon: 'Layers',
    accent: 'accent',
    skills: ['Redux'],
  },
  {
    title: 'Backend',
    icon: 'Server',
    accent: 'brand',
    skills: ['Node.js', 'Express.js'],
  },
  {
    title: 'Database',
    icon: 'Database',
    accent: 'accent',
    skills: ['MongoDB', 'SQL'],
  },
  {
    title: 'Tools & Platforms',
    icon: 'Wrench',
    accent: 'brand',
    skills: ['GitHub', 'Postman', 'Google Firebase', 'Google Search Console'],
  },
];

export const EDUCATION = [
  {
    degree: 'BSc. Computer Science',
    institution: 'Nagindas Khandwala College',
    period: '2018 – 2021',
  },
];
