export interface SocialLink {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  href: string;
  displayValue: string;
  isPlaceholder: boolean;
}

export const PROFILE = {
  brand: 'LOGESH G',
  fullName: 'Logesh G',
  initials: 'LG',
  greeting: "Hello, I'm",
  designation: 'MERN Stack Developer',
  animatedTitles: [
    'Frontend Developer',
    'Full Stack Developer',
    'Aspiring AI Engineer',
  ],
  intro:
    "I'm an Information Technology graduate passionate about building modern, responsive web applications and intelligent technology solutions. I enjoy transforming ideas into practical digital experiences using React, Node.js, Express, and MongoDB.",
  location: 'Tamil Nadu, India',
  email: 'logeshgunasekaran2005@gmail.com',
  phone: '8838137363',
  // User-uploaded profile portrait
  portraitPath: '/assets/aistudio/profile__2__2d20c4ba.png',
  // User-uploaded PDF resume
  resumePdfPath: '/assets/aistudio/Logesh-Resume_compressed_ac8f1bed.pdf',
  hasPdfResume: true,
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/logeshgunasekaran2005-143',
      displayValue: 'github.com/logeshgunasekaran2005-143',
      isPlaceholder: false,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/l14g3',
      displayValue: 'linkedin.com/in/l14g3',
      isPlaceholder: false,
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:logeshgunasekaran2005@gmail.com',
      displayValue: 'logeshgunasekaran2005@gmail.com',
      isPlaceholder: false,
    },
  ] as SocialLink[],
  about: {
    heading: 'About Me',
    paragraphs: [
      "I am a B.Tech Information Technology graduate focused on building clean, responsive, and reliable web applications. My core foundation centers on modern JavaScript and the MERN stack — React, Node.js, Express.js, and MongoDB.",
      "I enjoy turning real-world requirements into practical digital products, from structured CRUD interfaces to API-backed systems. Alongside full-stack web development, I am actively learning and exploring Artificial Intelligence and Machine Learning fundamentals.",
      "My long-term ambition is to grow into an AI-powered Full Stack Engineer — pairing thoughtful user interfaces and scalable backends with practical machine learning capabilities.",
    ],
    summary: [
      { label: 'Qualification', value: 'B.Tech — Information Technology' },
      { label: 'Primary Stack', value: 'MongoDB · Express · React · Node.js' },
      { label: 'Exploring', value: 'AI & Machine Learning' },
      { label: 'Career Focus', value: 'AI-Powered Full Stack Developer' },
      { label: 'Based In', value: 'Tamil Nadu, India' },
    ],
  },
  experience: {
    heading: 'Experience',
    role: 'Machine Learning Intern',
    company: 'GrandTwin',
    engagementType: 'Internship',
    duration: 'Oct 2026 – Dec 2026',
    location: 'Chennai · Remote',
    responsibilities: [
      'Completed structured Machine Learning training covering core concepts and workflows.',
      'Practiced data preprocessing techniques including cleaning, encoding, and dataset preparation.',
      'Studied model development fundamentals, training pipelines, and evaluation basics.',
      'Worked through Decision Tree and Random Forest classification concepts.',
      'Gained practical exposure to applied machine learning project development.',
    ],
    note: '',
  },
  education: {
    heading: 'Education',
    degree: 'B.Tech – Information Technology',
    institution: 'AVS College of Technology',
    graduationYear: '2026',
    cgpa: '8.22',
    location: 'Salem',
    highlights: [
      'Core coursework in software engineering, web technologies, databases, and programming fundamentals.',
      'Applied academic learning through full-stack MERN and machine learning projects.',
    ],
    note: '',
  },
  careerGoal: {
    heading: "What's Next?",
    statement:
      'My goal is to build scalable full-stack applications and gradually specialize in AI-powered products by combining modern web technologies with intelligent systems.',
    pillars: [
      {
        title: 'Continuous Learning',
        description:
          'Deepening mastery across React, backend architecture, databases, and applied machine learning.',
      },
      {
        title: 'Problem Solving',
        description:
          'Breaking down practical challenges into maintainable code, clean data flows, and clear interfaces.',
      },
      {
        title: 'Practical Development',
        description:
          'Shipping real, working software projects that emphasize reliability, accessibility, and clarity.',
      },
    ],
  },
} as const;

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;
