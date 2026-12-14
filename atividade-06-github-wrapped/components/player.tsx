import Link from "next/link";
import { slides, labels } from "@/lib/slides";
import styles from "./wrapped.module.css";
export function Player({children,usuario}:{children:React.ReactNode;usuario:string}){return <div className={styles.player}><nav aria-label="Telas da retrospectiva" className={styles.progress}>{slides.map((s,i)=><Link key={s} href={`/${usuario}/${s}`} aria-label={labels[i]}><span/></Link>)}</nav>{children}</div>}
