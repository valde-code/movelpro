# AGENTS.md — MovelPro

Two independent npm projects share this folder. Read this before running commands.

## Session context and durable memory
- At the start of every session, read `AGENTS.md`, `PROJECT.md`, `STATUS.md`, `DECISIONS.md` and `NEGOCIO.md` before planning or running commands. Use `STATUS.md` for current state, `DECISIONS.md` for durable decisions and `NEGOCIO.md` for business facts (not code rules).
- Antes de propor ou criar qualquer módulo, consulte `NEGOCIO.md` e aponte divergências entre os fatos de negócio e o código, perguntando ao gestor quando houver conflito.
- Antes de criar ou alterar qualquer UI, leia DESIGN.md.
- At the end of every task, update `STATUS.md` with the date, what was completed, the next step and blockers (state explicitly when there are none). Record every new decision in `DECISIONS.md` with its date, rationale and source.
- Never store conversations or transcripts. Keep only reusable facts, each with a date and source, and distinguish facts extracted from documents but not verified in code from facts verified by code inspection or command execution.
- Never store passwords, tokens, keys or other secrets. Refer to a secret's approved location without copying its value.
- Update existing entries instead of duplicating them. When a fact changes, replace or mark the obsolete statement and record the new source and verification date.

## Layout / entrypoints
- **Root = Electron desktop app** (`movelpro`, Electron 28 + better-sqlite3 9, React 18, Vite 7). Main: `electron/main.js` + `electron/preload.js`; renderer: `src/index.tsx`. Vite alias `@` → `./src`. The live desktop DB is at `app.getPath('userData')/movelpro.db` (the `data/movelpro.db*` files are a separate copy, not what Electron opens).
- **`apps/web/` = separate npm project** (own `package.json`, lockfile, `node_modules`): Vite 5 + React 18 + Supabase + react-router-dom + Tailwind + `vite-plugin-pwa` (service worker emitted only on `build`). Entrypoint `apps/web/src/main.tsx`, dev port **5174**; root Vite uses **5173**.
- `vercel.json` deploys only the web app: `cd apps/web && npm install && npm run build` → `apps/web/dist`, SPA rewrite to `/index.html`.

## Commands
- Root: `npm run dev` (5173) · `npm run electron-dev` (concurrently: Vite + `wait-on :5173` + Electron) · `npm run electron` · `npm run build` = `tsc && vite build` · `npm run build:no-typecheck` = `vite build` · `npm run electron:build`.
- Web: `cd apps/web && npm install && npm run dev` · `npm run build` = `tsc -b && vite build` · `npm run typecheck` = `tsc --noEmit`.
- Supabase: `supabase db push` (config `supabase/config.toml`, project `movelpro-web`) or paste SQL files into the Dashboard editor. Smoke SQL lives in `supabase/smoke/`.
- **No test runner or `test` script in either package.** Verification = focused typecheck + build + the manual smoke checklists in the docs.
- **File structure:** to see the tree, run `powershell -ExecutionPolicy Bypass -File scripts\gerar-estrutura.ps1`; never trust an old snapshot. The output is `docs/generated/Estrutura.txt` and stays out of Git.

## Build/setup traps
- Root `npm run build` fails at `tsc` on ~90 **pre-existing** errors (RH, Precificação, Turbinador, CRM, Dashboard, …). Don't fix unrelated ones: use `npx vite build` / `npm run build:no-typecheck` to bundle and scope typecheck to touched files. Web `tsc -b` is clean; web tsconfig has `noUnusedLocals`/`noUnusedParameters: true`, root tsconfig sets them `false`.
- `npm run electron:build` fails with EPERM/EBUSY if Electron still holds `better_sqlite3.node`: close the app and confirm `Get-Process -Name electron` is empty first.
- `better-sqlite3` "module 115 vs 119" ABI errors → `npx electron-rebuild`.
- Two separate env files: root `.env` (Electron: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `USE_SUPABASE_AUTH`) and `apps/web/.env` (URL + anon key only). `.env.example` exists in both; root `.ignore` excludes `.env*`. **Never put `service_role` in either frontend/renderer** — it is confined to `scripts/migrate-sqlite-to-supabase/.env`.

## Architecture that isn't obvious from filenames
- **Hybrid pivot is current direction:** Supabase/Postgres is the single source of truth for the *núcleo* (CRM customers/sellers/deals, projects + 6 lookups, cashflow entries/accounts/categories/periods, basic kanban, profiles/RLS, files). Electron stays the rich workshop app; SQLite stays for non-core helpers and as automatic fallback when `USE_SUPABASE_AUTH=false` or the Supabase session is invalid. **No dual-write for core entities.** Web is deliberately a light "field" subset, not visual parity.
- `USE_SUPABASE_AUTH=true` (root `.env`) is the **only** feature flag for the Electron Supabase path; don't invent new ones per slice.
- **Server-authoritative rules:** `authenticated` gets SELECT; write policies DENY; all mutations go through `SECURITY DEFINER` RPCs with `set search_path=public`. Actor IDs (`created_by`, `closed_by`, …) come from `auth.uid()`; state machines (cashflow periods, CRM deals, contracts) live in RPCs, not just the UI. When adding RPCs, **qualify `id`/FK columns with table aliases** — many hotfix migrations (00012, 00016, 00021, 00026, 00071, …) exist only to fix `column reference id is ambiguous`.
- Storage bucket `app-files` + its 3 `storage.objects` policies are created **manually in the Dashboard** (free tier can't write `storage.buckets` via SQL without service_role); RLS on `files` is the real access control, not the broad storage SELECT policy.
- Electron startup order (`electron/main.js`): `initDatabase()` → `runMigrations()` → `runPostMigrations()` (idempotent ADD COLUMN) → one-shot plaintext→bcrypt password migration → `ensureInitialAdmin()` → handlers. Don't reorder or expose these through IPC.

## Docs and status — several are stale
- Trust the executable sources: see `supabase/migrations/` and apply in filename order (many are `fix_*`/`hotfix_*`). `docs/guides/README_WEB.md` (11–13 migrations) and `docs/guides/DEPLOY_WEB.md` (11) describe only the old M10 web MVP and are **out of date on migration counts and scope**.
- Current direction/status: `STATUS.md` (current work, blockers and proposed next steps) and `DECISIONS.md` (durable decisions). Architecture references: `docs/architecture/ARQUITETURA_HIBRIDA.md`, `docs/architecture/NUCLEO_V1.md`, `docs/architecture/WEB_LEVE_V1.md`, `docs/guides/CUTOVER_SQLITE_SUPABASE.md`, `docs/architecture/ELECTRON_SUPABASE.md`.
- **`docs/archive/` is historical reference only, not an execution queue or current state.** Read it only when the user asks or to investigate a specific decision. `docs/guides/README_WEB.md` remains useful for RLS/RPC semantics; `docs/guides/DEPLOY_WEB.md` and `docs/archive/CUTOVER_CHECKLIST.md` describe the old M10 deploy/smoke context.
- `scripts/migrate-sqlite-to-supabase/` has its own package; dry-run by default (`node src/cli.js`), requires `SQLITE_PATH` in its `.env`; `--apply`/real load is not implemented there.
- Docs, code comments and user-facing strings are **pt-BR** — keep new user-facing text and status notes in Portuguese.

## Mapa de arquitetura (memória local)
- Antes de planejar alterações ou criar funcionalidades, consulte `docs/architecture/architecture.json` para verificar canais IPC, RPCs, tabelas e fluxos já mapeados. Sempre que alterar a arquitetura, atualize `docs/architecture/architecture.json`.
- O visualizador é `docs/generated/architecture.html`, gerado a partir de `docs/architecture/architecture.template.html`. **Após alterar o JSON, rode `node scripts/gerar-mapa-html.js`** e não edite a saída manualmente. Detalhes em `docs/architecture/REGENERAR.md`.

