import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { GitHubEvent, Profile, Repo } from "./types";
import { calculateMetrics } from "./metrics";
export class GitHubError extends Error {
  constructor(public status: number) {
    super(
      status === 404
        ? "Usuário não encontrado."
        : status === 403 || status === 429
          ? "Limite da API do GitHub atingido."
          : "Não foi possível consultar o GitHub.",
    );
  }
}
async function request<T>(path: string): Promise<T> {
  const response = await fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "IFPI-GitHub-Wrapped",
      ...(process.env.GITHUB_TOKEN
        ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
        : {}),
    },
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new GitHubError(response.status);
  return response.json() as Promise<T>;
}
export async function fetchGitHub(username: string) {
  "use cache";
  cacheLife("hours");
  cacheTag(`github-${username}`);
  // Tratar ausência antes da fronteira serializada do cache.
  try {
    const profile = await request<Profile>(
      `/users/${encodeURIComponent(username)}`,
    );
    const repos: Repo[] = [];
    for (let page = 1; page <= 100; page++) {
      const batch = await request<Repo[]>(
        `/users/${username}/repos?type=owner&per_page=100&sort=full_name&page=${page}`,
      );
      repos.push(...batch);
      if (batch.length < 100) break;
      if (page === 100)
        throw new Error(
          "Perfil excede o limite de repositórios desta aplicação.",
        );
    }
    const events: GitHubEvent[] = [];
    for (let page = 1; page <= 3; page++) {
      const batch = await request<GitHubEvent[]>(
        `/users/${username}/events/public?per_page=100&page=${page}`,
      );
      events.push(...batch);
      if (batch.length < 100) break;
    }
    return calculateMetrics(profile, repos, events, new Date().toISOString());
  } catch (error) {
    if (error instanceof GitHubError && error.status === 404) return null;
    throw error;
  }
}
