import Link from "next/link";
export default function NotFound() {
  return (
    <section>
      <p className="eyebrow">404 / NADA POR AQUI</p>
      <h1>
        História ainda
        <br />
        não encontrada.
      </h1>
      <p>
        O usuário não existe no GitHub, esta retrospectiva ainda não foi gerada
        ou a tela solicitada não existe. Confira o nome e gere um Wrapped pela
        página inicial.
      </p>
      <Link className="button" href="/">
        Gerar uma retrospectiva →
      </Link>
    </section>
  );
}
