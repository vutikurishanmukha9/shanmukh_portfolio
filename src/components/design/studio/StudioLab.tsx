import { useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useSound } from '@/hooks/useSound';
import { ActionButton, SegmentedControl, ToggleSwitch } from './kit/StudioKit';

const orders = [
  { label: 'Q1', count: 42 },
  { label: 'Q2', count: 86 },
  { label: 'Q3', count: 65 },
  { label: 'Q4', count: 98 },
];

const presentation = [{ value: 'table', label: 'Table' }, { value: 'chart', label: 'Chart' }] as const;
const cursors = [
  { value: 'default', label: 'Default' },
  { value: 'crosshair', label: 'Crosshair' },
  { value: 'zoom-in', label: 'Zoom' },
] as const;
type DataMode = typeof presentation[number]['value'];
type CursorMode = typeof cursors[number]['value'];

function MagneticType() {
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 220, damping: 19 });
  const y = useSpring(0, { stiffness: 220, damping: 19 });

  function followPointer(event: PointerEvent<HTMLParagraphElement>) {
    if (reduced || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.18);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.22);
  }

  return (
    <p className="ds-study-stage ds-magnet" onPointerMove={followPointer} onPointerLeave={() => { x.set(0); y.set(0); }}>
      <motion.span style={{ x, y }}>Pull of type.</motion.span>
    </p>
  );
}

function DragTile({ name }: { name: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const reduced = useReducedMotion();

  function moveWithKeys(event: KeyboardEvent<HTMLButtonElement>) {
    const delta = 12;
    switch (event.key) {
      case 'ArrowLeft': x.set(Math.max(-24, x.get() - delta)); break;
      case 'ArrowRight': x.set(Math.min(24, x.get() + delta)); break;
      case 'ArrowUp': y.set(Math.max(-24, y.get() - delta)); break;
      case 'ArrowDown': y.set(Math.min(24, y.get() + delta)); break;
      default: return;
    }
    event.preventDefault();
  }

  return (
    <motion.button
      type="button"
      drag
      dragMomentum={false}
      dragElastic={reduced ? 0 : 0.18}
      dragConstraints={{ left: -24, right: 24, top: -24, bottom: 24 }}
      style={{ x, y }}
      onKeyDown={moveWithKeys}
      onClick={(event) => {
        if (event.detail === 0) { x.set(0); y.set(0); }
      }}
      aria-label={`Move ${name} with arrow keys. Enter to reset.`}
    >
      {name}
    </motion.button>
  );
}

export function StudioLab() {
  const [dataMode, setDataMode] = useState<DataMode>('table');
  const [cursor, setCursor] = useState<CursorMode>('default');
  const [typeSize, setTypeSize] = useState(42);
  const [grid, setGrid] = useState(false);
  const [contrast, setContrast] = useState(false);
  const [sound, setSound] = useState(false);
  const { playClick } = useSound();

  return (
    <div className="ds-study-grid">
      <section className="ds-tool-card">
        <h4>Magnetic type</h4>
        <p>Move a pointer across the type to see how a spring responds.</p>
        <MagneticType />
      </section>
      <section className="ds-tool-card">
        <h4>Draggable surfaces</h4>
        <p>Drag a tile or focus it and use the arrow keys.</p>
        <div className="ds-study-stage ds-drag-stage"><DragTile name="Layout" /><DragTile name="Motion" /></div>
      </section>
      <section className="ds-tool-card">
        <h4>Data presentation</h4>
        <p>Compare the same orders as exact values and visual bars.</p>
        <div className="studio-kit ds-study-controls">
          <SegmentedControl<DataMode> label="Data view" options={presentation} value={dataMode} onValueChange={setDataMode} />
        </div>
        {dataMode === 'table' ? (
          <table className="ds-study-table">
            <thead><tr><th scope="col">Quarter</th><th scope="col">Orders</th></tr></thead>
            <tbody>{orders.map((order) => <tr key={order.label}><th scope="row">{order.label}</th><td>{order.count}</td></tr>)}</tbody>
          </table>
        ) : (
          <div className="ds-study-bars" role="img" aria-label={orders.map((order) => `${order.label}: ${order.count} orders`).join(', ')}>
            {orders.map((order) => <div key={order.label}><span style={{ height: `${order.count}%` }}>{order.count}</span><small>{order.label}</small></div>)}
          </div>
        )}
      </section>
      <section className="ds-tool-card">
        <h4>Cursor test</h4>
        <p>Choose a cursor, then move the pointer over the test area.</p>
        <div className="studio-kit ds-study-controls">
          <SegmentedControl<CursorMode> label="Cursor" options={cursors} value={cursor} onValueChange={setCursor} />
        </div>
        <p className="ds-study-stage ds-cursor-stage" style={{ cursor }}>Pointer test area</p>
      </section>
      <section className="ds-tool-card">
        <h4>Responsive type</h4>
        <p>Change the type size and see how the line wraps.</p>
        <p className="ds-type-sample" style={{ fontSize: typeSize }}>Make it clear.</p>
        <label className="ds-tool-range">Text size <span className="ds-range-value" aria-hidden="true">{typeSize}px</span>
          <input type="range" min={24} max={72} value={typeSize} onChange={(event) => setTypeSize(Number(event.target.value))} />
        </label>
      </section>
      <section className="ds-tool-card">
        <h4>Interface settings</h4>
        <p>Change the appearance and feedback of the sample control.</p>
        <div className="studio-kit ds-study-settings">
          <ToggleSwitch label="Show grid" checked={grid} onCheckedChange={setGrid} />
          <ToggleSwitch label="Increase contrast" checked={contrast} onCheckedChange={setContrast} />
          <ToggleSwitch label="Play click sound" checked={sound} onCheckedChange={setSound} />
          <div className="studio-kit ds-study-stage ds-settings-stage" data-theme={contrast ? 'dark' : undefined} data-grid={grid || undefined}>
            <ActionButton onClick={() => { if (sound) playClick(); }}>Test feedback</ActionButton>
          </div>
        </div>
      </section>
    </div>
  );
}
