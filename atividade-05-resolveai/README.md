# ResolveAí — IFPI / Internet II

Plataforma web acadêmica para registrar e acompanhar solicitações de serviços.

## Equipe
- Isaac Borges
- Paulo Gabriel
- Leonardo José

## Dados acadêmicos
- Instituição: Instituto Federal do Piauí (IFPI)
- Curso: Análise e Desenvolvimento de Sistemas
- Disciplina: Internet II
- Professor: Fernando Santana
- Entrega: 11/12/2026

## Executar
Abra `index.html` no navegador. Esta primeira versão é um protótipo funcional de front-end e salva as solicitações no armazenamento local do navegador (localStorage). Os dados não são compartilhados entre dispositivos e ainda não há autenticação nem banco remoto.

## Próximas etapas
- Integrar Supabase Auth e PostgreSQL com políticas RLS.
- Implementar perfis de solicitante, prestador e administrador.
- Implementar atribuição de prestadores e histórico de atualizações.
- Criar e aplicar questionário real; não tratar dados de demonstração como pesquisa.
- Finalizar protótipos Figma, testes e vídeo de demonstração.

## Tecnologias planejadas
React, Vite, JavaScript, Supabase, PostgreSQL e Vercel. A versão estática atual pode ser aberta diretamente no navegador.


## Versão React (Vite)
A versão React está na pasta [`react-app/`](./react-app/README.md). Para executar, entre nessa pasta, rode `npm install` e depois `npm run dev`. Ela contém painel, cadastro, busca e atualização de solicitações, com armazenamento demonstrativo no navegador. Ainda não possui banco remoto nem autenticação real.
