import { revalidateTag } from "next/cache";
import { normalizeUsername } from "@/lib/config";
import { getWrapped } from "@/lib/wrapped";
import { database } from "@/lib/supabase";
export async function POST(
  request: Request,
  { params }: { params: Promise<{ usuario: string }> },
) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin)
    return Response.json({ error: "Origem não permitida." }, { status: 403 });
  const { usuario } = await params;
  const username = normalizeUsername(usuario);
  if (!username)
    return Response.json({ error: "Usuário inválido." }, { status: 400 });
  try {
    const wrapped = await getWrapped(username);
    if (!wrapped)
      return Response.json(
        { error: "Retrospectiva não encontrada." },
        { status: 404 },
      );
    const { data, error } = await database().rpc("gw_increment_views", {
      w: wrapped.id,
    });
    if (error || data === null) throw new Error("Falha no contador.");
    revalidateTag(`wrapped-${username}`, { expire: 0 });
    revalidateTag("ranking", { expire: 0 });
    return Response.json(
      { views: data },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return Response.json(
      { error: "Não foi possível registrar a visualização." },
      { status: 503 },
    );
  }
}
