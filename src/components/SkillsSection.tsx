import type { ElementType } from 'react';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { Cpu, Server, Database, Code2, Check } from 'lucide-react';


interface TechCategory {
  title: string;
  description: string;
  icon: ElementType;
  primarySkills: string[];
  toolsAndFrameworks: string[];
}

const techCategories: TechCategory[] = [
  {
    title: 'Languages & Core Systems',
    description: 'Object-oriented programming, data structures, and algorithmic foundations.',
    icon: Code2,
    primarySkills: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'C++'],
    toolsAndFrameworks: ['System Design', 'Algorithms', 'Data Structures', 'REST APIs', 'AsyncIO'],
  },
  {
    title: 'AI, RAG & Machine Learning',
    description: 'Information retrieval, vector search indexing, and neural pipelines.',
    icon: Cpu,
    primarySkills: ['Hybrid RAG Systems', 'FAISS Vector Index', 'Reciprocal Rank Fusion (RRF)', 'LangChain'],
    toolsAndFrameworks: ['Scikit-learn', 'PyTorch / NLP', 'Cross-Encoder Re-ranking', 'Prompt Engineering', 'Vector Embeddings'],
  },
  {
    title: 'Cloud & Distributed Backend',
    description: 'Scalable cloud infrastructure, asynchronous workers, and containerization.',
    icon: Server,
    primarySkills: ['AWS (Certified Cloud Practitioner)', 'FastAPI', 'Docker', 'PostgreSQL', 'Redis'],
    toolsAndFrameworks: ['Celery Task Queues', 'AWS S3 & EC2', 'GitHub Actions CI/CD', 'Linux Administration', 'Microservices'],
  },
  {
    title: 'Data Engineering & Analytics',
    description: 'High-throughput ETL pipelines, database modeling, and analytical reporting.',
    icon: Database,
    primarySkills: ['ETL / ELT Pipelines', 'Data Modeling', 'PySpark', 'Power BI'],
    toolsAndFrameworks: ['Schema Design (Star/Snowflake)', 'Batch Processing', 'Query Optimization', 'Data Validation', 'DAX'],
  },
];

export const SkillsSection = () => (
  <SectionWrapper id="skills">
    <div className="container">
      <div className="portfolio-section-intro">
        <p className="portfolio-label portfolio-section-label">TECHNICAL CAPABILITIES</p>
        <h2>Architecture &amp; Tech Stack</h2>
        <p>A disciplined stack designed for high throughput, production reliability, and scalable machine intelligence.</p>
      </div>

      <div className="skills-index">
        {techCategories.map(({ title, description, icon: Icon, primarySkills, toolsAndFrameworks }) => (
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
            </div>
          </article>
        ))}
      </div>

      <aside className="skills-commitment">
        <Check size={20} strokeWidth={1.5} aria-hidden="true" />
        <div>
          <h3>Full Codebase Quality Commitment</h3>
          <p>Every project includes automated CI/CD unit testing, reproducible Docker builds, and documentation.</p>
        </div>
        <span>Status: <strong>Production Verified</strong></span>
      </aside>
    </div>
  </SectionWrapper>
);
