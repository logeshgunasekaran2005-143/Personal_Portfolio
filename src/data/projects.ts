export type ProjectCategory = 'All' | 'AI & ML' | 'Full Stack';

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  status?: 'IN DEVELOPMENT' | 'COMPLETED';
  description: string;
  details: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  // Populate with verified repository and deployment URLs when ready.
  githubUrl: string;
  liveDemoUrl: string;
  editableAssetHint: string;
  
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'agrisense-smart-crop',
    title: 'AgriSense — Weather-Based Smart Crop Recommendation System',
    shortTitle: 'AgriSense Crop Recommendation',
    category: 'AI & ML',
    description:
      'A machine learning-based application that pairs live weather forecasts and soil nutrients (N, P, K, pH) to recommend suitable crops for a selected region.',
    details: [
      'Searches farming regions to inspect current weather conditions, forecasts, and seasonal outlooks.',
      'Combines live weather data with soil nutrient inputs (N, P, K, pH) for crop recommendation queries.',
      'Connects a modern web interface with Python and Scikit-learn machine learning workflows.',
    ],
    technologies: ['React', 'Node.js', 'FastAPI', 'Python', 'Scikit-learn'],
    image: '/assets/aistudio/agri_sense_f2e15c60.png',
    imageAlt: 'AgriSense weather-based smart crop recommendation web app screenshot',
    githubUrl: 'https://github.com/logeshgunasekaran2005-143/AgriSense-Crop-Recommendation',
    liveDemoUrl: 'https://agrisense-weather-based-smart-crop-recommendation.ai.studio/',
    editableAssetHint: '/assets/aistudio/agri_sense_f2e15c60.png',
  },
  {
    id: 'nova-ai-assistant',
    title: 'NOVA AI — Voice & Text Task Assistant',
    shortTitle: 'NOVA AI Assistant',
    category: 'AI & ML',
    status: 'IN DEVELOPMENT',
    description:
      'An intelligent personal assistant designed to manage daily tasks, schedules, reminders, and improve productivity using Generative AI.',
    details: [
      'Presents a voice and text assistant workflow for creating and organizing scheduled tasks.',
      'Supports adding steps to existing schedules and tracking reminders inside one workspace.',
      'Update tech stack tags and links in src/data/projects.ts to match your exact implementation.',
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'AI Integration'],
    image: '/assets/aistudio/NOVA_AI_Orbital_Assistant_Landing_Page_ada6a1cb.png',
    imageAlt: 'NOVA AI orbital assistant landing page screenshot',
    githubUrl: '',
    liveDemoUrl: '',
    editableAssetHint:
      '/assets/aistudio/NOVA_AI_Orbital_Assistant_Landing_Page_ada6a1cb.png',
      
   },
  {
    id: 'parkhub-smart-parking',
    title: 'ParkHub — Smart Parking Dashboard',
    shortTitle: 'ParkHub Smart Parking',
    category: 'Full Stack',
    description:
      'A smart parking command center dashboard for discovering nearby parking spots, monitoring live sessions, reviewing trip history, and managing slots.',
    details: [
      'Provides a unified dashboard overview of available spots, active bookings, spend, and trips.',
      'Includes dedicated views for finding spots, live sessions, booking history, and slot management.',
      'Update tech stack tags and links in src/data/projects.ts to match your exact implementation.',
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    image: '/assets/aistudio/ParkHub_Neon_Parking_Dashboard_2a63e5cc.png',
    imageAlt: 'ParkHub smart parking dashboard screenshot',
    githubUrl: '',
    liveDemoUrl: '',
    editableAssetHint:
      '/assets/aistudio/ParkHub_Neon_Parking_Dashboard_2a63e5cc.png',
  },
];

export const PROJECT_FILTERS: ProjectCategory[] = ['All', 'AI & ML', 'Full Stack'];
