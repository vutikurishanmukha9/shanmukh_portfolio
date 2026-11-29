import { useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { ArrowRight, Check, CircleHelp, FileImage, RotateCcw } from 'lucide-react';

const modes = [
  { id: 'calm', label: 'Calm UI', title: 'Highlight the highest-risk field.', note: 'The first pass explains why location matters. Secondary fields stay visible with less emphasis.', tradeoff: 'Less to scan up front, with less technical detail visible.' },
  { id: 'editorial', label: 'Editorial', title: 'Explain each choice in context.', note: 'Give each field a plain-language explanation so people can decide what still belongs in the file.', tradeoff: 'More context for unfamiliar terms, with more reading before export.' },
  { id: 'terminal', label: 'Terminal UI', title: 'Expose the values experts look for.', note: 'Show the field keys and raw values while keeping the same review and preview actions.', tradeoff: 'Faster to verify known fields, with a steeper learning curve.' },
] as const;

const sampleFields = [
  { id: 'gps', label: 'Location', key: 'GPSCoordinates', value: '17.3850, 78.4867', note: 'Reveals where the photo was taken.' },
  { id: 'device', label: 'Camera model', key: 'Model', value: 'Pixel 8', note: 'Identifies the type of camera used.' },
  { id: 'date', label: 'Capture date', key: 'DateTimeOriginal', value: '2026-05-12 09:20', note: 'Records the date and time of capture.' },
];

export function StudioInterfaceLab() {
  const [activeMode, setActiveMode] = useState('calm');
  const [selectedFields, setSelectedFields] = useState<string[]>(['gps']);
  const [preview, setPreview] = useState(false);
  const mode = modes.find((item) => item.id === activeMode) ?? modes[0];
  const panelTitle = preview ? 'Cleaned copy preview' : 'Review file metadata';

  function toggleField(id: string) {
    setSelectedFields((fields) => fields.includes(id) ? fields.filter((field) => field !== id) : [...fields, id]);
  }

  return (
    <section id="studio-lab" className="ds-section ds-wrap" aria-labelledby="ds-lab-heading">
      <div className="ds-section-heading">
        <h2 id="ds-lab-heading">Interface lab<span>.</span></h2>
        <p>Try the same privacy decision in three interfaces. See how each design changes what you notice first.</p>
      </div>
      <Tabs.Root value={activeMode} onValueChange={setActiveMode}>
        <Tabs.List className="ds-tab-list" aria-label="Interface style">
          {modes.map((item) => (
            <Tabs.Trigger className="ds-tab" key={item.id} value={item.id}>{item.label}</Tabs.Trigger>
          ))}
        </Tabs.List>
        <Tabs.Content className="ds-lab-grid" value={mode.id} tabIndex={0}>
          <div className="ds-lab-note">
            <h3>{mode.title}</h3>
            <p>{mode.note}</p>
            <div className="ds-lab-tradeoff">
              <CircleHelp size={20} aria-hidden="true" />
              <div><strong>Trade-off</strong><p>{mode.tradeoff}</p></div>
            </div>
          </div>
          <div className="ds-lab-stage" data-mode={mode.id}>
            <div className="ds-lab-demo">
              <div className="ds-lab-file">
                <FileImage size={18} aria-hidden="true" />
                <span>sample-photo.jpg</span>
                <span>Sample file</span>
              </div>
              <h4>{panelTitle}</h4>
              <fieldset className="ds-lab-fields" disabled={preview}>
                <legend className="sr-only">Metadata to remove from the sample copy</legend>
                {sampleFields.map((field) => {
                  const selected = selectedFields.includes(field.id);
                  return (
                    <label className="ds-lab-field" key={field.id} data-priority={field.id === 'gps'}>
                      <input type="checkbox" checked={selected} onChange={() => toggleField(field.id)} />
                      <span className="ds-lab-field-label">
                        <strong>{field.label}</strong>
                        {mode.id === 'terminal' && <code>{field.key}</code>}
                        {(mode.id === 'editorial' || (mode.id === 'calm' && field.id === 'gps')) && !preview && <small>{field.note}</small>}
                      </span>
                      <span className="ds-lab-field-value">
                        {preview && selected ? 'Removed' : field.value}
                      </span>
                    </label>
                  );
                })}
              </fieldset>
              <div className="ds-lab-actions">
                <div role="status" className="ds-lab-summary">
                  {preview
                    ? <><Check size={17} aria-hidden="true" /> {selectedFields.length} {selectedFields.length === 1 ? 'field' : 'fields'} removed from sample copy</>
                    : `${selectedFields.length} selected for removal`}
                </div>
                <button
                  className="ds-lab-action"
                  type="button"
                  disabled={!selectedFields.length}
                  onClick={() => setPreview(!preview)}
                >
                  {preview ? <>Edit selection <RotateCcw size={15} aria-hidden="true" /></> : <>Preview cleaned copy <ArrowRight size={15} aria-hidden="true" /></>}
                </button>
              </div>
            </div>
          </div>
        </Tabs.Content>
      </Tabs.Root>
    </section>
  );
}
