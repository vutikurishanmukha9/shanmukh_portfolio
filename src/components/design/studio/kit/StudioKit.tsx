// SPDX-License-Identifier: MIT
'use client';

import { useId } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './studio-kit.css';

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'quiet';
  busy?: boolean;
};

export function ActionButton({
  variant = 'primary', busy, disabled, type = 'button', className, children, ...props
}: ActionButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={['sk-button', className].filter(Boolean).join(' ')}
      data-variant={variant}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
    >
      {children}
    </button>
  );
}

interface ToggleSwitchProps {
  label: string;
  description?: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
}

export function ToggleSwitch({ label, description, checked, onCheckedChange, disabled }: ToggleSwitchProps) {
  const id = useId();

  return (
    <label className="sk-switch">
      <span id={id}>{label}</span>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        aria-labelledby={id}
        aria-describedby={description ? `${id}-help` : undefined}
        onChange={(event) => onCheckedChange(event.target.checked)}
      />
      <span className="sk-switch-track" aria-hidden="true" />
      {description && <small id={`${id}-help`}>{description}</small>}
    </label>
  );
}

interface SegmentedControlProps<Value extends string> {
  label: string;
  name?: string;
  options: readonly { value: Value; label: string; disabled?: boolean }[];
  value: Value;
  onValueChange: (value: Value) => void;
}

export function SegmentedControl<Value extends string>({
  label, name, options, value, onValueChange,
}: SegmentedControlProps<Value>) {
  const id = useId();

  return (
    <fieldset className="sk-segments">
      <legend>{label}</legend>
      <div className="sk-segment-options">
        {options.map((option) => (
          <label key={option.value}>
            <input
              name={name ?? id}
              type="radio"
              value={option.value}
              checked={value === option.value}
              disabled={option.disabled}
              onChange={() => onValueChange(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Disclosure({ label, children, initiallyOpen }: {
  label: string;
  children: ReactNode;
  initiallyOpen?: boolean;
}) {
  return (
    <details className="sk-disclosure" open={initiallyOpen}>
      <summary>{label}<span aria-hidden="true" /></summary>
      <div className="sk-disclosure-body">{children}</div>
    </details>
  );
}

export function StatusBadge({ tone = 'neutral', children }: {
  tone?: 'neutral' | 'success' | 'warning' | 'danger';
  children: ReactNode;
}) {
  return <span className="sk-badge" data-tone={tone}>{children}</span>;
}

export function EmptyState({ title, description, action }: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="sk-empty">
      <span className="sk-empty-icon" aria-hidden="true">+</span>
      <p className="sk-title">{title}</p>
      <p className="sk-description">{description}</p>
      {action && <div>{action}</div>}
    </div>
  );
}

export function StepList({ label, steps, current }: {
  label: string;
  steps: readonly string[];
  current: number;
}) {
  return (
    <ol className="sk-steps" aria-label={label} role="list">
      {steps.map((step, index) => (
        <li key={index} data-complete={index < current || undefined} aria-current={index === current ? 'step' : undefined}>
          <span className="sk-step-marker" aria-hidden="true">{index < current ? '✓' : index + 1}</span>
          <span>{step}{index < current && <span className="sk-visually-hidden"> (complete)</span>}</span>
        </li>
      ))}
    </ol>
  );
}

export function BezelCard({ title, description, children }: {
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="sk-bezel">
      <div className="sk-bezel-inner">
        <p className="sk-title">{title}</p>
        {description && <p className="sk-description">{description}</p>}
        {children && <div className="sk-bezel-content">{children}</div>}
      </div>
    </div>
  );
}

export function Breadcrumbs({ label = 'Breadcrumb', items }: {
  label?: string;
  items: readonly { label: string; href: string }[];
}) {
  return (
    <nav aria-label={label} className="sk-breadcrumbs">
      <ol role="list">
        {items.map((item, index) => (
          <li key={index}>
            {index > 0 && <span aria-hidden="true">/</span>}
            {index === items.length - 1
              ? <span aria-current="page">{item.label}</span>
              : <a href={item.href}>{item.label}</a>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
