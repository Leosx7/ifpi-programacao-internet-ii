import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import "./globals.css";
export const metadata: Metadata = { title: "GitHub Wrapped", description: "Seu código merece uma retrospectiva." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
 return <html lang="pt-BR"><body><header><Link href="/">GH / WRAPPED</Link><nav><Link href="/ranking">Ranking</Link></nav></header><main><Suspense fallback={<p>Preparando retrospectiva…</p>}>{children}</Suspense></main><footer>Leonardo José Alencar de Carvalho · IFPI · Internet II</footer></body></html>;
}
