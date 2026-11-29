import { useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { StudioCodeSample } from './StudioCodeSample';
import { ActionButton, StatusBadge } from './kit/StudioKit';
import { kitEntries } from './kit/kitEntries';

export function StudioDesignXCode() {
  const [saved, setSaved] = useState(false);

  return (
    <Tabs.Root defaultValue="design" className="ds-tool-tabs">
      <Tabs.List className="ds-tab-list" aria-label="Button design stages">
        <Tabs.Trigger className="ds-tab" value="design">Design</Tabs.Trigger>
        <Tabs.Trigger className="ds-tab" value="code">Code</Tabs.Trigger>
        <Tabs.Trigger className="ds-tab" value="runtime">Try it</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="design" className="ds-component-pane">
        <div className="studio-kit ds-tool-surface ds-tool-variants">
          <div><ActionButton>Save report</ActionButton><p>Primary action</p></div>
          <div><ActionButton variant="secondary">Save draft</ActionButton><p>Secondary action</p></div>
          <div><ActionButton variant="quiet">Read more</ActionButton><p>Quiet action</p></div>
          <div><ActionButton busy>Saving…</ActionButton><p>Busy state</p></div>
        </div>
      </Tabs.Content>
      <Tabs.Content value="code" className="ds-component-pane ds-kit-usage">
        <p>The sample imports the same button used in the live preview.</p>
        <StudioCodeSample code={kitEntries[0].usage} filename="Example.tsx" />
        <a href="#design-stash" className="ds-text-link">Get the component files</a>
      </Tabs.Content>
      <Tabs.Content value="runtime" className="ds-component-pane">
        <div className="studio-kit ds-tool-surface ds-runtime">
          <div className="ds-kit-inline">
            <ActionButton onClick={() => setSaved(true)} disabled={saved}>Save report</ActionButton>
            <ActionButton variant="secondary" onClick={() => setSaved(false)} disabled={!saved}>Reset</ActionButton>
          </div>
          <div role="status"><StatusBadge tone={saved ? 'success' : 'neutral'}>{saved ? 'Saved' : 'Unsaved draft'}</StatusBadge></div>
        </div>
      </Tabs.Content>
    </Tabs.Root>
  );
}
