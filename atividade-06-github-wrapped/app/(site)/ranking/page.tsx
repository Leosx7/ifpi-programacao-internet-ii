import { Suspense } from "react";
import { RankingList, ListSkeleton } from "@/components/ranking-list";
export default function Ranking() {
  return (
    <section>
      <p className="eyebrow">A COMUNIDADE EM CÓDIGO</p>
      <h1>
        Quem está
        <br />
        <em>fazendo história.</em>
      </h1>
      <div className="ranking-grid">
        <div>
          <h2>↗ Mais vistos</h2>
          <Suspense fallback={<ListSkeleton />}>
            <RankingList order="views" />
          </Suspense>
        </div>
        <div>
          <h2>✦ Mais reagidos</h2>
          <Suspense fallback={<ListSkeleton />}>
            <RankingList order="reactions" />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
