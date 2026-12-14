import { connection } from "next/server";
import { normalizeUsername } from "@/lib/config";
import { getWrapped } from "@/lib/wrapped";
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ usuario: string }> },
) {
  await connection();
  const { usuario } = await params;
  const username = normalizeUsername(usuario);
  if (!username)
    return Response.json({ error: "Usuário inválido." }, { status: 400 });
  try {
    const wrapped = await getWrapped(username);
    return wrapped
      ? Response.json(wrapped, { headers: { "Cache-Control": "no-store" } })
      : Response.json(
          { error: "Retrospectiva não encontrada." },
          { status: 404 },
        );
  } catch {
    return Response.json(
      { error: "Banco temporariamente indisponível." },
      { status: 503 },
    );
  }
}
