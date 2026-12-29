"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Play, X } from "lucide-react";
import type {
  ArchiveProject,
  CaseStudyData,
  FlagshipProject,
  ProjectDossier,
  ProjectScreen,
} from "@/data/projects";
import { DualModeWorkflowDiagram, WorkflowDiagram } from "@/components/ui/workflow-diagram";

export interface ProjectDossierModalProps {
  flagshipProject: FlagshipProject | null;
  archiveProject: ArchiveProject | null;
  onClose: () => void;
}

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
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

function splitImpactEntry(entry: string): { heading: string; body: string } {
  const idx = entry.indexOf(":");
  if (idx === -1) return { heading: "", body: entry };
  return {
    heading: entry.slice(0, idx).trim(),
    body: entry.slice(idx + 1).trim(),
  };
}

function ScreenshotViewer({
  title,
  accent,
  screens,
}: {
  title: string;
  accent: string;
  screens: ProjectScreen[];
}) {
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);
  const activeScreen = screens[activeScreenIdx] ?? screens[0];

  if (!activeScreen) return null;

  return (
    <section className="bg-white border-2 border-[#121212] rounded-[24px] p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#121212]/60">
          {`INTERFACE_CAPTURES // ${activeScreen.id} OF ${String(screens.length).padStart(2, "0")}`}
        </span>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#EBEAE4] border border-[#121212] text-[#121212]">
          {activeScreen.label}
        </span>
      </div>

      <div className="relative aspect-[16/10] w-full bg-[#0d0d0d] rounded-[18px] border-2 border-[#121212] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScreen.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative w-full h-full"
          >
            <Image
              src={activeScreen.src}
              alt={`${title} — ${activeScreen.label}`}
              fill
              sizes="(max-width: 768px) 100vw, 960px"
              className="object-contain"
              priority={activeScreenIdx === 0}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {screens.length > 1 && (
        <div
          className="flex flex-nowrap overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap sm:overflow-visible gap-2 mt-4"
          role="tablist"
          aria-label="Project screenshots"
        >
          {screens.map((screen, idx) => {
            const isActive = idx === activeScreenIdx;
            return (
              <button
                key={screen.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveScreenIdx(idx)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border-2 border-[#121212] font-mono text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#121212] text-white"
                    : "bg-[#EBEAE4] text-[#121212] hover:bg-white"
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: isActive ? accent : "rgba(18, 18, 18, 0.3)" }}
                  aria-hidden="true"
                />
                <span>{`${screen.id} // ${screen.label}`}</span>
              </button>
            );
          })}
        </div>
      )}

      <p className="mt-3 rounded-[14px] bg-[#EBEAE4] border border-[#121212]/25 px-4 py-3 text-sm text-[#121212]/80 leading-relaxed">
        {activeScreen.caption}
      </p>
    </section>
  );
}

function FlagshipDossierContent({
  project,
  dossier,
}: {
  project: FlagshipProject;
  dossier: ProjectDossier;
}) {
  const { screens } = project;
  const demoUrl = project.demoUrl?.trim() ?? "";

  const metaPills = [
    { label: "EVENT", value: dossier.meta.event },
    { label: "PS ID", value: dossier.meta.psId },
    { label: "TEAM", value: dossier.meta.team },
    { label: "ROLE", value: dossier.meta.role },
    { label: "REGION", value: dossier.meta.targetRegion },
  ];

  const insightColumns = [
    {
      title: "Proposed Solution",
      tag: "SOLUTION",
      badgeClass: "bg-[#31b497] text-[#121212]",
      bulletClass: "bg-[#31b497]",
      items: dossier.problemAndInnovation.proposedSolution,
    },
    {
      title: "Addresses the Problem",
      tag: "COVERAGE",
      badgeClass: "bg-[#f97316] text-[#121212]",
      bulletClass: "bg-[#f97316]",
      items: dossier.problemAndInnovation.addressesProblem,
    },
    {
      title: "Key Innovation",
      tag: "NOVELTY",
      badgeClass: "bg-[#121212] text-[#31b497]",
      bulletClass: "bg-[#121212]",
      items: dossier.problemAndInnovation.innovation,
    },
  ];

  const stackGroups = [
    { label: "App", items: dossier.fullStack.app, chipClass: "border-[#31b497]/50 text-[#31b497]" },
    { label: "ML / API", items: dossier.fullStack.mlApi, chipClass: "border-[#f97316]/50 text-[#f97316]" },
    { label: "Sim & Data", items: dossier.fullStack.simData, chipClass: "border-white/25 text-white/90" },
  ];

  const readoutMetrics = [
    { label: "Peak", value: dossier.consoleReadout.peak, valueClass: "text-[#f97316]" },
    { label: "Min", value: dossier.consoleReadout.min, valueClass: "text-sky-300" },
    { label: "Comfort Window", value: dossier.consoleReadout.comfortHours, valueClass: "text-white" },
    { label: "Net Balance", value: dossier.consoleReadout.netBalance, valueClass: "text-[#31b497]" },
    { label: "Fuel Saved", value: dossier.consoleReadout.fuelSaved, valueClass: "text-[#31b497]" },
  ];

  const sensitivityColors = ["bg-[#f97316]", "bg-[#31b497]", "bg-[#121212]"];
  const frugalityColors = ["bg-[#31b497]", "bg-[#f97316]", "bg-[#121212]"];

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6">
      {/* 1. Hero & KPI Strip */}
      <section className="bg-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6 md:p-8">
        <div className="flex flex-wrap gap-2 mb-5">
          {metaPills.map((pill) => (
            <span
              key={pill.label}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBEAE4] border border-[#121212] font-mono text-[11px] font-semibold text-[#121212]"
            >
              <span className="text-[#121212]/55">{pill.label}:</span>
              <span>{pill.value}</span>
            </span>
          ))}
        </div>

        <h2
          id="dossier-modal-title"
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#121212] leading-tight"
        >
          {project.title}
        </h2>
        <p className="mt-3 text-base md:text-lg text-[#121212]/75 leading-relaxed max-w-3xl">
          {project.tagline}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
          {dossier.kpis.map((kpi, idx) => {
            const isTeal = idx % 2 === 0;
            return (
              <div
                key={kpi.label}
                className="bg-[#121212] text-white border-2 border-[#121212] rounded-[18px] p-4 flex flex-col justify-between gap-2"
              >
                <span
                  className={`block h-1 w-10 rounded-full ${isTeal ? "bg-[#31b497]" : "bg-[#f97316]"}`}
                  aria-hidden="true"
                />
                <p
                  className={`font-mono text-2xl sm:text-3xl font-bold tracking-tight ${
                    isTeal ? "text-[#31b497]" : "text-[#f97316]"
                  }`}
                >
                  {kpi.value}
                </p>
                <p className="text-xs text-white/75 leading-snug">{kpi.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. Interactive Screenshot Viewer */}
      <ScreenshotViewer title={project.title} accent={project.accent} screens={screens} />

      {/* 3. 01 · Idea, Problem & Innovation */}
      <section className="space-y-4">
        <div className="flex items-center gap-3 px-1">
          <span className="font-mono text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#121212] text-[#31b497]">
            01
          </span>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#121212]">
            Idea, Problem &amp; Innovation
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {insightColumns.map((col) => (
            <div
              key={col.title}
              className="bg-white border-2 border-[#121212] rounded-[24px] p-5 flex flex-col gap-3"
            >
              <span
                className={`self-start font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${col.badgeClass}`}
              >
                {col.tag}
              </span>
              <h4 className="text-lg font-bold text-[#121212]">{col.title}</h4>
              <ul className="space-y-2.5 text-sm text-[#121212]/80 leading-relaxed">
                {col.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${col.bulletClass}`}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 02 · Technical Architecture & Full Stack (Dark Obsidian Section) */}
      <section className="bg-[#121212] text-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6 md:p-8 space-y-6">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#f97316] text-[#121212]">
            02
          </span>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Technical Architecture &amp; Full Stack
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {dossier.architecturePhases.map((phase, idx) => {
            const isTeal = idx % 2 === 0;
            return (
              <div
                key={phase.phase + phase.title}
                className="bg-[#1c1c1c] border border-white/15 rounded-[18px] p-4 flex flex-col gap-2"
              >
                <span
                  className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                    isTeal ? "text-[#31b497]" : "text-[#f97316]"
                  }`}
                >
                  {phase.phase}
                </span>
                <h4 className="text-base font-bold text-white">{phase.title}</h4>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">{phase.detail}</p>
              </div>
            );
          })}
        </div>

        <div className="pt-5 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-5">
          {stackGroups.map((group) => (
            <div key={group.label} className="space-y-2.5">
              <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-white/60">
                {group.label}
              </h4>
              <div className="flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className={`px-3 py-1 rounded-full border bg-black/40 font-mono text-xs font-medium ${group.chipClass}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. 03 · Live Dashboard Metrics & Sensitivity */}
      <section className="space-y-4">
        <div className="flex items-center gap-3 px-1">
          <span className="font-mono text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#121212] text-[#f97316]">
            03
          </span>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#121212]">
            Live Dashboard Metrics &amp; Sensitivity
          </h3>
        </div>

        {/* Sample Console Readout */}
        <div className="bg-[#121212] text-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/15">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#31b497]">
              <span className="w-2 h-2 rounded-full bg-[#31b497]" aria-hidden="true" />
              Sample Console Readout
            </span>
            <span className="font-mono text-xs text-white/75">
              {dossier.consoleReadout.context}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {readoutMetrics.map((metric) => (
              <div
                key={metric.label}
                className="bg-[#1c1c1c] border border-white/15 rounded-[14px] p-3.5"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                  {metric.label}
                </p>
                <p className={`font-mono text-sm sm:text-base font-bold mt-1 ${metric.valueClass}`}>
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Frugality, Sensitivity & Solar Capture */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Frugality Meter */}
          <div className="bg-white border-2 border-[#121212] rounded-[24px] p-5 flex flex-col gap-4">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#121212]/55">
                Composite Score / 100
              </p>
              <h4 className="text-lg font-bold text-[#121212] mt-0.5">Frugality Meter</h4>
            </div>
            <div className="space-y-3.5">
              {dossier.frugalityMeter.map((entry, idx) => (
                <div key={entry.name} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                    <span className="font-medium text-[#121212]">{entry.name}</span>
                    <span className="font-mono font-bold text-[#121212] shrink-0">
                      {entry.score.toFixed(1)}
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-[#EBEAE4] border border-[#121212] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${frugalityColors[idx] ?? "bg-[#31b497]"}`}
                      style={{ width: `${Math.min(100, Math.max(0, entry.score))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Variable Sensitivity */}
          <div className="bg-white border-2 border-[#121212] rounded-[24px] p-5 flex flex-col gap-4">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#121212]/55">
                Thermal Impact Share
              </p>
              <h4 className="text-lg font-bold text-[#121212] mt-0.5">Variable Sensitivity</h4>
            </div>
            <div className="space-y-3.5">
              {dossier.sensitivity.map((entry, idx) => (
                <div key={entry.label} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                    <span className="font-medium text-[#121212]">{entry.label}</span>
                    <span className="font-mono font-bold text-[#121212] shrink-0">
                      {entry.pct}%
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-[#EBEAE4] border border-[#121212] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${sensitivityColors[idx] ?? "bg-[#f97316]"}`}
                      style={{ width: `${Math.min(100, Math.max(0, entry.pct))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Solar Capture Highlight */}
          <div className="bg-[#121212] text-white border-2 border-[#121212] rounded-[24px] p-5 flex flex-col justify-between gap-4">
            <div>
              <span className="inline-block font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#f97316] text-[#121212]">
                Solar Capture
              </span>
              <p className="font-mono text-3xl sm:text-4xl font-bold text-[#31b497] tracking-tight mt-4">
                {dossier.solarCapture.total}
              </p>
            </div>
            <p className="text-sm text-white/80 leading-relaxed border-t border-white/15 pt-4">
              {dossier.solarCapture.highlight}
            </p>
          </div>
        </div>
      </section>

      {/* 6. 04 · Feasibility, Risks & Benchmark Table */}
      <section className="space-y-4">
        <div className="flex items-center gap-3 px-1">
          <span className="font-mono text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#121212] text-[#31b497]">
            04
          </span>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#121212]">
            Feasibility, Risks &amp; Benchmark Table
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {dossier.risks.map((risk) => (
            <div
              key={risk.id}
              className="bg-white border-2 border-[#121212] rounded-[24px] p-5 flex flex-col gap-3"
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-[#f97316] text-[#121212]">
                  {risk.id}
                </span>
                <h4 className="font-bold text-[#121212] text-base">{risk.title}</h4>
              </div>
              <p className="text-xs sm:text-sm text-[#121212]/70 leading-relaxed">
                <span className="font-mono font-bold text-[#121212] uppercase text-[10px] tracking-wider mr-1.5">
                  Risk:
                </span>
                {risk.challenge}
              </p>
              <div className="mt-auto rounded-[14px] bg-[#31b497]/15 border border-[#121212]/20 border-l-4 border-l-[#31b497] px-3.5 py-2.5 text-xs sm:text-sm text-[#121212]/90 leading-relaxed">
                <span className="font-mono font-bold text-[#121212] uppercase text-[10px] tracking-wider block mb-0.5">
                  Mitigation
                </span>
                {risk.mitigation}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white border-2 border-[#121212] rounded-[24px] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#EBEAE4] border-b-2 border-[#121212]">
                  <th className="px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#121212]">
                    Criterion
                  </th>
                  <th className="px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#121212]/70 border-l border-[#121212]/20">
                    Generic
                  </th>
                  <th className="px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#121212]/70 border-l border-[#121212]/20">
                    DIHAR Trial
                  </th>
                  <th className="px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#121212] bg-[#31b497]/25 border-l-2 border-[#121212]">
                    ThermalSim-HA
                  </th>
                </tr>
              </thead>
              <tbody>
                {dossier.benchmarkTable.map((row, idx) => (
                  <tr
                    key={row.criterion}
                    className={idx < dossier.benchmarkTable.length - 1 ? "border-b border-[#121212]/20" : ""}
                  >
                    <td className="px-4 py-3 font-semibold text-[#121212]">{row.criterion}</td>
                    <td className="px-4 py-3 text-[#121212]/70 border-l border-[#121212]/20">
                      {row.generic}
                    </td>
                    <td className="px-4 py-3 text-[#121212]/70 border-l border-[#121212]/20">
                      {row.dihar}
                    </td>
                    <td className="px-4 py-3 font-bold text-[#121212] bg-[#31b497]/15 border-l-2 border-[#121212]">
                      {row.thermalSim}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. 05 · Impact & Research Basis */}
      <section className="space-y-4">
        <div className="flex items-center gap-3 px-1">
          <span className="font-mono text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#121212] text-[#f97316]">
            05
          </span>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#121212]">
            Impact &amp; Research Basis
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {dossier.impact.map((item, idx) => {
            const { heading, body } = splitImpactEntry(item);
            const isTeal = idx % 2 === 0;
            return (
              <div
                key={item}
                className="bg-white border-2 border-[#121212] rounded-[24px] p-5 flex flex-col gap-2"
              >
                <span
                  className={`block h-1.5 w-10 rounded-full ${isTeal ? "bg-[#31b497]" : "bg-[#f97316]"}`}
                  aria-hidden="true"
                />
                {heading && <h4 className="text-base font-bold text-[#121212] mt-1">{heading}</h4>}
                <p className="text-sm text-[#121212]/80 leading-relaxed">{body}</p>
              </div>
            );
          })}
        </div>

        <details className="group bg-white border-2 border-[#121212] rounded-[24px] overflow-hidden">
          <summary className="list-none cursor-pointer flex items-center justify-between gap-4 px-5 py-4 hover:bg-[#EBEAE4]/60 transition-colors select-none">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#121212] text-white">
                REFERENCES
              </span>
              <span className="font-bold text-sm sm:text-base text-[#121212]">
                DIHAR / DOE Validation References &amp; 10 Literature Citations
              </span>
            </div>
            <ChevronDown className="w-5 h-5 text-[#121212] shrink-0 transition-transform duration-200 group-open:rotate-180" />
          </summary>

          <div className="px-5 pb-5 pt-4 border-t-2 border-[#121212] grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#EBEAE4]/40">
            <div>
              <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#121212]/70 mb-3">
                Validation Sources ({dossier.references.validation.length})
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[#121212]/80 leading-relaxed">
                {dossier.references.validation.map((ref) => (
                  <li key={ref} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#31b497] shrink-0" aria-hidden="true" />
                    <span>{ref}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#121212]/70 mb-3">
                Literature Citations
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[#121212]/80 leading-relaxed">
                {dossier.references.citations.map((cite) => (
                  <li key={cite} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#f97316] shrink-0" aria-hidden="true" />
                    <span>{cite}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </details>

        {demoUrl.length > 0 && (
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-4 bg-[#121212] text-white border-2 border-[#121212] rounded-[24px] px-6 py-4 hover:bg-[#31b497] hover:text-[#121212] transition-colors group"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f97316] text-[#121212] border-2 border-[#121212] shrink-0">
                <Play className="w-4 h-4 fill-current" />
              </span>
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest opacity-70">
                  Video Walkthrough
                </p>
                <p className="font-bold text-base sm:text-lg">Watch Demo on YouTube</p>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        )}
      </section>
    </div>
  );
}

function FlagshipWorkflowCaseStudyContent({
  project,
  caseStudy,
}: {
  project: FlagshipProject;
  caseStudy: CaseStudyData;
}) {
  const liveUrl = project.liveUrl?.trim() ?? "";
  const githubUrl = project.githubUrl?.trim() ?? "";
  const demoUrl = project.demoUrl?.trim() ?? "";
  const hasLinks = liveUrl.length > 0 || githubUrl.length > 0 || demoUrl.length > 0;

  const displayTitle =
    project.id === "redline-contractlens" ? "Redline — ContractLens AI" : project.title;
  const domainTag = (project.category.split("·").pop() ?? project.category)
    .replace(/_/g, " ")
    .trim();
  const eventFull = caseStudy.meta.event
    .replace(/\bIntl\./i, "International")
    .toUpperCase();
  const subtitleText = `${eventFull} ${caseStudy.meta.year} · ${domainTag.toUpperCase()}`;

  const metaItems = [
    { label: "EVENT", value: caseStudy.meta.event },
    { label: "YEAR", value: caseStudy.meta.year },
    { label: "ROLE", value: caseStudy.meta.role },
    { label: "MODEL", value: caseStudy.meta.model },
  ];

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6">
      {/* Header & 4-Column Meta Strip */}
      <section className="bg-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6 md:p-8 space-y-5">
        <div className="space-y-2">
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#f97316]">
            {subtitleText}
          </p>
          <h2
            id="dossier-modal-title"
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#121212] leading-tight"
          >
            {displayTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#121212]/75 leading-relaxed max-w-3xl">
            {project.tagline}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 border-2 border-[#121212] rounded-[18px] overflow-hidden bg-[#EBEAE4]">
          {metaItems.map((item, idx) => (
            <div
              key={item.label}
              className={`p-3.5 sm:p-4 ${
                idx < 2 ? "border-b-2 lg:border-b-0 border-[#121212]" : ""
              } ${
                idx % 2 === 1 ? "border-l-2 border-[#121212]" : ""
              } ${idx === 2 ? "lg:border-l-2 lg:border-[#121212]" : ""}`}
            >
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#121212]/55">
                {item.label}
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#121212] mt-1 leading-snug">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Screenshot Switcher */}
      <ScreenshotViewer
        title={project.title}
        accent={project.accent}
        screens={project.screens}
      />

      {/* Workflow Architecture Diagram */}
      {caseStudy.workflow && <WorkflowDiagram workflow={caseStudy.workflow} />}
      {caseStudy.dualModeWorkflow && (
        <DualModeWorkflowDiagram workflow={caseStudy.dualModeWorkflow} />
      )}

      {/* Overview Card */}
      <section className="bg-white border-2 border-[#121212] rounded-[24px] shadow-[5px_5px_0_0_#121212] p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <span
            className="block h-1.5 w-8 rounded-full bg-[#f97316]"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#121212]/60">
            Overview
          </span>
        </div>
        <p className="text-base sm:text-lg font-bold text-[#121212] leading-relaxed">
          {caseStudy.overviewLead}
        </p>
        <p className="text-sm sm:text-base text-[#121212]/75 leading-relaxed">
          {caseStudy.overviewDetail}
        </p>
      </section>

      {/* System & Codebase Architecture List */}
      <section className="bg-white border-2 border-[#121212] rounded-[24px] shadow-[5px_5px_0_0_#121212] overflow-hidden">
        <div className="px-6 py-4 bg-[#EBEAE4] border-b-2 border-[#121212] flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#121212]">
            {caseStudy.architectureHeading || "SYSTEM & CODEBASE ARCHITECTURE"}
          </h3>
          <span className="font-mono text-[11px] font-bold text-[#121212]/55">
            {`${String(caseStudy.architecture.length).padStart(2, "0")} MODULES`}
          </span>
        </div>

        <div className="divide-y-2 divide-[#121212]/15">
          {caseStudy.architecture.map((row) => (
            <div
              key={row.index + row.label}
              className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 px-6 py-5 items-start"
            >
              <div className="md:col-span-4 flex items-center gap-3">
                <span className="font-mono text-sm font-bold text-[#f97316] shrink-0">
                  {row.index}
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#121212]">
                  {row.label}
                </span>
              </div>
              <p className="md:col-span-8 text-sm text-[#121212]/80 leading-relaxed">
                {row.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Stack & Focus Strip */}
      <section className="bg-[#121212] text-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#f97316]">
            Stack &amp; Focus
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-white/50">
            {`${caseStudy.stack.length} TECHNOLOGIES`}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {caseStudy.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/25 bg-[#1c1c1c] px-3.5 py-1.5 font-mono text-xs font-medium text-white/90"
            >
              {tech}
            </span>
          ))}
        </div>

        {hasLinks && (
          <div className="flex flex-wrap gap-3 pt-3 border-t border-white/15">
            {liveUrl.length > 0 && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f97316] text-[#121212] border-2 border-[#f97316] font-mono text-xs font-bold uppercase tracking-wider hover:bg-white hover:border-white transition-colors"
              >
                <span>Live Site</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            {githubUrl.length > 0 && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-transparent text-white border-2 border-white/40 font-mono text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-[#121212] hover:border-white transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            {demoUrl.length > 0 && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-transparent text-white border-2 border-white/40 font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#31b497] hover:text-[#121212] hover:border-[#31b497] transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Demo Video</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

function FlagshipCaseStudyContent({ project }: { project: FlagshipProject }) {
  const liveUrl = project.liveUrl?.trim() ?? "";
  const githubUrl = project.githubUrl?.trim() ?? "";
  const demoUrl = project.demoUrl?.trim() ?? "";
  const hasLinks = liveUrl.length > 0 || githubUrl.length > 0 || demoUrl.length > 0;

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6">
      {/* Hero Card */}
      <section className="bg-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6 md:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="w-3 h-3 rounded-full border border-[#121212] shrink-0"
              style={{ backgroundColor: project.accent }}
              aria-hidden="true"
            />
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EBEAE4] border border-[#121212] font-mono text-[11px] font-bold uppercase tracking-wider text-[#121212]">
              {`${project.index} // ${project.category}`}
            </span>
          </div>
          <span
            className="font-mono text-xs font-bold px-3 py-1 rounded-full text-[#121212] border-2 border-[#121212]"
            style={{ backgroundColor: project.accent }}
          >
            {project.year}
          </span>
        </div>

        <div className="space-y-2">
          <h2
            id="dossier-modal-title"
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#121212] leading-tight"
          >
            {project.title}
          </h2>
          <p className="font-mono text-xs sm:text-sm text-[#121212]/60">{project.role}</p>
        </div>

        <p className="text-base md:text-lg text-[#121212]/80 leading-relaxed max-w-3xl">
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

        {hasLinks && (
          <div className="flex flex-wrap gap-3 pt-2">
            {liveUrl.length > 0 && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#121212] text-white border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#31b497] hover:text-[#121212] transition-colors"
              >
                <span>Live Site</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            {githubUrl.length > 0 && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#121212] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#121212] hover:text-white transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            {demoUrl.length > 0 && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#121212] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#f97316] hover:text-[#121212] transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Demo Video</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        )}
      </section>

      {/* Interactive Screenshot Viewer */}
      <ScreenshotViewer
        title={project.title}
        accent={project.accent}
        screens={project.screens}
      />

      {/* Highlights */}
      {project.highlights && (
        <div className="space-y-4">
          <section className="bg-[#121212] text-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6 md:p-7 space-y-3">
            <div className="flex items-center gap-2.5">
              <span
                className="block h-1.5 w-8 rounded-full"
                style={{ backgroundColor: project.accent }}
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-white/65">
                Case Study Overview
              </span>
            </div>
            <p className="text-sm sm:text-base md:text-lg text-white/90 leading-relaxed">
              {project.highlights.summary}
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="bg-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6 flex flex-col gap-3">
              <span
                className="self-start font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full text-[#121212] border border-[#121212]"
                style={{ backgroundColor: project.accent }}
              >
                Key Features
              </span>
              <h3 className="text-lg font-bold text-[#121212]">What It Delivers</h3>
              <ul className="space-y-2.5 text-sm text-[#121212]/80 leading-relaxed">
                {project.highlights.keyFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full shrink-0 border border-[#121212]/40"
                      style={{ backgroundColor: project.accent }}
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6 flex flex-col gap-3">
              <span className="self-start font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#121212] text-white">
                Architecture
              </span>
              <h3 className="text-lg font-bold text-[#121212]">Build &amp; Delivery</h3>
              <ul className="space-y-2.5 text-sm text-[#121212]/80 leading-relaxed">
                {project.highlights.architecture.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#121212] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}

function ArchivePreviewContent({ project }: { project: ArchiveProject }) {
  const hasDemo = project.demoUrl.trim().length > 0;
  const hasGithub = project.githubUrl.trim().length > 0;

  return (
    <div className="p-4 sm:p-6 space-y-5">
      <div className="relative aspect-[16/10] w-full bg-[#0d0d0d] rounded-[20px] border-2 border-[#121212] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 640px"
          className="object-cover"
          priority
        />
      </div>

      <div className="bg-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EBEAE4] border border-[#121212] text-[#121212]">
            {project.category}
          </span>
        </div>

        <div>
          <h2
            id="dossier-modal-title"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-[#121212]"
          >
            {project.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#121212]/75 leading-relaxed">
            {project.tagline}
          </p>
        </div>

        {(hasDemo || hasGithub) && (
          <div className="flex flex-wrap gap-3 pt-2">
            {hasDemo && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#121212] text-white border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#31b497] hover:text-[#121212] transition-colors"
              >
                Visit Live Site
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            {hasGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#121212] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#121212] hover:text-white transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                GitHub
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectDossierModal({
  flagshipProject,
  archiveProject,
  onClose,
}: ProjectDossierModalProps) {
  const isOpen = Boolean(flagshipProject || archiveProject);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const headerLabel = flagshipProject
    ? flagshipProject.dossier
      ? `${flagshipProject.dossier.meta.psId} // PROJECT DOSSIER`
      : flagshipProject.caseStudy
        ? `${flagshipProject.index} // ${flagshipProject.title.toUpperCase()} CASE STUDY`
        : `${flagshipProject.index} // ${flagshipProject.category}`
    : archiveProject
      ? `ARCHIVE_${archiveProject.index} // ${archiveProject.category.toUpperCase()}`
      : "";

  const modalKey = flagshipProject
    ? `flagship-${flagshipProject.id}`
    : archiveProject
      ? `archive-${archiveProject.id}`
      : "closed";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="project-dossier-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[120] bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-modal-title"
        >
          <motion.div
            key={modalKey}
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className={`bg-[#EBEAE4] text-[#121212] border-2 border-[#121212] rounded-[28px] shadow-[8px_8px_0_0_#121212] w-full ${
              flagshipProject ? "max-w-5xl" : "max-w-2xl"
            } max-h-[90vh] overflow-y-auto`}
          >
            <div className="sticky top-0 z-30 flex items-center justify-between gap-4 px-4 sm:px-6 md:px-8 py-4 bg-[#EBEAE4]/95 backdrop-blur-sm border-b-2 border-[#121212] rounded-t-[26px]">
              <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-[#121212] truncate">
                {headerLabel}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 border-2 border-[#121212] bg-white hover:bg-[#121212] hover:text-white rounded-full px-4 py-1.5 font-mono text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                <span>CLOSE</span>
                <X className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
              </button>
            </div>

            {flagshipProject ? (
              flagshipProject.dossier ? (
                <FlagshipDossierContent
                  key={flagshipProject.id}
                  project={flagshipProject}
                  dossier={flagshipProject.dossier}
                />
              ) : flagshipProject.caseStudy ? (
                <FlagshipWorkflowCaseStudyContent
                  key={flagshipProject.id}
                  project={flagshipProject}
                  caseStudy={flagshipProject.caseStudy}
                />
              ) : (
                <FlagshipCaseStudyContent key={flagshipProject.id} project={flagshipProject} />
              )
            ) : archiveProject ? (
              <ArchivePreviewContent key={archiveProject.id} project={archiveProject} />
            ) : null}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
