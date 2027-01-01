import React, { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BarChart3,
  Brain,
  CheckCircle2,
  Cloud,
  Columns3,
  Eye,
  FileText,
  FolderSearch,
  Github,
  Globe,
  History,
  Layers3,
  Monitor,
  Network,
  PieChart,
  X,
  LayoutGrid,
  ListFilter,
  type LucideIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { cn } from '@/lib/utils';
import { atsShowcase, contextlyShowcase, filmShowcase, getReportShowcase, heartOutShowcase, projectCardAnchor, windOceanStoreUrl } from '@/lib/projectShowcase';
import { useSkillFilter } from '@/context/SkillFilterContext';
import { ProjectBlueprintDrawer, type BlueprintProject } from '@/components/ui/ProjectBlueprintDrawer';
import {
  CandleLightMockup,
  EleVisualizeMockup,
  PromptBuddyMockup,
  ComputerVisionMockup,
  AnalyticsChartMockup,
  HealthBotMockup,
} from '@/components/ui/ProjectVisualMockups';
import { ProjectMatrixView, type MatrixProject } from '@/components/ui/ProjectMatrixView';

type ProjectCategory = MatrixProject['category'];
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
  github?: string;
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
  'Desktop App': { icon: Monitor, label: 'Desktop App' },
  'Computer Vision': { icon: Eye, label: 'Computer Vision' },
  'Data Analysis': { icon: BarChart3, label: 'Data Analysis' },
  Other: { icon: Layers3, label: 'Other' },
};

const projects: Project[] = [
  {
    title: contextlyShowcase.title,
    description: 'A local Python CLI that gathers source, tests, and team conventions into review prompts for AI coding assistants.',
    impact: 'Traces dependencies and uses Git diffs to select relevant code. Each focused prompt comes with a manifest of what was included.',
    soloBuild: 'Solo open-source build',
    metrics: ['Git-aware context packing', 'Source and test selection', 'PyPI package'],
    tech: ['Python', 'Typer', 'Tree-sitter', 'Pytest', 'Git'],
    category: 'AI/ML',
    focus: 'Developer Tools',
    github: contextlyShowcase.github,
    demo: contextlyShowcase.package,
    demoLabel: 'PyPI Package',
    caseStudy: contextlyShowcase.caseStudy,
    featured: true,
    tone: 'amber',
  },
  {
    title: filmShowcase.title,
    description: 'An offline-first screenwriting app for drafting, revising, and preparing a script for production.',
    impact: 'Keeps scene notes, draft history, shot lists, and call sheets in one local project. The Windows app autosaves and can recover the previous valid workspace.',
    soloBuild: 'Published on the Microsoft Store',
    metrics: ['Offline workspace', 'Fountain import and export', 'Scene-linked planning'],
    tech: ['React', 'TypeScript', 'ProseMirror', 'Rust', 'Tauri', 'Vitest'],
    category: 'Desktop App',
    focus: 'Screenwriting & production',
    github: filmShowcase.github,
    demo: filmShowcase.microsoftStore,
    demoLabel: 'Get on Microsoft Store',
    caseStudy: filmShowcase.caseStudy,
    tone: 'amber',
  },
  {
    title: 'WindOcean Clean',
    description: 'A Windows app that maps disk usage in an interactive treemap. Scan a drive or folder to see which files and apps take up the most space.',
    impact: 'Compare scans to see which folders grew and trace each app’s storage estimate back to its files. Scan history stays on your PC in SQLite.',
    soloBuild: 'Second release on the Microsoft Store',
    metrics: ['Local scan history', 'Application attribution', 'Scan comparison'],
    tech: ['C#', '.NET', 'WPF', 'Win32', 'SQLite', 'SwiftUI'],
    category: 'Desktop App',
    focus: 'Storage analysis',
    github: 'https://github.com/vutikurishanmukha9/WindOcean',
    demo: windOceanStoreUrl,
    demoLabel: 'Get on Microsoft Store',
    tone: 'emerald',
  },
  {
    title: atsShowcase.title,
    description: 'An applicant tracking system with a public careers portal and a shared workspace for hiring teams.',
    impact: 'Pairs a keyboard-operable Kanban board with a sortable candidate table. Stage changes record who made them, when, and why.',
    soloBuild: 'Full-stack web application',
    metrics: ['7 hiring stages', 'Board and table views', 'Stage audit history'],
    tech: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy'],
    category: 'Web App',
    focus: 'Hiring operations',
    github: atsShowcase.github,
    caseStudy: `/design/${atsShowcase.id}`,
    tone: 'slate',
  },
  {
    title: getReportShowcase.title,
    description: 'A workspace for profiling tabular data, reviewing cleaning rules, and exporting an audit report.',
    impact: 'Pairs Polars data profiling with DuckDB SQL and interactive charts. Users can inspect proposed fixes before applying them.',
    soloBuild: 'Solo full-stack build',
    metrics: ['PDF audit reports', 'DuckDB SQL', 'Polars profiling'],
    tech: ['FastAPI', 'React', 'Polars', 'DuckDB', 'Apache ECharts'],
    category: 'Web App',
    focus: 'Data Platform',
    github: getReportShowcase.github,
    caseStudy: getReportShowcase.caseStudy,
    featured: true,
    tone: 'emerald',
  },
  {
    title: heartOutShowcase.title,
    description: 'A storytelling platform for writing anonymously, sharing personal experiences, and reacting to stories.',
    impact: 'Separates writing, reading, and moderation flows. The React frontend uses a FastAPI backend with PostgreSQL, and the repository publishes CI results.',
    soloBuild: 'Solo full-stack build',
    metrics: ['Anonymous writing', 'Moderation tools', 'Public CI'],
    tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Pytest'],
    category: 'Web App',
    focus: 'Social Web App',
    github: heartOutShowcase.github,
    demo: heartOutShowcase.demo,
    caseStudy: heartOutShowcase.caseStudy,
    featured: true,
    tone: 'amber',
  },
  {
    title: 'Candle-Light',
    description: 'A Streamlit project for exploring stock price history, candlestick patterns, and technical indicators.',
    impact: 'Combines financial time-series data with indicator charts and historical pattern analysis.',
    soloBuild: 'Solo analytics build',
    metrics: ['Candlestick patterns', 'Historical backtesting', 'Indicator visualization'],
    tech: ['Python', 'Streamlit', 'TA-Lib', 'yfinance', 'Plotly', 'Pandas'],
    category: 'AI/ML',
    focus: 'FinTech Analytics',
    github: 'https://github.com/vutikurishanmukha9/Candle-Light',
    tone: 'emerald',
  },
  {
    title: 'Ele-Visualize',
    description: 'Interactive 3D chemical element orbital visualizer and hand gesture-controlled molecular structure modeler.',
    impact: 'Leverages MediaPipe spatial vision to enable real-time 3D orbital manipulation without tactile hardware.',
    soloBuild: 'Solo research prototype',
    metrics: ['3D orbital visualization', 'Gesture controls', 'Periodic table'],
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
    metrics: ['Local access', 'JSON/YAML exports', 'Prompt templates'],
    tech: ['TypeScript', 'React', 'TailwindCSS', 'Local Storage API', 'Vite'],
    category: 'Web App',
    focus: 'AI Developer Tool',
    github: 'https://github.com/vutikurishanmukha9/promptbuddy',
    demo: 'https://promptbuddy.vercel.app',
    tone: 'amber',
  },
  {
    title: 'Jarvis',
    description: 'A personal AI assistant for document research, multi-step tasks, and spreadsheet and report generation.',
    impact: 'Supports a CLI and local Streamlit dashboard for working with documents, running research, and preparing cited Word briefs.',
    soloBuild: 'Solo AI build',
    metrics: ['Cited document briefs', 'Saved tasks', 'CLI and Streamlit'],
    tech: ['Python', 'LangChain', 'Streamlit', 'Pytest'],
    category: 'AI/ML',
    focus: 'Document research',
    github: 'https://github.com/vutikurishanmukha9/Jarvis',
    tone: 'emerald',
  },
  {
    title: 'AI Health ChatBot',
    description: 'An archived conversational interface prototype for collecting health-related questions.',
    impact: 'Explored structured responses and how to communicate the limits of an AI-generated answer.',
    soloBuild: 'Archived prototype',
    metrics: ['Conversational UI', 'Structured responses', 'Response design'],
    tech: ['Python', 'FastAPI', 'React', 'HuggingFace', 'Tailwind CSS'],
    category: 'AI/ML',
    focus: 'Healthcare AI',
    tone: 'slate',
  },
  {
    title: 'Touchless Keyboard',
    description: 'Accessibility-first virtual keyboard interface driven entirely by computer vision fingertip tracking and eye blinks.',
    impact: 'Enables individuals with severe motor disabilities to type and communicate using any basic laptop webcam.',
    soloBuild: 'Solo accessibility build',
    metrics: ['Webcam-based input', 'Hand tracking', 'On-screen keyboard'],
    tech: ['Python', 'OpenCV', 'MediaPipe', 'NumPy', 'Tkinter'],
    category: 'Computer Vision',
    focus: 'Assistive Tech',
    github: 'https://github.com/vutikurishanmukha9/touchless-keyboard',
    tone: 'emerald',
  },
  {
    title: 'Automated Attendance System',
    description: 'A Flask-based attendance automation project built for T-Hub coursework.',
    impact: 'Organizes attendance workflows into a Python backend and a server-rendered web interface.',
    soloBuild: 'Solo vision build',
    metrics: ['Attendance workflow', 'Python backend', 'Web interface'],
    tech: ['Python', 'Flask', 'HTML', 'CSS'],
    category: 'Computer Vision',
    focus: 'Biometric Vision',
    github: 'https://github.com/vutikurishanmukha9/Thub_Project',
    tone: 'amber',
  },
  {
    title: 'Employee Data Analysis',
    description: 'An exploratory notebook on employee turnover, tenure, and performance.',
    impact: 'Compares observed exits across tenure bands, roles, and departments to identify groups worth investigating further.',
    soloBuild: 'Exploratory data analysis',
    metrics: ['3,000 employee records', 'Tenure cohorts', 'Department comparisons'],
    tech: ['Python', 'Pandas', 'NumPy', 'Seaborn', 'Matplotlib'],
    category: 'Data Analysis',
    focus: 'Workforce Analytics',
    github: 'https://github.com/vutikurishanmukha9/Employee_Data_Analysis',
    caseStudy: '/case-study/sales-report',
    tone: 'slate',
  },
];

const categories: Array<ProjectCategory | 'All'> = ['All', 'AI/ML', 'Cloud', 'Web App', 'Desktop App', 'Computer Vision', 'Data Analysis'];
const visibleStandardProjects = 6;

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

function ProjectWorkflow({ steps }: { steps: readonly { label: string; icon: LucideIcon }[] }) {
  return (
    <figure className="work-flow">
      <ol role="list">
        {steps.map(({ label, icon: Icon }) => (
          <li key={label}><Icon size={22} aria-hidden="true" /><span>{label}</span></li>
        ))}
      </ol>
      <figcaption>Workflow diagram</figcaption>
    </figure>
  );
}

const renderProjectMockup = (title: string) => {
  switch (title) {
    case filmShowcase.title:
      return <img className="work-project-image" {...filmShowcase.cover} width="1440" height="900" loading="lazy" />;
    case 'WindOcean Clean':
      return <ProjectWorkflow steps={[
        { label: 'Scan a drive', icon: FolderSearch },
        { label: 'Group files by app', icon: PieChart },
        { label: 'Compare scans', icon: History },
      ]} />;
    case atsShowcase.title:
      return <ProjectWorkflow steps={[
        { label: atsShowcase.flow[0], icon: FileText },
        { label: atsShowcase.flow[1], icon: Columns3 },
        { label: atsShowcase.flow[2], icon: History },
      ]} />;
    case contextlyShowcase.title:
      return <ProjectWorkflow steps={[
        { label: 'Choose a change', icon: FileText },
        { label: 'Trace dependencies', icon: Network },
        { label: 'Pack review context', icon: Layers3 },
      ]} />;
    case getReportShowcase.title:
      return <ProjectWorkflow steps={[
        { label: 'Profile the dataset', icon: FolderSearch },
        { label: 'Review cleaning rules', icon: Columns3 },
        { label: 'Export audit reports', icon: FileText },
      ]} />;
    case 'Candle-Light':
      return <CandleLightMockup />;
    case heartOutShowcase.title:
      return <ProjectWorkflow steps={[
        { label: 'Write a story', icon: FileText },
        { label: 'Choose how to share', icon: Eye },
        { label: 'Read and react', icon: Globe },
      ]} />;
    case 'Ele-Visualize':
      return <EleVisualizeMockup />;
    case 'PromptBuddy':
      return <PromptBuddyMockup />;
    case 'Jarvis':
      return <ProjectWorkflow steps={[
        { label: 'Collect documents', icon: FolderSearch },
        { label: 'Research with citations', icon: Brain },
        { label: 'Prepare a brief', icon: FileText },
      ]} />;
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
    <motion.article id={projectCardAnchor(project.title)} variants={projectCardVariants} className={cn('work-card', featured && 'work-card-featured')}>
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
          {blueprintDataMap[project.title] && (
            <button className="portfolio-text-link" type="button" onClick={() => onInspectBlueprint(project)}>
              Blueprint <Network size={15} aria-hidden="true" />
            </button>
          )}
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
          {project.github && (
            <a className="portfolio-text-link" href={project.github} target="_blank" rel="noopener noreferrer">
              Code <Github size={15} aria-hidden="true" />
            </a>
          )}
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

const blueprintDataMap: Record<string, Pick<BlueprintProject, 'architecture' | 'designDecisions'>> = {
  [filmShowcase.title]: {
    architecture: {
      client: 'React + ProseMirror',
      gateway: 'Tauri desktop host',
      backend: 'Rust workspace commands',
      dataStore: 'Local JSON + backup',
    },
    designDecisions: [
      'Keep drafts and production records on the device so the workspace works offline without an account.',
      'Keep a previous valid workspace copy to recover from a failed load.',
      'Support Fountain for screenplay interchange and preserve draft history and production records in project copies.',
    ],
  },
  'WindOcean Clean': {
    architecture: {
      client: 'WPF desktop UI',
      gateway: 'Local scan scope',
      backend: 'Win32 scanner + attribution',
      dataStore: 'SQLite scan history',
    },
    designDecisions: [
      'Track allocated space on disk and include coverage details for skipped paths.',
      'Group files by application and expose evidence paths behind the attribution.',
      'Compare repeated scans of the same scope to surface changes by application, folder, or project.',
    ],
  },
  [atsShowcase.title]: {
    architecture: {
      client: 'React + TypeScript',
      gateway: 'FastAPI REST API',
      backend: 'Hiring workflow services',
      dataStore: 'PostgreSQL + SQLAlchemy',
    },
    designDecisions: [
      'Offer a pipeline board for stage movement and a sortable table for reviewing many candidates.',
      'Apply stage transition rules in the API so both views follow the same workflow.',
      'Record the actor, previous stage, destination, timestamp, and rationale for stage changes.',
    ],
  },
  [contextlyShowcase.title]: {
    architecture: {
      client: 'Typer CLI + Rich TUI',
      gateway: 'Repository config and Git diff',
      backend: 'Local analysis and context packing',
      dataStore: 'Local cache, packs and manifests',
    },
    designDecisions: [
      'Trace dependencies and related tests from a change before generating a review prompt.',
      'Reuse cached analysis across runs and keep the resulting packs on the local device.',
      'Write a manifest so reviewers can see what the pack selected and excluded.',
    ],
  },
  [getReportShowcase.title]: {
    architecture: {
      client: 'React + Vite SPA',
      gateway: 'FastAPI dataset API',
      backend: 'Polars + DuckDB',
      dataStore: 'Workspace datasets and audit artifacts',
    },
    designDecisions: [
      'Use Polars to profile columns and propose cleaning rules in the Issue Ledger.',
      'Give users a SQL workspace through DuckDB and a chart workspace through Apache ECharts.',
      'Export the reviewed dataset, PDF audit report, and validation contracts from the same workflow.',
    ],
  },
  [heartOutShowcase.title]: {
    architecture: {
      client: 'React SPA',
      gateway: 'FastAPI REST API',
      backend: 'Story, account and moderation services',
      dataStore: 'PostgreSQL + SQLAlchemy',
    },
    designDecisions: [
      'Separate the controls for writing and sharing stories from reading and discovery.',
      'Keep account and moderation actions in the backend, alongside the story and interaction models.',
      'Use automated frontend and backend checks in the repository’s CI workflow.',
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
    const projectData = blueprintDataMap[p.title];
    if (!projectData) return;

    setActiveBlueprintProject({
      title: p.title,
      tagline: p.description,
      category: p.category,
      architecture: projectData.architecture,
      designDecisions: projectData.designDecisions,
      techStack: p.tech,
      githubUrl: p.github,
      demoUrl: p.demo,
      demoLabel: p.demoLabel,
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

            <span>SELECTED WORK</span>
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
            Desktop apps, developer tools, and data products. Explore the source, releases, and design decisions behind them.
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
              title="Project card view"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="text-sm">Cards</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('matrix')} aria-pressed={viewMode === 'matrix'}
              className={cn(
                'min-h-10 px-3 py-1.5 rounded text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer',
                viewMode === 'matrix' ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground'
              )}
              title="Project table view"
            >
              <ListFilter className="w-3.5 h-3.5" />
              <span className="text-sm">Table</span>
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
                    ? standardProjects.slice(0, visibleStandardProjects)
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
              {selectedCategory === 'All' && !selectedSkill && standardProjects.length > visibleStandardProjects && (
                <div className="pt-2 flex justify-start">
                  <button
                    type="button"
                    onClick={() => setShowArchive(!showArchive)}
                    className="portfolio-button work-archive-button" aria-expanded={showArchive}
                  >
                    <span>
                      {showArchive
                        ? 'Show fewer projects'
                        : `Show ${standardProjects.length - visibleStandardProjects} more projects`}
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
              hasBlueprint={(title) => Boolean(blueprintDataMap[title])}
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
