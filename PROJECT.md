# PROJECT.md — MovelPro

## Propósito

Sistema de gestão para empresas de móveis planejados. O produto combina um aplicativo desktop completo para a oficina, um aplicativo web leve para uso em campo e uma camada Supabase/Postgres para os dados compartilhados do núcleo.

## Componentes

| Componente | Local | Papel |
|---|---|---|
| Desktop Electron | raiz do repositório | Aplicativo rico da oficina, com renderer React e processo principal Electron. |
| Web PWA | `apps/web/` | Projeto npm independente, voltado a um subconjunto leve de operações de campo. |
| Supabase | `supabase/` | Migrations, RPCs, RLS e demais contratos do backend compartilhado. |
| Mapa técnico | `docs/architecture/architecture.json` | Inventário estruturado de componentes, IPCs, RPCs, tabelas e fluxos. |
| Visualizador do mapa | `docs/generated/architecture.html` | HTML regenerado pelo script a partir do JSON e do template; não deve ser editado manualmente. |
| Árvore do projeto | `docs/generated/Estrutura.txt` | Snapshot de nomes gerado por `scripts/gerar-estrutura.ps1`; não deve ser editado manualmente. |

## Direção arquitetural

- Supabase/Postgres é a fonte da verdade do núcleo quando a sessão cloud está ativa; não se deve criar dual-write das entidades do núcleo com o SQLite.
- O Electron preserva os recursos ricos da oficina e o SQLite permanece para recursos locais e para o fallback previsto.
- O web é intencionalmente leve; paridade visual ou funcional completa com o desktop não é o objetivo.
- As regras server-authoritative, o uso da flag de autenticação e as restrições de segredos estão detalhados no [AGENTS.md](AGENTS.md) e no mapa de arquitetura.

## Operação e documentação

- **Comandos, verificação, build e armadilhas de setup:** consulte o [AGENTS.md](AGENTS.md); eles não são duplicados aqui.
- **Estado corrente, bloqueios e próximo passo:** consulte o [STATUS.md](STATUS.md).
- **Decisões duráveis e sua proveniência:** consulte o [DECISIONS.md](DECISIONS.md).
- **Fatos de negócio informados pelo gestor:** consulte o [NEGOCIO.md](NEGOCIO.md); ao propor módulos, confronte-os com o código e aponte divergências.
- **Visão e regras do pivot:** consulte [docs/architecture/ARQUITETURA_HIBRIDA.md](docs/architecture/ARQUITETURA_HIBRIDA.md).
- **Regeneração do visualizador:** siga [docs/architecture/REGENERAR.md](docs/architecture/REGENERAR.md) sempre que o mapa JSON mudar.
- **Árvore do projeto:** siga o mesmo guia para regenerá-la após criar, mover ou apagar arquivos; a saída fica em `docs/generated/Estrutura.txt`.

## Fontes deste contexto

Estrutura e finalidade conferidas em `package.json`, `vercel.json`, no mapa `docs/architecture/architecture.json` e na documentação de arquitetura em 2026-12-02. A validação do comportamento corrente deve ser registrada no `STATUS.md`; este arquivo contém contexto estável, não um handoff de implementação.
