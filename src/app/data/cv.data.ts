import { Experience, experiences } from './experience.data';

export interface CvContactLink {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

export interface CvMetric {
  value: string;
  label: string;
}

export interface CvSkillCategory {
  category: string;
  items: string[];
}

export interface CvProjectHighlight {
  name: string;
  period: string;
  role: string;
  impact: string;
  stack: string[];
}

export interface CvEducation {
  institution: string;
  degree: string;
  period: string;
  details?: string;
}

export interface CvLanguage {
  name: string;
  proficiency: string;
}

export interface CvProfile {
  name: string;
  title: string;
  location: string;
  availability: string;
  summary: string;
  shareUrl: string;
  contacts: CvContactLink[];
  metrics: CvMetric[];
  experiences: Experience[];
  skills: CvSkillCategory[];
  projects: CvProjectHighlight[];
  languages: CvLanguage[];
  /**
   * Add your education entries here when ready — the Education section
   * renders automatically as soon as this array has at least one item.
   */
  education: CvEducation[];
}

export const cvProfile: CvProfile = {
  name: 'Yuko Pangestu',
  title: 'Senior Product Engineer · Technical Lead',
  location: 'Jakarta, Indonesia',
  availability: 'Open to opportunities · Remote / Hybrid',
  summary:
    'Product-minded Senior Software Engineer and Technical Lead with 8+ years of experience designing high-throughput backend systems, shipping full-stack web applications, and leading cross-functional teams of 15+ engineers. Track record of scaling platforms to 10M+ monthly transactions, processing $2M+ in daily payment volume at 99.9% uptime, and translating complex business goals into maintainable software.',
  shareUrl: 'https://www.yukopangestu.com/cv',
  contacts: [
    {
      label: 'Email',
      value: 'yuko.pangestu@gmail.com',
      href: 'mailto:yuko.pangestu@gmail.com',
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/yukopangestu',
      href: 'https://www.linkedin.com/in/yukopangestu/',
      external: true,
    },
    {
      label: 'GitHub',
      value: 'github.com/yukopangestu',
      href: 'https://github.com/yukopangestu',
      external: true,
    },
    {
      label: 'Website',
      value: 'yukopangestu.com',
      href: 'https://www.yukopangestu.com',
      external: true,
    },
  ],
  metrics: [
    { value: '8+', label: 'Years Experience' },
    { value: '10M+', label: 'Monthly Transactions' },
    { value: '$2M+', label: 'Daily Payment Volume' },
    { value: '15+', label: 'Engineers Led' },
  ],
  experiences,
  skills: [
    {
      category: 'Backend & Languages',
      items: ['Go', 'Java', 'PHP', 'TypeScript', 'REST APIs', 'Microservices'],
    },
    {
      category: 'Frontend & Web',
      items: ['Angular', 'AngularJS', 'Vue.js', 'Tailwind CSS', 'HTML/CSS', 'Responsive UI'],
    },
    {
      category: 'Data & Messaging',
      items: ['MySQL', 'NoSQL', 'Redis', 'RabbitMQ', 'Query Optimization', 'Caching'],
    },
    {
      category: 'Architecture & Leadership',
      items: [
        'System Architecture',
        'Technical Roadmaps',
        'CI/CD Optimization',
        'Hiring & Mentoring',
        'Code Reviews',
        'Agile Delivery',
      ],
    },
    {
      category: 'AI Assisted Coding',
      items: ['Orca', 'OMP', 'Hermes Agent'],
    },
  ],
  projects: [
    {
      name: 'Paper.id Platform',
      period: '2019 – 2025',
      role: 'Technical Lead',
      impact:
        'Architected microservices invoicing and receivables platform serving 10M+ monthly transactions; cut deployment time by 40% and bugs by 35%.',
      stack: ['Go', 'PHP', 'RabbitMQ', 'MySQL', 'Redis', 'Vue.js'],
    },
    {
      name: 'Payment Gateway Integration (Paper.id)',
      period: '2022 – 2023',
      role: 'Senior Backend Engineer',
      impact:
        'Designed payment rails processing $2M+ daily at 99.9% uptime and led monolith-to-microservices migration with 60% faster response times.',
      stack: ['Go', 'MySQL', 'Redis', 'RabbitMQ', 'REST'],
    },
    {
      name: 'Akasia 365MC & Biomedilab Clinic Platform',
      period: '2026 – Present',
      role: 'Senior Product Engineer',
      impact:
        'Built multi-branch clinic operations platform covering appointments, patient registration, staff, master catalogue, and branch management.',
      stack: ['Java', 'AngularJS', 'REST', 'MySQL'],
    },
    {
      name: 'Bandingin.com',
      period: '2018 – 2019',
      role: 'Full Stack Developer',
      impact:
        'Led end-to-end engineering for an insurance comparison platform, owning quote engine, backend operations, and public web interface.',
      stack: ['PHP', 'MySQL', 'JavaScript', 'REST'],
    },
  ],
  languages: [
    { name: 'Indonesian', proficiency: 'Native' },
    { name: 'English', proficiency: 'Professional Working Proficiency' },
  ],
  education: [],
};
