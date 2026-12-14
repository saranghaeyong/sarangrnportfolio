export interface EducationEntry {
  index: string;
  degree: string;
  institution: string;
  period: string;
  score?: string;
  standing?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: 'code' | 'database' | 'globe' | 'brain' | 'terminal' | 'wrench';
  items: string[];
}

export interface CertificationEntry {
  index: string;
  title: string;
  institution: string;
  year: string;
}

export const PROFILE = {
  name: 'Sarang R N',
  monogram: 'SRN',
  roleSummary: 'MCA Graduate | Software Development | Python | Machine Learning',
  heroKicker: 'Software Developer · Kerala, India',
  heroHeadlinePrefix: 'Building practical software through code,',
  heroHeadlineItalic: 'intelligence and creativity.',
  heroDescription: [
    'I am an MCA graduate from Cochin University of Science and Technology with a strong foundation in programming, software development, Python and machine learning.',
    'I am interested in developing intelligent applications, exploring emerging technologies and building practical software solutions.',
  ],
  locationShort: 'Kakkanad, Ernakulam',
  locationFull: 'Kakkanad, Ernakulam, Kerala, India.',
  disciplinesLine: 'Python · Software Development · Machine Learning',
  email: 'rnsarang@gmail.com',
  phoneDisplay: '+91 7994963196',
  phoneHref: 'tel:+917994963196',
  githubUrl: 'https://github.com/saranghaeyong',
  existingPortfolioUrl: 'https://srnshowcase.vercel.app/',
} as const;

export const ABOUT = {
  label: 'About Me',
  heading: 'Curious by nature.',
  headingItalic: 'Focused on building.',
  paragraphs: [
    'I am an MCA graduate passionate about technology, software development and artificial intelligence. I enjoy solving problems, exploring new ideas and creating useful applications.',
    'Through my academic journey at Cochin University of Science and Technology, I have developed a strong interest in programming, Python, machine learning and building software that addresses real-world challenges.',
    'I enjoy learning new tools and technologies, experimenting with ideas and turning concepts into practical projects. My academic work includes a research project on phishing website detection, combining machine learning, CNNs and large language models.',
    'I believe in continuous learning, writing better code and improving through hands-on experience. I am eager to contribute to meaningful projects, collaborate with others and grow as a software developer.',
  ],
  highlights: [
    { label: 'Postgraduate Degree', value: 'MCA, CUSAT (2024 – 2026)' },
    { label: 'Core Focus', value: 'Python, Software Development & ML' },
    { label: 'Base', value: 'Kakkanad, Ernakulam, Kerala' },
  ],
} as const;

export const EDUCATION: EducationEntry[] = [
  {
    index: '01',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Cochin University of Science and Technology, Kalamassery',
    period: '2024 – 2026',
    score: 'CGPA: 7.66/10',
    standing: 'First Class',
  },
  {
    index: '02',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Bharata Mata College of Science and Arts',
    period: '2019 – 2022',
    score: 'CCPA: 6.24/10',
    standing: 'B Class',
  },
  {
    index: '03',
    degree: 'Plus Two — Science Biology',
    institution: 'Cardinal Higher Secondary, Thrikkakara',
    period: '2017 – 2019',
  },
  {
    index: '04',
    degree: 'Tenth / SSLC',
    institution: 'St Alberts HS, Ernakulam',
    period: '2012 – 2017',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    iconName: 'code',
    items: ['Python', 'Java', 'C'],
  },
  {
    id: 'databases',
    title: 'Database Technologies',
    iconName: 'database',
    items: ['SQL', 'MySQL'],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    iconName: 'globe',
    items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Bootstrap'],
  },
  {
    id: 'ml',
    title: 'Machine Learning and AI',
    iconName: 'brain',
    items: [
      'Python',
      'PyTorch',
      'Convolutional Neural Networks (CNN)',
      'Large Language Models (LLMs)',
      'NumPy',
      'Pandas',
    ],
  },
  {
    id: 'automation',
    title: 'Automation and Web Analysis',
    iconName: 'terminal',
    items: ['Selenium', 'Playwright', 'Browser automation', 'Web analysis'],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    iconName: 'wrench',
    items: [
      'Visual Studio Code',
      'Adobe Photoshop',
      'CorelDRAW',
      'Dreamweaver',
    ],
  },
];

export const FEATURED_PROJECT = {
  number: 'Project 01',
  category: 'Academic Research Project · Machine Learning & Web Security',
  title: 'Towards the Detection of Phishing Websites Using LLM & CNN',
  institution: 'Cochin University of Science and Technology',
  date: 'April 2026',
  credits: '16',
  grade: 'S — Highest Grade',
  overview:
    'Worked on a hybrid phishing website detection approach combining webpage content analysis using Large Language Models with CNN-based URL classification.',
  technologies: [
    'Python',
    'PyTorch',
    'CNN',
    'LLM',
    'NumPy',
    'Pandas',
    'Selenium',
    'Playwright',
  ],
  webpageAnalysis: [
    'Brand recognition',
    'Brand-domain matching',
    'Logo analysis',
    'Credential-taking intention detection',
  ],
  urlClassification: [
    'Character-level CNN',
    'Attention mechanism',
    'URL-based phishing classification',
  ],
  evaluationMetrics: ['Accuracy', 'Precision', 'Recall', 'F1-score'],
  repositoryUrl: 'https://github.com/saranghaeyong',
} as const;

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    index: '01',
    title: 'Diploma in Computer Applications',
    institution: 'Softmedia Computer Training',
    year: '2017',
  },
  {
    index: '02',
    title: 'Desktop Publishing (DTP)',
    institution: 'Softmedia Computer Training',
    year: '2018',
  },
  {
    index: '03',
    title: 'Diploma in Web Designing',
    institution: 'Softmedia Computer Training',
    year: '2019',
  },
];

export interface PersonalDetailItem {
  label: string;
  value: string;
}

export const PERSONAL_DETAILS: PersonalDetailItem[] = [
  { label: 'Full Name', value: 'Sarang R N' },
  { label: "Father's Name", value: 'Rajan A' },
  { label: "Mother's Name", value: 'Nathasha VS' },
  { label: 'Nationality', value: 'Indian' },
  { label: 'Place of Residence', value: 'Ernakulam, Kerala, India' },
  { label: 'Religion', value: 'Hindu' },
  { label: 'Caste', value: 'SC' },
  { label: 'Date of Birth', value: '08 May 2001' },
  { label: 'Marital Status', value: 'Single' },
  { label: 'Languages Known', value: 'English, Malayalam, Tamil' },
];
