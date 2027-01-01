import { atsShowcase, filmShowcase, getReportShowcase } from '@/lib/projectShowcase';

interface StudioScreen {
  framing?: 'inspector' | 'sanitizer' | 'jam' | 'debate';
  label: string;
  src: string;
  alt: string;
  note: string;
}

export interface StudioCase {
  id: string;
  title: string;
  area: string;
  headline: string;
  role: string;
  problem: string;
  decisions: { title: string; detail: string }[];
  flow: readonly [string, string, string];
  question: string;
  cover?: { src: string; alt: string };
  screens?: StudioScreen[];
  live?: string;
  repository?: string;
  microsoftStore?: string;
}

export const studioCases: StudioCase[] = [
  {
    id: filmShowcase.id,
    title: filmShowcase.title,
    area: 'Creative tools',
    headline: 'Carry a screenplay from the first scene to the shoot.',
    role: 'Product design · Editor workflows · Desktop development',
    problem: 'Independent filmmakers often write in one tool and plan the shoot in another. Every revision can make notes, shot lists, and call sheets harder to keep aligned with the script.',
    decisions: [
      { title: 'Keep the page central', detail: 'Give the screenplay the center of the editor. Put searchable scenes and scene notes in side panels that can close when the writer needs focus.' },
      { title: 'Keep saved work recoverable', detail: 'Autosave the project on the device, retain a previous valid workspace, and let writers save named drafts they can compare or restore.' },
      { title: 'Carry scene context into production', detail: 'Link shots and shoot days to scenes so the call sheet can draw on the same project. The planning view sits alongside the writing workspace.' },
    ],
    flow: ['Write a scene', 'Review a draft', 'Prepare a call sheet'],
    question: 'After a scene is revised, can a filmmaker find its linked shots and update the call sheet without losing their place in the draft?',
    cover: filmShowcase.cover,
    screens: [
      { label: 'Screenplay editor', ...filmShowcase.cover, note: 'The scene list and inspector sit on either side of the formatted page.' },
      { label: 'Production planner', src: '/ui/projects/afilmby-production.webp', alt: 'A FILM BY production planner showing a call sheet with scene, shot, and cast information', note: 'The call sheet brings together the shoot day, scenes, shots, and cast for export.' },
    ],
    repository: filmShowcase.github,
    microsoftStore: filmShowcase.microsoftStore,
  },
  {
    id: 'clean-slate',
    title: 'Clean Slate',
    area: 'Privacy UX',
    headline: 'Make hidden file data visible before it gets shared.',
    role: 'Product design · Information architecture · Interface design',
    problem: 'Someone sharing a file may need to preserve its visible contents while removing things they never meant to share, such as a location or author name. Those details are usually buried in technical fields.',
    decisions: [
      { title: 'Show the risk in plain language', detail: 'Group location and identifying fields by what they reveal. Keep the original field names available for people who need to verify the details.' },
      { title: 'Separate inspection from removal', detail: 'Put review before the export action so people can see what the tool found and decide what to remove.' },
      { title: 'Make the export choice explicit', detail: 'Mark fields that will be removed and name the output as a sanitized copy in the export action.' },
    ],
    flow: ['Inspect a file', 'Review metadata', 'Export a cleaned copy'],
    question: 'Can someone identify which fields reveal their location and confirm those fields are gone before sharing?',
    cover: { src: '/ui/studio/clean-slate.webp', alt: 'Clean Slate landing page with a metadata inspection preview' },
    screens: [
      { framing: 'inspector', label: 'Inspect', src: '/ui/studio/clean-slate-inspect.webp', alt: 'Clean Slate metadata inspector prototype showing detected fields and risk indicators', note: 'The inspector prototype shows flagged fields alongside the underlying metadata.' },
      { framing: 'sanitizer', label: 'Sanitize', src: '/ui/studio/clean-slate-sanitize.webp', alt: 'Clean Slate sanitizer prototype with selected metadata fields and a sanitized copy action', note: 'The sanitizer prototype lets people review their removal choices before exporting.' },
    ],
  },
  {
    id: atsShowcase.id,
    title: atsShowcase.title,
    area: 'Enterprise workflow',
    headline: 'Make it clear where a candidate stands and why.',
    role: 'Product design · Workflow and interaction design · Full-stack development',
    problem: 'Hiring teams need to move candidates through a pipeline and explain those decisions later. Candidate lists are useful for comparing details, while a stage board is easier to scan for what needs attention.',
    decisions: [
      { title: 'Give the role a clear entry point', detail: 'Tie the public application form to a job requisition so incoming candidates arrive in the right pipeline.' },
      { title: 'Give the team two ways to review the same pipeline', detail: 'Use a keyboard-operable Kanban board for moving candidates between stages and a sortable table for comparing candidates or selecting several at once.' },
      { title: 'Keep a history of stage changes', detail: 'Record who moved a candidate, when, and why. Apply the same stage rules in the backend so the workflow behaves consistently across views.' },
    ],
    flow: atsShowcase.flow,
    question: 'Can a recruiter move a candidate with the keyboard, then find the reason for the change from the table view?',
    repository: atsShowcase.github,
  },
  {
    id: 'ai-royal-rumble',
    title: 'AI Royal Rumble',
    area: 'AI interaction design',
    headline: 'Give people a fairer way to compare AI responses.',
    role: 'Product design · Interaction design · Live interface',
    problem: 'To compare two AI answers, people need a shared prompt and an easy way to read both responses. Revealing the model names too early can influence the vote.',
    decisions: [
      { title: 'Keep the task in view', detail: 'Keep the prompt as a reference point while responses arrive so readers can judge both against the same task.' },
      { title: 'Make comparison the main event', detail: 'Give each response comparable space and keep voting close to the answers, where the reader has the evidence they need.' },
      { title: 'Give blind voting its own step', detail: 'Explore a dedicated voting state where readers can judge responses without model labels on the ballot. Rankings serve a separate purpose after the round.' },
    ],
    flow: ['Choose a prompt', 'Compare responses', 'Vote and reveal'],
    question: 'Can people explain their vote using the responses, and do they understand what happens after they submit it?',
    cover: { src: '/ui/studio/ai-royal-rumble.webp', alt: 'AI Royal Rumble landing page with the headline Every AI Claims Superiority' },
    screens: [
      { framing: 'jam', label: 'Round', src: '/ui/studio/ai-rumble-round.webp', alt: 'AI Royal Rumble round view showing a timed model response', note: 'The round view focuses attention on the current response.' },
      { framing: 'debate', label: 'Compare', src: '/ui/studio/ai-rumble-debate.webp', alt: 'AI Royal Rumble debate prototype comparing two responses side by side', note: 'The debate prototype gives responses comparable space and points readers to the blind vote.' },
    ],
  },
  {
    id: 'get-report',
    title: 'GetReport',
    area: 'Data product design',
    headline: 'Let people review data fixes before they export an audit.',
    role: 'Product design · Workflow design · Full-stack development',
    problem: 'Analysts need to understand what changed in a dataset and why. Cleaning data, checking results, and preparing a report across separate tools makes that record harder to follow.',
    decisions: [
      { title: 'Lead with a dataset profile', detail: 'Surface column issues and suggested cleanup in the Issue Ledger where the source is still in view.' },
      { title: 'Make cleaning a review step', detail: 'Let analysts inspect the proposed rules before applying them. SQL and chart views provide ways to check the cleaned data.' },
      { title: 'Carry the review into the export', detail: 'Offer a PDF audit report and validation contracts alongside the cleaned data so the handoff includes a record of the checks.' },
    ],
    flow: ['Profile a dataset', 'Review suggested fixes', 'Export the audit'],
    question: 'Can an analyst explain why a cleaning rule was applied and find that decision in the exported audit?',
    repository: getReportShowcase.github,
  },
  {
    id: 'problems-ap',
    title: 'Problems@AP',
    area: 'Civic service design',
    headline: 'Make it easier to report and discover local civic issues.',
    role: 'Product design · Map-based discovery · Reporting flow',
    problem: 'Residents need to find issues already reported nearby and submit a new report with enough location context for others to understand it.',
    decisions: [
      { title: 'Start with the place', detail: 'Organize discovery around constituencies and map clusters so people can see nearby reports before creating another.' },
      { title: 'Capture evidence during the report', detail: 'Keep reporting account-free and require a fresh, geotagged photo taken with the in-app camera. The workflow excludes gallery uploads.' },
      { title: 'Make reports discoverable', detail: 'Give submitted reports a reference ID and organize reported issues by district, constituency, and ministry.' },
    ],
    flow: ['Check nearby reports', 'Capture and submit', 'Find reports on the map'],
    question: 'Can a resident attach location evidence and understand what to do when camera permission is unavailable?',
    repository: 'https://github.com/vutikurishanmukha9/Problems-AP',
  },
];
