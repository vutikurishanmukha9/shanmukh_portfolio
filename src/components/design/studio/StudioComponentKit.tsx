import { useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { Download, RotateCcw } from 'lucide-react';
import { StudioCatalog } from './StudioCatalog';
import { StudioCodeSample } from './StudioCodeSample';
import { StudioKitPreview } from './kit/StudioKitPreview';
import { kitEntries } from './kit/kitEntries';
import type { KitEntry } from './kit/kitEntries';
import kitSource from './kit/StudioKit.tsx?raw';
import kitStyles from './kit/studio-kit.css?raw';
import kitLicense from './kit/LICENSE.txt?raw';

const kitFiles = [
  { name: 'StudioKit.tsx', code: kitSource },
  { name: 'studio-kit.css', code: kitStyles },
  { name: 'LICENSE.txt', code: kitLicense },
];

function KitDetail({ entry }: { entry: KitEntry }) {
  const [appearance, setAppearance] = useState('system');
  const [reset, setReset] = useState(0);

  return (
    <>
      <header className="ds-component-heading">
        <h4>{entry.name}</h4>
        <p>{entry.description}</p>
      </header>
      <Tabs.Root defaultValue="preview">
        <Tabs.List className="ds-tab-list" aria-label={`${entry.name} views`}>
          <Tabs.Trigger className="ds-tab" value="preview">Live preview</Tabs.Trigger>
          <Tabs.Trigger className="ds-tab" value="usage">Usage and files</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="preview" className="ds-component-pane">
          <div className="ds-kit-toolbar">
            <label>
              <span>Preview theme</span>
              <select value={appearance} onChange={(event) => setAppearance(event.target.value)}>
                <option value="system">System</option>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </label>
            <button type="button" className="ds-kit-reset" onClick={() => setReset((previous) => previous + 1)}>
              <RotateCcw size={15} aria-hidden="true" /> Reset preview
            </button>
          </div>
          <div className="studio-kit ds-kit-stage" data-theme={appearance === 'system' ? undefined : appearance}>
            <StudioKitPreview key={reset} id={entry.id} />
          </div>
          <div className="ds-kit-guidance">
            <h5>When to use it</h5>
            <p>{entry.guidance}</p>
          </div>
        </Tabs.Content>
        <Tabs.Content value="usage" className="ds-component-pane ds-kit-usage">
          <h5>Add it to your project</h5>
          <p>Use React 18+ and TypeScript with CSS imports. Save both source files in the same folder, then use this example. Keep the MIT license with the files.</p>
          <div className="ds-kit-downloads" aria-label="Download kit files">
            {kitFiles.map((file) => (
              <a key={file.name} href={`data:text/plain;charset=utf-8,${encodeURIComponent(file.code)}`} download={file.name}>
                <Download size={16} aria-hidden="true" /> {file.name}
              </a>
            ))}
          </div>
          <StudioCodeSample key={entry.id} code={entry.usage} filename="Example.tsx" />
          <p>Wrap your component in <code>.studio-kit</code> to apply its styles. Set <code>data-theme="light"</code> or <code>data-theme="dark"</code> to override the system theme.</p>
        </Tabs.Content>
      </Tabs.Root>
    </>
  );
}

export function StudioComponentKit() {
  return <StudioCatalog items={kitEntries} renderDetail={(entry) => <KitDetail key={entry.id} entry={entry} />} />;
}
