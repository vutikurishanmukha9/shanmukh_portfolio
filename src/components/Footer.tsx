import { Github, Linkedin, Mail, ExternalLink, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Selected Work', href: '#projects' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Technical Stack', href: '#skills' },
  { label: 'Milestones', href: '#career' },
  { label: 'Publications', href: '#publications' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/vutikurishanmukha9', icon: Github },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/shanmukha-vutikuri', icon: Linkedin },
  { name: 'Email', url: 'mailto:vutikurishanmukh17@gmail.com', icon: Mail },
  { name: 'LeetCode', url: 'https://leetcode.com/u/vutikurishanmukh9/', icon: ExternalLink },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="portfolio-footer">
      <div className="portfolio-container">
        <div className="portfolio-footer-top">
          <div>
            <h2>Shanmukh Vutikuri</h2>
            <p>Software engineering and product design across desktop apps, developer tools, and data products.</p>
            <div className="portfolio-footer-social">
              {socialLinks.map(({ name, url, icon: Icon }) => (
                <a key={name} className="portfolio-text-link" href={url} target="_blank" rel="noopener noreferrer">
                  <Icon size={16} aria-hidden="true" /> {name}
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h3>Navigation</h3>
            <div className="portfolio-footer-nav">
              {quickLinks.map(({ label, href }) => <a key={href} className="portfolio-text-link" href={href}>{label}</a>)}
              <Link className="portfolio-text-link" to="/design">Design Studio</Link>
            </div>
          </nav>

          <div>
            <h3>Direct Contact</h3>
            <a className="portfolio-text-link portfolio-footer-email" href="mailto:vutikurishanmukh17@gmail.com">
              vutikurishanmukh17@gmail.com
            </a>
            <p className="portfolio-footer-availability">Hyderabad, India</p>
          </div>
        </div>

        <div className="portfolio-footer-bottom">
          <span>© {currentYear} Shanmukh Vutikuri. All rights reserved.</span>
          <a className="portfolio-text-link" href="#home" aria-label="Scroll to top">
            Top <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};
