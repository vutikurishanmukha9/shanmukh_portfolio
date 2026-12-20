import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react';
import { StudioArchive } from '@/components/design/studio/StudioArchive';
import { StudioInterfaceLab } from '@/components/design/studio/StudioInterfaceLab';
import { StudioProjects } from '@/components/design/studio/StudioProjects';
import { studioCases } from '@/components/design/studio/studioCases';
import { ThemeToggle } from '@/components/ThemeToggle';
import NotFound from './NotFound';
import './product-designer.css';

const designPractice = [
  { title: 'Name the decision', detail: 'Identify what the person needs to do, what they already know, and what could make them hesitate.' },
  { title: 'Make the choices visible', detail: 'Sketch competing flows and move detail closer to the moment someone needs it.' },
  { title: 'Prototype the awkward states', detail: 'Work through empty screens, errors, slow responses, and the path back from a mistake.' },
];

function ProductDesigner() {
  const { caseId } = useParams();

  useEffect(() => {
    const anchor = document.getElementById(window.location.hash.slice(1));
    if (anchor && !anchor.classList.contains('ds-archive-panel')) {
      anchor.scrollIntoView({ behavior: 'instant' });
    } else if (!anchor) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

  }, []);

  if (caseId && !studioCases.some(({ id }) => id === caseId)) return <NotFound />;

  return (
    <div className="design-studio ds-surface">
      <a href="#ds-main" className="ds-skip">Skip to content</a>
      <header className="ds-header">
        <nav className="ds-wrap ds-nav" aria-label="Design Studio">
          <a href="#studio-hero" className="ds-wordmark">
            <span className="ds-mark" aria-hidden="true" />
            <span>Design Studio</span>
          </a>
          <div className="ds-nav-links">
            <a href="#studio-work">Work</a>
            <a href="#studio-lab">Lab</a>
            <a href="#studio-archive">Archive</a>
            <a href="#studio-about">About</a>
          </div>
          <div className="ds-nav-actions">
            <ThemeToggle />
            <Link to="/#home" className="ds-portfolio-link">
              <span className="ds-portfolio-full">Developer portfolio</span><span className="ds-portfolio-compact">Portfolio</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </nav>
      </header>

      <main id="ds-main" tabIndex={-1}>
        <section id="studio-hero" className="ds-wrap ds-hero" aria-labelledby="ds-hero-heading">
          <div className="ds-hero-copy">
            <p className="ds-label">Shanmukh Vutikuri · Product design</p>
            <h1 id="ds-hero-heading">Designing for<br /><em>the next move.</em></h1>
            <p className="ds-hero-summary">I design tools that help people make sense of complex information and decide what to do next.</p>
            <a className="ds-button ds-button-primary" href="#studio-work">
              Explore selected work <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="ds-hero-visual">
            <img src="/ui/studio/interface-assembly.webp" width="1200" height="900" alt="" fetchPriority="high" />
          </div>
        </section>

        <StudioProjects />
        <StudioInterfaceLab />
        <StudioArchive />

        <section id="studio-about" className="ds-section ds-wrap" aria-labelledby="ds-about-heading">
          <div className="ds-section-heading">
            <h2 id="ds-about-heading">How I work<span>.</span></h2>
          </div>
          <div className="ds-about-grid">
            <div className="ds-about-bio">
              <img src="/ui/studio/shanmukh.webp" loading="lazy" width="384" height="384" alt="Shanmukh Vutikuri" />
              <div>
                <h3>Shanmukh Vutikuri</h3>
                <p>My engineering background shapes how I design. I use working prototypes to see how an interface behaves with real data, on small screens, and when something goes wrong.</p>
              </div>
            </div>
            <ol className="ds-process">
              {designPractice.map((step) => (
                <li key={step.title}>
                  <div><h3>{step.title}</h3><p>{step.detail}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer className="ds-wrap ds-footer">
        <div>
          <h2>Let’s talk product<span>.</span></h2>
          <a href="mailto:vutikurishanmukh17@gmail.com" className="ds-text-link">Email me <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <div className="ds-footer-links">
          <a href="https://linkedin.com/in/shanmukha-vutikuri" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a href="https://github.com/vutikurishanmukha9" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a href="#studio-hero" aria-label="Back to top" className="ds-icon-button"><ArrowUp size={19} aria-hidden="true" /></a>
        </div>
      </footer>
    </div>
  );
}

export default ProductDesigner;
