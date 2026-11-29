import React from 'react';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { CheckCircle2 } from 'lucide-react';
import { BlurFade } from '@/components/magicui/blur-fade';

interface Certification {
  title: string;
  issuer: string;
  description: string;
  category: string;
  credentialId: string;
  year: string;
}

const certifications: Certification[] = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    description: 'Cloud architecture fundamentals, core AWS microservices, security protocols, and cost management.',
    category: 'Cloud Computing',
    credentialId: 'AWS-CCP-9842',
    year: '2024',
  },
  {
    title: 'Oracle Certified AI Foundations Associate',
    issuer: 'Oracle',
    description: 'Machine learning algorithms, deep learning neural networks, and generative AI foundations.',
    category: 'Artificial Intelligence',
    credentialId: 'ORA-AI-7721',
    year: '2024',
  },
  {
    title: 'Oracle Certified Foundations Associate',
    issuer: 'Oracle',
    description: 'Oracle Cloud Infrastructure (OCI) services, identity & access management, and cloud networking.',
    category: 'Cloud & Database',
    credentialId: 'ORA-FND-4389',
    year: '2024',
  },
  {
    title: 'IBM Data Analysis with Python',
    issuer: 'IBM',
    description: 'Data wrangling, exploratory data analysis with Pandas and NumPy, and predictive modeling with Scikit-learn.',
    category: 'Data Analysis',
    credentialId: 'IBM-DA-5541',
    year: '2024',
  },
  {
    title: 'IBM SQL for Data Science',
    issuer: 'IBM',
    description: 'Relational database schema querying, complex joins, stored procedures, and query performance tuning.',
    category: 'Database & SQL',
    credentialId: 'IBM-SQL-3219',
    year: '2024',
  },
  {
    title: 'IBM Python for Data Science',
    issuer: 'IBM',
    description: 'Python computational programming, data structures, functional paradigms, and API integration.',
    category: 'Programming',
    credentialId: 'IBM-PY-8802',
    year: '2024',
  },
];

export const CertificationsSection = () => {
  return (
    <SectionWrapper id="certifications" className="py-20 sm:py-28 md:py-32 bg-muted/10 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        
        {/* Section Header */}
        <BlurFade delay={0.05} inView>
          <div className="max-w-2xl mb-10 sm:mb-14">
            <div className="portfolio-label portfolio-section-label">

              <span>ACCREDITATIONS</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground font-display leading-[1.12]">
              Verified Certifications
            </h2>
            
            <p className="mt-4 text-muted-foreground text-base sm:text-lg leading-relaxed max-w-[62ch]">
              Industry certifications from AWS, Oracle, and IBM demonstrating verified cloud, AI, and data competencies.
            </p>
          </div>
        </BlurFade>

        <ul className="credential-list" aria-label="Certifications">
          {certifications.map((cert) => (
            <li key={cert.title} className="credential-row">
              <div className="credential-issuer">
                <span>{cert.issuer}</span>
                <time dateTime={cert.year}>{cert.year}</time>
              </div>
              <div>
                <h3>{cert.title}</h3>
                <p>{cert.description}</p>
              </div>
              <div className="credential-meta">
                <span className="credential-status"><CheckCircle2 size={15} aria-hidden="true" /> Verified</span>
                <span>{cert.category}</span>
                <span>{cert.credentialId}</span>
              </div>
            </li>
          ))}
        </ul>

      </div>
    </SectionWrapper>
  );
};
