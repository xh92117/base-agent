# CLAUDE.md

This file provides guidance to Claude Code when working with the Agent Base
frontend.

## Project Overview

Agent Base Frontend is a Next.js 16 developer console for a LangGraph-compatible
agent runtime. It provides thread-based conversations, streaming responses,
custom agents, artifacts, uploads, memory, model selection, skills, and settings.

**Stack**: Next.js 16, React 19, TypeScript 5.8, Tailwind CSS 4, pnpm 10.26.2

## Commands

| Command          | Purpose                                           |
| ---------------- | ------------------------------------------------- |
| `pnpm dev`       | Dev server with Turbopack (http://localhost:3000) |
| `pnpm build`     | Production build                                  |
| `pnpm check`     | Lint + type check                                 |
| `pnpm lint`      | ESLint only                                       |
| `pnpm lint:fix`  | ESLint with auto-fix                              |
| `pnpm test`      | Run unit tests with Vitest                        |
| `pnpm test:e2e`  | Run E2E tests with Playwright                     |
| `pnpm typecheck` | TypeScript type check (`tsc --noEmit`)            |
| `pnpm start`     | Start production server                           |

Unit tests live under `tests/unit/` and mirror the `src/` layout. E2E tests live
under `tests/e2e/`; real-backend coverage lives under `tests/e2e-real-backend/`.

## Architecture

```text
Workspace UI
  -> core thread/upload hooks
  -> LangGraph-compatible Gateway API
  -> streamed messages, tool calls, artifacts, todos, and token usage
```

The frontend is a stateful workspace application. Users create threads, send
messages, inspect artifacts, manage skills and custom agents, and adjust local
settings. Optional local-auth screens are present but disabled by default.

## Source Layout

- `app/`: Next.js App Router pages. Main routes are `/workspace`,
  `/workspace/chats/[thread_id]`, and custom-agent chat routes.
- `app/(auth)/`: Optional login/setup routes gated by local-auth configuration.
- `components/ui/`: Reusable UI primitives.
- `components/ai-elements/`: AI message and composer elements.
- `components/workspace/`: Workspace-specific components.
- `core/`: Domain logic for threads, agents, API clients, artifacts, i18n,
  settings, memory, skills, uploads, MCP, models, messages, and todos.
- `hooks/`: Shared React hooks.
- `lib/`: Shared utilities such as `cn()`.
- `styles/`: Global CSS with Tailwind v4 imports and theme variables.

## Data Flow

1. User input reaches thread hooks in `core/threads/hooks.ts`.
2. Upload state and run context are normalized before submission.
3. LangGraph stream events update messages, artifacts, todos, and usage.
4. TanStack Query manages server state; localStorage stores user settings.
5. Workspace components subscribe to the normalized state and render updates.

## Code Style

- Use the existing `src/core/*` domain boundaries.
- Use `@/*` for imports from `src/*`.
- Prefix intentionally unused variables with `_`.
- Use `cn()` from `@/lib/utils` for conditional Tailwind classes.
- Treat `components/ui/` and `components/ai-elements/` as registry-generated
  surfaces unless a local customization is already established.

## Environment

Backend API URLs are optional in the standard `make dev` and Docker flows,
where nginx serves `/api/langgraph/*` and rewrites it to Gateway APIs.

```bash
NEXT_PUBLIC_BACKEND_BASE_URL=http://localhost:8001
NEXT_PUBLIC_LANGGRAPH_BASE_URL=http://localhost:8001/api
NEXT_PUBLIC_ENABLE_LOCAL_AUTH=false
```

Requires Node.js 22+ and pnpm 10.26.2+.
