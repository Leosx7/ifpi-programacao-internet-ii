"use client";
import { useActionState } from "react";
import { gerarWrapped, atualizarWrapped } from "@/lib/actions";

export function GenerateForm({ configured }: { configured: boolean }) {
  const [state, action, pending] = useActionState(gerarWrapped, {});
  return (
    <form action={action} className="generate">
      <label htmlFor="username">Seu usuário no GitHub</label>
      <div className="input-row">
        <span aria-hidden="true">@</span>
        <input
          id="username"
          name="username"
          placeholder="leosx7"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          required
          maxLength={39}
          pattern="[A-Za-z0-9][A-Za-z0-9-]{0,38}"
          aria-describedby="generate-status"
          disabled={pending || !configured}
        />
        <button className="button" disabled={pending || !configured}>
          {pending ? "Montando sua história…" : "Gerar Wrapped ↗"}
        </button>
      </div>
      <p
        id="generate-status"
        role="status"
        className={state.error ? "error" : "hint"}
      >
        {state.error ||
          (!configured
            ? "O banco está aguardando configuração. A geração será liberada após a conexão."
            : "Só dados públicos. Não solicitamos sua senha do GitHub.")}
      </p>
    </form>
  );
}
export function RefreshForm({ username }: { username: string }) {
  const [state, action, pending] = useActionState(atualizarWrapped, {});
  return (
    <form action={action}>
      <input type="hidden" name="username" value={username} />
      <button className="button secondary" disabled={pending}>
        {pending ? "Atualizando…" : "↻ Atualizar dados"}
      </button>
      <p role="status" className={state.error ? "error" : "success"}>
        {state.error || state.success}
      </p>
    </form>
  );
}
