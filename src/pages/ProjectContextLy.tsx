import { ArrowUpRight } from 'lucide-react';
import { ProjectDetailLayout } from '@/components/ProjectDetailLayout';
import { contextlyShowcase } from '@/lib/projectShowcase';

export default function ProjectContextLy() {
  return (
    <ProjectDetailLayout>
      <header className="space-y-4 pb-10">
        <p className="portfolio-label">Developer tools</p>
        <h1 className="portfolio-detail-title">Context-Ly CLI</h1>
        <p className="max-w-2xl text-muted-foreground">Context-Ly maps a repository and gathers the relevant source, tests, and team conventions into a review prompt. Analysis and prompt generation run locally.</p>
        <div className="flex flex-wrap gap-3">
          <a className="portfolio-button portfolio-button-primary" href={contextlyShowcase.package}>View on PyPI <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a className="portfolio-button" href={contextlyShowcase.github}>Source and documentation <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </header>
      <section className="space-y-4 border-t border-border py-8">
        <h2 className="text-2xl font-semibold">Quick start</h2>
        <p className="text-muted-foreground">The current CLI documents support for Python 3.9–3.12. Run these commands from the repository you want to analyze.</p>
        <pre className="overflow-x-auto rounded-md border border-border bg-card p-4 text-sm" tabIndex={0}><code>{['python -m pip install contextly', ...contextlyShowcase.quickStart].join('\n')}</code></pre>
      </section>
      <section className="space-y-4 border-t border-border py-8">
        <h2 className="text-2xl font-semibold">Review a change</h2>
        <p className="text-muted-foreground">Focused packing uses a Git diff to gather related code and tests. The resulting prompt and selection manifest show what Context-Ly included. The documented focused workflow requires version 1.1.2 or later.</p>
        <pre className="overflow-x-auto rounded-md border border-border bg-card p-4 text-sm" tabIndex={0}><code>{contextlyShowcase.reviewCommand}</code></pre>
      </section>
    </ProjectDetailLayout>
  );
}
