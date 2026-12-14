import Link from "next/link";
import { notFound } from "next/navigation";
import {slides,labels} from "@/lib/slides";
export default async function Story({params}:{params:Promise<{usuario:string;tela:string}>}){const {usuario,tela}=await params;const i=slides.findIndex(s=>s===tela);if(i<0)notFound();return <section><h1>{labels[i]}</h1><p>Conteúdo provisório — integração pendente.</p><nav>{slides.map((s,j)=><Link key={s} href={`/${usuario}/${s}`}>{labels[j]} </Link>)}</nav><Link href={`/${usuario}/compartilhar`}>Compartilhar</Link></section>}
