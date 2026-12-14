import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { database } from "./supabase";
import { YEAR } from "./config";
import type { Counts, Metrics, RankingRow, Wrapped } from "./types";
export async function getWrapped(username: string): Promise<Wrapped | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(`wrapped-${username}`);
  const { data, error } = await database()
    .from("gw_wrapped")
    .select("*")
    .eq("username", username)
    .eq("year", YEAR)
    .maybeSingle();
  if (error) throw new Error("Falha ao ler a retrospectiva.");
  return data as Wrapped | null;
}
export async function saveWrapped(username: string, metrics: Metrics) {
  const { error } = await database()
    .from("gw_wrapped")
    .upsert(
      {
        username,
        year: YEAR,
        data: metrics,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "username,year" },
    );
  if (error) throw new Error("Falha ao salvar a retrospectiva.");
}
export async function getCounts(wrappedId: string): Promise<Counts> {
  "use cache";
  cacheLife("minutes");
  cacheTag(`reactions-${wrappedId}`);
  const { data, error } = await database()
    .from("gw_rankings")
    .select("fogo,palmas,uau")
    .eq("id", wrappedId)
    .single();
  if (error) throw new Error("Falha ao carregar as reações.");
  return data as Counts;
}
export async function getRanking(
  order: "views" | "reactions",
): Promise<RankingRow[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("ranking");
  const { data, error } = await database()
    .from("gw_rankings")
    .select("*")
    .eq("year", YEAR)
    .order(order === "views" ? "views" : "reaction_count", { ascending: false })
    .order("username", { ascending: true })
    .limit(10);
  if (error) throw new Error("Falha ao carregar o ranking.");
  return data as RankingRow[];
}
