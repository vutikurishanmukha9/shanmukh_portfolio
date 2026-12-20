import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Link } from 'react-router-dom';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { cn } from '@/lib/utils';
import {
  Github,
  ArrowUpRight,
  Split,
} from 'lucide-react';

import { DataDiffSlider } from '@/components/ui/DataDiffSlider';

type CaseStudy = {
  id: string;
  title: string;
  subtitle: string;
  focus: string;
  datasetWindow?: string;
  github: string;
  tech: string[];
  metrics: { label: string; value: string }[];
  tabs: {
    bottleneck: string;
    decision: string;
    outcome: string;
  };
  previewType: 'unicorn' | 'adidas' | 'sales';
};

const caseStudies: CaseStudy[] = [
  {
    id: 'unicorn',
    title: 'Global Unicorn Startup Performance Analysis',
    subtitle: 'Power BI deep-dive mapping 1,074 unicorn companies across 6 continents and 16 industries, representing $3,711B in total valuation and $591.8B total funding raised. Uncovered the 2021 explosion (48.4% of all unicorns created in a single year), geographic capital-efficiency gaps, and sector concentration risk in Fintech.',
    focus: 'Business Intelligence / EDA',
    datasetWindow: '2007–2022 dataset',
    github: 'https://github.com/vutikurishanmukha9/Global-Unicorn-Startup',
    tech: ['Power BI', 'Power Query', 'DAX', 'Star Schema', 'ETL', 'Data Modeling'],
    metrics: [
      { label: 'Companies', value: '1,074' },
      { label: 'Total Valuation', value: '$3,711B' },
      { label: '2021 Surge', value: '48.4% (520)' },
      { label: 'Time to $1B', value: '7.0 Years' },
      { label: 'Total Funding', value: '$591.8B' },
      { label: 'Top Sector', value: 'Fintech (224)' },
    ],
    tabs: {
      bottleneck: 'The global startup ecosystem crossed 1,000 unicorns, but the structural distribution of value, funding efficiency, and time-to-unicorn across geographies and industries remained poorly understood. 520 of 1,074 unicorns (48.4%) were created in 2021 alone, representing a 5x increase over 2018-2019 baselines, and raising questions about whether this was structural or cyclical.',
      decision: 'Built a star-schema data model in Power BI with separate Funding and Investors dimension tables. Engineered DAX measures for valuation/funding efficiency ratios, average years-to-unicorn by sector, and investor count aggregations. Used Power Query ETL to clean valuation strings, parse date fields, and compute "Years to Unicorn" calculated columns across 6 continents.',
      outcome: 'North America holds 589 companies (54.8%) and $2,032B in valuation, but Asia\'s startups require 25% more funding ($632M avg vs $504M) for similar outcomes. AI has the highest avg valuation at $4.49B but lower capital efficiency (4.88x) than Fintech (6.15x). Fastest unicorns reached $1B in under 12 months. SHEIN achieved 50x return on capital ($2B raised → $100B valuation).',
    },
    previewType: 'unicorn',
  },
  {
    id: 'adidas',
    title: 'Adidas US Retail Sales Analysis',
    subtitle: 'Exploratory data analysis solving 15 structured business questions with spike anomaly detection, YoY growth tracking, and operating margin breakdowns.',
    focus: 'Exploratory Data Analysis',
    datasetWindow: '2020–2021 dataset',
    github: 'https://github.com/vutikurishanmukha9/Adidas_US_Sales',
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    metrics: [
      { label: 'Total Revenue', value: '$899.9M' },
      { label: 'Operating Profit', value: '$332.1M' },
      { label: 'Online Margin', value: '46.4%' },
      { label: 'In-Store Margin', value: '35.6%' },
      { label: 'Overall Margin', value: '36.9%' },
      { label: 'YoY Growth', value: '+294.2%' },
    ],
    tabs: {
      bottleneck: 'Adidas lacked a unified analytical view of how sales channels, product categories, and regional markets compare on profitability and growth trends across their US retail footprint.',
      decision: 'Structured 15 precise business questions covering revenue splits, margin comparison, anomaly detection on daily sales spikes, and YoY growth. Used Pandas + NumPy for statistical computation and Seaborn for visualization.',
      outcome: 'Online sales deliver 46.4% operating margin vs. 35.6% in-store. Identified daily sales spikes exceeding 2 standard deviations as anomalies. West region outperforms at 30% revenue share.',
    },
    previewType: 'adidas',
  },
  {
    id: 'sales',
    title: 'HR Employee Retention & Workforce Optimization',
    subtitle: 'Rigorous workforce analysis and exploratory data modeling diagnosing systemic early-lifecycle attrition failures, performance rating paradoxes, and leadership stability risks across 3,000 employee records.',
    focus: 'HR Analytics / EDA',
    github: 'https://github.com/vutikurishanmukha9/Employee_Data_Analysis',
    tech: ['Python', 'Pandas', 'NumPy', 'Seaborn', 'Data Modeling'],
    metrics: [
      { label: 'Workforce Size', value: '3,000 FTEs' },
      { label: 'Overall Exit Rate', value: '51.1%' },
      { label: 'Mapped Exits', value: '1,533 Staff' },
      { label: '1st Yr Exits', value: '47.3%' },
      { label: 'High Risk Role', value: 'Eng Manager' },
      { label: 'Exec Churn', value: '79.2%' },
    ],
    tabs: {
      bottleneck: 'HR leadership faced severe employee churn, losing over half of the workforce (51.1%) over the observation window, with no visibility into early-career exits, performance linkages, or role-specific talent drain.',
      decision: 'Ingested 3,000 employee records to construct normalized tenure spans, exited indicators, and age cohorts. Coded dynamic seaborn visualization functions and programmatic cell manipulation layers in Python.',
      outcome: 'Isolated a critical year-one failure point (47.3% of exits). Exposed a major performance paradox where high performers leave at the same rate as PIP employees (52%), and discovered a 79.2% Executive Office turnover.',
    },
    previewType: 'sales',
  },
];

const UnicornPreview = () => (
  <div className="flex flex-col justify-between h-full font-mono text-[10px] text-muted-foreground p-3">
    <div className="flex items-center justify-between border-b border-border/80 pb-2">
      <span className="font-semibold text-foreground">Global Unicorn Distribution</span>
      <span className="text-primary font-semibold">$3,711B Val</span>
    </div>
    <div className="my-3 space-y-1.5">
      {[
        { region: 'N. America', count: 589, pct: 54.8, color: 'bg-foreground' },
        { region: 'Asia', count: 310, pct: 28.9, color: 'bg-primary' },
        { region: 'Europe', count: 143, pct: 13.3, color: 'bg-primary' },
        { region: 'Other', count: 32, pct: 3.0, color: 'bg-muted-foreground/40' },
      ].map((d) => (
        <div key={d.region} className="flex items-center gap-2">
          <span className="w-16 text-[9px] text-right opacity-80 shrink-0">{d.region}</span>
          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
            <div className={cn('h-full rounded-full', d.color)} style={{ width: `${d.pct}%` }} />
          </div>
          <span className="w-16 text-[9px] text-foreground font-semibold tabular-nums">{d.count} ({d.pct}%)</span>
        </div>
      ))}
    </div>
    <div className="border border-border/80 bg-muted/40 rounded-xl px-2.5 py-1.5 my-1">
      <div className="flex justify-between items-center text-[9px]">
        <span className="text-primary font-semibold">2021 Capital Surge</span>
        <span className="text-foreground font-bold">520 / 1,074 (48.4%)</span>
      </div>
      <div className="h-1.5 bg-muted rounded-full overflow-hidden mt-1">
        <div className="h-full rounded-full bg-primary" style={{ width: '48.4%' }} />
      </div>
    </div>
    <div className="border-t border-border/80 pt-2 flex justify-between items-center text-[9px]">
      <span>Funding: <strong className="text-foreground">$591.8B</strong></span>
      <span>Star Schema · DAX</span>
    </div>
  </div>
);

const AdidasPreview = () => (
  <div className="flex flex-col justify-between h-full font-mono text-[10px] text-muted-foreground p-3">
    <div className="flex items-center justify-between border-b border-border/80 pb-2">
      <span className="font-semibold text-foreground">Channel Margin Performance</span>
      <span className="text-primary font-semibold">15 Questions</span>
    </div>
    <div className="my-3 space-y-2.5">
      {[
        { channel: 'Online Store', margin: 46.4, color: 'bg-primary' },
        { channel: 'In-Store Retail', margin: 35.6, color: 'bg-primary' },
        { channel: 'Outlet Network', margin: 39.5, color: 'bg-muted-foreground/50' },
      ].map((d) => (
        <div key={d.channel} className="space-y-1">
          <div className="flex justify-between text-[9px]">
            <span className="opacity-80">{d.channel}</span>
            <span className="text-foreground font-semibold">{d.margin}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div className={cn('h-full rounded-full', d.color)} style={{ width: `${d.margin * 2}%` }} />
          </div>
        </div>
      ))}
    </div>
    <div className="border-t border-border/80 pt-2 flex justify-between items-center text-[9px]">
      <span>Anomaly Detection: <strong className="text-primary">2σ Spikes</strong></span>
      <span>Pandas · Seaborn</span>
    </div>
  </div>
);

const SalesPreview = () => (
  <div className="flex flex-col justify-between h-full font-mono text-[10px] text-muted-foreground p-3">
    <div className="flex items-center justify-between border-b border-border/80 pb-2">
      <span className="font-semibold text-foreground">Attrition by Tenure Year</span>
      <span className="text-primary font-semibold">3,000 FTE</span>
    </div>
    <div className="my-3 flex items-end justify-between h-20 px-2 relative">
      {[
        { t: 'Y1', h: '85%', c: 'bg-primary' },
        { t: 'Y2', h: '65%', c: 'bg-primary/80' },
        { t: 'Y3', h: '45%', c: 'bg-foreground/80' },
        { t: 'Y4', h: '32%', c: 'bg-foreground/60' },
        { t: 'Y5', h: '22%', c: 'bg-primary/80' },
        { t: 'Y6', h: '16%', c: 'bg-primary/60' },
        { t: 'Y7', h: '10%', c: 'bg-primary/40' },
        { t: 'Y8', h: '6%', c: 'bg-primary/20' },
      ].map((bar) => (
        <div key={bar.t} className="flex flex-col items-center justify-end h-full gap-1 flex-1">
          <div
            className={cn('w-full max-w-[12px] rounded-t-sm transition-all', bar.c)}
            style={{ height: bar.h }}
          />
          <span className="text-[7px] text-muted-foreground font-semibold">{bar.t}</span>
        </div>
      ))}
    </div>
    <div className="border-t border-border/80 pt-2 flex justify-between items-center text-[9px]">
      <span>Early Exit Rate: <strong className="text-foreground">47.3% (Year 1)</strong></span>
      <span>Python EDA</span>
    </div>
  </div>
);

const previewComponents = {
  unicorn: <UnicornPreview />,
  adidas: <AdidasPreview />,
  sales: <SalesPreview />,
} satisfies Record<CaseStudy['previewType'], React.ReactNode>;

type TabKey = 'bottleneck' | 'decision' | 'outcome';
const tabLabels: { key: TabKey; label: string }[] = [
  { key: 'bottleneck', label: 'Problem' },
  { key: 'decision', label: 'Approach' },
  { key: 'outcome', label: 'Outcome' },
];

const CaseStudyCard = ({ study }: { study: CaseStudy }) => {
  const [viewMode, setViewMode] = useState<'dashboard' | 'diff'>('dashboard');

  return (
    <article className="study-card" aria-labelledby={`case-overview-${study.id}`}>
      <div className="study-lead">
        <div>
          <p className="portfolio-label">{study.focus}{study.datasetWindow && ` · ${study.datasetWindow}`}</p>
          <h3 id={`case-overview-${study.id}`}>{study.title}</h3>
          <p className="study-summary">{study.subtitle}</p>
          <div className="study-actions">
            <Link className="portfolio-button portfolio-button-primary" to={`/case-study/${study.id === 'sales' ? 'sales-report' : study.id}`}>
              View case study <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <a className="portfolio-text-link" href={study.github} target="_blank" rel="noopener noreferrer">
              <Github size={16} aria-hidden="true" /> Inspect Repository
            </a>
          </div>
        </div>

        <dl className="study-metrics" aria-label="Key metrics">
          {study.metrics.map(({ label, value }) => (
            <div key={label}>
              <dt className="study-metric-label">{label}</dt>
              <dd className="study-metric-value">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="study-exploration">
        <div className="study-preview">
          <div className="study-preview-header">
            <h4>Dataset preview</h4>
            <div className="study-preview-controls" role="group" aria-label="Metric preview">
              <button type="button" onClick={() => setViewMode('dashboard')} aria-pressed={viewMode === 'dashboard'}>
                Chart
              </button>
              <button type="button" onClick={() => setViewMode('diff')} aria-pressed={viewMode === 'diff'}>
                <Split size={14} aria-hidden="true" />
                Data Diff
              </button>
            </div>
          </div>
          {viewMode === 'dashboard' ? previewComponents[study.previewType] : <DataDiffSlider caseStudyId={study.previewType} />}
        </div>

        <div className="study-narrative">
          <Tabs defaultValue="outcome">
            <TabsList className="study-tabs" aria-label="Case study narrative">
              {tabLabels.map(({ key, label }) => <TabsTrigger key={key} value={key} className="study-tab">{label}</TabsTrigger>)}
            </TabsList>
            {tabLabels.map(({ key }) => (
              <TabsContent key={key} value={key} className="study-tab-content">
                <p>{study.tabs[key]}</p>
              </TabsContent>
            ))}
          </Tabs>
          <ul className="work-tech" aria-label="Technologies">
            {study.tech.map((tech) => <li key={tech}><span>{tech}</span></li>)}
          </ul>
        </div>
      </div>
    </article>
  );
};

export const CaseStudiesSection = () => (
  <SectionWrapper id="case-studies">
    <div className="container">
      <div className="portfolio-section-intro">
        <p className="portfolio-label portfolio-section-label">DEEP DIVE ANALYSIS</p>
        <h2>Engineering Case Studies</h2>
        <p>Exploratory analysis and reporting on startup funding, retail sales, and employee retention datasets.</p>
      </div>
      <div className="study-list">
        {caseStudies.map((study) => <CaseStudyCard key={study.id} study={study} />)}
      </div>
    </div>
  </SectionWrapper>
);
