import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function StudioCodeSample({ code, filename }: { code: string; filename: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'unavailable'>('idle');

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus('copied');
    } catch {
      setStatus('unavailable');
    }
  }

  return (
    <div className="ds-archive-code">
      <div className="ds-archive-code-head">
        <span>{filename}</span>
        <button type="button" className="ds-code-copy" onClick={copyCode}>
          {status === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          {status === 'copied' ? 'Copied' : 'Copy code'}
        </button>
      </div>
      <pre tabIndex={0} aria-label={`Source for ${filename}`}><code>{code}</code></pre>
      <span className={status === 'unavailable' ? 'ds-copy-error' : 'sr-only'} role="status">
        {status === 'unavailable' ? 'Clipboard unavailable. Select the code to copy it.' : status === 'copied' ? 'Code copied.' : ''}
      </span>
    </div>
  );
}
