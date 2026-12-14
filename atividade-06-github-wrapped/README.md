# GitHub Wrapped 2026

**Leonardo José Alencar de Carvalho** · IFPI · Programação para Internet II · Prof. Rogério Silva.

Retrospectivas compartilháveis de perfis públicos do GitHub, com cinco stories, player automático, reações persistentes e ranking. Next.js 16 (App Router), TypeScript, CSS Modules e Supabase. O próprio Next.js executa o servidor: não há backend separado.

- [Plano e diário técnico](PLANO.md)
- [Roteiro de fala do vídeo](ROTEIRO_VIDEO.md)
- [Script SQL](supabase/schema.sql)
- App: https://ifpi-github-wrapped-leosx7.vercel.app
- Entrega: **16/12/2026**, no Google Classroom, com links do repositório, app e vídeo do YouTube.

## Rodar localmente

Use Node.js 24 LTS e npm. Na raiz deste repositório:

```bash
cd atividade-06-github-wrapped
npm ci
cp .env.example .env.local
```

Preencha `.env.local` com as credenciais do seu projeto. Execute `supabase/schema.sql` uma única vez no SQL Editor de um banco Supabase antes de gerar retrospectivas. O script cria somente objetos com prefixo `gw_`. Em um banco compartilhado, confirme que esses nomes ainda não existem. Não execute novamente o script inteiro em um banco já configurado.

```bash
npm run dev
```

Abra http://localhost:3000. Para conferir a versão de produção:

```bash
npm run lint
npx next typegen
npx tsc --noEmit
npm test
npm run build
npm start
```

`npm test` cobre validação de nomes, perfis vazios, soma de estrelas, empates, percentual de linguagens, janela de 30 dias e conversão para o fuso de Brasília. Esses testes não substituem a validação de integração com GitHub e banco reais.

## Variáveis de ambiente

| Nome                  | Uso                                                                                    | Obrigatória                                    |
| --------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `SUPABASE_URL`        | URL HTTPS do projeto Supabase                                                          | Sim                                            |
| `SUPABASE_SECRET_KEY` | Chave secreta de servidor (`sb_secret_...`; também aceita a chave legada service_role) | Sim                                            |
| `GITHUB_TOKEN`        | Aumenta a cota de consultas públicas; token de leitura, mantido no servidor            | Não                                            |
| `SITE_URL`            | Origem pública para construir links de compartilhamento                                | Sim no deploy; local usa http://localhost:3000 |

Nenhuma variável secreta recebe o prefixo `NEXT_PUBLIC_`. `.env.local` é ignorado pelo Git. `lib/github.ts`, `lib/supabase.ts` e `lib/wrapped.ts` usam `server-only`. O navegador recebe apenas dados públicos e faz POST no contador de visitas; não acessa o Supabase diretamente.

Sem banco configurado, a Home informa a pendência e desabilita a geração. Não há dados fictícios nem persistência local substituindo o banco.

## Os dez recursos exigidos

| #   | Requisito           | Arquivos e evidência                                                                                                                                                                                                                                                                                                        |
| --- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Roteamento          | `app/(site)/page.tsx`, `app/(site)/ranking/page.tsx`, `app/(site)/[usuario]/page.tsx`, `app/(site)/[usuario]/(stories)/[tela]/page.tsx`; grupo `(site)`; `@modal/(.)compartilhar/page.tsx` intercepta a página `compartilhar/page.tsx`. `@modal/default.tsx`, `page.tsx` e `[...catchAll]/page.tsx` tratam slots sem modal. |
| 2   | Layouts             | `app/layout.tsx`: metadata e `next/font/local` com Geist; `app/(site)/[usuario]/layout.tsx`: recebe o slot modal; `(stories)/layout.tsx`: player acima do segmento variável `[tela]`, preservando sua instância entre stories.                                                                                              |
| 3   | Navegação           | `next/link` nas páginas e em `components/player.tsx`; `useRouter` para setas e avanço automático em 7 segundos. Pausa, teclado e fim no resumo.                                                                                                                                                                             |
| 4   | Loading e streaming | `(stories)/[tela]/loading.tsx`; dois `Suspense` independentes tanto na Home quanto no Ranking, usando `RankingList` e `ListSkeleton`.                                                                                                                                                                                       |
| 5   | Erros               | `lib/read-wrapped.ts` chama `notFound`; `[usuario]/not-found.tsx`; `app/error.tsx` e `(stories)/[tela]/error.tsx` com Tentar de novo. Usuário inexistente na geração leva à rota 404.                                                                                                                                       |
| 6   | Server Components   | Páginas, `components/story.tsx`, `components/ranking-list.tsx`, `components/avatar.tsx` e `components/numbers.tsx` leem/renderizam no servidor. Cliente restrito a `player.tsx`, `form.tsx`, `reactions.tsx` e aos boundaries `error.tsx` exigidos pelo Next.js.                                                            |
| 7   | Busca de dados      | `lib/github.ts`: perfil, paginação de repos e até 300 eventos; `lib/metrics.ts`: cálculos; `lib/supabase.ts` e `lib/wrapped.ts`: acesso ao banco exclusivo do servidor.                                                                                                                                                     |
| 8   | Cache               | `next.config.ts` habilita Cache Components; `lib/github.ts` e `lib/wrapped.ts` usam `use cache`, `cacheLife` e `cacheTag` em GitHub, Wrapped, reações e ranking.                                                                                                                                                            |
| 9   | Server Actions      | `lib/actions.ts`: `gerarWrapped`, `atualizarWrapped` e `reagir`, validação e `updateTag`; `components/form.tsx` e `components/reactions.tsx`: `useActionState` e feedback pendente.                                                                                                                                         |
| 10  | API Routes          | `app/api/wrapped/[usuario]/route.ts`: GET JSON/404; `view/route.ts`: POST com incremento atômico via RPC, validação e `revalidateTag`.                                                                                                                                                                                      |

**Escolha de layout:** o player fica em `(stories)/layout.tsx`, acima de `[tela]`, para persistir ao trocar seu valor. Colocá-lo somente dentro de `[tela]/layout.tsx` não garante essa persistência entre segmentos diferentes. Grupos e slots não acrescentam trechos à URL.

Bônus: avatares otimizados com `next/image`, limitado a `avatars.githubusercontent.com`. Não foi implementado login: a atividade obrigatória utiliza dados públicos.

## Funcionalidades e significado dos dados

1. Informe um usuário na Home; uma Server Action consulta o GitHub, calcula e salva as métricas e abre a capa.
2. Comece a retrospectiva. Os cinco stories mostram números, linguagens, projeto destaque, ritmo e resumo.
3. O player avança a cada sete segundos, permite pausa, clique nos controles e setas. Espaço pausa quando o foco não está em um controle. O resumo permanece aberto. Aba oculta e modal suspendem o avanço.
4. No resumo, envie fogo, palmas ou uau. A contagem vem do banco e é atualizada após a ação.
5. Compartilhar abre um diálogo na navegação interna; o mesmo endereço abre uma página completa ao entrar diretamente ou atualizar. O link do WhatsApp apenas abre o serviço; o usuário decide se envia a mensagem.
6. Atualizar dados busca novamente no GitHub e regrava as métricas sem zerar visitas e reações.
7. O Ranking tem listas independentes de mais vistos e mais reagidos.

**Limitações honestas:**

- Repositórios públicos, seguidores e estrelas são o retrato **acumulado na data da coleta**, não totais exclusivos de 2026. O ano identifica a edição salva.
- Linguagens: top 5 pela linguagem principal de cada repositório, incluindo forks; percentual sobre todos os repositórios analisados. Não mede linhas nem bytes de código. Repositórios sem linguagem não recebem uma linguagem inventada.
- Destaque: maior número de estrelas; empate por nome em ordem alfabética. Um perfil sem repos mostra estado vazio.
- Ritmo: apenas eventos públicos nos últimos 30 dias, até 300 registros. Fuso `America/Sao_Paulo`; faixas de seis horas. Ausência de eventos não significa inatividade. Empates são resolvidos em ordem alfabética.
- A API limita consultas. Sem token, a cota é pequena e compartilhada pelo IP do servidor; `GITHUB_TOKEN` é opcional e recomendado para apresentação com muitas gerações. Cache reduz consultas; atualização explícita força nova busca.
- O contador registra uma visita por usuário por sessão do navegador. É um contador de visualizações, não uma estimativa auditada de visitantes únicos. POSTs diretos contam individualmente. Reações são públicas, sem autenticação e sem garantia de voto único.
- O GET da API consulta apenas o registro salvo. Ele não gera automaticamente um Wrapped.

## Banco e segurança

O modelo segue as entidades do enunciado, com nomes prefixados para coexistir com outro app autorizado:

| Enunciado                     | Objeto deste projeto                                    |
| ----------------------------- | ------------------------------------------------------- |
| wrapped                       | `public.gw_wrapped`                                     |
| reactions                     | `public.gw_reactions`                                   |
| increment_views               | `public.gw_increment_views(uuid)`                       |
| Ranking e contagens agregadas | `public.gw_rankings` (view com `security_invoker=true`) |

Há unicidade por usuário e ano, RLS nas duas tabelas e leitura pública. `anon` e `authenticated` não podem gravar nem executar o incremento. A função usa `security invoker` e caminho de busca fixo. Somente o servidor com chave secreta insere/atualiza. O incremento é um único `UPDATE views = views + 1`, evitando perda por concorrência.

Nas Server Actions, `updateTag` garante que a próxima leitura veja a gravação. No Route Handler de visitas, usa-se `revalidateTag(tag, { expire: 0 })`, porque `updateTag` não é permitido ali.

## Publicação

Na Vercel Hobby, importe o repositório e selecione `atividade-06-github-wrapped` como Root Directory. Use Node.js 24, `npm ci` e `npm run build`. Cadastre as variáveis, guardando a chave como segredo. Para a correção, a URL de produção deve abrir sem login na Vercel.

Se a integração Git da Vercel não tiver permissão para este repositório, o código pode ser publicado por envio dos arquivos desta pasta pela API de deploy. Nesse caso, novos commits no GitHub não disparam publicação automática; é necessário publicar a nova versão. Segredos permanecem nas variáveis da Vercel e não são enviados junto aos arquivos.

## Vídeo

Use [ROTEIRO_VIDEO.md](ROTEIRO_VIDEO.md). A proposta é uma avaliação crítica do Next.js com evidências do projeto, não apenas um passeio pelas telas. Grave com sua voz e ajuste as opiniões para refletir o que você realmente entendeu e experimentou. O enunciado deixou `[N] minutos` sem definir um número; confirme esse limite com o professor.
