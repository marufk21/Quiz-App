# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

| Command | Purpose |
|---------|---------|
| `composer setup` | Full project bootstrap: installs deps, copies `.env.example`, generates app key, runs migrations, installs npm deps, builds frontend |
| `composer dev` | Start full dev environment: `php artisan serve` + queue listener + log watcher (`pail`) + Vite dev server |
| `composer test` | Run the full test suite (`php artisan config:clear` then `php artisan test`) |
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Production frontend build |
| `php artisan test` | Run tests directly (PHPUnit via Artisan) |
| `php artisan test --filter=TestName` | Run a single test |
| `./vendor/bin/phpunit --filter=TestName` | Run tests via PHPUnit directly |

Package manager is **pnpm** (see `pnpm-lock.yaml`), but `npm` scripts work too.

## Architecture Overview

**Laravel 12** with **Laravel Breeze (React + Inertia stack)**. The app is an SPA — Blade is used only for the root shell template (`resources/views/app.blade.php`). All pages are React components rendered server-side via Inertia.

### Routing

- `routes/web.php` — main web routes: `/` (Welcome page), `/dashboard`, `/profile` (edit/update/destroy)
- `routes/auth.php` — all auth routes (login, register, password reset, email verification, etc.)
- No `routes/api.php` — no API is exposed yet
- Routes use Inertia rendering, not Blade views or JSON responses

### Request flow: Route → Controller → Inertia::render() → React page component

Controllers return `Inertia::render('PageName', [...props])`. Inertia resolves the page name to a React component under `resources/js/Pages/`. The `HandleInertiaRequests` middleware shares `auth.user` with every page automatically.

### Backend (app/)

- **`app/Models/User.php`** — the only model; uses `HasFactory`, `Notifiable`; password is auto-hashed via `casts`
- **`app/Http/Controllers/ProfileController.php`** — profile edit, update, destroy
- **`app/Http/Controllers/Auth/`** — 9 Breeze auth controllers
- **`app/Http/Requests/`** — `LoginRequest` (validation + rate limiting + auth logic) and `ProfileUpdateRequest`
- **No `app/Services/` directory** — no service classes exist yet
- **No custom Artisan commands** — only `inspire` from `routes/console.php`

### Frontend (resources/js/)

Uses **React 18**, **Inertia.js 2**, **Tailwind CSS 3**, and **shadcn/ui** (`base-nova` style with base-ui/react primitives).

- `app.jsx` — Inertia entry point; creates the React root and mounts `<App>` which resolves page components
- `Pages/` — page-level components (Welcome, Dashboard, Auth/*, Profile/*)
- `Layouts/` — `AuthenticatedLayout` (nav, dropdown, sidebar) and `GuestLayout` (centered card)
- `Components/` — shared form components (TextInput, InputError, Checkbox, Modal, Dropdown, etc.)
- `Components/ui/button.jsx` — shadcn/ui Button with variants (default, outline, secondary, ghost, destructive, link) and 8 sizes
- `lib/utils.js` — `cn()` helper for merging Tailwind classes (clsx + tailwind-merge)
- `bootstrap.js` — Axios setup

### shadcn/ui Configuration

`components.json` uses `base-nova` style, `mist` base color, RTL enabled, Lucide icons. Aliases: `@/components/*`, `@/lib/utils`, `@/components/ui/*`. When generating new components, run `npx shadcn add <component>` — the shadcn MCP server is also available.

### CSS Theming

Tailwind theme uses oklch CSS variables for both light and dark modes, defined in `resources/css/app.css`. Colors use the shadcn/ui variable convention (`--primary`, `--accent`, `--destructive`, `--sidebar`, etc.).

## Database

**SQLite** — the database file is `database/database.sqlite`. No Docker, Sail, or external DB server is configured. MySQL/PostgreSQL configs are commented out in `.env`.

Migrations (3 total, all standard):
- `create_users_table` (users, password_reset_tokens, sessions)
- `create_cache_table` (cache, cache_locks)
- `create_jobs_table` (jobs, job_batches, failed_jobs)

Queue and session drivers are both `database` (not redis/files).

## Testing

PHPUnit with SQLite `:memory:` database. Tests follow the standard Laravel structure under `tests/Feature/` and `tests/Unit/`. Auth flows are well-covered by the Breeze-generated tests.

## Claude Code Configuration

This project uses a custom API endpoint (DeepSeek). The `.claude/` directory contains:

- `settings.json` — API endpoint and model configuration (deepseek-v4-pro / deepseek-v4-flash)
- `settings.local.json` — auth token and permission allowlists (not committed)
- `.mcp.json` — MCP servers: `shadcn` (shadcn/ui component registry) and `figma-mcp` (Figma integration)

The Figma MCP server requires a `FIGMA_MCP_API_KEY` in `settings.local.json`.

## Key Conventions

- No TypeScript — the project uses plain JavaScript/JSX for React components
- Ziggy provides the `route()` helper for generating Laravel URLs in JS
- Form requests handle validation rules — controllers stay thin
- Inertia shares `auth.user` via middleware, so any page can access `usePage().props.auth.user`
