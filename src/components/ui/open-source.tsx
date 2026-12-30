"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, RefreshCw, Star } from "lucide-react";
import type {
  GithubContributionDay,
  GithubSummaryResponse,
} from "@/app/api/github/route";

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

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[#EBEAE4]",
  1: "bg-[#bdebe0]",
  2: "bg-[#73d4bd]",
  3: "bg-[#31b497]",
  4: "bg-[#156654]",
};

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatContributionDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatSyncTime(isoString: string, justSynced: boolean): string {
  if (justSynced) return "Synced just now";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "Synced";
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  return `Updated ${hh}:${mm}`;
}

function formatRelativePush(isoString: string): string {
  if (!isoString) return "";
  const pushedMs = Date.parse(isoString);
  if (Number.isNaN(pushedMs)) return "";
  const diffSec = Math.max(0, Math.floor((Date.now() - pushedMs) / 1000));
  if (diffSec < 60) return "just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 30) return `${diffDay}d ago`;
  const diffMo = Math.floor(diffDay / 30);
  if (diffMo < 12) return `${diffMo}mo ago`;
  return `${Math.floor(diffMo / 12)}y ago`;
}

function buildHeatmapColumns(days: GithubContributionDay[]) {
  if (days.length === 0) {
    return {
      weeks: [] as Array<Array<GithubContributionDay | null>>,
      monthLabels: [] as Array<{ colIndex: number; label: string }>,
    };
  }

  const weeks: Array<Array<GithubContributionDay | null>> = [];
  const firstDayOfWeek = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  let currentWeek: Array<GithubContributionDay | null> = Array.from(
    { length: firstDayOfWeek },
    () => null
  );

  for (const day of days) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push(currentWeek);
  }

  const monthLabels: Array<{ colIndex: number; label: string }> = [];
  let lastMonth = -1;
  weeks.forEach((week, colIndex) => {
    const firstValid = week.find((cell) => cell !== null);
    if (!firstValid) return;
    const month = new Date(`${firstValid.date}T00:00:00Z`).getUTCMonth();
    if (month !== lastMonth) {
      // Avoid crowding two labels in adjacent columns at the very start
      const prev = monthLabels[monthLabels.length - 1];
      if (!prev || colIndex - prev.colIndex >= 2) {
        monthLabels.push({ colIndex, label: MONTH_NAMES[month] ?? "" });
      }
      lastMonth = month;
    }
  });

  return { weeks, monthLabels };
}

export function OpenSource() {
  const [data, setData] = useState<GithubSummaryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [justSynced, setJustSynced] = useState(false);
  const [activeDay, setActiveDay] = useState<GithubContributionDay | null>(null);

  const heatmapScrollRef = useRef<HTMLDivElement | null>(null);

  const handleSync = useCallback(async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/github?fresh=1", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as GithubSummaryResponse;
      setData(json);
      if (!json.error) {
        setJustSynced(true);
      }
    } catch {
      setData((prev) =>
        prev ?? {
          username: "shreyaskaraiya321",
          totalContributions: 0,
          currentStreak: 0,
          activeDays: 0,
          publicRepos: 0,
          contributions: [],
          recentRepos: [],
          syncedAt: new Date().toISOString(),
          error: true,
        }
      );
    } finally {
      setLoading(false);
      setSyncing(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadInitial() {
      try {
        const res = await fetch("/api/github");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = (await res.json()) as GithubSummaryResponse;
        if (!cancelled) {
          setData(json);
        }
      } catch {
        if (!cancelled) {
          setData({
            username: "shreyaskaraiya321",
            totalContributions: 0,
            currentStreak: 0,
            activeDays: 0,
            publicRepos: 0,
            contributions: [],
            recentRepos: [],
            syncedAt: new Date().toISOString(),
            error: true,
          });
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadInitial();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!justSynced) return;
    const timer = window.setTimeout(() => setJustSynced(false), 15_000);
    return () => window.clearTimeout(timer);
  }, [justSynced]);

  const { weeks, monthLabels } = useMemo(
    () => buildHeatmapColumns(data?.contributions ?? []),
    [data?.contributions]
  );

  // Auto-scroll heatmap to the most recent weeks on narrow screens
  useEffect(() => {
    if (weeks.length === 0) return;
    const el = heatmapScrollRef.current;
    if (el && el.scrollWidth > el.clientWidth) {
      el.scrollLeft = el.scrollWidth;
    }
  }, [weeks.length]);

  const monthLabelMap = useMemo(() => {
    const map = new Map<number, string>();
    for (const entry of monthLabels) {
      map.set(entry.colIndex, entry.label);
    }
    return map;
  }, [monthLabels]);

  const syncLabel = data?.syncedAt
    ? formatSyncTime(data.syncedAt, justSynced)
    : loading
      ? "Syncing..."
      : "";

  const statTiles = [
    {
      label: "Contributions (1Y)",
      value: data ? data.totalContributions.toLocaleString() : "—",
    },
    {
      label: "Active Days",
      value: data ? data.activeDays.toLocaleString() : "—",
    },
    {
      label: "Current Streak",
      value: data
        ? `${data.currentStreak} ${data.currentStreak === 1 ? "day" : "days"}`
        : "—",
    },
    {
      label: "Public Repos",
      value: data ? data.publicRepos.toLocaleString() : "—",
    },
  ];

  const activeTooltipText = activeDay
    ? `${activeDay.count} ${activeDay.count === 1 ? "contribution" : "contributions"} · ${formatContributionDate(activeDay.date)}`
    : "Hover or tap any square for daily details";

  return (
    <section id="opensource" className="w-full max-w-6xl mx-auto px-4 py-16">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-4">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#101010]">
          Open <span className="text-[#31b497]">Source</span>
        </h2>
        <a
          href="https://github.com/shreyaskaraiya321"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2 text-sm font-medium text-[#101010]/60 hover:text-[#101010] transition-colors mb-1"
        >
          <GithubIcon className="w-4 h-4" />
          <span>View GitHub Profile</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </a>
      </div>

      {/* Neo-Brutalist One UI Card */}
      <div className="rounded-[28px] bg-white border-2 border-[#121212] shadow-[6px_6px_0_0_#121212] p-5 md:p-8">
        {/* Card Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <GithubIcon className="w-5 h-5 text-[#121212]" />
            <span className="font-mono text-sm font-bold text-[#121212]">
              @shreyaskaraiya321
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#31b497]/15 border border-[#31b497]/40 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#156654]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#31b497] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#31b497]" />
              </span>
              LIVE SYNC
            </span>
          </div>

          <div className="flex items-center gap-3">
            {syncLabel && (
              <span className="font-mono text-[11px] text-[#121212]/55">
                {syncLabel}
              </span>
            )}
            <button
              type="button"
              onClick={() => void handleSync()}
              disabled={syncing}
              className="inline-flex items-center gap-1.5 border-2 border-[#121212] bg-white rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold text-[#121212] hover:bg-[#121212] hover:text-white transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${syncing ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              <span>{syncing ? "Syncing" : "Sync"}</span>
            </button>
          </div>
        </div>

        {/* Live Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          {statTiles.map((tile) => (
            <div
              key={tile.label}
              className="bg-[#F5F4EE] border border-[#121212]/20 rounded-[16px] px-4 py-2.5"
            >
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#121212]/55">
                {tile.label}
              </p>
              {loading ? (
                <div className="h-7 w-16 mt-1 rounded-md bg-[#EBEAE4] animate-pulse" />
              ) : (
                <p className="font-mono text-xl md:text-2xl font-bold text-[#121212] mt-0.5 tracking-tight">
                  {tile.value}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* 52-Week × 7-Day Teal Heatmap */}
        <div className="mt-6">
          {loading ? (
            <div className="overflow-x-auto pb-2" aria-label="Loading contribution graph">
              <div className="inline-flex gap-[3px] min-w-max">
                {Array.from({ length: 53 }).map((_, colIdx) => (
                  <div key={colIdx} className="flex flex-col gap-[3px]">
                    {Array.from({ length: 7 }).map((__, rowIdx) => (
                      <div
                        key={rowIdx}
                        className="w-[12px] h-[12px] rounded-[3px] bg-[#EBEAE4] animate-pulse"
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ) : weeks.length === 0 ? (
            <div className="rounded-[16px] bg-[#F5F4EE] border border-[#121212]/20 px-4 py-6 text-center">
              <p className="font-mono text-xs text-[#121212]/70">
                GitHub contribution data is temporarily unavailable. Click{" "}
                <span className="font-bold text-[#121212]">Sync</span> to retry.
              </p>
            </div>
          ) : (
            <>
              <div
                ref={heatmapScrollRef}
                className="overflow-x-auto pb-2"
                onMouseLeave={() => setActiveDay(null)}
              >
                <div className="inline-flex flex-col gap-1.5 min-w-max">
                  {/* Month Labels Row */}
                  <div className="flex items-end pl-8 gap-[3px]">
                    {weeks.map((_, colIndex) => {
                      const label = monthLabelMap.get(colIndex);
                      return (
                        <div
                          key={colIndex}
                          className="w-[12px] text-[10px] font-mono font-medium text-[#121212]/50 leading-none overflow-visible whitespace-nowrap"
                        >
                          {label ?? ""}
                        </div>
                      );
                    })}
                  </div>

                  {/* Day Labels + 7-Row Week Columns */}
                  <div className="flex gap-2">
                    <div
                      className="flex flex-col justify-between py-[2px] w-6 text-[9px] font-mono text-[#121212]/45 leading-none shrink-0"
                      aria-hidden="true"
                    >
                      <span className="h-[12px] flex items-center" />
                      <span className="h-[12px] flex items-center">Mon</span>
                      <span className="h-[12px] flex items-center" />
                      <span className="h-[12px] flex items-center">Wed</span>
                      <span className="h-[12px] flex items-center" />
                      <span className="h-[12px] flex items-center">Fri</span>
                      <span className="h-[12px] flex items-center" />
                    </div>

                    <div className="flex gap-[3px]">
                      {weeks.map((week, colIndex) => (
                        <div key={colIndex} className="flex flex-col gap-[3px]">
                          {week.map((day, rowIndex) => {
                            if (!day) {
                              return (
                                <div
                                  key={`empty-${colIndex}-${rowIndex}`}
                                  className="w-[12px] h-[12px]"
                                  aria-hidden="true"
                                />
                              );
                            }

                            const isActive = activeDay?.date === day.date;
                            const label = `${day.count} ${day.count === 1 ? "contribution" : "contributions"} · ${formatContributionDate(day.date)}`;

                            return (
                              <button
                                key={day.date}
                                type="button"
                                title={label}
                                aria-label={label}
                                onMouseEnter={() => setActiveDay(day)}
                                onFocus={() => setActiveDay(day)}
                                onClick={() => setActiveDay(day)}
                                className={`w-[12px] h-[12px] rounded-[3px] transition-transform cursor-pointer focus:outline-none ${
                                  LEVEL_CLASSES[day.level]
                                } ${
                                  isActive
                                    ? "ring-2 ring-[#121212] scale-110 z-10"
                                    : "hover:ring-1 hover:ring-[#121212]/60"
                                }`}
                              />
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Tooltip Readout + Legend Row */}
              <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full font-mono text-[11px] transition-colors w-fit ${
                    activeDay
                      ? "bg-[#121212] text-white font-semibold"
                      : "bg-[#F5F4EE] text-[#121212]/60 border border-[#121212]/15"
                  }`}
                >
                  {activeTooltipText}
                </span>

                <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#121212]/55 self-end sm:self-auto">
                  <span>Less</span>
                  {([0, 1, 2, 3, 4] as const).map((lvl) => (
                    <span
                      key={lvl}
                      className={`w-[11px] h-[11px] rounded-[3px] border border-[#121212]/10 ${LEVEL_CLASSES[lvl]}`}
                      aria-hidden="true"
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Recently Synced Activity Strip */}
        {(loading || (data?.recentRepos && data.recentRepos.length > 0)) && (
          <div className="border-t border-[#121212]/15 pt-5 mt-5">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#121212]/55 mb-3">
              Recently Pushed Repos
            </p>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {Array.from({ length: 3 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-24 rounded-[16px] bg-[#F5F4EE] border border-[#121212]/15 animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {data?.recentRepos.map((repo) => {
                  const pushedRel = formatRelativePush(repo.pushed_at);
                  return (
                    <a
                      key={repo.html_url}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-[#F5F4EE] border border-[#121212]/20 hover:border-[#121212] hover:bg-white rounded-[16px] p-4 transition-all flex flex-col justify-between gap-2.5"
                    >
                      <div className="space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-mono text-xs font-bold text-[#121212] group-hover:text-[#156654] transition-colors truncate">
                            {repo.name}
                          </h3>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#121212]/45 group-hover:text-[#121212] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                        {repo.description && (
                          <p className="text-xs text-[#121212]/65 line-clamp-2 leading-relaxed">
                            {repo.description}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <div className="flex items-center gap-2">
                          {repo.language && (
                            <span className="rounded-full bg-white border border-[#121212]/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#121212]/80">
                              {repo.language}
                            </span>
                          )}
                          {repo.stargazers_count > 0 && (
                            <span className="inline-flex items-center gap-0.5 font-mono text-[10px] text-[#121212]/60">
                              <Star className="w-3 h-3" aria-hidden="true" />
                              {repo.stargazers_count}
                            </span>
                          )}
                        </div>
                        {pushedRel && (
                          <span className="font-mono text-[10px] text-[#121212]/50">
                            {pushedRel}
                          </span>
                        )}
                      </div>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
