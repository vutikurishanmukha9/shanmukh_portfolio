import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';

export function ProjectDetailLayout({ children }: { children: ReactNode }) {
  return (
    <div className="portfolio-detail min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background">
        <div className="container mx-auto flex min-h-16 items-center justify-between gap-4 px-4 lg:px-8">
          <Link to="/#projects" className="portfolio-text-link"><ArrowLeft size={16} aria-hidden="true" /> Back to projects</Link>
          <ThemeToggle />
        </div>
      </header>
      <main className="container mx-auto max-w-4xl px-4 py-12 lg:px-8 lg:py-20">{children}</main>
    </div>
  );
}
