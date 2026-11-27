import { GITHUB_USERNAME } from "./githubConfig";
import type { GitHubContributionYear, GitHubDay } from "../types/github";

/**
 * Optional runtime refresh for the contribution calendar. The committed
 * snapshot renders instantly; this keeps the numbers current without waiting
 * for the daily sync workflow. Only public contributions are available here.
 *
 * One request returns every year, which stays well inside the API's
 * 10-requests-per-10-seconds limit.
 */
const CALENDAR_API = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}`;

type CalendarPayload = {
  total?: number | Record<string, number>;
  contributions?: Array<{
    date?: string;
    count?: number | string;
    level?: number | string;
  }>;
};

export type LiveCalendars = {
  last12Months?: GitHubContributionYear;
  years: Partial<Record<string, GitHubContributionYear>>;
};

function toDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function normaliseDays(payload: CalendarPayload): GitHubDay[] {
  if (!Array.isArray(payload.contributions)) return [];

  return payload.contributions.flatMap((day) => {
    if (!day || typeof day.date !== "string" || !day.date) return [];

    return [
      {
        date: day.date,
        count: Number(day.count) || 0,
        level: Math.min(
          4,
          Math.max(0, Math.round(Number(day.level) || 0))
        ) as GitHubDay["level"],
      },
    ];
  });
}

function yearTotal(
  year: string,
  totals: Record<string, number> | null,
  days: GitHubDay[]
): number {
  const value = totals ? Number(totals[year]) : Number.NaN;
  if (Number.isFinite(value)) return value;

  return days.reduce((sum, day) => sum + day.count, 0);
}

/**
 * Mirror the API's rolling window: the Sunday on or before one year ago,
 * through today. Summing this window matches the "last 12 months" total.
 */
function lastTwelveMonths(days: GitHubDay[], now = new Date()): GitHubContributionYear {
  const end = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  );
  const oneYearAgo = new Date(end);
  oneYearAgo.setUTCFullYear(oneYearAgo.getUTCFullYear() - 1);

  const start = new Date(oneYearAgo);
  start.setUTCDate(start.getUTCDate() - start.getUTCDay());

  const startKey = toDateKey(start);
  const endKey = toDateKey(end);

  const windowDays = days
    .filter((day) => day.date >= startKey && day.date <= endKey)
    .sort((a, b) => a.date.localeCompare(b.date));

  return {
    total: windowDays.reduce((sum, day) => sum + day.count, 0),
    days: windowDays,
  };
}

/** Calendar years worth requesting, newest first, without duplicates. */
export function liveYearsFor(
  existingYears: string[],
  now = new Date()
): string[] {
  const currentYear = now.getFullYear();

  return Array.from(
    new Set([String(currentYear), String(currentYear - 1), ...existingYears])
  ).sort((a, b) => b.localeCompare(a));
}

/**
 * Resolve the latest public calendars. A failed request returns null so the
 * caller keeps the committed snapshot; the panel never shows an error state.
 */
export async function fetchLiveCalendars(
  existingYears: string[],
  signal: AbortSignal
): Promise<LiveCalendars | null> {
  const years = liveYearsFor(existingYears);

  let payload: CalendarPayload;

  try {
    const response = await fetch(CALENDAR_API, {
      signal,
      headers: { Accept: "application/json" },
    });

    if (!response.ok) return null;

    payload = (await response.json()) as CalendarPayload;
  } catch {
    return null;
  }

  if (signal.aborted) return null;

  const allDays = normaliseDays(payload).sort((a, b) =>
    a.date.localeCompare(b.date)
  );
  const totals =
    payload.total && typeof payload.total === "object" ? payload.total : null;
  const liveYears: Partial<Record<string, GitHubContributionYear>> = {};

  years.forEach((year) => {
    const days = allDays.filter((day) => day.date.startsWith(`${year}-`));
    const hasTotal = totals
      ? Object.prototype.hasOwnProperty.call(totals, year)
      : false;

    if (!hasTotal && days.length === 0) return;

    liveYears[year] = {
      total: yearTotal(year, totals, days),
      days,
    };
  });

  if (Object.keys(liveYears).length === 0) return null;

  return {
    last12Months: lastTwelveMonths(allDays),
    years: liveYears,
  };
}
