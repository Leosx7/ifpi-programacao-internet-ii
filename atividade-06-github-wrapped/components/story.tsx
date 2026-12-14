import { Reactions } from "./reactions";
import Link from "next/link";
import { Numbers } from "./numbers";
import { Avatar } from "./avatar";
import { getCounts } from "@/lib/wrapped";
import type { Wrapped } from "@/lib/types";
import styles from "./wrapped.module.css";
export async function StoryContent({
  wrapped: w,
  tela,
}: {
  wrapped: Wrapped;
  tela: string;
}) {
  const d = w.data;
  return (
    <section className={styles.story}>
      <p className={styles.eyebrow}>
        @{w.username} / WRAPPED {w.year}
      </p>
      {tela === "numeros" && (
        <>
          <h1>
            Seu código
            <br />
            <em>deixou marcas.</em>
          </h1>
          <Numbers data={d} />
          <p className={styles.notice}>
            Retrato público na data da coleta. Repositórios, seguidores e
            estrelas são acumulados do perfil, não exclusivos de {w.year}.
          </p>
        </>
      )}
      {tela === "linguagens" && (
        <>
          <h1>
            Você fala
            <br />
            <em>{d.languages[0]?.name || "a língua do código"}.</em>
          </h1>
          {d.languages.length ? (
            <ol className={styles.languages}>
              {d.languages.map((l) => (
                <li key={l.name}>
                  <div>
                    <strong>{l.name}</strong>
                    <span>
                      {l.count} repos · {l.percent}%
                    </span>
                  </div>
                  <div
                    className={styles.bar}
                    aria-label={`${l.name}: ${l.percent}% dos repositórios`}
                  >
                    <span style={{ width: `${l.percent}%` }} />
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p>
              Nenhuma linguagem principal informada nos repositórios públicos.
            </p>
          )}
          <p className={styles.meta}>
            Top 5 pela linguagem principal de cada repositório. Percentual sobre{" "}
            {d.analyzedRepos} repositórios analisados, incluindo forks. Não mede
            linhas de código.
          </p>
        </>
      )}
      {tela === "destaque" && (
        <>
          <h1>
            Um projeto.
            <br />
            <em>Muito brilho.</em>
          </h1>
          {d.topRepo ? (
            <>
              <p className="eyebrow">★ {d.topRepo.stargazers_count} ESTRELAS</p>
              <h2>{d.topRepo.name}</h2>
              <p>
                {d.topRepo.description ||
                  "Este repositório ainda não tem descrição."}
              </p>
              <p>
                {d.topRepo.language || "Sem linguagem principal"}
                {d.topRepo.fork ? " · Fork" : ""}
              </p>
              <a
                className="button"
                href={d.topRepo.html_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver no GitHub ↗
              </a>
            </>
          ) : (
            <p>Você ainda não tem repositórios públicos para destacar.</p>
          )}
        </>
      )}
      {tela === "ritmo" && (
        <>
          <h1>
            Seu ritmo
            <br />
            <em>de criação.</em>
          </h1>
          {d.rhythm.events ? (
            <>
              <h2>{d.rhythm.day}</h2>
              <p>é o dia com mais eventos na amostra.</p>
              <h2 className="accent">{d.rhythm.period}</h2>
              <p>é sua faixa de maior atividade · horário de Brasília.</p>
            </>
          ) : (
            <p>
              Nenhum evento público disponível nesta janela. Isso não significa
              ausência de trabalho: atividades privadas não entram aqui.
            </p>
          )}
          <p className={styles.notice}>
            A API oferece apenas os últimos 30 dias, com no máximo 300 eventos.
            Foram analisados {d.rhythm.events} eventos entre{" "}
            {new Date(d.rhythm.since).toLocaleDateString("pt-BR", {
              timeZone: "America/Sao_Paulo",
            })}{" "}
            e{" "}
            {new Date(d.rhythm.until).toLocaleDateString("pt-BR", {
              timeZone: "America/Sao_Paulo",
            })}
            . Não representa todo o ano. Fuso: {d.rhythm.timezone}.
          </p>
        </>
      )}
      {tela === "resumo" && (
        <>
          <h1>
            Essa é<br />
            <em>a sua história.</em>
          </h1>
          <div className={styles.summary}>
            <Avatar src={d.profile.avatar_url} name={w.username} size={60} />
            <h2>
              @{w.username} / {w.year}
            </h2>
            <Numbers data={d} />
            <p>
              Linguagem: {d.languages[0]?.name || "a descobrir"}
              <br />
              Destaque: {d.topRepo?.name || "seu próximo projeto"}
            </p>
            <small>Retrato público na coleta · ritmo dos últimos 30 dias</small>
          </div>
          <div className={styles.actions}>
            <Link
              className="button"
              href={`/${w.username}/compartilhar`}
              prefetch={false}
              scroll={false}
            >
              Compartilhar retrospectiva ↗
            </Link>
            <Link className="button secondary" href="/">
              Criar outra
            </Link>
          </div>
          <ReactionSummary id={w.id} username={w.username} />
        </>
      )}
    </section>
  );
}
async function ReactionSummary({
  id,
  username,
}: {
  id: string;
  username: string;
}) {
  const counts = await getCounts(id);
  return <Reactions username={username} counts={counts} />;
}
