"use client";
import Link from "next/link";
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="error-card">
      <p className="eyebrow">UMA PAUSA NO CAMINHO</p>
      <h1>
        Não deu para
        <br />
        carregar agora.
      </h1>
      <p>
        O GitHub pode estar indisponível ou ter atingido o limite de
        requisições. Também pode haver uma falha na conexão com o banco. Aguarde
        um pouco e tente novamente.
      </p>
      <div className="actions">
        <button className="button" onClick={reset}>
          Tentar de novo
        </button>
        <Link className="button secondary" href="/">
          Voltar ao início
        </Link>
      </div>
    </section>
  );
}
