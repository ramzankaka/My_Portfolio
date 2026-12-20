import { useEffect } from 'react';
import { ArrowUpRight, Printer, X } from 'lucide-react';
import { EDUCATION, PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#0D0D0C]/80 backdrop-blur-sm p-4 sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-surface-enter relative w-full max-w-3xl rounded-2xl bg-[#FFFFFF] dark:bg-[#141413] text-[#141413] dark:text-[#F2F2EE] border border-[#E2E2DD] dark:border-[#2A2A28] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-4 border-b border-[#E2E2DD] dark:border-[#2A2A28]">
          <span className="text-xs font-medium text-[#595954] dark:text-[#A3A39E]">
            Student Profile & CV
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border border-[#D4D4CE] dark:border-[#32322F] hover:bg-[#F2F2EE] dark:hover:bg-[#1E1E1C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2563EB]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close profile summary"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#141413] dark:text-[#F2F2EE] hover:bg-[#F0F0EC] dark:hover:bg-[#222220] transition-colors focus-visible:outline-2 focus-visible:outline-[#2563EB]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-10 space-y-8">
          <div className="space-y-1.5 border-b border-[#E2E2DD] dark:border-[#2A2A28] pb-6">
            <h2
              id="resume-modal-title"
              className="font-display text-3xl font-normal tracking-tight"
            >
              {PROFILE.fullName}
            </h2>
            <p className="text-sm text-[#3F3F3B] dark:text-[#C9C9C3]">{PROFILE.title}</p>
            <p className="text-xs text-[#595954] dark:text-[#A3A39E] pt-1">
              {PROFILE.location} <span aria-hidden="true">·</span> {PROFILE.email}{' '}
              <span aria-hidden="true">·</span> {PROFILE.githubHandle}
            </p>
          </div>

          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-[#141413] dark:text-[#F2F2EE]">
              Education
            </h3>
            {EDUCATION.map((item) => (
              <div key={item.institution} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-[#141413] dark:text-[#F2F2EE]">
                    {item.degree}
                  </p>
                  <p className="font-mono-tabular text-xs text-[#595954] dark:text-[#A3A39E]">
                    {item.status}
                  </p>
                </div>
                <p className="text-xs text-[#595954] dark:text-[#A3A39E]">
                  {item.institution} <span aria-hidden="true">·</span> {item.location}
                </p>
                <p className="text-sm leading-relaxed text-[#3F3F3B] dark:text-[#C9C9C3] pt-1">
                  {item.summary}
                </p>
              </div>
            ))}
          </section>

          <section className="space-y-4 pt-6 border-t border-[#E2E2DD] dark:border-[#2A2A28]">
            <h3 className="text-sm font-semibold text-[#141413] dark:text-[#F2F2EE]">
              Skills & Interests
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SKILLS.map((skill) => (
                <div key={skill.number} className="space-y-1">
                  <p className="text-sm font-medium text-[#141413] dark:text-[#F2F2EE]">
                    {skill.number}. {skill.title}
                  </p>
                  <p className="text-xs text-[#595954] dark:text-[#A3A39E]">
                    {skill.status} <span aria-hidden="true">·</span> {skill.tags}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4 pt-6 border-t border-[#E2E2DD] dark:border-[#2A2A28]">
            <h3 className="text-sm font-semibold text-[#141413] dark:text-[#F2F2EE]">
              GitHub Projects
            </h3>
            <div className="divide-y divide-[#E2E2DD] dark:divide-[#2A2A28]">
              {PROJECTS.map((project) => (
                <div key={project.id} className="py-3 first:pt-0 last:pb-0 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-[#141413] dark:text-[#F2F2EE]">
                      {project.title}
                    </p>
                    <p className="text-xs text-[#595954] dark:text-[#A3A39E]">
                      {project.repoHandle}
                    </p>
                  </div>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline underline-offset-4"
                  >
                    Repository
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
