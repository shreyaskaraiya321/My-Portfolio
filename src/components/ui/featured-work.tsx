"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Eye } from "lucide-react";
import {
  ARCHIVE_PROJECTS,
  FLAGSHIP_PROJECTS,
  type ArchiveProject,
  type FlagshipProject,
} from "@/data/projects";
import { ProjectDossierModal } from "@/components/ui/project-dossier-modal";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.3 6-1.5 6-6.76a5.2 5.2 0 0 0-1.4-3.6 4.2 4.2 0 0 0-.1-3.5s-1.1-.3-3.5 1.3a11.6 11.6 0 0 0-6 0c-2.4-1.6-3.5-1.3-3.5-1.3a4.2 4.2 0 0 0-.1 3.5 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3 6.4 6 6.76a4.8 4.8 0 0 0-1 3.24v4" />
  </svg>
);

const CARD_BASE =
  "rounded-[28px] bg-white border-2 border-[#121212] shadow-[6px_6px_0_0_#121212]";
const CARD_LIFT =
  "transition-all duration-200 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[8px_8px_0_0_#121212]";

function FlagshipShowcaseItem({
  project,
  onOpenDossier,
}: {
  project: FlagshipProject;
  onOpenDossier: (project: FlagshipProject) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);

  const desktopCardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const mobileStripRef = useRef<HTMLDivElement | null>(null);
  const mobileCardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const hasDemo = project.demoUrl.trim().length > 0;
  const hasGithub = project.githubUrl.trim().length > 0;

  useEffect(() => {
    const cards = desktopCardRefs.current.filter(
      (el): el is HTMLButtonElement => el !== null
    );
    if (cards.length === 0) return;

    const ratios = new Map<Element, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target, entry.intersectionRatio);
        }

        let bestIdx = -1;
        let bestRatio = 0;
        cards.forEach((card, idx) => {
          const ratio = ratios.get(card) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestIdx = idx;
          }
        });

        if (bestIdx !== -1) {
          setActiveIndex(bestIdx);
        }
      },
      {
        rootMargin: "-20% 0px -25% 0px",
        threshold: [0, 0.2, 0.4, 0.6, 0.8, 1],
      }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [project.screens.length]);

  const scrollToDesktopScreen = (idx: number) => {
    setActiveIndex(idx);
    const target = desktopCardRefs.current[idx];
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const scrollToMobileScreen = (idx: number) => {
    setMobileIndex(idx);
    const strip = mobileStripRef.current;
    const target = mobileCardRefs.current[idx];
    if (!strip || !target) return;
    const left = target.offsetLeft - (strip.clientWidth - target.clientWidth) / 2;
    strip.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  };

  const handleMobileStripScroll = () => {
    const strip = mobileStripRef.current;
    if (!strip) return;
    const center = strip.scrollLeft + strip.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Number.POSITIVE_INFINITY;

    mobileCardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const dist = Math.abs(center - cardCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    setMobileIndex(closestIdx);
  };

  return (
    <div className="w-full">
      {/* Desktop Split Sticky Showcase */}
      <div className="hidden lg:grid lg:grid-cols-12 lg:gap-10 lg:items-start">
        {/* Left Sticky Spec Column */}
        <div className={`lg:col-span-5 lg:sticky lg:top-24 ${CARD_BASE} p-6 md:p-8 flex flex-col gap-5`}>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="w-3 h-3 rounded-full border border-[#121212] shrink-0"
                style={{ backgroundColor: project.accent }}
                aria-hidden="true"
              />
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#121212]/75 truncate">
                {`${project.index} // ${project.category}`}
              </span>
            </div>
            <span className="shrink-0 font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#31b497] text-[#121212] border-2 border-[#121212]">
              {project.year}
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-[#121212]">
              {project.title}
            </h3>
            <p className="font-mono text-xs text-[#121212]/60 leading-relaxed">
              {project.role}
            </p>
          </div>

          <p className="text-sm md:text-base text-[#121212]/80 leading-relaxed">
            {project.tagline}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#121212] bg-[#F4F3EE] px-3 py-1 font-mono text-xs font-medium text-[#121212]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Scroll Stage Pills */}
          <div className="pt-4 border-t-2 border-[#121212]/10 space-y-2.5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#121212]/55">
              {`SCROLL STAGE (${activeIndex + 1} / ${project.screens.length})`}
            </p>
            <div className="flex flex-col gap-2">
              {project.screens.map((screen, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    onClick={() => scrollToDesktopScreen(idx)}
                    aria-current={isActive ? "step" : undefined}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-full border-2 font-mono text-xs font-bold transition-all duration-200 cursor-pointer text-left ${
                      isActive
                        ? "bg-[#121212] text-white border-[#121212]"
                        : "bg-[#F4F3EE] text-[#121212] border-[#121212]/25 hover:border-[#121212] hover:bg-white"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          isActive ? "bg-[#31b497]" : "bg-[#121212]/30"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{`${screen.id} // ${screen.label}`}</span>
                    </span>
                    <span className={isActive ? "text-[#31b497]" : "text-[#121212]/40"}>
                      {isActive ? "ACTIVE" : "VIEW"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenDossier(project)}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#121212] text-white border-2 border-[#121212] shadow-[4px_4px_0_0_#31b497] font-mono text-xs font-bold uppercase tracking-wider cursor-pointer ${CARD_LIFT} hover:shadow-[6px_6px_0_0_#31b497]`}
            >
              <span>Explore Full Dossier</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            {hasDemo && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-white text-[#121212] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#F4F3EE] transition-colors"
              >
                <span>Demo Video</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}

            {hasGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-white text-[#121212] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#F4F3EE] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Code</span>
              </a>
            )}
          </div>
        </div>

        {/* Right Vertical Screenshot Stack */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          {project.screens.map((screen, idx) => (
            <button
              key={screen.id}
              ref={(el) => {
                desktopCardRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => onOpenDossier(project)}
              aria-label={`Open ${project.title} full dossier from ${screen.label}`}
              className={`${CARD_BASE} ${CARD_LIFT} p-3 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#31b497] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EBEAE4]`}
            >
              <div className="relative aspect-[16/10] w-full rounded-[18px] overflow-hidden border border-[#121212]/20 bg-[#0d0d0d]">
                <Image
                  src={screen.src}
                  alt={`${project.title} — ${screen.label}`}
                  fill
                  sizes="(max-width: 1280px) 58vw, 720px"
                  className="object-contain"
                  priority={idx === 0}
                />
                <span className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-[#121212] font-mono text-[11px] font-bold text-[#121212] shadow-[2px_2px_0_0_#121212]">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: project.accent }}
                    aria-hidden="true"
                  />
                  {`${screen.id} // ${screen.label}`}
                </span>
              </div>
              <p className="px-2 pt-3 pb-1 text-sm text-[#121212]/75 leading-relaxed">
                {screen.caption}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Vertical Card with Swipeable Screenshot Strip */}
      <div className={`lg:hidden ${CARD_BASE} p-5 flex flex-col gap-5`}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="w-2.5 h-2.5 rounded-full border border-[#121212] shrink-0"
              style={{ backgroundColor: project.accent }}
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#121212]/75 truncate">
              {`${project.index} // ${project.category}`}
            </span>
          </div>
          <span className="shrink-0 font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#31b497] text-[#121212] border-2 border-[#121212]">
            {project.year}
          </span>
        </div>

        <div className="space-y-1.5">
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#121212]">
            {project.title}
          </h3>
          <p className="font-mono text-[11px] text-[#121212]/60 leading-relaxed">
            {project.role}
          </p>
          <p className="text-sm text-[#121212]/80 leading-relaxed pt-1">
            {project.tagline}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#121212] bg-[#F4F3EE] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#121212]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Horizontal Swipe Strip */}
        <div className="space-y-3">
          <div
            ref={mobileStripRef}
            onScroll={handleMobileStripScroll}
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-1 px-1"
          >
            {project.screens.map((screen, idx) => (
              <button
                key={screen.id}
                ref={(el) => {
                  mobileCardRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => onOpenDossier(project)}
                className="shrink-0 w-[90%] sm:w-[82%] snap-center text-left cursor-pointer space-y-2"
              >
                <div className="relative aspect-[16/10] w-full rounded-[16px] overflow-hidden border-2 border-[#121212] bg-[#0d0d0d]">
                  <Image
                    src={screen.src}
                    alt={`${project.title} — ${screen.label}`}
                    fill
                    sizes="(max-width: 1024px) 90vw, 600px"
                    className="object-contain"
                  />
                  <span className="absolute bottom-2.5 left-2.5 z-10 px-2.5 py-0.5 rounded-full bg-white border-2 border-[#121212] font-mono text-[10px] font-bold text-[#121212]">
                    {`${screen.id} // ${screen.label}`}
                  </span>
                </div>
                <p className="text-xs text-[#121212]/75 leading-relaxed px-0.5">
                  {screen.caption}
                </p>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {project.screens.map((screen, idx) => {
              const isActive = idx === mobileIndex;
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => scrollToMobileScreen(idx)}
                  aria-label={`View screenshot ${screen.id}: ${screen.label}`}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 font-mono text-[11px] font-bold transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#121212] text-white border-[#121212]"
                      : "bg-[#F4F3EE] text-[#121212] border-[#121212]/30"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isActive ? "bg-[#31b497]" : "bg-[#121212]/30"
                    }`}
                    aria-hidden="true"
                  />
                  {screen.id}
                </button>
              );
            })}
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#121212]/50 ml-auto">
              {`SWIPE ${mobileIndex + 1}/${project.screens.length}`}
            </span>
          </div>
        </div>

        {/* Touch-friendly CTAs */}
        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => onOpenDossier(project)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#121212] text-white border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider cursor-pointer active:translate-y-[1px]"
          >
            <span>Explore Full Dossier</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          {hasDemo && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-white text-[#121212] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider"
            >
              <span>Demo Video</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}

          {hasGithub && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-white text-[#121212] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Code</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function FeaturedWork() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeFlagship, setActiveFlagship] = useState<FlagshipProject | null>(null);
  const [activeArchive, setActiveArchive] = useState<ArchiveProject | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(ARCHIVE_PROJECTS.map((p) => p.category)));
    return ["All", ...unique];
  }, []);

  const filteredArchive = useMemo(() => {
    if (selectedCategory === "All") return ARCHIVE_PROJECTS;
    return ARCHIVE_PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const openFlagship = (project: FlagshipProject) => {
    setActiveArchive(null);
    setActiveFlagship(project);
  };

  const openArchive = (project: ArchiveProject) => {
    setActiveFlagship(null);
    setActiveArchive(project);
  };

  const closeModal = () => {
    setActiveFlagship(null);
    setActiveArchive(null);
  };

  return (
    <section
      id="work"
      className="relative w-full bg-[#EBEAE4] text-[#121212] py-20 md:py-28 pb-32 md:pb-36 px-4 sm:px-6 lg:px-8"
    >
      <div className="w-full max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-16 px-2">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-[#121212]">
            Featured <span className="text-[#f97316]">Work</span>
          </h2>
          <p className="text-[#121212]/65 mt-4 font-mono text-sm max-w-xl mx-auto">
            &gt; Exploring the intersection of interactive design and system architecture.
          </p>
        </div>

        {/* Tier 1: Flagship Split Showcase */}
        <div className="space-y-16 md:space-y-24">
          {FLAGSHIP_PROJECTS.map((project) => (
            <FlagshipShowcaseItem
              key={project.id}
              project={project}
              onOpenDossier={openFlagship}
            />
          ))}
        </div>

        {/* Tier 2: Archive Bento Grid */}
        <div className="mt-20 md:mt-24 pt-12 border-t-2 border-[#121212]/15">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="font-mono text-xs sm:text-sm font-bold uppercase tracking-widest text-[#121212]/70">
              {"// MORE_BUILDS_ARCHIVE"}
            </p>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter archive projects">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={isActive}
                    className={`px-3.5 py-1.5 rounded-full border-2 border-[#121212] font-mono text-[11px] font-bold transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#121212] text-white"
                        : "bg-white text-[#121212] hover:bg-[#F4F3EE]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {filteredArchive.map((project) => {
              const hasDemo = project.demoUrl.trim().length > 0;
              const hasGithub = project.githubUrl.trim().length > 0;
              const primaryExternalUrl = hasDemo ? project.demoUrl : hasGithub ? project.githubUrl : "";
              const primaryExternalLabel = hasDemo ? "Live Site" : "GitHub";

              return (
                <article
                  key={project.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => openArchive(project)}
                  onKeyDown={(e) => {
                    if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                      e.preventDefault();
                      openArchive(project);
                    }
                  }}
                  aria-label={`Preview ${project.title}`}
                  className={`${CARD_BASE} ${CARD_LIFT} p-4 flex flex-col justify-between cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EBEAE4]`}
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full rounded-[18px] overflow-hidden border border-[#121212]/15 bg-[#121212]">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="mt-4 space-y-2">
                      <span className="inline-block rounded-full border border-[#121212]/30 bg-[#F4F3EE] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#121212]/75">
                        {project.category}
                      </span>
                      <h3 className="text-xl font-bold tracking-tight text-[#121212]">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#121212]/75 leading-relaxed">
                        {project.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#121212]/10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openArchive(project);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F4F3EE] text-[#121212] border border-[#121212] font-mono text-[11px] font-bold hover:bg-[#121212] hover:text-white transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Preview</span>
                    </button>

                    {primaryExternalUrl && (
                      <a
                        href={primaryExternalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full font-mono text-[11px] font-bold text-[#121212] hover:text-[#f97316] transition-colors"
                      >
                        {!hasDemo && hasGithub && <GithubIcon className="w-3.5 h-3.5" />}
                        <span>{primaryExternalLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <ProjectDossierModal
        flagshipProject={activeFlagship}
        archiveProject={activeArchive}
        onClose={closeModal}
      />
    </section>
  );
}
