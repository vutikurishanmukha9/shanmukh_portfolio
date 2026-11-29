import React from 'react';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { BlurFade } from '@/components/magicui/blur-fade';

type Experience = {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string;
  skills: string[];
  current?: boolean;
};

const experiences: Experience[] = [
  {
    title: 'Data Analytics Intern',
    company: 'Codegnan IT Solutions',
    location: 'Hyderabad, India',
    period: 'June 2025 – Feb 2026',
    description: 'Executed advanced exploratory data analysis and built business intelligence infrastructure under Sr. Data Science leadership. Designed dynamic Power BI dashboards analyzing 1,074 Global Unicorn startups and engineered multi-region retail sales optimization models.',
    skills: ['Python', 'MySQL', 'Power BI', 'Statistics', 'EDA', 'Snowflake', 'Data Modeling'],
  },
  {
    title: 'Cloud Computing Engineering Intern',
    company: 'EXCELr EdTech',
    location: 'Remote',
    period: 'Dec 2024 – Apr 2025',
    description: 'Configured cloud-native deployment logic, orchestrated automated container pipelines using Docker, and managed cloud infrastructure integration with AWS services.',
    skills: ['AWS', 'Cloud Architecture', 'DevOps', 'Docker', 'Automation'],
  },
  {
    title: 'Cloud Engineering Intern',
    company: 'Brain O Vision',
    location: 'Remote',
    period: 'June 2024 – Aug 2024',
    description: 'Designed cloud infrastructure topologies, provisioned core AWS compute/storage resources, and automated administrative maintenance tasks via Python scripts.',
    skills: ['AWS', 'Python', 'Cloud Computing', 'Linux', 'Automation'],
  },
];

export const CareerJourneySection = () => {
  return (
    <SectionWrapper id="career" className="py-20 sm:py-28 md:py-32 border-t border-border bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        
        {/* Section Header */}
        <BlurFade delay={0.05} inView>
          <div className="max-w-2xl mb-10 sm:mb-14">
            <div className="portfolio-label portfolio-section-label">

              <span>PROFESSIONAL EXPERIENCE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground font-display leading-[1.12]">
              Career Milestones
            </h2>
            <p className="mt-4 text-muted-foreground text-base sm:text-lg leading-relaxed max-w-[62ch]">
              Hands-on technical internships building data intelligence, cloud automation, and analytics pipelines.
            </p>
          </div>
        </BlurFade>

        <ol className="career-timeline">
          {experiences.map((exp) => (
            <li key={exp.title + exp.company} className="career-entry">
              <div className="career-date">
                <span>{exp.period}</span>
                <span>{exp.location}</span>
              </div>
              <article>
                <h3>{exp.title}</h3>
                <p className="career-company">{exp.company}</p>
                <p className="career-description">{exp.description}</p>
                <ul className="work-tech" aria-label="Skills">
                  {exp.skills.map((skill) => <li key={skill}><span>{skill}</span></li>)}
                </ul>
              </article>
            </li>
          ))}
        </ol>

      </div>
    </SectionWrapper>
  );
};
