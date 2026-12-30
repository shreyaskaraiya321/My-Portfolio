import { NextRequest, NextResponse } from "next/server";

const USERNAME = "shreyaskaraiya321";

export interface GithubContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GithubRecentRepo {
  name: string;
  html_url: string;
  language: string | null;
  pushed_at: string;
  stargazers_count: number;
  description: string | null;
}

export interface GithubSummaryResponse {
  username: string;
  totalContributions: number;
  currentStreak: number;
  activeDays: number;
  publicRepos: number;
  contributions: GithubContributionDay[];
  recentRepos: GithubRecentRepo[];
  syncedAt: string;
  error?: boolean;
}

interface JogruberResponse {
  total?: {
    lastYear?: number;
  };
  contributions?: Array<{
    date?: string;
    count?: number;
    level?: number;
  }>;
}

interface GithubUserResponse {
  public_repos?: number;
}

interface GithubRepoResponse {
  name?: string;
  html_url?: string;
  language?: string | null;
  pushed_at?: string;
  stargazers_count?: number;
  description?: string | null;
}

function clampLevel(raw: unknown): 0 | 1 | 2 | 3 | 4 {
  const n = typeof raw === "number" && Number.isFinite(raw) ? Math.round(raw) : 0;
  if (n <= 0) return 0;
  if (n >= 4) return 4;
  return n as 1 | 2 | 3;
}

function toUtcDateString(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

function computeStreak(contributions: GithubContributionDay[]): number {
  if (contributions.length === 0) return 0;

  const byDate = new Map<string, number>();
  for (const day of contributions) {
    byDate.set(day.date, day.count);
  }

  const nowMs = Date.now();
  const today = toUtcDateString(nowMs);
  const yesterday = toUtcDateString(nowMs - 86_400_000);

  let cursorMs: number;
  if ((byDate.get(today) ?? 0) > 0) {
    cursorMs = Date.parse(`${today}T00:00:00Z`);
  } else if ((byDate.get(yesterday) ?? 0) > 0) {
    cursorMs = Date.parse(`${yesterday}T00:00:00Z`);
  } else {
    return 0;
  }

  let streak = 0;
  while (true) {
    const key = toUtcDateString(cursorMs);
    const count = byDate.get(key) ?? 0;
    if (count > 0) {
      streak += 1;
      cursorMs -= 86_400_000;
    } else {
      break;
    }
  }

  return streak;
}

export async function GET(request: NextRequest) {
  const isFresh = request.nextUrl.searchParams.get("fresh") === "1";
  const fetchOptions: RequestInit = isFresh
    ? { cache: "no-store" }
    : { next: { revalidate: 3600 } };

  const githubHeaders: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "shreyas-portfolio",
    ...(process.env.GITHUB_TOKEN
      ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
      : {}),
  };

  try {
    const [contribRes, userRes, reposRes] = await Promise.all([
      fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`, {
        ...fetchOptions,
      }).catch(() => null),
      fetch(`https://api.github.com/users/${USERNAME}`, {
        ...fetchOptions,
        headers: githubHeaders,
      }).catch(() => null),
      fetch(
        `https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=3&type=owner`,
        {
          ...fetchOptions,
          headers: githubHeaders,
        }
      ).catch(() => null),
    ]);

    const contribOk = Boolean(contribRes?.ok);
    const userOk = Boolean(userRes?.ok);
    const reposOk = Boolean(reposRes?.ok);

    if (!contribOk && !userOk && !reposOk) {
      const fallback: GithubSummaryResponse = {
        username: USERNAME,
        totalContributions: 0,
        currentStreak: 0,
        activeDays: 0,
        publicRepos: 0,
        contributions: [],
        recentRepos: [],
        syncedAt: new Date().toISOString(),
        error: true,
      };
      return NextResponse.json(fallback, {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      });
    }

    const contribJson: JogruberResponse | null = contribOk
      ? ((await contribRes!.json()) as JogruberResponse)
      : null;
    const userJson: GithubUserResponse | null = userOk
      ? ((await userRes!.json()) as GithubUserResponse)
      : null;
    const reposJson: GithubRepoResponse[] | null = reposOk
      ? ((await reposRes!.json()) as GithubRepoResponse[])
      : null;

    const contributions: GithubContributionDay[] = Array.isArray(contribJson?.contributions)
      ? contribJson.contributions
          .filter((d): d is { date: string; count?: number; level?: number } =>
            typeof d?.date === "string"
          )
          .map((d) => ({
            date: d.date,
            count: typeof d.count === "number" && Number.isFinite(d.count) ? d.count : 0,
            level: clampLevel(d.level),
          }))
          .sort((a, b) => a.date.localeCompare(b.date))
      : [];

    const totalContributions =
      typeof contribJson?.total?.lastYear === "number"
        ? contribJson.total.lastYear
        : contributions.reduce((sum, day) => sum + day.count, 0);

    const activeDays = contributions.filter((day) => day.count > 0).length;
    const currentStreak = computeStreak(contributions);
    const publicRepos =
      typeof userJson?.public_repos === "number" ? userJson.public_repos : 0;

    const recentRepos: GithubRecentRepo[] = Array.isArray(reposJson)
      ? reposJson
          .slice(0, 3)
          .filter(
            (repo): repo is GithubRepoResponse & { name: string; html_url: string } =>
              typeof repo?.name === "string" && typeof repo?.html_url === "string"
          )
          .map((repo) => ({
            name: repo.name,
            html_url: repo.html_url,
            language: typeof repo.language === "string" ? repo.language : null,
            pushed_at: typeof repo.pushed_at === "string" ? repo.pushed_at : "",
            stargazers_count:
              typeof repo.stargazers_count === "number" ? repo.stargazers_count : 0,
            description:
              typeof repo.description === "string" ? repo.description : null,
          }))
      : [];

    const payload: GithubSummaryResponse = {
      username: USERNAME,
      totalContributions,
      currentStreak,
      activeDays,
      publicRepos,
      contributions,
      recentRepos,
      syncedAt: new Date().toISOString(),
    };

    return NextResponse.json(payload, {
      status: 200,
      headers: {
        "Cache-Control": isFresh
          ? "no-store"
          : "public, s-maxage=3600, stale-while-revalidate=600",
      },
    });
  } catch {
    const fallback: GithubSummaryResponse = {
      username: USERNAME,
      totalContributions: 0,
      currentStreak: 0,
      activeDays: 0,
      publicRepos: 0,
      contributions: [],
      recentRepos: [],
      syncedAt: new Date().toISOString(),
      error: true,
    };
    return NextResponse.json(fallback, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  }
}
