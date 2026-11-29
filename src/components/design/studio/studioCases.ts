interface StudioScreen {
  framing: 'inspector' | 'sanitizer' | 'jam' | 'debate';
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
  flow: [string, string, string];
  question: string;
  cover?: { src: string; alt: string };
  screens?: StudioScreen[];
  live?: string;
}

export const studioCases: StudioCase[] = [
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
    headline: 'Show what happened between a spreadsheet and its report.',
    role: 'Product design · Workflow design · Full-stack development',
    problem: 'A polished PDF can hide problems in the source data. People preparing reports need to know whether a dataset was accepted and what the system checked along the way.',
    decisions: [
      { title: 'Give processing a visible state', detail: 'Show that a file is being read and checked. A visible processing log gives people somewhere to look if the workflow stalls.' },
      { title: 'Put checks before conclusions', detail: 'Surface schema and data-quality checks before the report stage so issues can be investigated while the source is still in view.' },
      { title: 'Treat export as the handoff', detail: 'Keep the generated PDF connected to the dataset workflow so it feels like the output of a review the user can follow.' },
    ],
    flow: ['Upload a dataset', 'Review data checks', 'Generate a PDF'],
    question: 'When a file fails a check, can someone identify the affected input and work out what to fix?',
    live: 'https://get-report.vercel.app',
  },
  {
    id: 'problems-ap',
    title: 'Problems@AP',
    area: 'Civic service design',
    headline: 'Make a local issue visible from report to resolution.',
    role: 'Product design · Map-based discovery · Reporting flow',
    problem: 'Residents need a way to find out whether an issue has already been reported and whether anyone is acting on it. A complaint form alone leaves that second question unanswered.',
    decisions: [
      { title: 'Start with the place', detail: 'Organize discovery around constituencies and map clusters so people can see nearby reports before creating another.' },
      { title: 'Keep reporting lightweight', detail: 'Use a short, anonymous submission flow with location and a photo when available.' },
      { title: 'Make ownership and progress visible', detail: 'Use a public status history to show whether an issue has been acknowledged and where it stands.' },
    ],
    flow: ['Find an issue on the map', 'Submit a local report', 'Follow its status'],
    question: 'Can a resident tell whether an issue already exists, then find its latest status without filing a duplicate?',
  },
];
