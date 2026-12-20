import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import {
  EDUCATION,
  PROFILE,
  PROFILE_HIGHLIGHTS,
  PROJECTS,
  SKILLS,
  type PortfolioProject,
} from './data/portfolioData';
import { ResilientImage } from './components/ResilientImage';
import { ProjectLightbox } from './components/ProjectLightbox';
import { ResumeModal } from './components/ResumeModal';

interface SavedInquiry {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY_INQUIRIES = 'ramzan_portfolio_inquiries_v1';
const STORAGE_KEY_THEME = 'ramzan_portfolio_theme_v1';

const INQUIRY_TOPICS = [
  'Collaboration',
  'Project Feedback',
  'Web & Security',
  'Say Hello',
];

const MARQUEE_PHRASES = [
  'Computer Science',
  'C++ Programming',
  'GitHub Projects',
  'Web Development',
  'Cybersecurity',
  'University of Sahiwal',
];

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_THEME);
      if (stored === 'dark') return true;
      if (stored === 'light') return false;
      return false;
    } catch {
      return false;
    }
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null,
  );
  const [openSkill, setOpenSkill] = useState<string>('01');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState(false);
  const [showSavedInquiries, setShowSavedInquiries] = useState(false);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_INQUIRIES);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Sync Tailwind v4 `.dark` class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEY_THEME, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage quota errors
    }
  }, [isDark]);

  // Persist inquiries locally
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY_INQUIRIES,
        JSON.stringify(savedInquiries),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [savedInquiries]);

  const selectedProjectIndex = useMemo(() => {
    if (!selectedProjectId) return -1;
    return PROJECTS.findIndex((p) => p.id === selectedProjectId);
  }, [selectedProjectId]);

  const selectedProject: PortfolioProject | null =
    selectedProjectIndex >= 0 ? PROJECTS[selectedProjectIndex] : null;

  const handleOpenProject = (projectId: string) => {
    setSelectedProjectId(projectId);
  };

  const handlePrevProject = () => {
    if (PROJECTS.length === 0 || selectedProjectIndex < 0) return;
    const prevIdx =
      (selectedProjectIndex - 1 + PROJECTS.length) % PROJECTS.length;
    setSelectedProjectId(PROJECTS[prevIdx].id);
  };

  const handleNextProject = () => {
    if (PROJECTS.length === 0 || selectedProjectIndex < 0) return;
    const nextIdx = (selectedProjectIndex + 1) % PROJECTS.length;
    setSelectedProjectId(PROJECTS[nextIdx].id);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleSubmitInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please fill in your name, email address, and message.');
      setFormSuccess(false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      setFormSuccess(false);
      return;
    }

    const entry: SavedInquiry = {
      id: `${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      topic,
      message: trimmedMessage,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    setSavedInquiries((prev) => [entry, ...prev]);
    setName('');
    setEmail('');
    setMessage('');
    setFormError(null);
    setFormSuccess(true);
  };

  const handleClearInquiries = () => {
    setSavedInquiries([]);
    setShowSavedInquiries(false);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F6F4] text-[#141413] dark:bg-[#0D0D0C] dark:text-[#F2F2EE] transition-colors duration-200">
      {/* Top Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 border-b border-[#E2E2DD] dark:border-[#242422] bg-[#F6F6F4]/92 dark:bg-[#0D0D0C]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#top"
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#141413] dark:text-[#F2F2EE] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2563EB] rounded-sm"
          >
            {PROFILE.fullName}
          </a>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52524E] dark:text-[#A8A8A2]"
          >
            <a
              href="#projects"
              className="hover:text-[#141413] dark:hover:text-[#F2F2EE] hover:underline underline-offset-4 decoration-[#2563EB] transition-colors whitespace-nowrap shrink-0"
            >
              Projects
            </a>
            <a
              href="#about"
              className="hover:text-[#141413] dark:hover:text-[#F2F2EE] hover:underline underline-offset-4 decoration-[#2563EB] transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#education"
              className="hover:text-[#141413] dark:hover:text-[#F2F2EE] hover:underline underline-offset-4 decoration-[#2563EB] transition-colors whitespace-nowrap shrink-0"
            >
              Education
            </a>
            <a
              href="#skills"
              className="hover:text-[#141413] dark:hover:text-[#F2F2EE] hover:underline underline-offset-4 decoration-[#2563EB] transition-colors whitespace-nowrap shrink-0"
            >
              Skills
            </a>
          </nav>

          {/* Zone 3: 1 primary action (desktop) + compact mobile menu trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#141413] dark:bg-[#F2F2EE] px-4 py-2 text-xs font-semibold text-[#FFFFFF] dark:text-[#0D0D0C] hover:bg-[#2563EB] dark:hover:bg-[#2563EB] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg text-[#141413] dark:text-[#F2F2EE] hover:bg-[#EAEAE5] dark:hover:bg-[#1E1E1C] transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation sheet */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#E2E2DD] dark:border-[#242422] bg-[#F6F6F4] dark:bg-[#0D0D0C] px-6 py-4 flex flex-col gap-1"
          >
            {[
              { id: 'projects', label: 'Projects' },
              { id: 'about', label: 'About' },
              { id: 'education', label: 'Education' },
              { id: 'skills', label: 'Skills' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="flex min-h-[44px] w-full items-center justify-between text-left text-base font-medium text-[#141413] dark:text-[#F2F2EE] hover:text-[#2563EB] transition-colors"
              >
                {item.label}
                <ArrowUpRight className="h-4 w-4 opacity-50" aria-hidden="true" />
              </button>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        {/* Split-Screen Editorial Hero */}
        <section className="mx-auto max-w-7xl px-6 lg:px-10 pt-10 pb-14 lg:pt-14 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left column: Typography hierarchy */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-10 py-2">
              <div className="space-y-6">
                <p className="text-xs sm:text-[13px] font-medium text-[#52524E] dark:text-[#A8A8A2]">
                  {PROFILE.title} <span aria-hidden="true">·</span> {PROFILE.location}
                </p>

                <h1 className="font-display text-[clamp(2.4rem,4.75vw,4.15rem)] font-normal leading-[1.08] tracking-[-0.025em] text-[#141413] dark:text-[#F2F2EE] text-balance max-w-[16ch]">
                  {PROFILE.heroHeadline}
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-[#454541] dark:text-[#C5C5BF] max-w-[54ch]">
                  {PROFILE.heroLead}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  View Projects
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#141413] dark:text-[#F2F2EE] underline underline-offset-4 decoration-[#C4C4BC] dark:decoration-[#444440] hover:decoration-[#2563EB] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2563EB] rounded-sm"
                >
                  View Profile CV
                </button>
              </div>
            </div>

            {/* Right column: Full-height matching user portrait */}
            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="h-full aspect-[3/4] sm:max-w-md lg:max-w-none lg:aspect-[4/5] lg:min-h-[480px] lg:max-h-[560px] w-full overflow-hidden rounded-2xl bg-[#0D0D0C]">
                <ResilientImage
                  src={PROFILE.portrait}
                  alt={PROFILE.portraitAlt}
                  fallbackTitle={PROFILE.fullName}
                  className="h-full w-full object-cover object-[50%_20%]"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-column factual highlight row directly below hero split */}
          <div className="mt-14 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-b border-[#E2E2DD] dark:border-[#242422] py-8">
            {PROFILE_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="space-y-1.5">
                <p className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-[#141413] dark:text-[#F2F2EE]">
                  {item.value}
                </p>
                <p className="text-xs sm:text-[13px] leading-snug text-[#595954] dark:text-[#A3A39E] max-w-[24ch]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Subtle Marquee Section Divider */}
        <div
          aria-hidden="true"
          className="marquee-wrapper overflow-hidden border-b border-[#E2E2DD] dark:border-[#242422] bg-[#FFFFFF] dark:bg-[#121211] py-4 select-none"
        >
          <div className="marquee-track text-xs sm:text-sm font-medium text-[#595954] dark:text-[#8E8E88]">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 pr-8">
                {MARQUEE_PHRASES.map((phrase) => (
                  <span
                    key={`${dup}-${phrase}`}
                    className="flex items-center gap-8 whitespace-nowrap"
                  >
                    <span>{phrase}</span>
                    <span className="text-[#2563EB]">·</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Projects Section — GitHub Repositories */}
        <section
          id="projects"
          className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28 scroll-mt-16"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
            <div className="space-y-2.5 max-w-xl">
              <p className="text-xs font-medium text-[#595954] dark:text-[#A3A39E]">
                GitHub repositories <span aria-hidden="true">·</span> {PROFILE.githubHandle}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-balance">
                Featured projects
              </h2>
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#141413] dark:text-[#F2F2EE] underline underline-offset-4 decoration-[#C4C4BC] dark:decoration-[#444440] hover:decoration-[#2563EB] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              Browse GitHub profile
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col rounded-2xl bg-[#FFFFFF] dark:bg-[#141413] border border-[#E2E2DD] dark:border-[#242422] overflow-hidden transition-colors hover:border-[#BDBDB5] dark:hover:border-[#3A3A36]"
              >
                <button
                  type="button"
                  onClick={() => handleOpenProject(project.id)}
                  className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2563EB]"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#EAEAE5] dark:bg-[#1C1C1A]">
                    <ResilientImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-4 p-6 sm:p-7">
                    <div className="space-y-2.5">
                      <p className="text-xs text-[#595954] dark:text-[#A3A39E]">
                        {project.category} <span aria-hidden="true">·</span>{' '}
                        <span className="font-mono-tabular">{project.repoHandle}</span>
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-normal tracking-tight text-[#141413] dark:text-[#F2F2EE] group-hover:text-[#2563EB] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#4E4E4A] dark:text-[#B8B8B2] max-w-[54ch]">
                        {project.summary}
                      </p>
                    </div>
                  </div>
                </button>

                {/* Clean card footer with real actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E2DD] dark:border-[#242422] px-6 sm:px-7 py-4">
                  <button
                    type="button"
                    onClick={() => handleOpenProject(project.id)}
                    className="text-xs font-semibold text-[#141413] dark:text-[#F2F2EE] hover:text-[#2563EB] transition-colors whitespace-nowrap"
                  >
                    Project details
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    View on GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* About, Education & Skills */}
        <section
          id="about"
          className="border-t border-[#E2E2DD] dark:border-[#242422] bg-[#FFFFFF] dark:bg-[#111110] scroll-mt-16"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left column: Bio & quote */}
              <div className="lg:col-span-5 space-y-6">
                <p className="text-xs font-medium text-[#595954] dark:text-[#A3A39E]">
                  About me
                </p>

                <blockquote className="font-display italic text-2xl sm:text-[28px] font-normal leading-[1.3] tracking-tight text-[#141413] dark:text-[#F2F2EE] text-balance">
                  {PROFILE.quote}
                </blockquote>

                <div className="space-y-4 text-[15px] leading-[1.7] text-[#3F3F3B] dark:text-[#C5C5BF] max-w-[58ch]">
                  {PROFILE.aboutParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#E2E2DD] dark:border-[#242422] text-sm text-[#52524E] dark:text-[#A3A39E]">
                  {PROFILE.location}
                </div>
              </div>

              {/* Right column: Skills & Interests interactive accordion */}
              <div id="skills" className="lg:col-span-7 scroll-mt-24 space-y-6">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-[#595954] dark:text-[#A3A39E]">
                    Skills & interests
                  </p>
                  <h2 className="font-display text-3xl font-normal tracking-tight">
                    What I work with and explore
                  </h2>
                </div>

                <div className="divide-y divide-[#E2E2DD] dark:divide-[#242422] border-t border-b border-[#E2E2DD] dark:border-[#242422]">
                  {SKILLS.map((item) => {
                    const isOpen = openSkill === item.number;
                    return (
                      <div key={item.number}>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenSkill(isOpen ? '' : item.number)
                          }
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-4 py-5 text-left group focus-visible:outline-2 focus-visible:outline-[#2563EB] rounded-sm"
                        >
                          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                            <span className="font-mono-tabular text-xs text-[#6B6B65] dark:text-[#8E8E88]">
                              {item.number}.
                            </span>
                            <span className="font-display text-xl sm:text-2xl font-normal tracking-tight text-[#141413] dark:text-[#F2F2EE] group-hover:text-[#2563EB] transition-colors">
                              {item.title}
                            </span>
                            <span className="text-xs text-[#595954] dark:text-[#A3A39E]">
                              · {item.status}
                            </span>
                          </div>
                          <ChevronDown
                            aria-hidden="true"
                            className={`h-5 w-5 text-[#595954] dark:text-[#A3A39E] transition-transform duration-200 shrink-0 ${
                              isOpen ? 'rotate-180 text-[#2563EB]' : ''
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="pb-6 pl-9 pr-4 space-y-4">
                            <p className="text-[15px] leading-relaxed text-[#3F3F3B] dark:text-[#C5C5BF] max-w-[60ch]">
                              {item.summary}
                            </p>
                            <ul className="space-y-2 text-sm text-[#4E4E4A] dark:text-[#B8B8B2]">
                              {item.details.map((detail) => (
                                <li
                                  key={detail}
                                  className="flex items-start gap-2.5"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="text-[#2563EB] mt-0.5"
                                  >
                                    —
                                  </span>
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                            <p className="text-xs text-[#6B6B65] dark:text-[#8E8E88] pt-1">
                              {item.tags}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Education ledger */}
            <div
              id="education"
              className="mt-20 pt-14 border-t border-[#E2E2DD] dark:border-[#242422] scroll-mt-24"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
                <h3 className="font-display text-2xl sm:text-3xl font-normal tracking-tight">
                  Education
                </h3>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="text-sm font-medium text-[#2563EB] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  Open profile CV
                </button>
              </div>

              <div className="divide-y divide-[#E2E2DD] dark:divide-[#242422] border-t border-b border-[#E2E2DD] dark:border-[#242422]">
                {EDUCATION.map((row) => (
                  <div
                    key={row.institution}
                    className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-6 items-baseline"
                  >
                    <p className="md:col-span-3 font-mono-tabular text-xs text-[#595954] dark:text-[#A3A39E]">
                      {row.status}
                    </p>
                    <div className="md:col-span-4 space-y-1">
                      <p className="text-base font-semibold text-[#141413] dark:text-[#F2F2EE]">
                        {row.degree}
                      </p>
                      <p className="text-xs text-[#595954] dark:text-[#A3A39E]">
                        {row.institution} <span aria-hidden="true">·</span>{' '}
                        {row.location}
                      </p>
                    </div>
                    <p className="md:col-span-5 text-sm leading-relaxed text-[#4E4E4A] dark:text-[#B8B8B2]">
                      {row.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Connect Section */}
        <section
          id="contact"
          className="border-t border-[#E2E2DD] dark:border-[#242422] scroll-mt-16"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left: Direct contact info & real social links */}
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-4">
                  <p className="text-xs font-medium text-[#595954] dark:text-[#A3A39E]">
                    Get in touch
                  </p>
                  <h2 className="font-display text-3xl sm:text-5xl font-normal leading-[1.1] tracking-tight text-balance">
                    Let’s connect and build together.
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#454541] dark:text-[#C5C5BF] max-w-[46ch]">
                    Whether you want to talk about C++, collaborate on a project,
                    share feedback on my repositories, or connect over web
                    development and cybersecurity, feel free to reach out.
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#E2E2DD] dark:border-[#242422]">
                  <p className="text-xs text-[#595954] dark:text-[#A3A39E]">
                    Direct email
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-base sm:text-lg font-medium text-[#141413] dark:text-[#F2F2EE] hover:text-[#2563EB] transition-colors break-all"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#D4D4CE] dark:border-[#32322F] px-3 py-1.5 text-xs font-medium text-[#141413] dark:text-[#F2F2EE] hover:bg-[#EAEAE5] dark:hover:bg-[#1E1E1C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                    >
                      {emailCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2">
                  <p className="text-xs text-[#595954] dark:text-[#A3A39E]">
                    Elsewhere online
                  </p>
                  <div className="divide-y divide-[#E2E2DD] dark:divide-[#242422] border-t border-b border-[#E2E2DD] dark:border-[#242422]">
                    {PROFILE.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between py-3 text-sm text-[#141413] dark:text-[#F2F2EE] hover:text-[#2563EB] transition-colors"
                      >
                        <span>
                          <span className="font-medium">{social.label}</span>
                          <span className="ml-2 text-xs text-[#595954] dark:text-[#A3A39E]">
                            {social.handle}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-[#595954] dark:text-[#A3A39E] group-hover:text-[#2563EB] transition-colors"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Message form persisted in localStorage */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmitInquiry}
                  noValidate
                  className="rounded-2xl border border-[#E2E2DD] dark:border-[#242422] bg-[#FFFFFF] dark:bg-[#141413] p-6 sm:p-8 space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#3F3F3B] dark:text-[#C5C5BF]"
                      >
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ali Raza"
                        className="w-full min-h-[44px] rounded-lg border border-[#D4D4CE] dark:border-[#32322F] bg-[#F6F6F4] dark:bg-[#0F0F0E] px-3.5 py-2.5 text-sm text-[#141413] dark:text-[#F2F2EE] placeholder:text-[#8E8E88] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#3F3F3B] dark:text-[#C5C5BF]"
                      >
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full min-h-[44px] rounded-lg border border-[#D4D4CE] dark:border-[#32322F] bg-[#F6F6F4] dark:bg-[#0F0F0E] px-3.5 py-2.5 text-sm text-[#141413] dark:text-[#F2F2EE] placeholder:text-[#8E8E88] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-medium text-[#3F3F3B] dark:text-[#C5C5BF]">
                      Topic
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {INQUIRY_TOPICS.map((option) => {
                        const selected = topic === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setTopic(option)}
                            aria-pressed={selected}
                            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
                              selected
                                ? 'bg-[#141413] dark:bg-[#F2F2EE] text-[#FFFFFF] dark:text-[#0D0D0C]'
                                : 'bg-[#F6F6F4] dark:bg-[#1E1E1C] text-[#52524E] dark:text-[#B8B8B2] border border-[#DFDFD9] dark:border-[#2F2F2C] hover:text-[#141413] dark:hover:text-[#F2F2EE]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#3F3F3B] dark:text-[#C5C5BF]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write a quick note about your idea, question, or feedback."
                      className="w-full rounded-lg border border-[#D4D4CE] dark:border-[#32322F] bg-[#F6F6F4] dark:bg-[#0F0F0E] px-3.5 py-2.5 text-sm leading-relaxed text-[#141413] dark:text-[#F2F2EE] placeholder:text-[#8E8E88] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 resize-y"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="text-sm font-medium text-[#B91C1C] dark:text-[#FCA5A5]"
                    >
                      {formError}
                    </p>
                  )}

                  {formSuccess && (
                    <p
                      role="status"
                      className="flex items-center gap-2 text-sm font-medium text-[#1D4ED8] dark:text-[#93C5FD]"
                    >
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Note saved locally. You can also send directly to {PROFILE.email}.
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      Send Message
                    </button>

                    {savedInquiries.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setShowSavedInquiries((prev) => !prev)}
                        className="text-xs font-medium text-[#52524E] dark:text-[#A3A39E] hover:text-[#141413] dark:hover:text-[#F2F2EE] underline underline-offset-4 whitespace-nowrap"
                      >
                        {showSavedInquiries
                          ? 'Hide saved notes'
                          : `Saved notes (${savedInquiries.length})`}
                      </button>
                    )}
                  </div>
                </form>

                {showSavedInquiries && savedInquiries.length > 0 && (
                  <div className="mt-6 rounded-2xl border border-[#E2E2DD] dark:border-[#242422] bg-[#FFFFFF] dark:bg-[#141413] p-6 space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-sm font-semibold text-[#141413] dark:text-[#F2F2EE]">
                        Saved notes on this device
                      </h3>
                      <button
                        type="button"
                        onClick={handleClearInquiries}
                        className="text-xs font-medium text-[#595954] dark:text-[#A3A39E] hover:text-[#B91C1C] dark:hover:text-[#FCA5A5] transition-colors"
                      >
                        Clear all
                      </button>
                    </div>
                    <div className="divide-y divide-[#E2E2DD] dark:divide-[#242422]">
                      {savedInquiries.map((inq) => (
                        <div key={inq.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#595954] dark:text-[#A3A39E]">
                            <span className="font-medium text-[#141413] dark:text-[#F2F2EE]">
                              {inq.name} · {inq.topic}
                            </span>
                            <span className="font-mono-tabular">{inq.submittedAt}</span>
                          </div>
                          <p className="text-xs text-[#595954] dark:text-[#A3A39E]">
                            {inq.email}
                          </p>
                          <p className="text-sm text-[#3F3F3B] dark:text-[#C5C5BF] pt-0.5">
                            {inq.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E2E2DD] dark:border-[#242422] bg-[#FFFFFF] dark:bg-[#111110]">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-6 lg:px-10 py-8 text-xs text-[#595954] dark:text-[#A3A39E]">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName}{' '}
            <span aria-hidden="true">·</span> {PROFILE.location}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#projects"
              className="hover:text-[#141413] dark:hover:text-[#F2F2EE] transition-colors whitespace-nowrap"
            >
              Projects
            </a>
            <a
              href="#education"
              className="hover:text-[#141413] dark:hover:text-[#F2F2EE] transition-colors whitespace-nowrap"
            >
              Education
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#141413] dark:hover:text-[#F2F2EE] transition-colors whitespace-nowrap"
            >
              GitHub
            </a>
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#D4D4CE] dark:border-[#2E2E2B] px-3 py-1.5 font-medium text-[#141413] dark:text-[#F2F2EE] hover:bg-[#EAEAE5] dark:hover:bg-[#1E1E1C] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#2563EB]"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  Light mode
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  Dark mode
                </>
              )}
            </button>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <ProjectLightbox
        project={selectedProject}
        totalCount={PROJECTS.length}
        currentIndex={selectedProjectIndex}
        onClose={() => setSelectedProjectId(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
      />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
