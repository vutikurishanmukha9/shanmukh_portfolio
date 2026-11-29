import * as Dialog from '@radix-ui/react-dialog';
import { ArrowUpRight, Database, FileDown, FilePlus2, ListChecks, LocateFixed, MapPinned } from 'lucide-react';
import { StudioCaseStudyDrawer } from './StudioCaseStudyDrawer';
import { studioCases } from './studioCases';

const workflowIcons = {
  'get-report': [Database, ListChecks, FileDown],
  'problems-ap': [MapPinned, FilePlus2, LocateFixed],
};

export function StudioProjects() {
  return (
    <section id="studio-work" className="ds-section ds-wrap" aria-labelledby="ds-work-heading">
      <div className="ds-section-heading">
        <h2 id="ds-work-heading">Selected work<span>.</span></h2>
        <p>Four projects, each shaped around a different decision.</p>
      </div>
      <div className="ds-work-grid">
        {studioCases.map((project) => {
          const icons = project.id === 'get-report' ? workflowIcons['get-report'] : workflowIcons['problems-ap'];

          return (
            <article key={project.id} className="ds-project" data-project={project.id}>
              <Dialog.Root>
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
