import { GenerateForm } from "@/components/form";
import { isConfigured } from "@/lib/supabase";
import Link from "next/link";
import { Suspense } from "react";
import { RankingList, ListSkeleton } from "@/components/ranking-list";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">GITHUB WRAPPED / EDIÇÃO 2026</p>
          <h1>
            Todo código.
            <br />
            Uma <em>história.</em>
          </h1>
          <p>
            Das suas linguagens favoritas ao projeto que brilhou. Transforme seu
            perfil público em uma retrospectiva feita para compartilhar.
          </p>
          <GenerateForm configured={isConfigured()} />
          <p className="hint">Sem login. Só seu nome de usuário do GitHub.</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span className="orbit">✳</span>
          <p>VOCÊ ESCREVEU O CÓDIGO.</p>
          <strong>
            MAKE.
            <br />
            COMMIT.
            <br />
            REPEAT.
          </strong>
          <small>Agora é hora de contar a história. ↗</small>
        </div>
      </section>
      <section className="discover">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPLORE A COMUNIDADE</p>
            <h2>Histórias que estão circulando.</h2>
          </div>
          <Link href="/ranking">Ver ranking ↗</Link>
        </div>
        <div className="ranking-grid">
          <div>
            <h3>Mais vistos</h3>
            <Suspense fallback={<ListSkeleton />}>
              <RankingList order="views" />
            </Suspense>
          </div>
          <div>
            <h3>Mais reagidos</h3>
            <Suspense fallback={<ListSkeleton />}>
              <RankingList order="reactions" />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
