import * as Dialog from '@radix-ui/react-dialog';
import * as Tabs from '@radix-ui/react-tabs';
import { ArrowUpRight, X } from 'lucide-react';
import type { StudioCase } from './studioCases';

export function StudioCaseStudyDrawer({ project }: { project: StudioCase }) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="ds-dialog-overlay" />
      <Dialog.Content className="ds-surface ds-dialog">
        <div className="ds-dialog-bar">
          <p className="ds-label">Case study · {project.area}</p>
          <Dialog.Close className="ds-icon-button" aria-label="Close case study">
            <X size={22} aria-hidden="true" />
          </Dialog.Close>
        </div>
        <div className="ds-dialog-body">
          <header className="ds-case-intro">
            <Dialog.Title>{project.title}</Dialog.Title>
            <Dialog.Description>{project.headline}</Dialog.Description>
            <p className="ds-case-role"><strong>My contribution</strong> {project.role}</p>
          </header>
          <section className="ds-case-section">
            <h3>The problem</h3>
            <p>{project.problem}</p>
          </section>
          <section className="ds-case-section">
            <h3>Design decisions</h3>
            <ol className="ds-case-decisions">
              {project.decisions.map((decision) => (
                <li key={decision.title}>
                  <div>
                    <h4>{decision.title}</h4>
                    <p>{decision.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <section className="ds-case-section">
            <h3>The user flow</h3>
            <ol className="ds-case-flow">
              {project.flow.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </section>
          {project.screens && (
            <section className="ds-case-section">
              <h3>Design artifacts</h3>
              <Tabs.Root defaultValue={project.screens[0].label} orientation="horizontal">
                <Tabs.List className="ds-tab-list" aria-label={`${project.title} screens`}>
                  {project.screens.map((screen) => (
                    <Tabs.Trigger className="ds-tab" key={screen.label} value={screen.label}>{screen.label}</Tabs.Trigger>
                  ))}
                </Tabs.List>
                {project.screens.map((screen) => (
                  <Tabs.Content className="ds-screen-panel" key={screen.label} value={screen.label}>
                    <figure>
                      <div className="ds-screen-crop" data-framing={screen.framing}>
                        <img src={screen.src} width="1920" height="890" alt={screen.alt} loading="lazy" />
                      </div>
                      <figcaption>{screen.note}</figcaption>
                    </figure>
                  </Tabs.Content>
                ))}
              </Tabs.Root>
            </section>
          )}
          <section className="ds-case-section ds-case-question">
            <h3>What I’d test next</h3>
            <p>{project.question}</p>
          </section>
          {project.live && (
            <a className="ds-button ds-button-primary" href={project.live} target="_blank" rel="noreferrer">
              Open live product <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          )}
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  );
}
