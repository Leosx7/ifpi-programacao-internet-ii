import Link from "next/link";
export default async function Cover({params}:{params:Promise<{usuario:string}>}){const {usuario}=await params;return <section><p>GITHUB WRAPPED</p><h1>@{usuario}</h1><p>Capa provisória, ainda sem consulta de dados.</p><Link href={`/${usuario}/numeros`}>Começar →</Link> <Link href={`/${usuario}/compartilhar`}>Compartilhar</Link></section>}
