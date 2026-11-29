import { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, ExternalLink, ArrowUp } from 'lucide-react';

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Selected Work', href: '#projects' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Technical Stack', href: '#skills' },
  { label: 'Milestones', href: '#career' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/vutikurishanmukha9', icon: Github },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/shanmukha-vutikuri', icon: Linkedin },
  { name: 'Email', url: 'mailto:vutikurishanmukh17@gmail.com', icon: Mail },
  { name: 'LeetCode', url: 'https://leetcode.com/u/vutikurishanmukh9/', icon: ExternalLink },
];

const istFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  timeStyle: 'medium',
});

function LocalTime() {
  const [time, setTime] = useState(() => istFormat.format(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => setTime(istFormat.format(new Date())), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return <span className="portfolio-footer-time">IST {time}</span>;
}

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="portfolio-footer">
      <div className="portfolio-container">
        <div className="portfolio-footer-top">
          <div>
            <h2>Shanmukh Vutikuri</h2>
            <p>AI Systems &amp; Full-Stack Engineer building high-throughput retrieval pipelines, microservices, and reliable cloud software.</p>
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
            </div>
          </nav>

          <div>
            <h3>Direct Contact</h3>
            <a className="portfolio-text-link portfolio-footer-email" href="mailto:vutikurishanmukh17@gmail.com">
              vutikurishanmukh17@gmail.com
            </a>
            <p className="portfolio-footer-availability">Available for Opportunities</p>
          </div>
        </div>

        <div className="portfolio-footer-bottom">
          <span>© {currentYear} Shanmukh Vutikuri. All rights reserved.</span>
          <LocalTime />
          <a className="portfolio-text-link" href="#home" aria-label="Scroll to top">
            Top <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};
