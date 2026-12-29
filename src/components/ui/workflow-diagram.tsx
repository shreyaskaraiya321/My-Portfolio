"use client";

import type { WorkflowDiagram as WorkflowDiagramData, WorkflowNode } from "@/data/projects";

const BADGE_COLORS: Record<"red" | "orange" | "yellow", string> = {
  red: "#ef4444",
  orange: "#f97316",
  yellow: "#e9b50b",
};

function WorkflowNodeCard({
  node,
  className = "",
}: {
  node: WorkflowNode;
  className?: string;
}) {
  const isHighlighted = Boolean(node.highlight);

  return (
    <div
      className={
        isHighlighted
          ? `bg-[#121212] text-white border-2 border-[#121212] rounded-[16px] p-4 shadow-[4px_4px_0_0_#f97316] flex flex-col justify-between gap-1.5 min-w-0 ${className}`
          : `bg-white text-[#121212] border-2 border-[#121212] rounded-[16px] p-4 shadow-[3px_3px_0_0_#121212] flex flex-col justify-between gap-1.5 min-w-0 ${className}`
      }
    >
      <span
        className={`font-mono text-[10px] font-bold uppercase tracking-widest ${
          isHighlighted ? "text-[#f97316]" : "text-[#121212]/55"
        }`}
      >
        {node.step}
      </span>
      <p className="text-sm lg:text-base font-bold leading-snug tracking-tight">
        {node.title}
      </p>
      <div className="flex items-center justify-between gap-2 pt-0.5">
        <span
          className={`font-mono text-[10px] leading-tight truncate ${
            isHighlighted ? "text-[#31b497]" : "text-[#121212]/65"
          }`}
        >
          {node.subtitle}
        </span>
        {node.badges && node.badges.length > 0 && (
          <span className="inline-flex items-center gap-1 shrink-0" aria-label="Severity colors">
            {node.badges.map((badge) => (
              <span
                key={badge}
                className="w-2.5 h-2.5 rounded-full border border-[#121212]"
                style={{ backgroundColor: BADGE_COLORS[badge] }}
                aria-hidden="true"
              />
            ))}
          </span>
        )}
      </div>
    </div>
  );
}

export function WorkflowDiagram({ workflow }: { workflow: WorkflowDiagramData }) {
  return (
    <section
      className="rounded-[24px] bg-[#F5F4EE] border-2 border-[#121212] shadow-[5px_5px_0_0_#121212] p-5 md:p-7"
      aria-label={workflow.headerLeft}
    >
      {/* Top Plate Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="w-2.5 h-2.5 bg-[#f97316] border border-[#121212] shrink-0"
            aria-hidden="true"
          />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#121212] truncate">
            {workflow.headerLeft}
          </span>
        </div>
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#121212]/65 shrink-0">
          {workflow.headerRight}
        </span>
      </div>

      <div className="mt-2 pb-3 border-b border-[#121212]/15">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#121212]/55">
          {workflow.pipelineLabel}
        </p>
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:block mt-5">
        {/* Top Row: 4-Stage Pipeline */}
        <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-stretch gap-2">
          {workflow.topNodes.map((node, idx) => (
            <div key={node.step + node.title} className="contents">
              <WorkflowNodeCard node={node} className="h-full" />
              {idx < workflow.topNodes.length - 1 && (
                <div className="flex items-center justify-center px-0.5" aria-hidden="true">
                  <svg
                    width="22"
                    height="14"
                    viewBox="0 0 22 14"
                    fill="none"
                    className="text-[#121212] shrink-0"
                  >
                    <path
                      d="M1 7H19M19 7L13.5 1.5M19 7L13.5 12.5"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Branching Connector Bus */}
        <div className="relative w-full h-24 my-0" aria-hidden="true">
          <svg
            viewBox="0 0 1000 110"
            preserveAspectRatio="none"
            className="w-full h-24 block"
          >
            {/* Vertical drop from Node 4 center down to bus */}
            <path
              d="M 875 0 L 875 48 L 166 48"
              fill="none"
              stroke="#f97316"
              strokeWidth="2.5"
              strokeLinecap="square"
              strokeLinejoin="miter"
              vectorEffect="non-scaling-stroke"
            />
            {/* Three vertical drops onto Out A, Out B, Out C */}
            <path
              d="M 166 48 L 166 100 M 500 48 L 500 100 M 834 48 L 834 100"
              fill="none"
              stroke="#f97316"
              strokeWidth="2.5"
              strokeLinecap="square"
              strokeLinejoin="miter"
              vectorEffect="non-scaling-stroke"
            />
            {/* Three downward arrowheads */}
            <polygon points="160,94 172,94 166,108" fill="#f97316" />
            <polygon points="494,94 506,94 500,108" fill="#f97316" />
            <polygon points="828,94 840,94 834,108" fill="#f97316" />
          </svg>

          <div className="absolute top-[44%] left-1/2 -translate-x-1/2 -translate-y-1/2">
            <span className="inline-block bg-white border-2 border-[#121212] rounded-full px-4 py-1 text-[11px] font-mono font-semibold text-[#121212] shadow-[2px_2px_0_0_#121212] whitespace-nowrap">
              {workflow.bridgeLabel}
            </span>
          </div>
        </div>

        {/* Bottom Row: 3 Output Nodes */}
        <div className="grid grid-cols-3 gap-5">
          {workflow.outputNodes.map((node) => (
            <WorkflowNodeCard
              key={node.step + node.title}
              node={node}
              className="hover:-translate-y-0.5 transition-transform"
            />
          ))}
        </div>
      </div>

      {/* Mobile Layout: Clean Vertical Flow */}
      <div className="md:hidden mt-5 flex flex-col">
        {workflow.topNodes.map((node, idx) => (
          <div key={node.step + node.title} className="flex flex-col">
            <WorkflowNodeCard node={node} />
            {idx < workflow.topNodes.length - 1 && (
              <div className="flex justify-center py-2" aria-hidden="true">
                <svg
                  width="14"
                  height="20"
                  viewBox="0 0 14 20"
                  fill="none"
                  className="text-[#121212]"
                >
                  <path
                    d="M7 1V17M7 17L2 12M7 17L12 12"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                  />
                </svg>
              </div>
            )}
          </div>
        ))}

        {/* Orange-accented Bridge Divider */}
        <div className="relative my-5 flex items-center justify-center">
          <span className="absolute inset-x-0 h-[2px] bg-[#f97316]" aria-hidden="true" />
          <span className="relative bg-white border-2 border-[#121212] rounded-full px-3.5 py-1 text-[10px] font-mono font-semibold text-[#121212] shadow-[2px_2px_0_0_#121212] text-center">
            {workflow.bridgeLabel}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {workflow.outputNodes.map((node) => (
            <WorkflowNodeCard key={node.step + node.title} node={node} />
          ))}
        </div>
      </div>

      {/* Footer Bar */}
      <div className="border-t border-[#121212]/15 pt-3 mt-6 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase text-[#121212]/60">
        <span>{workflow.footerLeft}</span>
        <span className="font-bold text-[#121212]/80">{workflow.footerRight}</span>
      </div>
    </section>
  );
}
