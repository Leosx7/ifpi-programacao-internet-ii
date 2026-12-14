import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateMetrics } from "../lib/metrics";
import { normalizeUsername } from "../lib/config";
import type { Profile, Repo } from "../lib/types";
const profile: Profile = {
  login: "teste",
  name: null,
  avatar_url: "https://avatars.githubusercontent.com/u/1",
  html_url: "https://github.com/teste",
  bio: null,
  followers: 3,
  public_repos: 0,
};
const repo = (name: string, stars: number, language: string | null): Repo => ({
  name,
  stargazers_count: stars,
  language,
  description: null,
  html_url: "https://github.com/teste/" + name,
  fork: false,
});
test("normaliza usernames e rejeita paths inválidos", () => {
  assert.equal(normalizeUsername(" Leosx7 "), "leosx7");
  for (const x of [
    "../admin",
    "-leo",
    "leo-",
    "a--b",
    "",
    null,
    "a".repeat(40),
  ])
    assert.equal(normalizeUsername(x), null);
});
test("perfil sem repositórios ou eventos não inventa métricas", () => {
  const d = calculateMetrics(profile, [], [], "2026-12-14T12:00:00Z");
  assert.equal(d.totalStars, 0);
  assert.deepEqual(d.languages, []);
  assert.equal(d.topRepo, null);
  assert.equal(d.rhythm.day, null);
});
test("soma estrelas de todos os repos e resolve empates de modo determinístico", () => {
  const repos = [
    repo("z", 5, "TS"),
    repo("a", 5, "JS"),
    repo("b", 1, "TS"),
    repo("c", 0, null),
  ];
  const d = calculateMetrics(profile, repos, [], "2026-12-14T12:00:00Z");
  assert.equal(d.totalStars, 11);
  assert.equal(d.topRepo?.name, "a");
  assert.deepEqual(d.languages[0], { name: "TS", count: 2, percent: 50 });
  assert.equal(repos[0].name, "z");
});
test("ritmo filtra 30 dias, futuro e usa Brasília na virada do dia", () => {
  const d = calculateMetrics(
    profile,
    [],
    [
      { type: "PushEvent", created_at: "2026-12-14T01:00:00Z" },
      { type: "PushEvent", created_at: "2026-10-10T12:00:00Z" },
      { type: "PushEvent", created_at: "2027-01-01T00:00:00Z" },
    ],
    "2026-12-14T12:00:00Z",
  );
  assert.equal(d.rhythm.events, 1);
  assert.equal(d.rhythm.day, "domingo");
  assert.equal(d.rhythm.period, "18h–23h59");
});
