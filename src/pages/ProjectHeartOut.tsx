import { ArrowUpRight } from 'lucide-react';
import { ProjectDetailLayout } from '@/components/ProjectDetailLayout';
import { heartOutShowcase } from '@/lib/projectShowcase';

export default function ProjectHeartOut() {
  return (
    <ProjectDetailLayout>
      <header className="space-y-4 pb-10">
        <p className="portfolio-label">Full-stack product</p>
        <h1 className="portfolio-detail-title">HeartOut</h1>
        <p className="max-w-2xl text-muted-foreground">A platform for writing personal stories, publishing anonymously, discovering what others have shared, and reacting to their work.</p>
        <div className="flex flex-wrap gap-3">
          <a className="portfolio-button portfolio-button-primary" href={heartOutShowcase.demo}>Open HeartOut <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a className="portfolio-button" href={heartOutShowcase.github}>View source <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </header>
      <section className="space-y-4 border-t border-border py-8">
        <h2 className="text-2xl font-semibold">Writing and sharing</h2>
        <p className="text-muted-foreground">The editor gives people a place to draft a story before sharing it. Anonymous publishing gives writers control over whether their identity appears beside their work, while reading and reacting happen in the community feed.</p>
      </section>
      <section className="space-y-4 border-t border-border py-8">
        <h2 className="text-2xl font-semibold">Supporting the community</h2>
        <p className="text-muted-foreground">The React frontend works with a FastAPI backend and PostgreSQL. Story operations, account features, and moderation are implemented on the backend. Public CI runs provide an inspectable record of the project’s checks.</p>
        <a className="portfolio-text-link" href={`${heartOutShowcase.github}/actions`}>View test runs <ArrowUpRight size={16} aria-hidden="true" /></a>
      </section>
    </ProjectDetailLayout>
  );
}
