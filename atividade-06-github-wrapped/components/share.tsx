import Link from "next/link";
export function Share({usuario}:{usuario:string}){return <section><p>COMPARTILHAR</p><h1>Mostre sua história.</h1><p>Link da retrospectiva: /{usuario}</p><Link href={`/${usuario}`}>Voltar à capa</Link></section>}
