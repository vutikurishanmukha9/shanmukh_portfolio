import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { SectionWrapper } from '@/components/ui/section-wrapper';

const benchmarkCommand = 'contextly index --repo ./enterprise-rag --ast-depth 3 --optimize';

const benchmarkOutput = [
  '[info] Initializing Tree-Sitter parser for Python & TypeScript grammars...',
  '[info] Scanned 48 source files • Parsed 1,842 symbols in 14.2ms',
  '[cache] Generated symbol reference DAG: 3,910 edges resolved',
  '[vector] Stored 384-dim dense embeddings in FAISS index (latency: 18ms)',
  '✔ Context kernel ready on localhost:7841 • Sub-15ms injection active',
];

const principles = [
  {
    title: 'Deterministic Over Heuristic',
    description: 'Prefer formal grammars, typed contracts, and AST symbol graphs before relying on probabilistic models.',
  },
  {
    title: 'Columnar & Asynchronous First',
    description: 'Utilize memory-mapped Arrow buffers, Polars vectorization, and non-blocking worker pools to sustain 80k+ ops/sec.',
  },
  {
    title: 'Exhaustive Test Coverage',
    description: 'Comprehensive unit, integration, and contract validation before every merge. 94%+ code coverage guaranteed.',
  },
];

export const AboutSection = () => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  async function copyBenchmark() {
    try {
      await navigator.clipboard.writeText(benchmarkCommand);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
  }

  return (
    <SectionWrapper id="about">
      <div className="container">
        <div className="portfolio-section-intro about-intro">
          <p className="portfolio-label portfolio-section-label">SYSTEMS MANIFESTO</p>
          <h2>From Silicon Intuition to Distributed Intelligence</h2>
          <p>Why deterministic correctness, compiler-level efficiency, and zero-compromise test discipline matter more than AI hype.</p>
        </div>

        <ul className="about-proof" aria-label="Engineering credentials">
          <li><a href="#projects"><strong>541+</strong><span>Automated Tests</span><ArrowUpRight size={16} aria-hidden="true" /></a></li>
          <li><a href="#certifications"><strong>AWS</strong><span>Certified</span><ArrowUpRight size={16} aria-hidden="true" /></a></li>
          <li><a href="#publications"><strong>IEEE EAIC</strong><span>Author</span><ArrowUpRight size={16} aria-hidden="true" /></a></li>
        </ul>

        <div className="about-spread">
          <div className="about-essay">
            <p className="about-lead">
              My engineering discipline began in hardware and telecommunications—analyzing transistor logic, clock domains, and bus bandwidth. That low-level intuition fundamentally shapes how I build distributed software: treating memory allocations, network packets, and CPU cache-lines with absolute respect.
            </p>

            <div className="about-methods">
              <div>
                <h3>Code as Data</h3>
                <p>Instead of slicing code into blind string chunks, I parse source files into Abstract Syntax Trees (Tree-Sitter) to yield 100% deterministic symbol graphs for LLMs.</p>
              </div>
              <div>
                <h3>High-Throughput ETL</h3>
                <p>Architecting columnar Apache Arrow and Polars pipelines with Celery distributed workers, processing 85k rows/sec with hybrid BM25 + FAISS vector search.</p>
              </div>
            </div>

            <p>Untested software is unverified software. Across systems like HeartOut and GetReport, I treat comprehensive test suites (541+ automated unit and integration specs) not as bureaucratic overhead, but as the foundational bedrock of fearless shipping.</p>
          </div>

          <aside className="about-principles">
            <p className="portfolio-label">Architectural Tenets</p>
            <h3>How I Architect &amp; Ship Software</h3>
            <dl>
              {principles.map(({ title, description }) => (
                <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
              ))}
            </dl>
            <div className="about-availability">
              <span>Location: Hyderabad, India</span>
              <span>Available for High-Impact Teams</span>
            </div>
          </aside>
        </div>

        <div className="about-benchmark">
          <div>
            <p className="portfolio-label">Automated Verification Console</p>
            <h3>Context-Ly Code Intelligence Benchmark Run</h3>
            <button type="button" onClick={copyBenchmark} className="portfolio-text-link">
              {copyStatus === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              {copyStatus === 'copied' ? 'Copied' : 'Copy Command'}
            </button>
            <span className="about-copy-status" role="status">{copyStatus === 'failed' ? 'Select and copy the command from the console.' : ''}</span>
          </div>
          <div className="system-console">
            <div className="system-console-toolbar">
              <span>zsh - contextly daemon v0.2.4</span>
              <span className="system-console-status">Benchmark output</span>
            </div>
            <div className="system-console-body">
              <code className="system-command">$ {benchmarkCommand}</code>
              {benchmarkOutput.map(line => <code key={line}>{line}</code>)}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
