const origin = 'https://shanmukhworld.netlify.app';
const owner = 'Shanmukh Vutikuri';
const portrait = '/Shanmukh-portrait.webp';
const studioCover = '/ui/studio/interface-assembly.webp';

interface PageMetadata {
  title: string;
  description: string;
  path: string;
  image: string;
}

const page = (title: string, description: string, path: string, image = portrait): PageMetadata => ({
  title: `${title} | ${owner}`, description, path, image,
});

export const homeMetadata = page('Software Engineering & Product Design', 'Explore Shanmukh Vutikuri’s desktop apps, developer tools, data products, and product design case studies.', '/');
const studio = page('Design Studio', 'Product design case studies, interface experiments, and a reusable React component library by Shanmukh Vutikuri.', '/design', studioCover);
const workforce = page('Employee Retention Analysis', 'Exploratory analysis of turnover and tenure across a 3,000-record workforce dataset.', '/case-study/sales-report');

export const routeMetadata: Record<string, PageMetadata> = {
  '/design': studio,
  '/product-design': studio,
  '/design/a-film-by': page('A FILM BY Design Case Study', 'How an offline screenwriting app connects drafting, scene navigation, and production planning.', '/design/a-film-by', '/ui/projects/afilmby-editor.webp'),
  '/design/clean-slate': page('Clean Slate Design Case Study', 'How a privacy workflow makes file metadata visible before export.', '/design/clean-slate', '/ui/studio/clean-slate.webp'),
  '/design/ats': page('ATS Design Case Study', 'How a hiring workflow combines a keyboard-operable pipeline, candidate table, and stage history.', '/design/ats', studioCover),
  '/design/ai-royal-rumble': page('AI Royal Rumble Design Case Study', 'Design decisions behind comparing AI responses and putting blind voting into the workflow.', '/design/ai-royal-rumble', '/ui/studio/ai-royal-rumble.webp'),
  '/design/get-report': page('GetReport Design Case Study', 'How a data quality workspace connects dataset profiling, cleanup, and audit reports.', '/design/get-report', studioCover),
  '/design/problems-ap': page('Problems@AP Design Case Study', 'Mapping and reporting civic issues across Andhra Pradesh.', '/design/problems-ap', studioCover),
  '/project/contextly': page('Context-Ly CLI', 'A local command-line tool for tracing dependencies and preparing focused code-review prompts.', '/project/contextly'),
  '/project/heartout': page('HeartOut', 'A React and FastAPI platform for writing, sharing, and discovering personal stories.', '/project/heartout'),
  '/case-study/unicorn': page('Global Unicorn Startup Analysis', 'A Power BI analysis of global unicorn companies in the 2007–2022 dataset.', '/case-study/unicorn'),
  '/case-study/adidas': page('Adidas US Sales Analysis', 'Exploratory analysis of Adidas US retail sales from 2020 to 2021.', '/case-study/adidas'),
  '/case-study/sales': workforce,
  '/case-study/sales-report': workforce,
};

export function metadataFor(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  return path === '/' ? homeMetadata : routeMetadata[path] ?? page('Page not found', 'The requested portfolio page could not be found.', path);
}

export function metadataEntries(metadata: PageMetadata): Record<string, string> {
  return {
    description: metadata.description,
    'og:title': metadata.title,
    'og:description': metadata.description,
    'og:url': origin + metadata.path,
    'og:image': origin + metadata.image,
    'twitter:title': metadata.title,
    'twitter:description': metadata.description,
    'twitter:image': origin + metadata.image,
  };
}
