import Link from "next/link";
import { getRanking } from "@/lib/wrapped";
import { isConfigured } from "@/lib/supabase";
import { Avatar } from "./avatar";
import styles from "./wrapped.module.css";
export async function RankingList({ order }: { order: "views" | "reactions" }) {
  if (!isConfigured())
    return (
      <div className={styles.empty}>
        Banco ainda não configurado. As retrospectivas aparecerão aqui após a
        configuração.
      </div>
    );
  const rows = await getRanking(order);
  if (!rows.length)
    return (
      <div className={styles.empty}>
        A primeira história pode ser a sua. Gere um Wrapped para aparecer aqui.
      </div>
    );
  return (
    <div className="rank-list">
      {rows.map((row, i) => (
        <Link href={`/${row.username}`} className="rank-item" key={row.id}>
          <span className="rank-number">{String(i + 1).padStart(2, "0")}</span>
          <Avatar
            src={row.data.profile.avatar_url}
            name={row.username}
            size={44}
          />
          <span className="rank-details">
            <strong>{row.data.profile.name || row.username}</strong>
            <small>
              @{row.username} · {row.year}
            </small>
          </span>
          <span className="rank-value">
            {order === "views"
              ? `${row.views} ${row.views === 1 ? "visita" : "visitas"}`
              : `${row.reaction_count} ${row.reaction_count === 1 ? "reação" : "reações"}`}{" "}
            ↗
          </span>
        </Link>
      ))}
    </div>
  );
}
export function ListSkeleton() {
  return (
    <div className="skeleton" role="status" aria-label="Carregando ranking">
      <span />
      <span />
      <span />
    </div>
  );
}
