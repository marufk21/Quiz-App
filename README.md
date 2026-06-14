# Quiz App

A full-stack quiz application built with **Laravel 12**, **React 18**, and **Inertia.js 2**.

## Tech Stack

| Technology | Kya Karta Hai |
|-----------|---------------|
| Laravel 12 | PHP framework — routing, controllers, models, migrations, queue |
| SQLite | Database — zero-config, file-based, no server needed |
| Laravel Breeze | Auth scaffolding — login, register, password reset ready out of the box |
| Laravel Sanctum | SPA authentication — token-based auth for the React frontend |
| Ziggy | JS `route()` helper — use Laravel named routes in React |
| React 18 | UI library — component-based frontend rendering |
| Inertia.js 2 | Connects Laravel ↔ React — no API needed, server-rendered SPA |
| Tailwind CSS 3 | Utility-first CSS — style directly in JSX classes |
| Vite 7 | Build tool — fast HMR dev server + production bundling |
| shadcn/ui | Component library — copy-paste UI primitives (base-nova style) |
| base-ui | Headless React primitives — accessible, unstyled components |
| Lucide | Icon library — clean, consistent SVG icons |
| next-themes | Dark/light mode toggle — auto-detects system preference |
| Sonner | Toast notifications — clean pop-up messages |
| Axios | HTTP client — API calls from the frontend |
| pnpm | Package manager — fast, disk-efficient alternative to npm |

## Features

- User authentication (login, register, password reset, email verification)
- Create, edit, and manage quizzes with multiple-choice questions
- Take quizzes and view results
- Responsive UI with light/dark mode support

## Getting Started

### Prerequisites

- PHP 8.2+
- Composer
- Node.js 18+
- pnpm

### Setup

```bash
# Clone the repository
git clone <repo-url>
cd laravel-app

# Full bootstrap: installs PHP & JS deps, sets up .env, generates app key,
# runs migrations, and builds frontend
composer setup

# Start the dev environment (artisan serve + queue + Vite)
composer dev
```

Or step by step:

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
pnpm install
pnpm run dev
```

Visit `http://localhost:8000` in your browser.

## Commands

| Command | Purpose |
|---------|---------|
| `composer setup` | Full project bootstrap |
| `composer dev` | Start dev environment (serve + queue + Vite) |
| `composer test` | Run the full test suite |
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Production frontend build |
| `php artisan test` | Run PHPUnit tests |
| `php artisan test --filter=TestName` | Run a single test |

## Database

Uses **SQLite** (`database/database.sqlite`). No external database server required.

### Models

- **User** — authentication and profile
- **Quiz** — quiz metadata (title, description, timers)
- **Question** — questions belonging to a quiz (text, type, order)
- **Option** — multiple-choice options per question
- **QuizAttempt** — tracks a user's attempt at a quiz
- **QuizAnswer** — individual answers within an attempt

## Project Structure

```
app/
├── Models/          # User, Quiz, Question, Option, QuizAttempt, QuizAnswer
├── Http/
│   ├── Controllers/ # Auth controllers, ProfileController, Quiz controllers
│   └── Requests/    # LoginRequest, ProfileUpdateRequest
resources/
├── js/
│   ├── Pages/       # React page components (Auth/, Profile/, Quiz/, Dashboard, Welcome)
│   ├── Components/  # Shared UI components (shadcn/ui + custom)
│   ├── Layouts/     # AuthenticatedLayout, GuestLayout
│   └── lib/         # Utility helpers (cn, etc.)
└── views/           # Blade shell template (app.blade.php)
```

## Testing

PHPUnit with an in-memory SQLite database. Auth flows are covered by Breeze-generated tests.

```bash
composer test
```

## License

This project is open-source software licensed under the [MIT license](https://opensource.org/licenses/MIT).
