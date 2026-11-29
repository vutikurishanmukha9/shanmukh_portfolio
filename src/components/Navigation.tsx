import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, FileText, Menu, X } from 'lucide-react';
import { ResumeModal } from '@/components/ResumeModal';
import { ThemeToggle } from '@/components/ThemeToggle';

const navItems = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Architecture & Stack', href: '#skills' },
  { label: 'Journey', href: '#career' },
  { label: 'Credentials', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

const sectionLinks: Record<string, string> = {
  home: '#home',
  projects: '#projects',
  'case-studies': '#projects',
  about: '#about',
  activity: '#about',
  skills: '#skills',
  career: '#career',
  certifications: '#certifications',
  publications: '#certifications',
  contact: '#contact',
};

export const Navigation = () => {
  const [activeHash, setActiveHash] = useState('#home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const links = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let observer: IntersectionObserver;

    function observeSections() {
      observer?.disconnect();
      const line = Math.round(window.innerHeight * 0.28);
      observer = new IntersectionObserver((entries) => {
        const active = entries.find((entry) => entry.isIntersecting);
        if (active) setActiveHash(sectionLinks[active.target.id]);
      }, { rootMargin: `-${line}px 0px -${window.innerHeight - line - 1}px 0px` });

      for (const id of Object.keys(sectionLinks)) {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
      }
    }

    observeSections();
    window.addEventListener('resize', observeSections);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', observeSections);
    };
  }, []);

  useEffect(() => {
    if (isMenuOpen) links.current?.querySelector('a')?.focus({ preventScroll: true });
  }, [isMenuOpen]);

  function openResume() {
    setIsResumeOpen(true);
    setIsMenuOpen(false);
  }

  return (
    <nav
      className="portfolio-nav portfolio-container"
      aria-label="Main navigation"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isMenuOpen) {
          setIsMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <a className="portfolio-brand" href="#home" onClick={() => setIsMenuOpen(false)} aria-label="Shanmukh, home">
        <span className="portfolio-brand-mark" aria-hidden="true">SV</span>
        <span className="portfolio-brand-name">Shanmukh</span>
      </a>

      <div id="portfolio-navigation" className="portfolio-nav-links" data-open={isMenuOpen} ref={links}>
        {navItems.map(({ label, href }) => (
          <a
            key={href}
            href={href}
            aria-current={href === activeHash ? 'location' : undefined}
            onClick={() => setIsMenuOpen(false)}
          >
            {label}
          </a>
        ))}
        <a className="portfolio-nav-mobile-contact" href="mailto:vutikurishanmukh17@gmail.com">Send Email <ArrowUpRight size={16} aria-hidden="true" /></a>
        <a className="portfolio-nav-mobile-contact" href="https://linkedin.com/in/shanmukha-vutikuri" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>

      <div className="portfolio-nav-actions">
        <ThemeToggle />
        <button className="portfolio-nav-resume" type="button" onClick={openResume} aria-label="Resume">
          <span className="portfolio-resume-label">Resume <ArrowUpRight size={15} aria-hidden="true" /></span>
          <FileText className="portfolio-resume-icon" size={19} aria-hidden="true" />
        </button>
        <button
          className="portfolio-menu-toggle"
          type="button"
          ref={menuButton}
          aria-expanded={isMenuOpen}
          aria-controls="portfolio-navigation"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </nav>
  );
};
