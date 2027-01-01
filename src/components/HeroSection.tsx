import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { contextlyShowcase, filmShowcase, getReportShowcase, heartOutShowcase, windOceanStoreUrl } from '@/lib/projectShowcase';
import { resumePath } from '@/lib/profile';

const socials = [
  { url: 'https://github.com/vutikurishanmukha9', icon: Github, label: 'GitHub' },
  { url: 'https://linkedin.com/in/shanmukha-vutikuri', icon: Linkedin, label: 'LinkedIn' },
  { url: 'mailto:vutikurishanmukh17@gmail.com', icon: Mail, label: 'Email' },
];

const systems = [
  { id: 'contextly', ...contextlyShowcase, category: 'Developer tooling', description: 'Prepare a code-review prompt with the changed source, relevant tests, and repository conventions.', steps: ['Select a change', 'Trace dependencies', 'Review the context pack'] },
  { id: 'getreport', ...getReportShowcase, category: 'Data quality', description: 'Profile a dataset, review suggested fixes, and export an audit report from the same workspace.', steps: ['Inspect the dataset', 'Review the Issue Ledger', 'Export the audit'] },
  { id: 'heartout', ...heartOutShowcase, category: 'Full-stack product', description: 'Write or discover personal stories in a platform with anonymous publishing and moderation tools.', steps: ['Write a story', 'Choose how to share', 'Browse and react'] },
];

export function HeroSection() {
  return (
    <section id="home" className="portfolio-hero" aria-labelledby="home-heading" tabIndex={-1}>
      <div className="portfolio-container">
        <div className="hero-intro">
          <div className="hero-identity">
            <p className="portfolio-label hero-discipline">Hyderabad, India</p>
            <h1 id="home-heading">Shanmukh <span>Vutikuri</span></h1>
            <p className="hero-role">Software engineer &amp; product designer</p>
            <p className="hero-description">I build desktop apps, developer tools, and data products, from an offline screenplay editor to tools for reviewing code and auditing datasets.</p>
            <div className="hero-description">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <Badge>2 apps published</Badge>
                <span className="inline-flex items-center gap-1.5">
                  <img className="shrink-0" src="/ui/microsoft-store.png" alt="" width={20} height={20} />
                  <span>on the Microsoft Store</span>
                </span>
              </div>
              <p className="mt-1">
                <a className="font-semibold text-foreground underline underline-offset-4 hover:text-primary" href={windOceanStoreUrl} target="_blank" rel="noopener noreferrer">
                  WindOcean Clean
                </a>{' and '}
                <a className="font-semibold text-foreground underline underline-offset-4 hover:text-primary" href={filmShowcase.microsoftStore} target="_blank" rel="noopener noreferrer">
                  {filmShowcase.title}
                </a>
              </p>
            </div>
            <div className="hero-actions">
              <a className="portfolio-button portfolio-button-primary" href="#projects">Explore projects <ArrowDown size={17} aria-hidden="true" /></a>
              <a className="portfolio-button" href={resumePath} download>Download résumé <ArrowDown size={17} aria-hidden="true" /></a>
            </div>
            <div className="hero-profile-links">
              {socials.map(({ url, icon: Icon, label }) => (
                <a key={label} href={url} target={label === 'Email' ? undefined : '_blank'} rel="noopener noreferrer"><Icon size={16} aria-hidden="true" /> {label}</a>
              ))}
              <Link to="/design">Design Studio <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
          <figure className="hero-portrait">
            <img src="/Shanmukh-portrait.webp" alt="Illustrated portrait of Shanmukh Vutikuri" width="1254" height="1254" fetchPriority="high" />
          </figure>
        </div>
        <section className="system-showcase" aria-labelledby="systems-heading">
          <Tabs defaultValue={systems[0].id}>
            <div className="system-showcase-bar">
              <h2 id="systems-heading">Project walkthroughs</h2>
              <TabsList aria-labelledby="systems-heading" className="system-tabs">
                {systems.map((system) => <TabsTrigger key={system.id} value={system.id} className="system-tab">{system.title}</TabsTrigger>)}
              </TabsList>
            </div>
            {systems.map((system) => (
              <TabsContent key={system.id} value={system.id} className="system-panel system-panel-overview">
                <div>
                  <p className="portfolio-label">{system.category}</p>
                  <h3>{system.title}</h3>
                  <p className="system-description">{system.description}</p>
                  <Link className="portfolio-text-link" to={system.caseStudy}>Read project details <ArrowUpRight size={15} aria-hidden="true" /></Link>
                </div>
                <ol className="system-pipeline" aria-label={`${system.title} workflow`}>
                  {system.steps.map((step, index) => <li key={step}><span>{index + 1}</span>{step}</li>)}
                </ol>
              </TabsContent>
            ))}
          </Tabs>
        </section>
      </div>
    </section>
  );
}
