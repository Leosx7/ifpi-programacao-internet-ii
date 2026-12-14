export const YEAR = 2026;
export const TIMEZONE = "America/Sao_Paulo";
export function normalizeUsername(input: unknown): string | null {
  if (typeof input !== "string") return null;
  const value = input.trim().toLowerCase();
  return /^(?!-)(?!.*--)[a-z0-9-]{1,39}(?<!-)$/.test(value) ? value : null;
}
