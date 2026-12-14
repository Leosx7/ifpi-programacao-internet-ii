"use client";
import { useActionState } from "react";
import { reagir } from "@/lib/actions";
import type { Counts } from "@/lib/types";
import styles from "./wrapped.module.css";
export function Reactions({
  username,
  counts,
}: {
  username: string;
  counts: Counts;
}) {
  const [state, action, pending] = useActionState(reagir, {});
  return (
    <form action={action}>
      <h3>Essa história merece uma reação.</h3>
      <input type="hidden" name="username" value={username} />
      <div className={styles.reactionRow}>
        {(
          [
            { kind: "fogo", label: "Fogo", emoji: "🔥" },
            { kind: "palmas", label: "Palmas", emoji: "👏" },
            { kind: "uau", label: "Uau", emoji: "🤯" },
          ] as const
        ).map((r) => (
          <button
            key={r.kind}
            name="kind"
            value={r.kind}
            disabled={pending}
            aria-label={`${r.label}: ${counts[r.kind]} ${counts[r.kind] === 1 ? "reação" : "reações"}`}
          >
            {r.emoji} {counts[r.kind]}
          </button>
        ))}
      </div>
      <p role="status" className={state.error ? "error" : "success"}>
        {pending ? "Enviando…" : state.error || state.success}
      </p>
    </form>
  );
}
