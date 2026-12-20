import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { contextlyShowcase, getReportShowcase } from '@/lib/projectShowcase';

const work = [
  { title: 'Context-Ly', description: 'Show which source, tests, and conventions went into a code-review prompt.', href: contextlyShowcase.caseStudy },
  { title: 'GetReport', description: 'Let people inspect proposed cleaning rules before they apply them to a dataset.', href: getReportShowcase.caseStudy },
];

export function AboutSection() {
  return (
    <SectionWrapper id="about">
      <div className="container">
        <div className="portfolio-section-intro about-intro">
          <h2>About me</h2>
          <p>I came to software through electronics and communication engineering. I’m drawn to products that help people understand what a system did, what changed, and what they can do next.</p>
        </div>
        <div className="about-spread">
          <div className="about-essay">
            <p className="about-lead">My work spans engineering and product design. I prototype the workflow, then build the underlying system far enough to test it with real files, data, and edge cases.</p>
            <p>That approach connects my recent desktop work with earlier projects in data analytics, cloud engineering, and IoT research.</p>
          </div>
          <aside className="about-principles">
            <h3>Where to see that approach</h3>
            <dl>
              {work.map(({ title, description, href }) => (
                <div key={title}>
                  <dt><Link className="portfolio-text-link" to={href}>{title}<ArrowUpRight size={15} aria-hidden="true" /></Link></dt>
                  <dd>{description}</dd>
                </div>
              ))}
              <div>
                <dt><a className="portfolio-text-link" href="#publications">IEEE EAIC research<ArrowUpRight size={15} aria-hidden="true" /></a></dt>
                <dd>Explore how occupancy sensing can reduce unnecessary lighting in buildings.</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </SectionWrapper>
  );
}
