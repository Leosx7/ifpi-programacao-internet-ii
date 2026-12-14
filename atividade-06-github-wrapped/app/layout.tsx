import type { Metadata } from "next";
import { Suspense } from "react";
import localFont from "next/font/local";
import Link from "next/link";
import "./globals.css";
const geist = localFont({
  src: "./fonts/Geist.woff2",
  display: "swap",
  variable: "--font-geist",
});
export const metadata: Metadata = {
  title: "GitHub Wrapped",
  description: "Seu código merece uma retrospectiva.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={geist.variable}>
      <body>
        <a className="skip" href="#conteudo">
          Pular para o conteúdo
        </a>
        <header>
          <Link href="/">GH / WRAPPED</Link>
          <nav>
            <Link href="/ranking">Ranking</Link>
          </nav>
        </header>
        <main id="conteudo">
          <Suspense fallback={<p>Preparando retrospectiva…</p>}>
            {children}
          </Suspense>
        </main>
        <footer>Leonardo José Alencar de Carvalho · IFPI · Internet II</footer>
      </body>
    </html>
  );
}
