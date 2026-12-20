import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Send, Loader2 } from 'lucide-react';

export const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    const form = event.currentTarget;
    setIsSubmitting(true);
    setStatus('idle');

    try {
      const body = new URLSearchParams();
      for (const [field, value] of new FormData(form)) body.append(field, String(value));
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
      const result = await response.text();
      if (!response.ok || result.includes('contact-form-registration') || result.includes('<div id="root">')) {
        throw new Error('Form submission was not accepted');
      }
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      name="contact"
      method="POST"
      action="/__forms.html"
      aria-busy={isSubmitting}
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      {/* Hidden fields for Netlify */}
      <input type="hidden" name="form-name" value="contact" />
      <input name="bot-field" autoComplete="off" tabIndex={-1} hidden />

      <div className="space-y-1.5">
        <label htmlFor="name" className="text-xs font-mono font-medium text-foreground">
          Full Name
        </label>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          maxLength={120}
          placeholder="e.g. Alex Morgan"
          required
          className="rounded-xl border border-border bg-card text-foreground text-base sm:text-sm h-11 sm:h-10 px-3.5"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="email" className="text-xs font-mono font-medium text-foreground">
          Email Address
        </label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          placeholder="alex@company.com"
          required
          className="rounded-xl border border-border bg-card text-foreground text-base sm:text-sm h-11 sm:h-10 px-3.5"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="subject" className="text-xs font-mono font-medium text-foreground">
          Subject
        </label>
        <Input
          id="subject"
          name="subject"
          maxLength={160}
          placeholder="What would you like to discuss?"
          required
          className="rounded-xl border border-border bg-card text-foreground text-base sm:text-sm h-11 sm:h-10 px-3.5"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="message" className="text-xs font-mono font-medium text-foreground">
          Message
        </label>
        <Textarea
          id="message"
          name="message"
          maxLength={6000}
          placeholder="Tell me a little about what you have in mind."
          required
          rows={4}
          className="rounded-xl border border-border bg-card text-foreground text-base sm:text-sm resize-none p-3.5"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="portfolio-button portfolio-button-primary contact-submit mt-2 disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Sending message...</span>
          </>
        ) : (
          <>
            <span>Send message</span>
            <Send size={16} aria-hidden="true" />
          </>
        )}
      </button>
      <p role="status" className={status === 'idle' ? 'sr-only' : 'text-sm leading-relaxed text-foreground'}>
        {status === 'sent' && 'Thanks. Your message was submitted.'}
        {status === 'error' && <>Your message could not be submitted. Your draft is still here. You can also <a className="underline underline-offset-2" href="mailto:vutikurishanmukh17@gmail.com">send me an email</a>.</>}
      </p>
    </form>
  );
};
