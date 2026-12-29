export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

// Note: Add 'Java' to the Programming category only once confirmed.
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive interfaces and modern component architecture',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'React.js',
      'Bootstrap',
      'Tailwind CSS',
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server-side logic and structured API design',
    items: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Document modeling and persistence workflows',
    items: ['MongoDB', 'Mongoose'],
  },
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for web and analytical development',
    items: ['JavaScript', 'Python'],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Data preparation and supervised learning fundamentals',
    items: [
      'Python fundamentals',
      'NumPy',
      'Pandas',
      'Data preprocessing',
      'Exploratory Data Analysis',
      'Machine Learning fundamentals',
      'Decision Trees',
      'Random Forest',
    ],
  },
];
