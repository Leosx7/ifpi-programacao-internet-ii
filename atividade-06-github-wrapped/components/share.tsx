import Link from "next/link";
import { requireWrapped } from "@/lib/read-wrapped";
import styles from "./wrapped.module.css";
export async function Share({ usuario }: { usuario: string }) {
  const w = await requireWrapped(usuario);
  const base = (process.env.SITE_URL || "http://localhost:3000").replace(
    /\/$/,
    "",
  );
  const url = `${base}/${w.username}`;
  return (
    <section>
      <p className="eyebrow">HISTÓRIAS MERECEM CIRCULAR</p>
      <h1>
        Seu código
        <br />
        <em>vai mais longe.</em>
      </h1>
      <p>Copie o link abaixo e compartilhe sua retrospectiva pública.</p>
      <a className={styles.shareUrl} href={url}>
        {url}
      </a>
      <div className="actions">
        <a
          className="button"
          href={`https://wa.me/?text=${encodeURIComponent(`Meu GitHub Wrapped ${w.year}: ${url}`)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Abrir WhatsApp ↗
        </a>
        <Link className="button secondary" href={`/${w.username}`}>
          Voltar à capa
        </Link>
      </div>
    </section>
  );
}
