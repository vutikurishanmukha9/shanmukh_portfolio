import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { ResumeModal } from '@/components/ResumeModal';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const heroSocialLinks = [
  { url: 'https://github.com/vutikurishanmukha9', icon: Github, label: 'GitHub' },
  { url: 'https://linkedin.com/in/shanmukha-vutikuri', icon: Linkedin, label: 'LinkedIn' },
  { url: 'mailto:vutikurishanmukh17@gmail.com', icon: Mail, label: 'Email' },
];

const techStack = [
  { name: 'Python', role: 'AI & Systems' },
  { name: 'PyTorch', role: 'Deep Learning' },
  { name: 'FastAPI', role: 'Async Microservices' },
  { name: 'PySpark', role: 'Distributed Processing' },
  { name: 'Docker', role: 'Containers' },
  { name: 'Kubernetes', role: 'Orchestration' },
  { name: 'FAISS', role: 'Vector Search' },
  { name: 'PostgreSQL', role: 'Relational DB' },
  { name: 'Redis', role: 'Cache & Pub/Sub' },
  { name: 'AWS Cloud', role: 'Infrastructure' },
  { name: 'Polars', role: 'High-Throughput ETL' },
  { name: 'LangChain', role: 'RAG Architecture' },
  { name: 'TypeScript', role: 'Type Safety' },
  { name: 'React 19', role: 'Frontend Architecture' },
  { name: 'Tailwind CSS', role: 'Design Tokens' },
  { name: 'CI/CD & Pytest', role: '541+ Automated Tests' },
];

type SystemKey = 'contextly' | 'getreport' | 'heartout';

interface SystemArchitecture {
  id: SystemKey;
  name: string;
  category: string;
  tagline: string;
  pipeline: string[];
  cliCommand: string;
  cliOutput: string[];
  githubUrl: string;
}

const FLAGSHIP_SYSTEMS: Record<SystemKey, SystemArchitecture> = {
  contextly: {
    id: 'contextly',
    name: 'Context-Ly',
    category: 'AST Code Intelligence Engine',
    tagline: 'Deterministic compiler-depth code analysis kernel & persistent context layer for LLMs.',
    pipeline: [
      'Source Files',
      'Tree-Sitter AST Parse',
      'Symbol Reference Graph',
      'Dense Vector Store',
      'Sub-15ms LLM Prompt Injection',
    ],
    cliCommand: 'contextly daemon --stream --repo ./src --ast-depth 3',
    cliOutput: [
      '[info] Parsed 48 TypeScript modules in 14.2ms via Tree-Sitter',
      '[info] Constructed symbol DAG: 1,842 nodes, 3,910 directed edges',
      '[ready] Kernel listening on localhost:7841 • Sub-15ms context injection active',
    ],
    githubUrl: 'https://github.com/vutikurishanmukha9/context-ly',
  },
  getreport: {
    id: 'getreport',
    name: 'GetReport',
    category: 'High-Throughput Polars ETL & RAG',
    tagline: 'Asynchronous columnar analytics pipeline with Celery workers, Redis pub/sub, and hybrid search.',
    pipeline: [
      'Raw Datasets (CSV/Parquet)',
      'Polars Columnar Engine',
      'Celery Distributed Workers',
      'FAISS Dense + BM25 Sparse',
      'Synthesized Executive Briefs',
    ],
    cliCommand: 'getreport process --worker-pool 8 --batch-size 50000 --format parquet',
    cliOutput: [
      '[etl] Ingested 250,000 records into memory-mapped Apache Arrow buffer',
      '[worker] 8 Celery workers spawned across Redis task queue',
      '[complete] Synthesized cross-tabulated metrics in 2.94s • Exported to S3',
    ],
    githubUrl: 'https://github.com/vutikurishanmukha9/GetReport',
  },
  heartout: {
    id: 'heartout',
    name: 'HeartOut',
    category: 'Zero-Regression Distributed Backend',
    tagline: 'Production full-stack social platform verified with 541 automated tests and CI/CD pipelines.',
    pipeline: [
      'Client Gateway',
      'FastAPI Async Router',
      'Argon2id + JWT Auth',
      'Async SQLAlchemy / PostgreSQL',
      'Pytest Automated Verification',
    ],
    cliCommand: 'pytest tests/ -v --cov=services/ --strict-markers',
    cliOutput: [
      'tests/test_auth.py::test_argon2_hashing PASSED [  4%]',
      'tests/test_feed.py::test_distributed_feed_query PASSED [ 42%]',
      'tests/test_moderation.py::test_content_filtering PASSED [100%]',
      '=== 541 passed, 0 failed, 0 warnings in 18.42s (Coverage: 94.2%) ===',
    ],
    githubUrl: 'https://github.com/vutikurishanmukha9/HeartOut',
  },
};

const systems = Object.values(FLAGSHIP_SYSTEMS);

function SystemPanel({ system }: { system: SystemArchitecture }) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(system.cliCommand);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
  }

  return (
    <TabsContent value={system.id} className="system-panel">
      <div>
        <div className="system-panel-heading">
          <div>
            <p className="portfolio-label">{system.category}</p>
            <h3>{system.name}</h3>
          </div>
          <a className="portfolio-text-link" href={system.githubUrl} target="_blank" rel="noopener noreferrer">
            View Repository <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        <p className="system-description">{system.tagline}</p>
        <div className="system-pipeline-heading">
          <h4>Execution Pipeline Topology</h4>
          <span>Sub-Millisecond Pipeline</span>
        </div>
        <ol className="system-pipeline">
          {system.pipeline.map((step, index) => (
            <li key={step}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{step}</li>
          ))}
        </ol>
      </div>

      <div className="system-console">
        <div className="system-console-toolbar">
          <span>Production Kernel <span className="system-console-status">/ READY</span></span>
          <button className="system-copy" type="button" onClick={copyCommand}>
            {copyStatus === 'copied' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            {copyStatus === 'copied' ? 'Copied' : 'Copy command'}
          </button>
        </div>
        <div className="system-console-body">
          <code className="system-command">$ {system.cliCommand}</code>
          {system.cliOutput.map((line) => <code key={line}>{line}</code>)}
        </div>
        <span className="sr-only" role="status">
          {copyStatus === 'copied' && 'Command copied to the clipboard.'}
          {copyStatus === 'failed' && 'Could not copy automatically. Select and copy the command text.'}
        </span>
      </div>
    </TabsContent>
  );
}

export const HeroSection = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <section id="home" className="portfolio-hero" aria-labelledby="home-heading" tabIndex={-1}>
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

      <div className="portfolio-container">
        <div className="hero-intro">
          <div className="hero-identity">
            <p className="portfolio-label hero-discipline">Systems &amp; Compiler Architecture</p>
            <h1 id="home-heading">Shanmukh <span>Vutikuri</span></h1>
            <p className="hero-role">
              Architecting Developer Engines, <span className="whitespace-nowrap">High-Throughput</span> Pipelines &amp; Distributed Systems
            </p>
            <p className="hero-description">
              Bridging hardware-level intuition with compiler-grade software intelligence. I build persistent AST code context kernels, columnar ETL engines, and deterministically verified cloud architectures.
            </p>
            <div className="hero-actions">
              <a className="portfolio-button portfolio-button-primary" href="#projects">
                Explore Featured Systems <ArrowDown size={17} aria-hidden="true" />
              </a>
              <button className="portfolio-button" type="button" onClick={() => setIsResumeOpen(true)}>
                Curated CV &amp; Technical Profile <ArrowUpRight size={17} aria-hidden="true" />
              </button>
            </div>
            <div className="hero-profile-links">
              {heroSocialLinks.map(({ url, icon: Icon, label }) => (
                <a key={label} href={url} target="_blank" rel="noopener noreferrer">
                  <Icon size={16} aria-hidden="true" /> {label}
                </a>
              ))}
              <Link to="/design">Design Studio <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>

          <figure className="hero-portrait">
            <img src="/Shanmukh-portrait.webp" alt="Illustrated portrait of Shanmukh Vutikuri" width="1254" height="1254" fetchPriority="high" />
            <figcaption>
              <span>Distributed Engines</span>
              <span>Hyderabad &amp; Remote</span>
            </figcaption>
          </figure>
        </div>

        <section className="system-showcase" aria-labelledby="systems-heading">
          <Tabs defaultValue={systems[0].id}>
            <div className="system-showcase-bar">
              <h2 id="systems-heading">Architectural Blueprint</h2>
              <TabsList aria-labelledby="systems-heading" className="system-tabs">
                {systems.map((system) => (
                  <TabsTrigger key={system.id} value={system.id} className="system-tab">{system.name}</TabsTrigger>
                ))}
              </TabsList>
            </div>
            {systems.map((system) => <SystemPanel key={system.id} system={system} />)}
          </Tabs>
        </section>

        <details className="hero-stack">
          <summary>
            <span>Core Engineering Stack &amp; Tooling</span>
            <ArrowDown size={16} aria-hidden="true" />
          </summary>
          <div className="hero-stack-content">
            <p>Battle-Tested in Production</p>
            <dl>
              {techStack.map((tech) => (
                <div key={tech.name}><dt>{tech.name}</dt><dd>{tech.role}</dd></div>
              ))}
            </dl>
          </div>
        </details>
      </div>
    </section>
  );
};
