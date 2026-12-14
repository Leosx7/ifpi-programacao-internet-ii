import styles from "./wrapped.module.css";
export async function RankingList({order}:{order:'views'|'reactions'}) {return <div className={styles.empty}>{order==='views'?'Mais vistos':'Mais reagidos'}: aguardando integração com o banco.</div>}
export function ListSkeleton(){return <div className="skeleton" role="status" aria-label="Carregando ranking"><span/><span/><span/></div>}
