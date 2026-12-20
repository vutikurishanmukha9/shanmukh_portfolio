import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ActionButton, SegmentedControl } from './kit/StudioKit';

const tokens = [
  { label: 'Surface', name: '--sk-surface' },
  { label: 'Ink', name: '--sk-ink' },
  { label: 'Muted ink', name: '--sk-muted' },
  { label: 'Line', name: '--sk-line' },
  { label: 'Accent', name: '--sk-accent' },
  { label: 'On accent', name: '--sk-on-accent' },
];

const presets = [
  { value: 'soft', label: 'Soft', stiffness: 160, damping: 22 },
  { value: 'snappy', label: 'Snappy', stiffness: 360, damping: 30 },
  { value: 'springy', label: 'Springy', stiffness: 260, damping: 10 },
] as const;

type Preset = typeof presets[number]['value'];

export function StudioDesignSystem() {
  const [size, setSize] = useState(44);
  const [weight, setWeight] = useState(700);
  const [preset, setPreset] = useState<Preset>('soft');
  const [shifted, setShifted] = useState(false);
  const [tone, setTone] = useState('light');
  const reduceMotion = useReducedMotion();
  const selected = presets.find((item) => item.value === preset) ?? presets[0];

  return (
    <div className="ds-system-tools">
      <section className="studio-kit ds-tool-card ds-token-card" data-theme={tone}>
        <div className="ds-tool-card-head">
          <h4>Color tokens</h4>
          <label className="ds-system-theme">Palette
            <select value={tone} onChange={(event) => setTone(event.target.value)}>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </label>
        </div>
        <dl className="ds-token-grid">
          {tokens.map((token) => (
            <div key={token.name}>
              <span className="ds-token-swatch" aria-hidden="true" style={{ backgroundColor: `var(${token.name})` }} />
              <dt>{token.label}</dt><dd><code>{token.name}</code></dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="ds-tool-card">
        <h4>Typography</h4>
        <p className="ds-type-sample" style={{ fontSize: size, fontWeight: weight }}>The next move</p>
        <label className="ds-tool-range">Size <span className="ds-range-value" aria-hidden="true">{size}px</span>
          <input type="range" min={24} max={72} value={size} onChange={(event) => setSize(Number(event.target.value))} />
        </label>
        <label className="ds-tool-range">Weight <span className="ds-range-value" aria-hidden="true">{weight}</span>
          <input type="range" min={400} max={800} step={100} value={weight} onChange={(event) => setWeight(Number(event.target.value))} />
        </label>
      </section>
      <section className="ds-tool-card ds-spring-card">
        <h4>Motion</h4>
        <div className="ds-spring-track" aria-hidden="true">
          <motion.span animate={{ x: shifted ? 96 : 0 }} transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: selected.stiffness, damping: selected.damping }} />
        </div>
        <div className="studio-kit ds-spring-controls">
          <SegmentedControl<Preset> label="Spring preset" value={preset} options={presets} onValueChange={setPreset} />
          <ActionButton variant="secondary" onClick={() => setShifted(!shifted)}>Run motion</ActionButton>
        </div>
      </section>
    </div>
  );
}
