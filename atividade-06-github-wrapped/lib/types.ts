export type Profile = {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  followers: number;
  public_repos: number;
};
export type Repo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
};
export type GitHubEvent = { created_at: string; type: string };
export type Metrics = {
  profile: Profile;
  collectedAt: string;
  totalStars: number;
  analyzedRepos: number;
  languages: { name: string; count: number; percent: number }[];
  topRepo: Repo | null;
  rhythm: {
    events: number;
    day: string | null;
    period: string | null;
    timezone: string;
    since: string;
    until: string;
  };
};
export type Wrapped = {
  id: string;
  username: string;
  year: number;
  data: Metrics;
  views: number;
  created_at: string;
  updated_at: string;
};
export type Counts = { fogo: number; palmas: number; uau: number };
export type RankingRow = Wrapped & Counts & { reaction_count: number };
export type ActionState = { error?: string; success?: string };
