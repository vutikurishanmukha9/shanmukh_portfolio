import { useRef } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X, Download, FileText, ExternalLink, CheckCircle2, Award, Briefcase, GraduationCap } from 'lucide-react';


interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal = ({ isOpen, onClose }: ResumeModalProps) => {
  const trigger = useRef<HTMLElement | null>(null);

  const handleDownload = () => {
    window.open('mailto:vutikurishanmukh17@gmail.com?subject=Resume%20Request%20-%20Shanmukh%20Vutikuri', '_blank');
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-background/85" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-50 flex max-h-[85dvh] w-[calc(100%_-_2rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-lg border border-border bg-card shadow-2xl"
          aria-describedby={undefined}
          onOpenAutoFocus={() => {
            trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            trigger.current?.focus();
          }}
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between px-3 sm:px-6 py-2 sm:py-4 border-b border-border bg-muted/30 gap-2">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <div className="hidden sm:flex size-9 rounded-xl border border-border bg-card items-center justify-center text-primary shrink-0 shadow-xs">
                <FileText className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <Dialog.Title className="text-xs sm:text-sm font-semibold tracking-tight text-foreground">
                  Technical Profile & CV
                </Dialog.Title>
                <p className="text-[10px] sm:text-xs font-mono text-muted-foreground [overflow-wrap:anywhere]">Shanmukh_Vutikuri_CV.pdf</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={handleDownload}
                className="group/btn min-h-11 text-[11px] sm:text-xs font-mono inline-flex items-center gap-1.5 sm:gap-2 pl-2.5 sm:pl-3 pr-1 sm:pr-1.5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground shadow-xs transition-colors cursor-pointer"
              >
                <span>Request PDF</span>
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-black/15 dark:bg-white/20 flex items-center justify-center transition-transform duration-200 group-hover/btn:translate-y-0.5 shrink-0">
                  <Download className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                </span>
              </button>
              <Dialog.Close
                className="inline-flex size-11 items-center justify-center rounded-lg border border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer shadow-xs"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </Dialog.Close>
            </div>
          </div>

          {/* Modal Body */}
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-5 sm:space-y-6">
            {/* Header Info */}
            <div className="border-b border-border pb-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h2 className="text-2xl font-head font-bold text-foreground">
                  Shanmukh Vutikuri
                </h2>
                <span className="px-2.5 py-0.5 rounded-full border border-primary/20 bg-primary/10 text-primary font-mono text-xs font-medium">
                  Available for Hire
                </span>
              </div>
              <p className="text-xs font-mono text-primary font-medium mb-3">
                AI Systems Engineer • Backend Architect • Cloud Practitioner
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                B.Tech in Electronics & Communication Engineering specializing in production RAG systems, asynchronous task queues (Celery/Redis), vector retrieval (FAISS), and high-throughput cloud microservices on AWS.
              </p>
            </div>

            {/* Core Competencies Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-xl border border-border bg-muted/30">
                <div className="flex items-center gap-2 mb-2 text-foreground font-head font-semibold text-xs">
                  <Briefcase className="w-4 h-4 text-primary shrink-0" />
                  <span>Engineering</span>
                </div>
                <p className="text-xs text-muted-foreground font-mono leading-relaxed">
                  Python, FastAPI, TypeScript, React, PostgreSQL, Docker, Redis, Celery, CI/CD.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-border bg-muted/30">
                <div className="flex items-center gap-2 mb-2 text-foreground font-head font-semibold text-xs">
                  <Award className="w-4 h-4 text-primary shrink-0" />
                  <span>AI & Data</span>
                </div>
                <p className="text-xs text-muted-foreground font-mono leading-relaxed">
                  Hybrid RAG, FAISS Vector Search, PySpark, Scikit-learn, Pandas, Data Intelligence.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-border bg-muted/30">
                <div className="flex items-center gap-2 mb-2 text-foreground font-head font-semibold text-xs">
                  <GraduationCap className="w-4 h-4 text-primary shrink-0" />
                  <span>Credentials</span>
                </div>
                <p className="text-xs text-muted-foreground font-mono leading-relaxed">
                  AWS Certified Cloud Practitioner, Peer-Reviewed IEEE Author, 10+ Shipped Products.
                </p>
              </div>
            </div>

            {/* Highlights List */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground">
                Verified Technical Highlights
              </h4>
              <ul className="space-y-2 text-sm text-foreground font-sans">
                <li className="flex items-start gap-2.5 p-3 rounded-xl border border-border bg-card">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span><strong>HeartOut:</strong> Anonymous emotional expression platform with 541+ automated unit and integration tests and automated CI/CD deployment.</span>
                </li>
                <li className="flex items-start gap-2.5 p-3 rounded-xl border border-border bg-card">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span><strong>GetReport:</strong> Hybrid RAG document intelligence engine combining dense vector retrieval with keyword ranking, Celery task workers, and AWS S3 artifact staging.</span>
                </li>
                <li className="flex items-start justify-between gap-2.5 p-3 rounded-xl border border-border bg-card">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span><strong>IEEE Published Researcher:</strong> First author on edge sensor intelligence and spatial occupancy analytics published at IEEE EAIC 2025 (NIT Jalandhar).</span>
                  </div>
                  <a
                    href="https://ieeexplore.ieee.org/document/11101373"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 p-1 rounded-md text-muted-foreground hover:text-primary hover:bg-muted transition-colors"
                    title="View IEEE Xplore Publication"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer Bar */}
          <div className="px-6 py-3.5 border-t border-border bg-muted/30 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs font-mono text-muted-foreground">
            <span>Direct: vutikurishanmukh17@gmail.com</span>
            <a
              href="https://linkedin.com/in/shanmukha-vutikuri"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5"
            >
              <span>LinkedIn Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
