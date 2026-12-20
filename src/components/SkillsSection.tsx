import type { ElementType } from 'react';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { ArrowUpRight, Cpu, Server, Database, Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contextlyShowcase, filmShowcase, getReportShowcase, heartOutShowcase } from '@/lib/projectShowcase';


interface TechCategory {
  title: string;
  description: string;
  icon: ElementType;
  primarySkills: string[];
  toolsAndFrameworks: string[];
  project: { title: string; caseStudy: string };
}

const techCategories: TechCategory[] = [
  {
    title: 'Product Design & Frontend',
    description: 'Designing and building workflows for web and desktop.',
    icon: Code2,
    primarySkills: ['React', 'TypeScript', 'Rust', 'Tauri', 'C#', '.NET', 'WPF'],
    toolsAndFrameworks: ['Prototyping', 'Responsive layouts', 'Design systems', 'Keyboard interaction'],
    project: filmShowcase,
  },
  {
    title: 'Developer Tools & Applied AI',
    description: 'Source context, document retrieval, and tooling for AI-assisted work.',
    icon: Cpu,
    primarySkills: ['Python', 'LangChain', 'FAISS', 'CLI tools'],
    toolsAndFrameworks: ['Dependency graphs', 'Context packing', 'Vector search'],
    project: contextlyShowcase,
  },
  {
    title: 'Backend & Cloud',
    description: 'Building APIs, modeling relational data, and deploying applications.',
    icon: Server,
    primarySkills: ['FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Docker', 'AWS'],
    toolsAndFrameworks: ['REST APIs', 'Async database access', 'CI/CD', 'Linux'],
    project: heartOutShowcase,
  },
  {
    title: 'Data Engineering & Analytics',
    description: 'Profiling datasets, handling quality issues, and building reports.',
    icon: Database,
    primarySkills: ['Polars', 'DuckDB', 'Pandas', 'SQL', 'Power BI'],
    toolsAndFrameworks: ['Data validation', 'ETL', 'Dimensional modeling', 'DAX'],
    project: getReportShowcase,
  },
];

export const SkillsSection = () => (
  <SectionWrapper id="skills">
    <div className="container">
      <div className="portfolio-section-intro">
        <p className="portfolio-label portfolio-section-label">TECHNICAL CAPABILITIES</p>
        <h2>Skills in practice</h2>
        <p>Tools and methods I use across product design, software engineering, and data projects.</p>
      </div>

      <div className="skills-index">
        {techCategories.map(({ title, description, icon: Icon, primarySkills, toolsAndFrameworks, project }) => (
          <article className="skills-index-row" key={title}>
            <div className="skills-domain">
              <Icon size={23} strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </div>
            <div>
              <h4>Core Technologies</h4>
              <ul>{primarySkills.map(skill => <li key={skill}>{skill}</li>)}</ul>
            </div>
            <div>
              <h4>Tools &amp; Methodologies</h4>
              <ul>{toolsAndFrameworks.map(tool => <li key={tool}>{tool}</li>)}</ul>
              <Link className="portfolio-text-link mt-3" to={project.caseStudy}>
                See {project.title} <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>

    </div>
  </SectionWrapper>
);
