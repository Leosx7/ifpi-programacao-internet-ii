import type { GitHubEvent, Metrics, Profile, Repo } from "./types";
import { TIMEZONE } from "./config";
export function calculateMetrics(
  profile: Profile,
  repos: Repo[],
  events: GitHubEvent[],
  collectedAt: string,
): Metrics {
  const until = new Date(collectedAt);
  const since = new Date(until.getTime() - 30 * 86400000);
  const languageCounts = new Map<string, number>();
  for (const repo of repos)
    if (repo.language)
      languageCounts.set(
        repo.language,
        (languageCounts.get(repo.language) ?? 0) + 1,
      );
  const languages = [...languageCounts]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 5)
    .map(([name, count]) => ({
      name,
      count,
      percent: repos.length ? Math.round((count / repos.length) * 100) : 0,
    }));
  const sorted = [...repos].sort(
    (a, b) =>
      b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name),
  );
  const recent = events
    .filter((e) => {
      const t = Date.parse(e.created_at);
      return t >= since.getTime() && t <= until.getTime();
    })
    .slice(0, 300);
  const days = new Map<string, number>();
  const periods = new Map<string, number>();
  const formatter = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    hour: "2-digit",
    hourCycle: "h23",
    timeZone: TIMEZONE,
  });
  for (const event of recent) {
    const parts = formatter.formatToParts(new Date(event.created_at));
    const day = parts.find((p) => p.type === "weekday")!.value;
    const hour = Number(parts.find((p) => p.type === "hour")!.value);
    const period = ["00h–05h59", "06h–11h59", "12h–17h59", "18h–23h59"][
      Math.floor(hour / 6)
    ];
    days.set(day, (days.get(day) ?? 0) + 1);
    periods.set(period, (periods.get(period) ?? 0) + 1);
  }
  const winner = (m: Map<string, number>) =>
    [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0] ??
    null;
  return {
    profile,
    collectedAt,
    totalStars: repos.reduce((n, r) => n + r.stargazers_count, 0),
    analyzedRepos: repos.length,
    languages,
    topRepo: sorted[0] ?? null,
    rhythm: {
      events: recent.length,
      day: winner(days),
      period: winner(periods),
      timezone: TIMEZONE,
      since: since.toISOString(),
      until: until.toISOString(),
    },
  };
}
