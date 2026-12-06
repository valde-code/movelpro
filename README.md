# 🪑 MóvelPro

Sistema de gestão para empresas de móveis planejados, com aplicativo desktop Electron, web PWA e backend Supabase.

## Comece aqui

- [PROJECT.md](PROJECT.md) — propósito, componentes e contexto estável.
- [STATUS.md](STATUS.md) — estado atual, bloqueios e próximos passos propostos.
- [DECISIONS.md](DECISIONS.md) — decisões duráveis, datas e fontes.
- [NEGOCIO.md](NEGOCIO.md) — fatos de negócio informados pelo gestor; base para propor módulos e apontar divergências.
- [AGENTS.md](AGENTS.md) — comandos, setup, verificação e regras de trabalho.

## Arquitetura

- [Mapa técnico estruturado](docs/architecture/architecture.json) — IPCs, RPCs, tabelas e fluxos mapeados.
- [Visualizador do mapa](docs/generated/architecture.html) — HTML gerado a partir do JSON e do template; veja [como regenerar](docs/architecture/REGENERAR.md).
- [Arquitetura híbrida](docs/architecture/ARQUITETURA_HIBRIDA.md) — visão e regras do pivot.
- [Electron + Supabase](docs/architecture/ELECTRON_SUPABASE.md) — autenticação, fallback e handoffs das integrações.

## Documentação complementar

- [Guia web](docs/guides/README_WEB.md) e [deploy web](docs/guides/DEPLOY_WEB.md) — úteis para RLS/RPC e deploy, mas com escopo e contagens do antigo MVP M10.
- [Guia de uso do SQLite](docs/guides/GUIA_DE_USO_SQLITE.md) — material legado; confirme exemplos no código antes de usar.
- [Cutover SQLite → Supabase](docs/guides/CUTOVER_SQLITE_SUPABASE.md) — roteiro histórico; o migrador só tem dry-run.
- [Troubleshooting de npm/Electron](docs/guides/TROUBLESHOOTING_NPM.md) — recompilação de módulos nativos.
- [Continuidade híbrida](docs/archive/CONTINUIDADE_HIBRIDA.md) — handoffs históricos do pivot.
- [Árvore do projeto](docs/generated/Estrutura.txt) — snapshot gerado; veja [como regenerar](docs/architecture/REGENERAR.md).
- [Histórico documental](docs/archive/) e [changelog](CHANGELOG.md).
