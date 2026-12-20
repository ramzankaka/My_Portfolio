import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, X } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ProjectLightboxProps {
  project: PortfolioProject | null;
  totalCount: number;
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectLightbox({
  project,
  totalCount,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: ProjectLightboxProps) {
  const [copiedClone, setCopiedClone] = useState(false);

  useEffect(() => {
    setCopiedClone(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  const cloneCommand = `git clone ${project.cloneUrl}`;

  const handleCopyClone = async () => {
    try {
      await navigator.clipboard.writeText(cloneCommand);
      setCopiedClone(true);
      window.setTimeout(() => setCopiedClone(false), 2200);
    } catch {
      setCopiedClone(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#0D0D0C]/80 backdrop-blur-sm p-4 sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      onClick={onClose}
    >
      <div
        className="animate-surface-enter relative w-full max-w-4xl rounded-2xl bg-[#FFFFFF] dark:bg-[#141413] text-[#141413] dark:text-[#F2F2EE] border border-[#E2E2DD] dark:border-[#2A2A28] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-4 border-b border-[#E2E2DD] dark:border-[#2A2A28]">
          <div className="flex items-center gap-2 text-xs text-[#595954] dark:text-[#A3A39E] truncate">
            <span className="font-mono-tabular">
              {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.repoHandle}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#141413] dark:text-[#F2F2EE] hover:bg-[#F0F0EC] dark:hover:bg-[#222220] transition-colors focus-visible:outline-2 focus-visible:outline-[#2563EB] shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* High-res project visual */}
        <div className="aspect-[16/9] w-full bg-[#ECECE8] dark:bg-[#1C1C1A] overflow-hidden">
          <ResilientImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Repository details */}
        <div className="p-6 sm:p-8 lg:p-10 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-7 space-y-4">
              <p className="text-xs text-[#595954] dark:text-[#A3A39E]">
                {project.category} <span aria-hidden="true">·</span> {project.platform}
              </p>
              <h2
                id="lightbox-project-title"
                className="font-display text-3xl sm:text-4xl font-normal tracking-tight leading-tight"
              >
                {project.title}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#3F3F3B] dark:text-[#C9C9C3]">
                {project.overview}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  Open on GitHub
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="md:col-span-5 space-y-4">
              <h3 className="text-xs font-semibold text-[#595954] dark:text-[#A3A39E]">
                Repository Notes
              </h3>
              <ul className="divide-y divide-[#E2E2DD] dark:divide-[#2A2A28] border-t border-b border-[#E2E2DD] dark:border-[#2A2A28] text-sm">
                {project.highlights.map((item) => (
                  <li key={item} className="py-2.5 text-[#262624] dark:text-[#E5E5E0]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Clone command row */}
          <div className="rounded-xl border border-[#E2E2DD] dark:border-[#2A2A28] bg-[#F6F6F4] dark:bg-[#191917] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <p className="text-xs text-[#595954] dark:text-[#A3A39E]">
                Clone with Git
              </p>
              <code className="block font-mono-tabular text-xs sm:text-[13px] text-[#141413] dark:text-[#F2F2EE] truncate">
                {cloneCommand}
              </code>
            </div>
            <button
              type="button"
              onClick={handleCopyClone}
              className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-[#D4D4CE] dark:border-[#32322F] bg-[#FFFFFF] dark:bg-[#111110] px-3.5 py-2 text-xs font-medium text-[#141413] dark:text-[#F2F2EE] hover:bg-[#EAEAE5] dark:hover:bg-[#222220] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2563EB]"
            >
              {copiedClone ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy URL
                </>
              )}
            </button>
          </div>

          {/* Prev / Next footer controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#E2E2DD] dark:border-[#2A2A28]">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-[#D4D4CE] dark:border-[#32322F] text-[#141413] dark:text-[#F2F2EE] hover:bg-[#F2F2EE] dark:hover:bg-[#1E1E1C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2563EB]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Previous project
            </button>

            <span className="hidden sm:inline text-xs text-[#6B6B65] dark:text-[#8E8E88]">
              Use arrow keys to browse or Esc to close
            </span>

            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-[#141413] dark:bg-[#F2F2EE] text-[#FFFFFF] dark:text-[#0D0D0C] hover:bg-[#2563EB] dark:hover:bg-[#2563EB] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2563EB]"
            >
              Next project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
