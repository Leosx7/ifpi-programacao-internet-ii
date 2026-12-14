import { RefreshForm } from "@/components/form";
import Link from "next/link";
import { requireWrapped } from "@/lib/read-wrapped";
import { Avatar } from "@/components/avatar";
export default async function Cover({
  params,
}: {
  params: Promise<{ usuario: string }>;
}) {
  const { usuario } = await params;
  const w = await requireWrapped(usuario);
  return (
    <section className="cover">
      <p className="eyebrow">SEU PERFIL. SUA HISTÓRIA.</p>
      <Avatar src={w.data.profile.avatar_url} name={w.username} size={96} />
      <h1>{w.data.profile.name || w.username}</h1>
      <small>@{w.username}</small>
      <span className="year">{w.year}</span>
      <p>
        Um retrato do que você constrói.
        <br />
        Cinco telas para descobrir e compartilhar.
      </p>
      <div className="actions">
        <Link className="button" href={`/${w.username}/numeros`}>
          Começar retrospectiva →
        </Link>
        <Link
          className="button secondary"
          href={`/${w.username}/compartilhar`}
          prefetch={false}
        >
          Compartilhar ↗
        </Link>
      </div>
      <div className="actions">
        <RefreshForm username={w.username} />
      </div>
      <p className="hint">
        Dados públicos coletados em{" "}
        {new Date(w.data.collectedAt).toLocaleString("pt-BR", {
          timeZone: "America/Sao_Paulo",
        })}{" "}
        (Brasília).
      </p>
    </section>
  );
}
