import { useEffect, useRef, useState } from 'react';
import { Check, ChevronUp, Copy, Download, FileJson, FileText, X } from 'lucide-react';
import { PROFILE, PROJECT_META, type ProjectModule } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';
import { PrototypeSandbox } from './PrototypeSandbox';

type ModalTab = 'overview' | 'prototype';

interface ProjectModalProps {
  module: ProjectModule | null;
  onClose: () => void;
}

function buildExportJson(module: ProjectModule): string {
  const payload = {
    project: PROJECT_META.title,
    type: PROJECT_META.type,
    author: PROFILE.name,
    role: PROFILE.shortRole,
    contact: PROFILE.email,
    fullStack: PROJECT_META.stack,
    projectHighlights: PROJECT_META.highlights,
    selectedModule: {
      id: module.id,
      title: module.title,
      subtitle: module.subtitle,
      category: module.category,
      tools: module.tools,
      description: module.description,
      implementationNotes: module.details,
    },
    exportedAt: new Date().toISOString(),
  };

  return JSON.stringify(payload, null, 2);
}

function buildSummaryText(module: ProjectModule): string {
  const lines = [
    `${PROJECT_META.title} — ${PROJECT_META.type}`,
    `Author: ${PROFILE.name} (${PROFILE.email})`,
    '',
    `Selected Module: ${module.title} (${module.subtitle})`,
    `Module Tools: ${module.tools.join(', ')}`,
    module.description,
    '',
    'Implementation Notes:',
    ...module.details.map((note) => `- ${note}`),
    '',
    `Full Project Stack: ${PROJECT_META.stack.join(', ')}`,
    '',
    'Key Project Highlights:',
    ...PROJECT_META.highlights.map((highlight) => `- ${highlight}`),
  ];

  return lines.join('\n');
}

function triggerFileDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function ProjectModal({ module, onClose }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const [exportOpen, setExportOpen] = useState(false);
  const [feedback, setFeedback] = useState<string>('');
  const exportMenuRef = useRef<HTMLDivElement>(null);
  const feedbackTimerRef = useRef<number | null>(null);

  const showFeedback = (message: string) => {
    setFeedback(message);
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      setFeedback('');
      feedbackTimerRef.current = null;
    }, 2400);
  };

  useEffect(() => {
    setActiveTab('overview');
    setExportOpen(false);
    setFeedback('');
  }, [module?.id]);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!module) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (exportOpen) {
          setExportOpen(false);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [module, onClose, exportOpen]);

  useEffect(() => {
    if (!exportOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (
        exportMenuRef.current &&
        !exportMenuRef.current.contains(event.target as Node)
      ) {
        setExportOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [exportOpen]);

  if (!module) return null;

  const baseFileName = `tutor-finding-platform-${module.id}`;

  const handleDownloadJson = () => {
    triggerFileDownload(
      `${baseFileName}.json`,
      buildExportJson(module),
      'application/json;charset=utf-8'
    );
    setExportOpen(false);
    showFeedback('JSON downloaded');
  };

  const handleDownloadText = () => {
    triggerFileDownload(
      `${baseFileName}-summary.txt`,
      buildSummaryText(module),
      'text/plain;charset=utf-8'
    );
    setExportOpen(false);
    showFeedback('Summary downloaded');
  };

  const handleCopySummary = async () => {
    const summary = buildSummaryText(module);
    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = summary;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setExportOpen(false);
    showFeedback('Summary copied');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-[2px] sm:p-6"
      onClick={onClose}
    >
      <div
        className={`modal-panel relative max-h-[90vh] w-full overflow-y-auto bg-white shadow-[0_24px_60px_-20px_rgba(17,17,19,0.45)] transition-[max-width] duration-200 ${
          activeTab === 'prototype' ? 'max-w-3xl' : 'max-w-2xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 border-b border-hairline bg-white/95 backdrop-blur-sm">
          <div className="flex items-center justify-between px-5 py-4 sm:px-7">
            <div className="min-w-0 pr-4">
              <p className="text-xs font-medium text-accent">
                {PROJECT_META.title} <span aria-hidden="true">·</span> {module.subtitle}
              </p>
              <h3
                id="project-modal-title"
                className="mt-0.5 font-display text-2xl font-medium text-ink sm:text-[28px]"
              >
                {module.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-hairline text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Modal view tabs: Overview & Live Prototype */}
          <div
            role="tablist"
            aria-label="Project preview tabs"
            className="flex gap-2 px-5 sm:px-7"
          >
            {[
              { id: 'overview' as const, label: 'Overview' },
              { id: 'prototype' as const, label: 'Live Prototype' },
            ].map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setExportOpen(false);
                  }}
                  className={`relative min-h-[42px] px-2 pb-2.5 pt-1 text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap transition-colors ${
                    selected ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {tab.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2px] bg-accent transition-transform duration-200 ${
                      selected ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {activeTab === 'overview' ? (
          <div className="filter-card-enter">
            <ProjectArtwork variant={module.artworkVariant} compact={false} />

            <div className="px-5 pb-2 pt-5 sm:px-7 sm:pt-7">
              <p className="text-[15px] leading-relaxed text-ink-muted">
                {module.description}
              </p>

              <div className="mt-6 border-t border-hairline pt-5">
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                  Implementation Notes
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink">
                  {module.details.map((line) => (
                    <li key={line} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-hairline pt-5">
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                  Full Project Stack
                </h4>
                <p className="mt-2 text-sm text-ink-muted">
                  {PROJECT_META.stack.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="px-5 pb-2 pt-5 sm:px-7 sm:pt-7">
            <PrototypeSandbox key={module.id} variant={module.artworkVariant} />
          </div>
        )}

        {/* Shared footer action bar with Export menu */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline px-5 py-4 sm:px-7 sm:py-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <div ref={exportMenuRef} className="relative">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={exportOpen}
                onClick={() => setExportOpen((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-ink/25 bg-white px-4 py-2.5 text-xs font-semibold tracking-wide text-ink whitespace-nowrap btn-secondary-glow"
              >
                <Download className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Export</span>
                <ChevronUp
                  className={`h-3.5 w-3.5 text-ink-subtle transition-transform duration-200 ${
                    exportOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {exportOpen && (
                <div
                  role="menu"
                  aria-label="Export project details"
                  className="filter-card-enter absolute bottom-full left-0 z-30 mb-2 w-52 rounded-[2px] border border-hairline bg-white py-1 shadow-[0_14px_34px_-14px_rgba(17,17,19,0.28)]"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleDownloadJson}
                    className="flex min-h-[42px] w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-medium text-ink transition-colors hover:bg-surface hover:text-accent"
                  >
                    <FileJson className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>Download JSON</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleDownloadText}
                    className="flex min-h-[42px] w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-medium text-ink transition-colors hover:bg-surface hover:text-accent"
                  >
                    <FileText className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>Download Summary (.txt)</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleCopySummary}
                    className="flex min-h-[42px] w-full items-center gap-2.5 border-t border-hairline/80 px-3.5 py-2 text-left text-xs font-medium text-ink transition-colors hover:bg-surface hover:text-accent"
                  >
                    <Copy className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>Copy Summary Text</span>
                  </button>
                </div>
              )}
            </div>

            {feedback && (
              <span
                role="status"
                aria-live="polite"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-accent"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{feedback}</span>
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setActiveTab(activeTab === 'overview' ? 'prototype' : 'overview');
                setExportOpen(false);
              }}
              className="min-h-[44px] rounded-[2px] border border-ink/25 bg-white px-4 py-2.5 text-xs font-semibold tracking-wide text-ink whitespace-nowrap btn-secondary-glow"
            >
              {activeTab === 'overview' ? 'Try Live Prototype' : 'Back to Overview'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-[2px] bg-ink px-5 py-2.5 text-xs font-semibold tracking-wide text-white whitespace-nowrap btn-primary-glow"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
