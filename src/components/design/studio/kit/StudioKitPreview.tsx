import { useState } from 'react';
import { ActionButton, BezelCard, Breadcrumbs, Disclosure, EmptyState, SegmentedControl, StatusBadge, StepList, ToggleSwitch } from './StudioKit';
import { reportSteps, reportViews } from './kitEntries';
import type { KitEntry } from './kitEntries';

type ReportView = typeof reportViews[number]['value'];

export function StudioKitPreview({ id }: { id: KitEntry['id'] }) {
  const [saved, setSaved] = useState(false);
  const [alerts, setAlerts] = useState(true);
  const [view, setView] = useState<ReportView>('overview');
  const [step, setStep] = useState(0);
  const [hasReport, setHasReport] = useState(false);

  switch (id) {
    case 'action-button':
      return (
        <div className="ds-kit-sample ds-kit-example-columns">
          <div className="ds-kit-inline">
            <ActionButton onClick={() => setSaved(true)}>Save report</ActionButton>
            <ActionButton variant="secondary" onClick={() => setSaved(false)}>Reset</ActionButton>
            <ActionButton variant="quiet" disabled>Archive</ActionButton>
          </div>
          <p className="ds-kit-sample-message" role="status">{saved ? 'Report saved.' : 'Try the primary and secondary actions.'}</p>
        </div>
      );
    case 'toggle-switch':
      return (
        <div className="ds-kit-sample">
          <ToggleSwitch label="Email alerts" description="Get an email when the report is ready." checked={alerts} onCheckedChange={setAlerts} />
        </div>
      );
    case 'segmented-control':
      return (
        <div className="ds-kit-sample ds-kit-example-columns">
          <SegmentedControl<ReportView> label="Report view" options={reportViews} value={view} onValueChange={setView} />
          <p className="ds-kit-sample-message" role="status">{view === 'overview' ? 'Showing the report summary.' : 'Showing the activity log.'}</p>
        </div>
      );
    case 'disclosure':
      return (
        <div className="ds-kit-sample">
          <Disclosure label="How this report was made">The source includes records from the last 30 days. Missing dates were excluded.</Disclosure>
        </div>
      );
    case 'status-badge':
      return (
        <div className="ds-kit-sample ds-kit-inline">
          <StatusBadge>Draft</StatusBadge><StatusBadge tone="success">Ready</StatusBadge>
          <StatusBadge tone="warning">In review</StatusBadge><StatusBadge tone="danger">Action needed</StatusBadge>
        </div>
      );
    case 'empty-state':
      return (
        <div className="ds-kit-sample">
          {hasReport
            ? <BezelCard title="Sample report saved" description="Your reports now have a home."><ActionButton variant="secondary" onClick={() => setHasReport(false)}>Reset sample</ActionButton></BezelCard>
            : <EmptyState title="No saved reports" description="Reports you save will appear here." action={<ActionButton onClick={() => setHasReport(true)}>Create sample report</ActionButton>} />}
        </div>
      );
    case 'step-list':
      return (
        <div className="ds-kit-sample ds-kit-example-columns">
          <StepList label="Report workflow" steps={reportSteps} current={step} />
          <div className="ds-kit-inline">
            <ActionButton variant="secondary" disabled={step === 0} onClick={() => setStep(step - 1)}>Previous</ActionButton>
            <ActionButton disabled={step === reportSteps.length} onClick={() => setStep(step + 1)}>{step === reportSteps.length - 1 ? 'Complete' : 'Next step'}</ActionButton>
          </div>
        </div>
      );
    case 'bezel-card':
      return (
        <div className="ds-kit-sample ds-kit-sample-bare">
          <BezelCard title="July report" description="Reviewed and ready to share."><StatusBadge tone="success">Export ready</StatusBadge></BezelCard>
        </div>
      );
    case 'breadcrumbs':
      return (
        <div className="ds-kit-sample">
          <Breadcrumbs items={[
            { label: 'Design Studio', href: '#studio-hero' },
            { label: 'Studio Archive', href: '#studio-archive' },
            { label: 'Component kit', href: '#design-stash' },
          ]} />
        </div>
      );
  }
}
