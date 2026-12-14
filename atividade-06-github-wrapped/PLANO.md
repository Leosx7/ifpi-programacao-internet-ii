# Plano de desenvolvimento — GitHub Wrapped

Aluno: Leonardo José Alencar de Carvalho
Disciplina: Programação para Internet II — IFPI
Professor: Rogério Silva
Entrega: 16/12/2026 — Google Classroom

## Situação

Plano elaborado a partir dos dois anexos. Plano aprovado pelo aluno em 14/12/2026. O aluno pediu execução contínua e explicações concentradas no roteiro final do vídeo. Os registros de aprendizado são sínteses técnicas do desenvolvimento para revisão pelo aluno no roteiro final; não representam entendimento pessoal já demonstrado.

## Produto e decisões

Aplicação individual em Next.js 16, App Router e TypeScript, com CSS Modules, Supabase e Vercel Hobby. Projeto independente nesta pasta, preservando as atividades anteriores. Consultar AGENTS.md e a documentação da versão instalada antes de implementar; habilitar e verificar Cache Components explicitamente.

Fluxo: digitar usuário → buscar dados públicos no servidor → calcular métricas → salvar uma retrospectiva por usuário/ano → abrir capa → navegar por cinco stories → reagir e compartilhar. Telas: números, linguagens, repositório destaque, ritmo e resumo. Avanço automático inicialmente em 7 segundos, com pausa e navegação acessível por teclado.

Não apresentar métricas cumulativas como exclusivas do ano: repositórios, seguidores e estrelas são o retrato público na coleta. Ritmo considera apenas eventos retornados nos últimos 30 dias, limitado a 300, com aviso e fuso explícitos. Paginar repositórios para não limitar a análise aos primeiros 100; tratar ausência de linguagem, repositórios e eventos.

## Etapas — um recurso por vez

Ao final de cada etapa: executar validação pertinente, explicar o recurso ao aluno, registrar dúvidas e aprendizado revisado e fazer um commit próprio. O aluno autorizou execução contínua e concentrou a revisão conceitual no roteiro final.

| Etapa | Recurso e implementação                                                                                                                                                                                | Validação prevista                                                                            | Registro de aprendizado           |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- | --------------------------------- |
| 1     | Roteamento: criar projeto e rotas /, /ranking, /[usuario], /[usuario]/[tela]; route group (site); slot @modal com interceptação de compartilhar e página completa para acesso direto.                  | Conferir rotas, links diretos, modal e recarga.                                               | Implementado; ver diário técnico. |
| 2     | Layouts: raiz com metadata e next/font; layout persistente do player. Avaliar grupo (stories) dentro de [usuario] para manter o player acima do segmento [tela], evitando remontagem ao trocar slides. | Confirmar persistência da barra e responsividade.                                             | Implementado; ver diário técnico. |
| 3     | Navegação: Link entre telas; useRouter para timer e setas; pausa, limpeza de timers e limites nas extremidades.                                                                                        | Testar ida, volta, teclado, pausa e avanço automático.                                        | Implementado; ver diário técnico. |
| 4     | Loading e streaming: loading.tsx nos stories e dois Suspense independentes na Home ou Ranking.                                                                                                         | Verificar fallbacks e renderização independente das listas.                                   | Implementado; ver diário técnico. |
| 5     | Erros: notFound para usuário inexistente, not-found próprio e error.tsx com Tentar de novo para falhas e limites do GitHub.                                                                            | Simular 404, 403/429 e falha do banco sem expor segredos.                                     | Implementado; ver diário técnico. |
| 6     | Server Components: telas e buscas no servidor; limitar componentes de cliente às interações necessárias do formulário, player e reações.                                                               | Inspecionar fronteiras servidor/cliente e dados enviados ao navegador.                        | Implementado; ver diário técnico. |
| 7     | Dados: lib/github.ts, lib/metrics.ts e lib/supabase.ts; validação do username; paginação; esquema SQL com wrapped, reactions, RLS e incremento atômico de views.                                       | Testar métricas com casos vazios/empates e integração com banco real.                         | Implementado; ver diário técnico. |
| 8     | Cache: use cache, cacheLife e cacheTag no GitHub, Wrapped e ranking; cliente de banco sem cookies.                                                                                                     | Verificar reuso e atualização de dados após mutações, sem leituras dinâmicas dentro do cache. | Implementado; ver diário técnico. |
| 9     | Server Actions: gerarWrapped, atualizarWrapped e reagir; validar entradas; useActionState, feedback pendente e updateTag após gravações.                                                               | Gerar, atualizar e reagir; confirmar persistência e contagens.                                | Implementado; ver diário técnico. |
| 10    | API Routes: GET /api/wrapped/[usuario] e POST /api/wrapped/[usuario]/view; incrementar atomicamente; invalidar ranking com API apropriada para Route Handlers.                                         | Conferir JSON, 404, entrada inválida, incremento concorrente e atualização do ranking.        | Implementado; ver diário técnico. |

As primeiras etapas podem usar estruturas vazias identificadas como provisórias até a integração. Não declarar recurso pronto se depender de código ou credenciais ainda ausentes. updateTag será usado nas Server Actions; no Route Handler, verificar a API de revalidação compatível com Next.js 16.

## Integração, verificação e entrega

- Criar supabase/schema.sql com RLS, índices e permissões adequadas; restringir RPC de escrita ao servidor.
- Variáveis: SUPABASE_URL, SUPABASE_SECRET_KEY e GITHUB_TOKEN opcional, todas exclusivas do servidor. .env.example só com placeholders; nunca commitar .env.local.
- Usar apenas planos gratuitos; não confirmar contratação paga.
- Executar lint, TypeScript e build de produção; testar fluxos principais com GitHub e banco reais. Testes simulados não substituem integração.
- README: instalação, configuração, comandos e tabela dos dez requisitos com arquivos reais; atualizar a tabela conforme implementação.
- Publicar na Vercel configurando esta pasta como raiz, conferir URL pública e banco; não registrar deploy como pronto sem verificá-lo.
- Preparar roteiro de vídeo para o aluno narrar: impressão inicial, benefícios, dificuldades reais, comparação e veredito. Não inventar experiências ou avaliações pessoais do aluno. O limite [N] minutos está indefinido no enunciado e precisa ser confirmado com o professor.
- Entrega final: links do repositório, aplicação e vídeo no YouTube. Gravação/narração pelo aluno e publicação do vídeo dependem de seu conteúdo e acesso.

## Checklist atual

- [x] Ler os anexos e inspecionar a estrutura do repositório.
- [x] Registrar o plano antes do código.
- [x] Revisão do plano pelo aluno.
- [x] Implementar e verificar tecnicamente as dez etapas.
- [x] Configurar Supabase compartilhado autorizado e Vercel Hobby.
- [x] Validar aplicação publicada.
- [ ] Gravar vídeo e entregar os três links.

## Diário técnico

### Etapa 1 — roteamento

Estrutura criada com route group (site), segmentos dinâmicos e slot de modal com rota interceptada. As páginas iniciais eram provisórias nesta etapa e foram substituídas pelos dados reais na etapa 7. O grupo não altera a URL; compartilhar pode abrir em modal por navegação interna ou em página completa por acesso direto. Registro técnico do desenvolvimento; entendimento pessoal do aluno não foi presumido.

### Etapa 2 — layouts

Layout raiz com fonte Geist local via next/font e metadata. Player no grupo (stories), acima de [tela], para manter a instância entre stories. Fonte local elimina dependência do Google no build. Validação: lint e TypeScript.

### Etapa 3 — navegação

Link troca as telas; useRouter avança a cada sete segundos e responde às setas. Pausa preserva o tempo decorrido; aba oculta e modal suspendem o avanço. O resumo permanece aberto. Modal usa dialog nativo para foco e Escape. Validação: lint e TypeScript; navegação e persistência de pausa confirmadas no navegador publicado.

### Etapa 4 — loading e streaming

loading.tsx nas telas e dois Suspense independentes no Ranking. Listas ligadas ao banco na etapa 7. Validação: geração das rotas e TypeScript.

### Etapa 5 — tratamento de erros

Boundaries com Tentar de novo e páginas 404 próprias. Mensagens de falha não expõem tokens nem respostas internas. A integração chama notFound para ausência de usuário/retrospectiva e deixa erros operacionais chegarem ao boundary. Validação: lint e TypeScript.

### Etapa 6 — Server Components

Home, ranking, avatar e números são componentes do servidor. Tipos públicos separados dos módulos server-only. CSS responsivo e fonte local; next/image permite somente o host de avatares. As fronteiras de cliente ficam no player, formulário, reações e error.tsx exigido pelo framework. Validação: lint e TypeScript.

### Etapa 7 — dados

API GitHub com paginação de repositórios, até três páginas de eventos e token só no servidor. Métricas tratam vazio, empates, janela móvel e fuso de Brasília. Tabelas gw_wrapped/gw_reactions e view gw_rankings isolam o app no banco compartilhado autorizado. RLS só permite leitura pública; escrita/RPC apenas service_role. Testes de métricas e validação criados. Integração real concluída pelo painel após falha de autenticação do conector. As tabelas existentes album e album_activation foram preservadas.

### Etapa 8 — cache

use cache, cacheLife e cacheTag em GitHub, retrospectiva, contagens e ranking. Dados públicos não dependem de cookies dentro do cache. Tags por usuário permitem invalidar consultas após geração/atualização; reações têm tag por ID. Validação: lint e build de produção.

### Etapa 9 — Server Actions

gerarWrapped salva e redireciona; atualizarWrapped invalida o cache GitHub antes da nova busca e preserva views/reações; reagir valida usuário/tipo e salva no servidor. Formulários usam useActionState com estado pendente. updateTag invalida Wrapped, ranking e contagens após gravações. Erros de API chegam ao error.tsx. Validação: lint e TypeScript.

### Etapa 10 — API Routes

GET devolve somente JSON salvo e responde 404 quando ausente. POST view incrementa atomicamente via RPC e invalida tags usando revalidateTag (updateTag é exclusivo de Actions). Player registra uma visualização por usuário por sessão do navegador; pré-busca de links não executa a mutação. Validação: build e testes HTTP; teste de concorrência no banco real registrado na verificação final.

## Integração final — 14/12/2026

- Projeto Supabase novo bloqueado pelo limite de dois projetos ativos gratuitos. O aluno autorizou utilizar sara-3-anos, adicionando apenas objetos gw_.
- Esquema criado no painel SQL, com execução bem-sucedida. Conferido: anon não pode executar o incremento; service_role pode.
- Chave de servidor cadastrada como segredo somente em produção na Vercel, com autorização específica do aluno; nenhuma chave salva no código.
- Publicação em Vercel Hobby por envio dos arquivos da pasta, pois a integração Git da Vercel não encontrou o repositório. Os commits permanecem no GitHub; novas versões exigem novo deploy manual enquanto essa integração não for configurada.
- Geração real do perfil leosx7 concluída; métricas salvas e devolvidas pelo GET da API.
- Navegação entre stories preservou a pausa; reações foram salvas e atualizadas de zero para um.
- Compartilhamento em modal confirmado na navegação interna e em página completa no acesso direto. Link de compartilhamento sem prefetch para evitar reutilizar a versão de página inteira após redirecionamento de uma Action.
- Ajuste nas setas para funcionar também quando um botão ou link está focado; espaço preserva a ação nativa desses controles.
- Orientações de fala fornecidas separadamente ao aluno. Gravação e publicação do vídeo são do aluno.

### Verificação final e correção de ausência

- GET ausente: 404; GET inválido: 400; POST ausente: 404; POST com outra origem: 403.
- Três incrementos concorrentes no banco real devolveram 2, 3 e 4; o contador passou de 1 para 4, sem perda.
- Atualizar buscou novos dados e preservou a reação salva e as quatro visitas; ranking confirmou ambas as contagens.
- A primeira verificação de usuário inexistente encontrou um problema de serialização de erros personalizados pela fronteira de cache. Corrigido tratando o 404 dentro da função cacheada, retornando ausência serializável; Actions não dependem mais de instanceof fora dessa fronteira.
- A capa mostra collectedAt, a data real da consulta, mesmo quando uma nova geração reutiliza o cache.
- As opiniões do roteiro são sugestões para o aluno revisar; não foi presumida compreensão pessoal de cada etapa.
