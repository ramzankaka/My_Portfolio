export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  platform: string;
  summary: string;
  overview: string;
  image: string;
  imageAlt: string;
  githubUrl: string;
  cloneUrl: string;
  repoHandle: string;
  highlights: string[];
}

export interface SkillItem {
  number: string;
  title: string;
  status: 'Active Skill' | 'Active Tool' | 'Interested';
  summary: string;
  details: string[];
  tags: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  status: string;
  location: string;
  summary: string;
}

export const PROFILE = {
  fullName: 'Muhammad Ramzan Khan',
  shortName: 'Ramzan Khan',
  title: 'Computer Science Student',
  location: 'Sahiwal, Punjab, Pakistan',
  institution: 'University of Sahiwal',
  degree: 'Bachelor of Computer Science',
  semester: '3rd Semester',
  email: 'ramzankhanb06@gmail.com',
  githubUrl: 'https://github.com/ramzankaka',
  githubHandle: 'github.com/ramzankaka',
  portrait:
    '/assets/aistudio/file_00000000d6ec720b8ccd0f2ae735aae6_3026dcc5.png',
  portraitAlt: 'Black and white portrait of Muhammad Ramzan Khan',
  heroHeadline: 'Learning deeply, building practical software.',
  heroLead:
    'I am a third-semester Bachelor of Computer Science student at the University of Sahiwal with a focus on C++ programming and version control on GitHub. I share hands-on utility projects while exploring web development and cybersecurity.',
  aboutParagraphs: [
    'Currently in my third semester of the Bachelor of Computer Science program at the University of Sahiwal, I enjoy turning classroom concepts into working repositories you can inspect and run.',
    'My core foundation is in C++ and day-to-day collaboration through GitHub. Alongside coursework, I am actively interested in modern web development and cybersecurity fundamentals—learning how clear software is built and how to keep it resilient.',
  ],
  quote:
    '“Start small, keep code clean, and learn something concrete from every project you ship.”',
  socials: [
    {
      label: 'GitHub',
      handle: '@ramzankaka',
      href: 'https://github.com/ramzankaka',
    },
    {
      label: 'LinkedIn',
      handle: 'muhammad-ramzan-khan',
      href: 'https://www.linkedin.com/in/muhammad-ramzan-khan-1365b9411/',
    },
    {
      label: 'Instagram',
      handle: '@ramzan0574',
      href: 'https://www.instagram.com/ramzan0574/',
    },
  ],
};

export const PROFILE_HIGHLIGHTS = [
  { value: '3rd Sem', label: 'Bachelor of Computer Science' },
  { value: 'C++', label: 'Core programming language' },
  { value: '2 Repos', label: 'Featured on GitHub' },
  { value: 'Sahiwal', label: 'Punjab, Pakistan' },
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'taskbar-dock',
    title: 'TaskbarDock',
    category: 'GitHub Project',
    platform: 'Open Repository',
    summary:
      'A taskbar docking project hosted on GitHub under ramzankaka. Visit the repository to browse the source code, layout, and commit history.',
    overview:
      'TaskbarDock is one of my featured public repositories exploring desktop taskbar organization and utility behavior. You can clone the repository directly or review its files on GitHub.',
    image: '/src/assets/images/project_taskbar_dock_1797779344395.jpg',
    imageAlt:
      'Minimal matte dark-slate desktop monitor on a pale stone desk displaying an abstract monochrome screen with a sleek bottom taskbar dock',
    githubUrl: 'https://github.com/ramzankaka/TaskbarDock',
    cloneUrl: 'https://github.com/ramzankaka/TaskbarDock.git',
    repoHandle: 'ramzankaka/TaskbarDock',
    highlights: [
      'Hosted on GitHub with direct clone access',
      'Built as part of ongoing hands-on coding practice',
      'Open for feedback, issues, and collaboration',
    ],
  },
  {
    id: 'menubar-dock',
    title: 'MenubarDock',
    category: 'GitHub Project',
    platform: 'Open Repository',
    summary:
      'A menu bar docking utility repository published on GitHub under ramzankaka. Open the repo to explore the implementation and updates.',
    overview:
      'MenubarDock is my companion desktop utility repository focused on clean menu bar docking concepts. Clone it via Git or open the repository on GitHub to follow along.',
    image: '/src/assets/images/project_menubar_dock_1797779342831.jpg',
    imageAlt:
      'Slim matte-silver aluminum laptop on a pale grey desk displaying a serene monochrome workspace with a slender top menu bar dock',
    githubUrl: 'https://github.com/ramzankaka/MenubarDock',
    cloneUrl: 'https://github.com/ramzankaka/MenubarDock.git',
    repoHandle: 'ramzankaka/MenubarDock',
    highlights: [
      'Publicly available under github.com/ramzankaka',
      'Focused on practical desktop utility experimentation',
      'Ready to inspect, fork, or clone with Git',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'University of Sahiwal',
    degree: 'Bachelor of Computer Science',
    status: '3rd Semester',
    location: 'Sahiwal, Punjab, Pakistan',
    summary:
      'Building a strong academic foundation in programming fundamentals, problem solving, and computer science concepts while developing personal GitHub projects.',
  },
];

export const SKILLS: SkillItem[] = [
  {
    number: '01',
    title: 'C++ Programming',
    status: 'Active Skill',
    summary:
      'Primary programming language for coursework, core logic building, and structured problem solving.',
    details: [
      'Core syntax, control flow, functions, and modular program structure',
      'Strong focus on algorithmic thinking and clean, readable logic',
      'Hands-on practice through academic assignments and personal utilities',
    ],
    tags: 'Programming · Problem Solving · Core Logic',
  },
  {
    number: '02',
    title: 'GitHub & Version Control',
    status: 'Active Tool',
    summary:
      'Managing repositories, publishing project code, and maintaining clean iteration histories online.',
    details: [
      'Hosting public project repositories such as TaskbarDock and MenubarDock',
      'Tracking project updates with structured commits and Git workflows',
      'Sharing code openly for review, learning, and future collaboration',
    ],
    tags: 'GitHub · Repositories · Source Management',
  },
  {
    number: '03',
    title: 'Web Development',
    status: 'Interested',
    summary:
      'Actively interested in learning how modern, responsive websites and interactive web applications are designed and built.',
    details: [
      'Exploring frontend structure, responsive layouts, and clean typography',
      'Interested in turning programming fundamentals into accessible browser tools',
      'Building curiosity around full-stack web architecture over upcoming semesters',
    ],
    tags: 'Learning Focus · Frontend · Modern Web',
  },
  {
    number: '04',
    title: 'Cybersecurity',
    status: 'Interested',
    summary:
      'Interested in understanding how systems stay secure, how vulnerabilities arise, and how to write safer software.',
    details: [
      'Learning core security awareness and safe development habits early',
      'Interested in networking fundamentals and defensive security practices',
      'Aiming to combine C++ and web foundations with security-minded thinking',
    ],
    tags: 'Learning Focus · Security Fundamentals · Safe Code',
  },
];
