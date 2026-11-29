const toggleExample = [
  "import { useState } from 'react';",
  "import { ToggleSwitch } from './StudioKit';",
  '',
  'export default function Example() {',
  '  const [enabled, setEnabled] = useState(true);',
  '  return (',
  '    <div className="studio-kit">',
  '      <ToggleSwitch',
  '        label="Email alerts"',
  '        description="Get an email when the report is ready."',
  '        checked={enabled}',
  '        onCheckedChange={setEnabled}',
  '      />',
  '    </div>',
  '  );',
  '}',
].join('\n');

const segmentExample = [
  "import { useState } from 'react';",
  "import { SegmentedControl } from './StudioKit';",
  '',
  'const options = [',
  "  { value: 'overview', label: 'Overview' },",
  "  { value: 'activity', label: 'Activity' },",
  '] as const;',
  "type View = typeof options[number]['value'];",
  '',
  'export default function Example() {',
  "  const [view, setView] = useState<View>('overview');",
  '  return (',
  '    <div className="studio-kit">',
  '      <SegmentedControl<View> label="View" options={options} value={view} onValueChange={setView} />',
  '    </div>',
  '  );',
  '}',
].join('\n');

function example(imports: string, markup: string) {
  return [
    `import { ${imports} } from './StudioKit';`,
    '',
    'export default function Example() {',
    '  return (',
    '    <div className="studio-kit">',
    ...markup.split('\n').map((line) => `      ${line}`),
    '    </div>',
    '  );',
    '}',
  ].join('\n');
}

export const reportSteps = ['Choose a dataset', 'Review checks', 'Export a report'];
export const reportViews = [{ value: 'overview', label: 'Overview' }, { value: 'activity', label: 'Activity' }] as const;

export const kitEntries = [
  {
    id: 'action-button', name: 'Action button', category: 'Controls',
    description: 'Give primary, secondary, and quiet actions a predictable hierarchy.',
    guidance: 'Use a verb that names the action. Set busy while an async submission is running and update the label to describe the wait.',
    usage: example('ActionButton', '<ActionButton onClick={() => window.print()}>Print report</ActionButton>'),
  },
  {
    id: 'segmented-control', name: 'Segmented control', category: 'Controls',
    description: 'Switch between a small set of mutually exclusive views or preferences.',
    guidance: 'Use short labels and keep the options related. The native radio group supports arrow keys and announces the current choice.',
    usage: segmentExample,
  },
  {
    id: 'toggle-switch', name: 'Toggle switch', category: 'Controls',
    description: 'Toggle an immediately applied setting with a visible label.',
    guidance: 'Keep the label stable when the state changes. Use a checkbox when the choice will be saved later as part of a form.',
    usage: toggleExample,
  },
  {
    id: 'disclosure', name: 'Disclosure', category: 'Layout',
    description: 'Reveal optional details with a native keyboard-operable disclosure.',
    guidance: 'Put information required to complete the task outside the disclosure. The summary should name what opens.',
    usage: example('Disclosure', '<Disclosure label="How this report was made">\n  The report includes records from the last 30 days.\n</Disclosure>'),
  },
  {
    id: 'status-badge', name: 'Status badge', category: 'Feedback',
    description: 'Communicate status with text and a supporting color.',
    guidance: 'Choose a short status label. For live changes that should be announced, put the badge in a separate live region.',
    usage: example('StatusBadge', '<StatusBadge tone="success">Export ready</StatusBadge>'),
  },
  {
    id: 'empty-state', name: 'Empty state', category: 'Feedback',
    description: 'Explain why an area is empty and give the user a clear next step.',
    guidance: 'Separate a first-use empty state from a filtered result or an error. The action should resolve the specific reason the area is empty.',
    usage: example('EmptyState', '<EmptyState\n  title="No saved reports"\n  description="Reports you save will appear here."\n  action={<a href="/reports">Browse reports</a>}\n/>'),
  },
  {
    id: 'step-list', name: 'Step list', category: 'Navigation',
    description: 'Show the current position and completed steps in a workflow.',
    guidance: 'Pass the zero-based index of the current step. Use steps.length when the entire workflow has completed.',
    usage: example('StepList', '<StepList\n  label="Report workflow"\n  steps={["Choose a dataset", "Review checks", "Export a report"]}\n  current={1}\n/>'),
  },
  {
    id: 'bezel-card', name: 'Double-bezel card', category: 'Layout',
    description: 'Frame a small group of related information with a two-layer surface.',
    guidance: 'Keep related content in the same surface. Put interactive behavior on an explicit action inside the card.',
    usage: example('BezelCard', '<BezelCard title="July report" description="Reviewed and ready to share.">\n  <a href="/reports/july">Open report</a>\n</BezelCard>'),
  },
  {
    id: 'breadcrumbs', name: 'Breadcrumbs', category: 'Navigation',
    description: 'Expose the current location and link to its parent pages.',
    guidance: 'List the hierarchy from broadest to narrowest. The final item marks the current page.',
    usage: example('Breadcrumbs', '<Breadcrumbs items={[\n  { label: "Workspace", href: "/" },\n  { label: "Reports", href: "/reports" },\n  { label: "July report", href: "/reports/july" },\n]} />'),
  },
] as const;

export type KitEntry = typeof kitEntries[number];
