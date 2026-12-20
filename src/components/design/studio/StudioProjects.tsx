import * as Dialog from '@radix-ui/react-dialog';
import { ArrowUpRight, Columns3, Database, FileDown, FilePlus2, FileText, History, ListChecks, LocateFixed, MapPinned } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { atsShowcase, studioProjectAnchor } from '@/lib/projectShowcase';
import { StudioCaseStudyDrawer } from './StudioCaseStudyDrawer';
import { studioCases } from './studioCases';

const workflowIcons: Record<string, readonly [LucideIcon, LucideIcon, LucideIcon]> = {
  'get-report': [Database, ListChecks, FileDown],
  'problems-ap': [MapPinned, FilePlus2, LocateFixed],
  [atsShowcase.id]: [FileText, Columns3, History],
};

export function StudioProjects() {
  const { hash, state } = useLocation();
  const { caseId } = useParams();
  const navigate = useNavigate();

  return (
    <section id="studio-work" className="ds-section ds-wrap" aria-labelledby="ds-work-heading">
      <div className="ds-section-heading">
        <h2 id="ds-work-heading">Selected work<span>.</span></h2>
        <p>Product design case studies across creative tools, hiring, privacy, AI, data, and civic reporting.</p>
      </div>
      <div className="ds-work-grid">
        {studioCases.map((project) => {
          const anchor = studioProjectAnchor(project.id);
          const icons = workflowIcons[project.id] ?? [ListChecks, ListChecks, ListChecks];

          return (
            <article key={project.id} id={anchor} className="ds-project" data-project={project.id}>
              <Dialog.Root
                open={caseId === project.id || hash === `#${anchor}`}
                onOpenChange={(open) => {
                  if (open) {
                    navigate(`/design/${project.id}`, { state: { studioCaseOpenedHere: true } });
                  } else if (state?.studioCaseOpenedHere) {
                    navigate(-1);
                  } else {
                    navigate('/design#studio-work', { replace: true });
                    document.getElementById(anchor)?.scrollIntoView({ block: 'center', behavior: 'instant' });
                  }
                }}
              >
                <div className="ds-project-visual">
                  {project.cover ? (
                    <img src={project.cover.src} alt={project.cover.alt} width="1440" height="900" loading="lazy" />
                  ) : (
                    <figure className="ds-workflow-art">
                      <ol>
                        {project.flow.map((step, index) => {
                          const Icon = icons[index];
                          return (
                            <li key={step}>
                              <span className="ds-workflow-icon"><Icon size={25} aria-hidden="true" /></span>
                              <span>{step}</span>
                            </li>
                          );
                        })}
                      </ol>
                      <figcaption>Workflow diagram</figcaption>
                    </figure>
                  )}
                </div>
                <div className="ds-project-text">
                  <p className="ds-label">{project.area}</p>
                  <h3>{project.title}</h3>
                  <p>{project.headline}</p>
                  <Dialog.Trigger className="ds-case-trigger ds-text-link" aria-label={`Read case study: ${project.title}`}>
                    Read case study <ArrowUpRight size={17} aria-hidden="true" />
                  </Dialog.Trigger>
                </div>
                <StudioCaseStudyDrawer project={project} />
              </Dialog.Root>
            </article>
          );
        })}
      </div>
    </section>
  );
}
