import type { Metrics } from "@/lib/types";
import styles from "./wrapped.module.css";
export function Numbers({ data }: { data: Metrics }) {
  return (
    <div className={styles.numbers}>
      <div>
        <strong>{data.profile.public_repos.toLocaleString("pt-BR")}</strong>
        <span>repositórios públicos</span>
      </div>
      <div>
        <strong>{data.profile.followers.toLocaleString("pt-BR")}</strong>
        <span>seguidores</span>
      </div>
      <div>
        <strong>{data.totalStars.toLocaleString("pt-BR")}</strong>
        <span>estrelas recebidas</span>
      </div>
    </div>
  );
}
