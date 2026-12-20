import { SectionWrapper } from '@/components/ui/section-wrapper';
import { BlurFade } from '@/components/magicui/blur-fade';
import { experiences } from '@/lib/profile';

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
