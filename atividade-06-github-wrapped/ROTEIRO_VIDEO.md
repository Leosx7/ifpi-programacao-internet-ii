# Roteiro de fala — GitHub Wrapped

**Aluno:** Leonardo José Alencar de Carvalho  
**Disciplina:** Programação para Internet II — IFPI  
**Professor:** Rogério Silva  
**Tempo sugerido:** aproximadamente 5 a 6 minutos, dependendo do ritmo de fala.

O professor deixou o limite como `[N] minutos`; confirme o tempo máximo. Este é um texto de apoio: ajuste qualquer opinião que não corresponda ao que você pensa. As indicações entre colchetes são ações para a gravação, não precisam ser faladas.

## 1. Apresentação e primeira impressão — 0:00 a 0:45

[Mostrar a Home. Deixe também o repositório aberto em outra aba.]

“Olá, professor. Meu nome é Leonardo José Alencar de Carvalho e este é o meu GitHub Wrapped, desenvolvido para a disciplina de Programação para Internet II, com apoio do Codex.

A ideia foi transformar as informações públicas de um perfil do GitHub em uma retrospectiva com cinco telas, no estilo stories. Usei Next.js 16 com TypeScript e Supabase.

O que chama atenção no Next.js é que ele reúne a interface e o código do servidor no mesmo projeto. Eu esperava trabalhar principalmente com componentes React, mas esta atividade também exigiu organizar rotas, gravações no banco, cache e respostas da API.”

## 2. Primeiro ponto positivo: servidor integrado — 0:45 a 1:35

[Digitar `leosx7`, clicar em Gerar Wrapped e abrir a capa. Depois mostrar rapidamente `lib/actions.ts` e `lib/github.ts`. Não abrir arquivos de credenciais.]

“Um ponto positivo é não precisar montar um backend separado para esse fluxo. Quando informo um usuário, uma Server Action valida o nome, busca os dados públicos do GitHub, calcula as métricas, salva no Supabase e redireciona para a capa.

O token do GitHub, quando configurado, e a chave do Supabase ficam no servidor. O navegador recebe as informações que precisa para mostrar a retrospectiva.

Em uma aplicação com React somente no navegador, eu precisaria de algum servidor ou função externa para guardar essas credenciais e fazer a gravação com segurança. O Next já oferece uma estrutura para isso.”

## 3. Segundo ponto positivo: rotas, layouts e carregamento — 1:35 a 2:25

[Começar a retrospectiva. Deixar avançar uma vez, pausar, usar as setas e abrir Compartilhar.]

“Outro ponto positivo é a organização da navegação. Cada tela tem um endereço próprio, mas o player fica em um layout compartilhado. Assim, a estrutura do player permanece enquanto muda o conteúdo da retrospectiva.

Também existe uma rota de compartilhamento que abre como modal quando eu navego pelo site. Se eu entrar diretamente no endereço, ela aparece como uma página completa.

Na Home e no Ranking, as listas têm áreas de carregamento independentes, usando Suspense. Isso permite que uma parte seja exibida enquanto outra ainda espera os dados.”

## 4. Dificuldades e avaliação crítica — 2:25 a 3:45

[Mostrar `next.config.ts`, as funções de cache em `lib/wrapped.ts` e, em seguida, as invalidações em `lib/actions.ts` e no Route Handler de visitas.]

“A parte que exige mais cuidado é entender o que roda no servidor, o que precisa rodar no navegador e o que fica em cache. Não basta colocar cache em tudo: depois de salvar uma reação ou atualizar os dados, é preciso invalidar a informação certa.

Neste projeto, as consultas usam use cache, cacheLife e cacheTag. As Server Actions chamam updateTag após as gravações. Já a rota que registra visitas usa revalidateTag, porque updateTag não pode ser usado em um Route Handler.

Outro exemplo concreto apareceu no build: com Cache Components ativado, o acesso a parâmetros dinâmicos fora de uma área de Suspense impediu a pré-renderização. Foi necessário ajustar essa divisão.

Isso mostra que o framework resolve muita coisa, mas também traz regras próprias. Para quem está começando, as fronteiras entre servidor e cliente e as regras de cache aumentam a quantidade de conceitos para aprender. Por isso, foi importante consultar a documentação da versão instalada e testar o build, além de conferir a tela no navegador.”

## 5. Cuidado com os dados e comparação com React — 3:45 a 4:45

[Mostrar a tela Ritmo e o aviso dos últimos 30 dias. Depois mostrar o resumo e enviar uma reação.]

“Também foi importante respeitar o significado dos dados. A tela de ritmo não representa o ano inteiro: a API fornece apenas os eventos públicos recentes, dos últimos 30 dias, até 300 registros. Por isso, esse aviso aparece na aplicação.

Da mesma forma, seguidores, repositórios e estrelas são os totais públicos na data da coleta. O ano identifica esta edição da retrospectiva; eu não apresento esses números como se todos tivessem sido produzidos somente em 2026.

Comparando com React sem um framework completo, o React cuidaria da interface, mas eu teria que escolher e integrar outras soluções para rotas, servidor, persistência e cache. No Next.js, essas peças já seguem convenções em comum. A vantagem é a integração; a desvantagem é precisar aprender essas convenções e respeitar o funcionamento delas.”

## 6. Veredito e encerramento — 4:45 a 5:30

[Mostrar o Ranking e voltar ao repositório, deixando o README com a tabela dos dez requisitos visível.]

“Minha avaliação é que o Next.js faz sentido para aplicações que combinam páginas, dados no servidor e interações com banco, como este projeto. Ele facilita manter essas partes no mesmo lugar e oferece recursos de navegação e carregamento que seriam trabalhosos para montar manualmente.

Para uma página muito simples ou uma interface pequena que já tivesse todo o backend pronto, eu avaliaria se essa estrutura inteira seria necessária. A escolha depende do problema, não apenas da popularidade do framework.

O repositório contém o código, o plano de desenvolvimento, o script SQL e o README com os arquivos que atendem aos dez requisitos. Esse foi o GitHub Wrapped. Obrigado.”

## Antes de gravar

- Gere sua retrospectiva e confira se a URL pública está funcionando com o banco conectado.
- Mantenha a aba do código preparada nos arquivos citados, sem abrir `.env.local`, chaves, tokens ou configurações secretas.
- Use Pausar enquanto fala sobre uma tela. O avanço automático leva sete segundos.
- Se quiser encurtar, reduza a demonstração visual; mantenha a avaliação crítica e a comparação.
- Grave com sua voz. Publique no YouTube como público ou não listado e confira o vídeo sem estar conectado à conta.
- Entregue no Classroom os três links: repositório, app publicado e vídeo, até 16/12/2026.

## Se o professor perguntar

**Onde está o backend?** No próprio Next.js, por meio de Server Components, Server Actions e Route Handlers.

**O banco é local?** Não. As retrospectivas e reações são persistidas no Supabase na nuvem.

**Por que usar cache?** Para evitar consultas repetidas ao GitHub e reduzir tempo de resposta e consumo da cota. As tags permitem invalidar dados após mudanças.

**Por que não colocar a chave no navegador?** A chave secreta tem privilégio de escrita e deve ficar somente no servidor. O navegador não precisa conhecê-la.

**Os números são todos do ano?** Não. São um retrato acumulado do perfil na coleta. O ritmo usa a janela recente informada na tela.

**Por que o player está no grupo stories?** Para ficar acima do segmento da tela e manter a mesma estrutura de layout durante a navegação.

**Você implementou tudo sozinho sem apoio?** Não. O trabalho foi desenvolvido com apoio do Codex, conforme a orientação da atividade. A apresentação deve demonstrar meu entendimento do resultado.
