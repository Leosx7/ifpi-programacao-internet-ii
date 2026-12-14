import Link from "next/link";
export default function NotFound() {
  return (
    <section>
      <p className="eyebrow">404</p>
      <h1>Página não encontrada.</h1>
      <Link className="button" href="/">
        Voltar ao início
      </Link>
    </section>
  );
}
