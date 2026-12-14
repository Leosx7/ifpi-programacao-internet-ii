"use server";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { normalizeUsername } from "./config";
import { fetchGitHub, GitHubError } from "./github";
import { getWrapped, saveWrapped } from "./wrapped";
import { database } from "./supabase";
import type { ActionState } from "./types";

export async function gerarWrapped(
  _previous: ActionState,
  form: FormData,
): Promise<ActionState> {
  const username = normalizeUsername(form.get("username"));
  if (!username)
    return {
      error:
        "Digite um usuário válido do GitHub: até 39 letras, números ou hífens.",
    };
  try {
    const metrics = await fetchGitHub(username);
    await saveWrapped(username, metrics);
  } catch (error) {
    if (error instanceof GitHubError && error.status === 404)
      redirect(`/${username}`);
    throw error;
  }
  updateTag(`wrapped-${username}`);
  updateTag("ranking");
  redirect(`/${username}`);
}
export async function atualizarWrapped(
  _previous: ActionState,
  form: FormData,
): Promise<ActionState> {
  const username = normalizeUsername(form.get("username"));
  if (!username) return { error: "Usuário inválido." };
  updateTag(`github-${username}`);
  try {
    const metrics = await fetchGitHub(username);
    await saveWrapped(username, metrics);
  } catch (error) {
    if (error instanceof GitHubError && error.status === 404)
      return {
        error:
          "Este usuário não foi encontrado no GitHub. A versão anterior foi mantida.",
      };
    throw error;
  }
  updateTag(`wrapped-${username}`);
  updateTag("ranking");
  return { success: "Retrospectiva atualizada com os dados do GitHub." };
}
export async function reagir(
  _previous: ActionState,
  form: FormData,
): Promise<ActionState> {
  const username = normalizeUsername(form.get("username"));
  const kind = form.get("kind");
  if (!username || !["fogo", "palmas", "uau"].includes(String(kind)))
    return { error: "Reação inválida." };
  const wrapped = await getWrapped(username);
  if (!wrapped) return { error: "Retrospectiva não encontrada." };
  const { error } = await database()
    .from("gw_reactions")
    .insert({ wrapped_id: wrapped.id, kind });
  if (error) throw new Error("Não foi possível salvar a reação.");
  updateTag(`reactions-${wrapped.id}`);
  updateTag(`wrapped-${username}`);
  updateTag("ranking");
  return { success: "Reação enviada!" };
}
