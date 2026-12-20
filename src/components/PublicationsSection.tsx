import { useEffect, useState } from 'react';

import { SectionWrapper } from '@/components/ui/section-wrapper';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';



interface Publication {
  title: string;
  firstAuthor: string;
  coAuthors: string;
  journal: string;
  year: string;
  type: string;
  conference: string;
  doi: string;
  doiUrl: string;
  description: string;
  url: string;
}

const publications: Publication[] = [
  {
    title: 'Optimizing Energy Efficiency in Smart Buildings Through IOT-Driven Occupancy Sensing',
    firstAuthor: 'Shanmukha Vutikuri',
    coAuthors: 'Rajyalakshmi Uppada, Tejaswini Panse, S. Saradha Rani, Abhisheksavarapu',
    journal: 'IEEE EAIC 2025',
    year: '2025',
    type: 'Conference Proceedings',
    conference: 'NIT Jalandhar, Punjab, India',
    doi: '10.1109/EAIC66483.2025.11101373',
    doiUrl: 'https://doi.org/10.1109/EAIC66483.2025.11101373',
    description: 'Explores how IoT sensors can detect room occupancy and inform lighting and HVAC controls in smart buildings.',
    url: 'https://ieeexplore.ieee.org/document/11101373',
  },
];

export const PublicationsSection = () => {
  const [copiedFormat, setCopiedFormat] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!copiedFormat) return;
    const timer = window.setTimeout(() => setCopiedFormat(null), 2000);
    return () => window.clearTimeout(timer);
  }, [copiedFormat]);

  async function handleCopyCitation(format: 'BibTeX' | 'APA') {
    const text = format === 'BibTeX'
      ? `@inproceedings{vutikuri2025optimizing,
  author    = {Vutikuri, Shanmukha and Uppada, Rajyalakshmi and Panse, Tejaswini and Rani, S. Saradha and {Abhisheksavarapu}},
  title     = {Optimizing Energy Efficiency in Smart Buildings Through {IoT}-Driven Occupancy Sensing},
  booktitle = {2025 International Conference on Electronics, AI and Computing (EAIC)},
  year      = {2025},
  publisher = {IEEE},
  doi       = {10.1109/EAIC66483.2025.11101373},
  url       = {https://ieeexplore.ieee.org/document/11101373}
}`
      : `Vutikuri, S., Uppada, R., Panse, T., Rani, S. S., & Abhisheksavarapu. (2025). Optimizing energy efficiency in smart buildings through IoT-driven occupancy sensing. In 2025 International Conference on Electronics, AI and Computing (EAIC). IEEE. https://doi.org/10.1109/EAIC66483.2025.11101373`;

    try {
      await navigator.clipboard.writeText(text);
      setCopiedFormat(format);
      toast({
        title: `${format} Citation Copied`,
        description: `Copied the ${format} citation to your clipboard.`,
      });
    } catch {
      toast({ title: 'Citation could not be copied', description: 'Citation details are available through the DOI link.' });
    }
  }

  return (
    <SectionWrapper id="publications">
      <div className="container">
        <div className="portfolio-section-intro">
          <p className="portfolio-label portfolio-section-label">ACADEMIC RIGOR</p>
          <h2>Research &amp; Publications</h2>
          <p>Peer-reviewed research exploring spatial edge sensing, distributed sensor arrays, and autonomous energy optimization published in IEEE Xplore.</p>
        </div>

        <div className="publication-list">
          {publications.map((pub) => (
            <article className="publication-feature" key={pub.doi}>
              <div className="publication-story">
                <div className="publication-byline">
                  <span>{pub.journal}</span>
                  <span>{pub.type}</span>
                  <span>First Author</span>
                </div>
                <h3>{pub.title}</h3>
                <p className="publication-abstract">{pub.description}</p>
                <p className="publication-authors"><strong>{pub.firstAuthor} (First Author)</strong>, {pub.coAuthors}</p>

                <dl className="publication-details">
                  <div><dt>Conference</dt><dd>{pub.conference}, {pub.year}</dd></div>
                  <div>
                    <dt>DOI</dt>
                    <dd>
                      <a href={pub.doiUrl} target="_blank" rel="noopener noreferrer" title="Direct DOI Resolver">
                        {pub.doi} <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </dl>

                <div className="publication-actions">
                  <a href={pub.url} target="_blank" rel="noopener noreferrer" className="portfolio-button portfolio-button-primary">
                    Read on IEEE Xplore <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  <div className="publication-citations" role="group" aria-label="Copy citation">
                    {(['BibTeX', 'APA'] as const).map((format) => {
                      const copied = copiedFormat === format;
                      const Icon = copied ? Check : Copy;

                      return (
                        <button key={format} type="button" className="portfolio-text-link" onClick={() => handleCopyCitation(format)}>
                          <Icon size={15} aria-hidden="true" /> {copied ? `Copied ${format}` : format}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <figure className="publication-plate">
                <img src="/ieee-blueprint.jpg" width="682" height="1024" loading="lazy" alt="Blueprint of the occupancy sensing system, with sensors, controller and relay outputs" />
                <figcaption>
                  <a className="portfolio-text-link" href="/ieee-blueprint.jpg" target="_blank" rel="noopener noreferrer">
                    View system diagram <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </figcaption>
              </figure>
            </article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
