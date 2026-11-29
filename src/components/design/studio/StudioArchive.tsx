import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { StudioComponentKit } from './StudioComponentKit';
import './studio-archive.css';

const ComponentExperiments = lazy(() => import('../DesignSystemStash'));
const InteractionExperiments = lazy(() => import('./StudioLab').then((module) => ({ default: module.StudioLab })));
const DesignCode = lazy(() => import('./StudioDesignXCode').then((module) => ({ default: module.StudioDesignXCode })));
const DesignSystem = lazy(() => import('./StudioDesignSystem').then((module) => ({ default: module.StudioDesignSystem })));
const DesignDesk = lazy(() => import('./StudioDesignDesk').then((module) => ({ default: module.StudioDesignDesk })));

const archiveSections = [
  { id: 'design-stash', label: 'Component kit', title: 'React component kit', description: 'Try the components, copy a working example, and download the MIT-licensed source and styles.', Panel: StudioComponentKit },
  { id: 'studio-catalog', label: 'Component experiments', title: 'Component experiments', description: 'Explore the wider collection of interaction sketches, visual effects, and interface patterns.', Panel: ComponentExperiments },
  { id: 'studio-experiments', label: 'Interaction studies', title: 'Interaction studies', description: 'Explore motion, type, and data presentation through small interactive examples.', Panel: InteractionExperiments },
  { id: 'studio-design-code', label: 'Design to code', title: 'Design to code', description: 'Follow a button from its visual states to the React component and its working behavior.', Panel: DesignCode },
  { id: 'studio-system', label: 'Design system', title: 'Design system', description: 'Inspect the color, typography, and motion decisions behind the studio interface kit.', Panel: DesignSystem },
  { id: 'studio-desk', label: 'Sketch desk', title: 'Sketch desk', description: 'Draw, move reference cards, and test layout ideas on a draft canvas.', Panel: DesignDesk },
] as const;

function sectionFromHash() {
  const anchor = window.location.hash.slice(1);
  return archiveSections.find((section) => section.id === anchor);
}

export function StudioArchive() {
  const [active, setActive] = useState(() => sectionFromHash() ?? archiveSections[0]);
  const [deskVisited, setDeskVisited] = useState(() => active.id === 'studio-desk');
  const navigation = useRef<HTMLElement>(null);

  useEffect(() => {
    function syncSection() {
      const selected = sectionFromHash();
      if (selected) {
        setActive(selected);
        if (selected.id === 'studio-desk') setDeskVisited(true);
      }
    }
    window.addEventListener('hashchange', syncSection);
    return () => window.removeEventListener('hashchange', syncSection);
  }, []);

  useEffect(() => {
    if (window.location.hash === `#${active.id}`) {
      navigation.current?.scrollIntoView({ behavior: 'instant' });
    }
  }, [active.id]);

  return (
    <section className="ds-wrap ds-section ds-archive" id="studio-archive" aria-labelledby="ds-archive-heading">
      <div className="ds-section-heading">
        <h2 id="ds-archive-heading">Studio archive<span>.</span></h2>
        <p>Reusable React components, interface experiments, and the tools behind the designs.</p>
      </div>
      <nav className="ds-archive-nav" aria-label="Studio archive sections" ref={navigation}>
        {archiveSections.map((section) => (
          <a key={section.id} href={`#${section.id}`} aria-current={active.id === section.id ? 'location' : undefined}>{section.label}</a>
        ))}
      </nav>
      {archiveSections.map(({ id, title, description, label, Panel }) => {
        const selected = active.id === id;
        if (!selected && !(id === 'studio-desk' && deskVisited)) return null;
        return (
          <section key={id} className="ds-archive-panel" id={id} aria-labelledby={`${id}-heading`} hidden={!selected}>
            <header className="ds-archive-panel-heading">
              <h3 id={`${id}-heading`}>{title}</h3>
              <p>{description}</p>
            </header>
            <Suspense fallback={<p className="ds-archive-loading" role="status">Loading {label.toLowerCase()}…</p>}>
              <Panel />
            </Suspense>
          </section>
        );
      })}
    </section>
  );
}
