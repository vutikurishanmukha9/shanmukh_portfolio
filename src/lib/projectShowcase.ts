export const filmShowcase = {
  id: 'a-film-by',
  title: 'A FILM BY',
  caseStudy: '/design/a-film-by',
  github: 'https://github.com/vutikurishanmukha9/AFilmBy',
  release: 'https://github.com/vutikurishanmukha9/AFilmBy/releases/latest',
  cover: {
    src: '/ui/projects/afilmby-editor.webp',
    alt: 'A FILM BY screenwriting editor with a scene list, formatted screenplay, and scene inspector',
  },
} as const;

export const atsShowcase = {
  id: 'ats',
  title: 'ATS',
  github: 'https://github.com/vutikurishanmukha9/ATS',
  flow: ['Receive applications', 'Review the pipeline', 'Record stage changes'],
} as const;

export function studioProjectAnchor(id: string) {
  return `studio-case-${id}`;
}
export const contextlyShowcase = {
  title: 'Context-Ly',
  github: 'https://github.com/vutikurishanmukha9/Contextly',
  package: 'https://pypi.org/project/contextly/',
  caseStudy: '/project/contextly',
  quickStart: ['contextly init --quick', 'contextly analyze', 'contextly pack . --max-tokens 16000'],
  reviewCommand: 'contextly pack --diff-base HEAD --task "Review retry logic" --max-prompt-tokens 8000 --stdout',
} as const;

export const getReportShowcase = {
  title: 'GetReport',
  github: 'https://github.com/vutikurishanmukha9/GetReport',
  caseStudy: '/design/get-report',
} as const;

export const heartOutShowcase = {
  title: 'HeartOut',
  github: 'https://github.com/vutikurishanmukha9/HeartOut',
  demo: 'https://heart-out.vercel.app',
  caseStudy: '/project/heartout',
} as const;
export const windOceanStoreUrl = 'https://apps.microsoft.com/detail/9PCLKHZ3RQBS';

export function projectCardAnchor(title: string) {
  return `project-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')}`;
}
