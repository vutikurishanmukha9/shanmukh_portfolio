import { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Github, Linkedin, Mail, ExternalLink, Copy, Check, MapPin } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { SectionWrapper } from '@/components/ui/section-wrapper';

const contactInfo = [
  {
    icon: Mail,
    label: 'Direct Email',
    value: 'vutikurishanmukh17@gmail.com',
    href: 'mailto:vutikurishanmukh17@gmail.com',
  },
];

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/vutikurishanmukha9',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/shanmukha-vutikuri',
    icon: Linkedin,
  },
  {
    name: 'LeetCode',
    url: 'https://leetcode.com/u/vutikurishanmukh9/',
    icon: ExternalLink,
  },
];

function ContactAddress({ contact }: { contact: { icon: LucideIcon; label: string; value: string; href: string } }) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const Icon = contact.icon;

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(contact.value);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
  }

  return (
    <div className="contact-address">
      <div>
        <p>{contact.label}</p>
        <a href={contact.href}>{contact.value}</a>
      </div>
      <button className="portfolio-text-link" type="button" onClick={copyAddress} aria-label={copyStatus === 'copied' ? 'Email address copied' : 'Copy email address'}>
        {copyStatus === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        {copyStatus === 'copied' ? 'Copied' : 'Copy'}
      </button>
      {copyStatus === 'failed' && <span className="contact-copy-message" role="status">Select and copy the email address.</span>}
      <Icon className="contact-address-icon" size={19} strokeWidth={1.5} aria-hidden="true" />
    </div>
  );
}

export const ContactSection = () => (
  <SectionWrapper id="contact">
    <div className="container contact-spread">
      <div>
        <div className="portfolio-section-intro contact-intro">
          <p className="portfolio-label portfolio-section-label">Direct Communication</p>
          <h2>Let's build something enduring.</h2>
          <p>Open for full-time engineering roles, backend systems architecture, and applied AI/ML pipelines.</p>
        </div>

        <div className="contact-channels">
          <div className="contact-channels-heading">
            <h3>Communication Channels</h3>
            <span>Active &amp; Responding</span>
          </div>
          <p>Whether you are hiring for a software engineering role, exploring high-throughput data architectures, or discussing compiler-level developer tools, I welcome thoughtful technical conversations.</p>
          {contactInfo.map(contact => <ContactAddress key={contact.label} contact={contact} />)}

          <div className="contact-location">
            <MapPin size={19} strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h4>Location &amp; Availability</h4>
              <p>Hyderabad, India (IST / UTC+5:30) • Available for hybrid, on-site, or remote engineering teams worldwide.</p>
            </div>
          </div>

          <div className="contact-networks">
            <h4>Networks &amp; Code</h4>
            <div>
              {socialLinks.map(({ name, url, icon: Icon }) => (
                <a key={name} className="portfolio-text-link" href={url} target="_blank" rel="noopener noreferrer">
                  <Icon size={16} aria-hidden="true" /> {name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="contact-letter">
        <div>
          <h3>Send a Message</h3>
          <p>Direct to Inbox</p>
        </div>
        <ContactForm />
      </div>
    </div>
  </SectionWrapper>
);
