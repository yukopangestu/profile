export interface Experience {
  role: string;
  company: string;
  period: string;
  achievements: string[];
}

export interface ExperienceGroup {
  company: string;
  period: string;
  roles: Experience[];
}

/**
 * Groups consecutive roles held at the same company into a single section,
 * computing the combined tenure from the earliest start date to the latest end date.
 */
export function groupExperiencesByCompany(list: Experience[]): ExperienceGroup[] {
  const groups: ExperienceGroup[] = [];

  for (const exp of list) {
    const prev = groups[groups.length - 1];
    if (prev && prev.company === exp.company) {
      prev.roles.push(exp);
    } else {
      groups.push({
        company: exp.company,
        period: exp.period,
        roles: [exp],
      });
    }
  }

  for (const group of groups) {
    if (group.roles.length > 1) {
      const newest = group.roles[0].period;
      const oldest = group.roles[group.roles.length - 1].period;
      const start = oldest.split(/\s*[–-]\s*/)[0]?.trim() ?? oldest;
      const endParts = newest.split(/\s*[–-]\s*/);
      const end = endParts[endParts.length - 1]?.trim() ?? newest;
      group.period = `${start} – ${end}`;
    }
  }

  return groups;
}

export const experiences: Experience[] = [
  {
    role: 'Senior Product Engineer',
    company: 'Sobat Bisnis Group',
    period: 'Jun 2026 – Present',
    achievements: [
      'Building full-stack product features with Java and AngularJS',
      'Hybrid full-time role based in Jakarta, Indonesia',
      'Shipping end-to-end web experiences across backend services and modern UI',
      'Delivering high-quality, maintainable code that meets client standards and expectations',
    ],
  },
  {
    role: 'Technical Lead',
    company: 'Paper.id',
    period: 'Feb 2023 – Oct 2025',
    achievements: [
      'Led cross-functional team of 15+ engineers across Backend, Frontend, and QA',
      'Reduced deployment time by 40% through CI/CD pipeline optimization',
      'Architected microservices platform handling 10M+ transactions monthly',
      'Hired 8 senior engineers, raising overall team capability by 30%',
      'Delivered technical roadmap aligned with business goals, growing revenue by 25%',
      'Established coding standards and review processes, cutting bugs by 35%',
    ],
  },
  {
    role: 'Senior Backend Engineer',
    company: 'Paper.id',
    period: 'Apr 2022 – Feb 2023',
    achievements: [
      'Designed payment gateway integration processing $2M+ in daily transactions',
      'Led monolith-to-microservices migration, improving response time by 60%',
      'Mentored 5 junior developers on best practices and code quality',
      'Optimized database queries, cutting load time from 5s to 300ms',
      'Maintained 99.9% uptime for critical payment services',
    ],
  },
  {
    role: 'Backend Engineer',
    company: 'Paper.id',
    period: 'Sep 2019 – Apr 2022',
    achievements: [
      'Built REST APIs serving 1M+ daily requests at 99.5% availability',
      'Implemented event-driven architecture with RabbitMQ, processing 500K messages/day',
      'Introduced caching strategy that reduced database load by 70%',
      'Collaborated with 8 engineers to ship 20+ features on schedule',
      'Refactored legacy code, lifting test coverage from 40% to 85%',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'Bandingin',
    period: 'Jul 2018 – Aug 2019',
    achievements: [
      'Led end-to-end development for an insurance comparison platform',
      'Mentored new engineers to accelerate delivery and uphold code quality',
      'Owned insurance e-commerce backend operations, keeping SLAs on track',
      'Coordinated with product and partners to shape an experiment-driven roadmap',
    ],
  },
  {
    role: 'Full Stack Web Developer',
    company: 'INDOWEBDEVELOPER',
    period: 'Feb 2017 – Jun 2018',
    achievements: [
      'Delivered PSD-to-HTML slicing and pixel-perfect UI implementation',
      'Handled client meetings, backend services, and ongoing bug fixes',
      'Contributed to full-stack development and system architecture decisions',
    ],
  },
  {
    role: 'Full Stack Engineer',
    company: 'Outpost Interactive',
    period: 'Oct 2016 – Dec 2016',
    achievements: [
      'Built full-stack features and contributed to system architecture',
      'Implemented responsive design, bug fixes, and cloud/server management',
    ],
  },
  {
    role: 'Frontend Web Developer',
    company: 'PesanLab',
    period: 'Feb 2016 – Sep 2016',
    achievements: [
      'Developed Pesanlab.com and Homecare.id healthcare platform websites',
      'Handled server maintenance and Git-based team collaboration',
    ],
  },
];
