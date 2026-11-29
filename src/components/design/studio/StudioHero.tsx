import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { StudioFloatingArtifact } from './StudioFloatingArtifact';

const pillars = [
  { title: 'Product Design', description: 'Complex Systems' },
  { title: 'Interaction Architecture', description: 'Tactile Motion' },
  { title: 'Visual Composition', description: 'Editorial Brutalism' },
];

export const StudioHero = () => (
  <section id="studio-hero" className="studio-editorial-hero px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
    <div className="studio-editorial-meta">
      <span>Shanmukh Design</span>
      <span>Product &amp; Interaction</span>
      <span>Live Experiences</span>
    </div>

    <div className="studio-editorial-spread">
      <div className="studio-editorial-copy">
        <h1>I design digital <span>experiences.</span></h1>
        <p>
          I design <strong>things that move</strong>, interfaces that explain, and products that feel obvious.
        </p>
        <div className="studio-editorial-actions">
          <a href="#studio-work">Explore Selected Work <ArrowDownRight size={17} aria-hidden="true" /></a>
          <a href="#studio-lab">Lab // 001 <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="studio-editorial-demo">
        <StudioFloatingArtifact />
      </div>
    </div>

    <div className="studio-editorial-pillars">
      {pillars.map(({ title, description }) => (
        <div key={title}>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      ))}
    </div>
    <div className="studio-editorial-signoff">
      <span>Digital Design Studio</span>
      <span>Established 2026</span>
    </div>
  </section>
);
