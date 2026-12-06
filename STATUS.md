# STATUS - Programa ACL MovelPro

Migracao Electron + better-sqlite3 para Supabase com ACL em 3 camadas (banco, RPC/servico, UI).
Decisoes: DECISIONS.md. Regras do agente: AGENTS.md. Mapa tecnico: docs/architecture/architecture.json.

## Fatia atual

Fatia 9 de 11 (funcional: Garantia, regex de custo, reativar projeto, crm_cancel_deal, retrabalho, ProdutoSelector para quem so tem Projetos; lista de responsaveis do Kanban; UI de excluir projeto frente ao guard de active da 00219). PLAN ainda nao iniciado.

## Concluido

- Auth/Settings, Financeiro, Comercial, Projetos, Qualidade, Fornecedores.
- Kanban <-> Projetos (F1 a F4).
- Etapas 1 e 2 globais.
- Etapa 3 global, fatias 1 a 4:
  1 contratos/storage/funcoes sem guarda; 2 fornecedores upsert ativo e project_create;
  3 Kanban banco (relatorios e guard de departamento); 4 policies SELECT do core
  (app_settings, departments, employees - migration 00235).
- Fatia 5 (Projetos, front, sem migration): NULL->0 do mapper mantido sem alargar tipos; ProjectStats com totais financeiros null sem acesso (deriveStatsFromProjects com canSeeFinance); ordenacao por campo financeiro bloqueada sem acesso; Dashboard Gerencial exibe o valor real dos projetos.
- Fatia 6 (Busca, migration 00236 + front): a busca de projetos passa a pesquisar tambem numero_servico_central; a busca Kanban com Cloud ON ignora cards archived. Verificada por smoke 00236 e teste manual.
- Fatia 7 (IPC legado com Cloud ON, front, sem migration): Kanban e Contratos sem IPC alcancavel com Cloud ON; CRM sem fallback hard-coded (falha de lookups vira erro visivel); cache de queries limpo no login e no refreshUser.
- Fatia 8 (tradutores de erro 42501 e erros crus de Fornecedores, front, sem migration): os tradutores de servico de settings, departmentCatalog, crmDeals, crmCustomerLookups, customers, crmReports, finance e permissions tratam permissao negada (42501) com mensagem amigavel; o tradutor de Compras foi exportado e ampliado com as validacoes de avaliacao; as RPCs diretas de avaliacoes e dashboard de Fornecedores passam pelo tradutor. Sem mudanca de banco.

## Pendentes (Etapa 3 global)

- Fatia 9: funcional (Garantia, regex de custo, reativar projeto, crm_cancel_deal, retrabalho, ProdutoSelector, responsaveis do Kanban, excluir projeto).
- Fatia 10: padroes de UI e divida tecnica (alert/confirm nativos, toasts, datas, cache useDatabase, comentario JSDoc do useProjects).
- Fatia 11: documentacao (architecture.json, recontagens, padraoDominante).
- Fase RH (ultima, ~4 fatias): funcoes de leitura RH sem guarda e policies rh_*. Jornada lead->entrega do CRM tem PLAN proprio, fora desta conta.

## Ponteiros

- Mapa tecnico: docs/architecture/architecture.json (HTML: docs/generated/architecture.html,
  gerado por node scripts/gerar-mapa-html.js).
- Migrations: supabase/migrations. Smokes: supabase/smoke (rodados pelo usuario no SQL Editor).
- Proxima migration: numero seguinte a ultima em supabase/migrations.
- Regra de ouro: um slice so fecha apos smoke ok do usuario.
