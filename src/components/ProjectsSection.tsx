import React, { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BarChart3,
  Brain,
  CheckCircle2,
  Cloud,
  Eye,
  Github,
  Globe,
  Layers3,
  Network,
  X,
  LayoutGrid,
  ListFilter,
  type LucideIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { cn } from '@/lib/utils';
import { useSkillFilter } from '@/context/SkillFilterContext';
import { ProjectBlueprintDrawer, type BlueprintProject } from '@/components/ui/ProjectBlueprintDrawer';
import {
  ContextLyMockup,
  GetReportMockup,
  CandleLightMockup,
  HeartOutMockup,
  EleVisualizeMockup,
  PromptBuddyMockup,
  ComputerVisionMockup,
  AnalyticsChartMockup,
  JarvisMockup,
  HealthBotMockup,
} from '@/components/ui/ProjectVisualMockups';
import { ProjectMatrixView, type MatrixProject } from '@/components/ui/ProjectMatrixView';

type ProjectCategory = 'AI/ML' | 'Cloud' | 'Web App' | 'Computer Vision' | 'Data Analysis' | 'Other';
type ProjectTone = 'emerald' | 'amber' | 'slate';

interface Project {
  title: string;
  description: string;
  impact: string;
  soloBuild: string;
  metrics: string[];
  tech: string[];
  category: ProjectCategory;
  focus: string;
  github: string;
  demo?: string;
  demoLabel?: string;
  caseStudy?: string;
  featured?: boolean;
  tone: ProjectTone;
}

const categoryConfig: Record<ProjectCategory, { icon: LucideIcon; label: string }> = {
  'AI/ML': { icon: Brain, label: 'AI/ML' },
  Cloud: { icon: Cloud, label: 'Cloud' },
  'Web App': { icon: Globe, label: 'Web App' },
  'Computer Vision': { icon: Eye, label: 'Computer Vision' },
  'Data Analysis': { icon: BarChart3, label: 'Data Analysis' },
  Other: { icon: Layers3, label: 'Other' },
};

const projects: Project[] = [
  {
    title: 'Context-Ly',
    description: 'Open-source Context Intelligence Engine and CLI that works as a persistent memory layer for LLM-assisted development.',
    impact: 'Helps AI tools understand project conventions faster, reducing repeated context setup and prompt token bloat.',
    soloBuild: 'Solo open-source build',
    metrics: ['AST parsing', '100% tests', 'PyPI package'],
    tech: ['Python', 'Typer', 'Rich', 'Pytest', 'PyYAML'],
    category: 'AI/ML',
    focus: 'Developer Tools',
    github: 'https://github.com/vutikurishanmukha9/contextly',
    demo: 'https://pypi.org/project/contextly/',
    demoLabel: 'PyPI Package',
    caseStudy: '/project/contextly',
    featured: true,
    tone: 'amber',
  },
  {
    title: 'GetReport',
    description: 'Full-stack reporting platform that turns raw datasets into PDF reports with high-throughput Polars processing and AI queries.',
    impact: 'Combines automated upload, dataset ingestion, semantic exploration, and report generation into one unified pipeline.',
    soloBuild: 'Solo full-stack build',
    metrics: ['PDF reports', 'RAG queries', 'Polars engine'],
    tech: ['FastAPI', 'React', 'Polars', 'Redis', 'OpenAI', 'Docker'],
    category: 'Web App',
    focus: 'Data Platform',
    github: 'https://github.com/vutikurishanmukha9/GetReport',
    demo: 'https://get-report.vercel.app',
    featured: true,
    tone: 'emerald',
  },
  {
    title: 'HeartOut',
    description: 'Full-stack anonymous social web application designed for vulnerability-safe creative writing, confessions, and community interaction.',
    impact: 'Production deployment with 541+ automated tests, full CI/CD deployment, and high-concurrency story feed pagination.',
    soloBuild: 'Solo full-stack build',
    metrics: ['541+ automated tests', 'Zero-downtime CI/CD', 'Real-time reactions'],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT Auth', 'Jest'],
    category: 'Web App',
    focus: 'Social Web App',
    github: 'https://github.com/vutikurishanmukha9/heartout',
    demo: 'https://heartout.vercel.app',
    caseStudy: '/case-study/unicorn',
    featured: true,
    tone: 'amber',
  },
  {
    title: 'Candle-Light',
    description: 'Real-time stock technical analysis platform and trading indicator visualizer that generates actionable candlestick chart patterns.',
    impact: 'Processes live historical financial time-series data to detect reversal patterns with algorithmic accuracy.',
    soloBuild: 'Solo frontend & ML build',
    metrics: ['Sub-15ms rendering', '20+ candlestick patterns', 'Historical backtesting'],
    tech: ['Python', 'Streamlit', 'TA-Lib', 'yfinance', 'Plotly', 'Pandas'],
    category: 'AI/ML',
    focus: 'FinTech Analytics',
    github: 'https://github.com/vutikurishanmukha9/Candle-Light',
    demo: 'https://candle-light.streamlit.app',
    tone: 'emerald',
  },
  {
    title: 'Ele-Visualize',
    description: 'Interactive 3D chemical element orbital visualizer and hand gesture-controlled molecular structure modeler.',
    impact: 'Leverages MediaPipe spatial vision to enable real-time 3D orbital manipulation without tactile hardware.',
    soloBuild: 'Solo research prototype',
    metrics: ['60 FPS WebGL', 'Sub-10ms gesture response', 'Full periodic table'],
    tech: ['Three.js', 'React', 'MediaPipe', 'WebXR', 'Python'],
    category: 'Computer Vision',
    focus: 'EdTech 3D/AR',
    github: 'https://github.com/vutikurishanmukha9/Ele-Visualize',
    tone: 'slate',
  },
  {
    title: 'PromptBuddy',
    description: 'Developer productivity tool for organizing, testing, and sharing parameter-injected prompt templates across LLM models.',
    impact: 'Eliminates repetitive prompt engineering workflows with automated variable fill-ins and multi-model diff checking.',
    soloBuild: 'Solo productivity build',
    metrics: ['Instant offline access', 'JSON/YAML exports', 'Zero latency'],
    tech: ['TypeScript', 'React', 'TailwindCSS', 'Local Storage API', 'Vite'],
    category: 'Web App',
    focus: 'AI Developer Tool',
    github: 'https://github.com/vutikurishanmukha9/promptbuddy',
    demo: 'https://promptbuddy.vercel.app',
    tone: 'amber',
  },
  {
    title: 'Jarvis PDF Chatbot',
    description: 'Document intelligence assistant that chunks, embeds, and executes multi-document question-answering using FAISS vector search.',
    impact: 'Indexes academic PDFs and technical manuals for semantic citation search with source verification.',
    soloBuild: 'Solo AI build',
    metrics: ['FAISS vector indexing', 'Source page citations', 'Multi-doc support'],
    tech: ['Python', 'LangChain', 'FAISS', 'OpenAI Embeddings', 'Streamlit'],
    category: 'AI/ML',
    focus: 'RAG Search',
    github: 'https://github.com/vutikurishanmukha9/jarvis-pdf-chatbot',
    tone: 'emerald',
  },
  {
    title: 'AI Health ChatBot',
    description: 'Conversational healthcare triage assistant designed to interpret symptom descriptions and guide users toward verified specialists.',
    impact: 'Features fallback validation rules to prevent medical hallucinations and strictly format advisory disclaimers.',
    soloBuild: 'Solo healthcare AI build',
    metrics: ['Triaged response speed', 'Structured output validation', 'Clinical categorization'],
    tech: ['Python', 'FastAPI', 'React', 'HuggingFace', 'Tailwind CSS'],
    category: 'AI/ML',
    focus: 'Healthcare AI',
    github: 'https://github.com/vutikurishanmukha9/ai-health-chatbot',
    tone: 'slate',
  },
  {
    title: 'Touchless Keyboard',
    description: 'Accessibility-first virtual keyboard interface driven entirely by computer vision fingertip tracking and eye blinks.',
    impact: 'Enables individuals with severe motor disabilities to type and communicate using any basic laptop webcam.',
    soloBuild: 'Solo accessibility build',
    metrics: ['98% spatial coordinate precision', 'Zero specialized hardware', 'Real-time OpenCV'],
    tech: ['Python', 'OpenCV', 'MediaPipe', 'NumPy', 'Tkinter'],
    category: 'Computer Vision',
    focus: 'Assistive Tech',
    github: 'https://github.com/vutikurishanmukha9/touchless-keyboard',
    tone: 'emerald',
  },
  {
    title: 'Automated Attendance System',
    description: 'Facial recognition pipeline for educational institutions that automates student check-ins with anti-spoofing liveness checks.',
    impact: 'Reduces roll-call time from 10 minutes to sub-second verification while preventing static image proxy fraud.',
    soloBuild: 'Solo vision build',
    metrics: ['Sub-second match time', 'Liveness blink detection', 'Excel automated export'],
    tech: ['Python', 'OpenCV', 'face_recognition', 'SQLite', 'Pandas'],
    category: 'Computer Vision',
    focus: 'Biometric Vision',
    github: 'https://github.com/vutikurishanmukha9/automated-attendance',
    tone: 'amber',
  },
  {
    title: 'Employee Data Analysis',
    description: 'Comprehensive workforce analytics suite analyzing attrition risk, salary compression, and performance distributions.',
    impact: 'Provides HR leadership with statistical regression models identifying turnover drivers with 87% predictive precision.',
    soloBuild: 'Solo analytics project',
    metrics: ['87% predictive precision', 'Interactive Power BI dashboards', 'Statistical hypothesis testing'],
    tech: ['Python', 'Pandas', 'Power BI', 'Scikit-learn', 'Matplotlib'],
    category: 'Data Analysis',
    focus: 'Workforce Analytics',
    github: 'https://github.com/vutikurishanmukha9/employee-data-analysis',
    tone: 'slate',
  },
];

const categories: Array<ProjectCategory | 'All'> = ['All', 'AI/ML', 'Cloud', 'Web App', 'Computer Vision', 'Data Analysis'];

const projectListVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const projectCardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
  },
};

const renderProjectMockup = (title: string) => {
  switch (title) {
    case 'Context-Ly':
      return <ContextLyMockup />;
    case 'GetReport':
      return <GetReportMockup />;
    case 'Candle-Light':
      return <CandleLightMockup />;
    case 'HeartOut':
      return <HeartOutMockup />;
    case 'Ele-Visualize':
      return <EleVisualizeMockup />;
    case 'PromptBuddy':
      return <PromptBuddyMockup />;
    case 'Jarvis PDF Chatbot':
      return <JarvisMockup />;
    case 'AI Health ChatBot':
      return <HealthBotMockup />;
    case 'Touchless Keyboard':
      return <ComputerVisionMockup label="GESTURE MATRIX" />;
    case 'Automated Attendance System':
      return <ComputerVisionMockup label="FACIAL RECOGNITION" />;
    case 'Employee Data Analysis':
      return <AnalyticsChartMockup />;
    default:
      return null;
  }
};

const ModernProjectCard: React.FC<{
  project: Project;
  featured?: boolean;
  onInspectBlueprint: (project: Project) => void;
}> = ({ project, featured = false, onInspectBlueprint }) => {
  const Icon = categoryConfig[project.category].icon;
  const primaryTech = project.tech.slice(0, featured ? 6 : 4);

  return (
    <motion.article variants={projectCardVariants} className={cn('work-card', featured && 'work-card-featured')}>
      <div className="work-card-body">
        <div className="work-card-meta">
          <span><Icon size={15} aria-hidden="true" /> {project.category}</span>
          <span>{project.focus}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="work-card-description">{project.description}</p>
        <div className="work-card-impact">
          <span>Engineering Highlight</span>
          <p>{project.impact}</p>
        </div>
        <div className="work-tech" aria-label="Technologies">
          {primaryTech.map((tech) => <span key={tech}>{tech}</span>)}
          {project.tech.length > primaryTech.length && <span>+{project.tech.length - primaryTech.length}</span>}
        </div>
        <div className="work-card-actions">
          <button className="portfolio-text-link" type="button" onClick={() => onInspectBlueprint(project)}>
            Blueprint <Network size={15} aria-hidden="true" />
          </button>
          {project.caseStudy && (
            <Link className="portfolio-text-link" to={project.caseStudy}>
              Details <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          )}
          {project.demo && (
            <a className="portfolio-text-link" href={project.demo} target="_blank" rel="noopener noreferrer">
              {project.demoLabel || 'Demo'} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          <a className="portfolio-text-link" href={project.github} target="_blank" rel="noopener noreferrer">
            Code <Github size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="work-card-media">
        <div className="work-card-preview">{renderProjectMockup(project.title)}</div>
        <span className="work-card-credit">
          <CheckCircle2 size={14} aria-hidden="true" /> {project.soloBuild}
        </span>
      </div>
    </motion.article>
  );
};

const blueprintDataMap: Record<string, {
  architecture: {
    client: string;
    gateway: string;
    backend: string;
    dataStore: string;
    throughput: string;
    latency: string;
    reliability: string;
  };
  designDecisions: string[];
}> = {
  'Context-Ly': {
    architecture: {
      client: 'Typer CLI + Rich TUI',
      gateway: 'YAML Config Loader',
      backend: 'AST Parser + Tree-sitter',
      dataStore: '.contextly/ File Cache',
      throughput: '42 modules/s',
      latency: '0.42ms parse',
      reliability: '100% test pass',
    },
    designDecisions: [
      'AST-first parsing with Tree-sitter for language-agnostic code understanding.',
      'File-based caching in .contextly/ to avoid re-parsing unchanged modules.',
      'Rich TUI for interactive CLI experience with progress indicators.',
    ],
  },
  'GetReport': {
    architecture: {
      client: 'React + Vite SPA',
      gateway: 'FastAPI Gateway',
      backend: 'Polars DataFrame Engine',
      dataStore: 'Redis + SQLite',
      throughput: '1.2k rows/s',
      latency: '85ms P99',
      reliability: '99.9% uptime',
    },
    designDecisions: [
      'Polars over Pandas for 10x faster dataset ingestion on large CSV/Excel files.',
      'Redis caching layer for repeated RAG queries to reduce OpenAI API costs.',
      'PDF generation pipeline with async worker queue for non-blocking report builds.',
    ],
  },
  'Candle-Light': {
    architecture: {
      client: 'React + TailwindCSS',
      gateway: 'OAuth 2.0 Gateway',
      backend: 'ML Pattern Engine',
      dataStore: 'Real-time Signal Stream',
      throughput: '500 signals/s',
      latency: '12ms P99',
      reliability: '99.5% signal accuracy',
    },
    designDecisions: [
      'Model fallback chain — primary ML model cascades to rule-based heuristics on timeout.',
      'WebSocket streaming for sub-15ms visual signal delivery to the React frontend.',
      'OAuth 2.0 session management with secure token rotation.',
    ],
  },
  'HeartOut': {
    architecture: {
      client: 'React SPA',
      gateway: 'Express.js REST API',
      backend: 'Node.js + JWT Auth',
      dataStore: 'MongoDB Atlas',
      throughput: '800 req/s',
      latency: '22ms P99',
      reliability: '99.8% uptime',
    },
    designDecisions: [
      'JWT-based authentication with role-based access control (RBAC) for admin/user separation.',
      'MongoDB document model designed for scalable story publishing with threaded comments.',
      'Express middleware chain for input sanitization and rate limiting.',
    ],
  },
};

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'All'>('All');
  const [viewMode, setViewMode] = useState<'bento' | 'matrix'>('bento');
  const [showArchive, setShowArchive] = useState(false);
  const [activeBlueprintProject, setActiveBlueprintProject] = useState<BlueprintProject | null>(null);
  const { selectedSkill, setSelectedSkill } = useSkillFilter();

  const handleOpenBlueprint = (p: Project | MatrixProject) => {
    const projectData = blueprintDataMap[p.title] || {
      architecture: {
        client: 'Web Client',
        gateway: 'API Gateway',
        backend: 'Application Server',
        dataStore: 'Database',
        throughput: 'N/A',
        latency: 'N/A',
        reliability: 'N/A',
      },
      designDecisions: [
        'Architecture details for this project are being documented.',
      ],
    };

    setActiveBlueprintProject({
      title: p.title,
      tagline: p.description,
      category: p.category,
      architecture: projectData.architecture,
      designDecisions: projectData.designDecisions,
      techStack: p.tech,
      githubUrl: p.github,
      demoUrl: p.demo,
    });
  };

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSkill = !selectedSkill || project.tech.includes(selectedSkill);
    return matchesCategory && matchesSkill;
  });

  const heroProject = filteredProjects.find((p) => p.featured) || filteredProjects[0];
  const standardProjects = filteredProjects.filter((p) => p !== heroProject);

  return (
    <SectionWrapper id="projects" className="py-20 sm:py-28 md:py-32 border-t border-border relative bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="portfolio-label portfolio-section-label"
          >

            <span>PRODUCTION CODEBASE</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground font-display leading-[1.12]"
          >
            Featured Projects
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground mt-4 text-base sm:text-lg leading-relaxed max-w-[62ch]"
          >
            End-to-end architectures engineered with strict type safety, asynchronous microservices, and production ML pipelines.
          </motion.p>
        </div>

        {/* Toolbar: Category Switcher + View Mode Switcher */}
        <div className="mb-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
          
          {/* Category Tabs with Counts (Smooth Sliding Pill Physics) */}
          <div className="work-filters" role="group" aria-label="Project categories">
            {categories.map((cat) => {
              const count = cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length;
              const isSelected = selectedCategory === cat;

              return (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={isSelected}
                  disabled={count === 0}
                  className={cn(
                    'relative min-h-10 px-3 py-1.5 rounded text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-default disabled:opacity-60',
                    isSelected
                      ? 'bg-primary text-primary-foreground font-semibold'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/40'
                  )}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <span>{cat}</span>
                    <span className={cn('text-[10px] px-1.5 py-0.2 rounded font-mono', isSelected ? 'font-bold' : 'bg-muted text-muted-foreground')}>
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* View Mode Toggle: Bento vs Matrix */}
          <div className="work-view-toggle" role="group" aria-label="Project layout">
            <button
              type="button"
              onClick={() => setViewMode('bento')} aria-pressed={viewMode === 'bento'}
              className={cn(
                'min-h-10 px-3 py-1.5 rounded text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer',
                viewMode === 'bento' ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground'
              )}
              title="Bento Grid View"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="text-sm">Bento</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('matrix')} aria-pressed={viewMode === 'matrix'}
              className={cn(
                'min-h-10 px-3 py-1.5 rounded text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer',
                viewMode === 'matrix' ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground'
              )}
              title="Engineering Matrix Table"
            >
              <ListFilter className="w-3.5 h-3.5" />
              <span className="text-sm">Matrix</span>
            </button>
          </div>
        </div>

        {/* Selected Skill Filter Chip (if active) */}
        {selectedSkill && (
          <div className="mb-6 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground hover:bg-muted transition-colors cursor-pointer"
            >
              Filtered by: {selectedSkill}
              <X className="h-3 w-3 text-muted-foreground" />
            </button>
          </div>
        )}

        {/* Main Content Area */}
        {filteredProjects.length > 0 ? (
          viewMode === 'bento' ? (
            <div className="space-y-6">
              <motion.div
                key={`${selectedCategory}-${selectedSkill ?? 'all'}`}
                variants={projectListVariants}
                initial="hidden"
                animate="show"
                className="work-grid"
              >
                {heroProject && (
                  <ModernProjectCard
                    project={heroProject}
                    featured
                    onInspectBlueprint={handleOpenBlueprint}
                  />
                )}

                <AnimatePresence mode="popLayout">
                  {(selectedCategory === 'All' && !selectedSkill && !showArchive
                    ? standardProjects.slice(0, 3)
                    : standardProjects
                  ).map((project) => (
                    <ModernProjectCard
                      key={project.title}
                      project={project}
                      onInspectBlueprint={handleOpenBlueprint}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Project archive disclosure */}
              {selectedCategory === 'All' && !selectedSkill && standardProjects.length > 3 && (
                <div className="pt-2 flex justify-start">
                  <button
                    type="button"
                    onClick={() => setShowArchive(!showArchive)}
                    className="portfolio-button work-archive-button" aria-expanded={showArchive}
                  >
                    <span>
                      {showArchive
                        ? 'Collapse Project Archive'
                        : `Show All ${projects.length} Engineering Builds (${standardProjects.length - 3} more)`}
                    </span>
                    <span className="w-6 h-6 rounded-full bg-muted border border-border/80 flex items-center justify-center transition-transform duration-200 group-hover/btn:scale-105 shrink-0">
                      <ArrowUpRight className={cn("w-3 h-3 text-muted-foreground group-hover/btn:text-foreground transition-transform duration-200", showArchive ? "rotate-[-90deg]" : "rotate-90")} />
                    </span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <ProjectMatrixView
              projects={filteredProjects}
              onInspectBlueprint={handleOpenBlueprint}
            />
          )
        ) : (
          <div className="rounded-2xl border border-border bg-card p-12 text-center space-y-3">
            <p className="text-sm font-semibold text-foreground">No projects match this active filter.</p>
            <p className="text-xs text-muted-foreground">Clear the skill filter or select another domain category.</p>
            <Button variant="outline" size="sm" onClick={() => { setSelectedCategory('All'); setSelectedSkill(null); }}>
              Reset Filters
            </Button>
          </div>
        )}

        {/* Architectural Blueprint Slide-Over Drawer */}
        <ProjectBlueprintDrawer
          project={activeBlueprintProject}
          isOpen={!!activeBlueprintProject}
          onClose={() => setActiveBlueprintProject(null)}
        />

      </div>
    </SectionWrapper>
  );
};
