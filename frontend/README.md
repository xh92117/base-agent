# Agent Base Frontend

The frontend is a Next.js developer console for Agent Base. It focuses on the
workspace experience used by downstream teams: chat threads, custom agents,
skills, model selection, artifacts, memory, uploads, and settings.

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **UI**: React 19, Tailwind CSS 4, Shadcn UI, MagicUI, and React Bits
- **AI Integration**: LangGraph SDK and Vercel AI Elements
- **State**: TanStack Query and React hooks

## Quick Start

### Prerequisites

- Node.js 22+
- pnpm 10.26.2+

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

The app is available at `http://localhost:3000`.

### Build And Test

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

For E2E tests, install the browser once, then run Playwright:

```bash
pnpm exec playwright install chromium
pnpm test:e2e
```

## Routes

```text
/workspace                                      # Workspace shell
/workspace/chats                               # Chat list
/workspace/chats/[thread_id]                   # Base chat thread
/workspace/agents                              # Custom agent catalog
/workspace/agents/new                          # Create custom agent
/workspace/agents/[agent_name]/chats/[thread]  # Custom agent chat thread
/login, /setup                                 # Optional local-auth flow
```

## Configuration

Environment variables are optional when the frontend is served behind the local
nginx proxy. For split-origin development, set:

```bash
NEXT_PUBLIC_BACKEND_BASE_URL="http://localhost:8001"
NEXT_PUBLIC_LANGGRAPH_BASE_URL="http://localhost:8001/api"
NEXT_PUBLIC_ENABLE_LOCAL_AUTH="false"
```

Set `NEXT_PUBLIC_ENABLE_LOCAL_AUTH=true` only when the backend also enables
`GATEWAY_ENABLE_LOCAL_AUTH=true`.

## Project Structure

```text
tests/
  e2e/                    # Playwright tests with mocked backend
  e2e-real-backend/       # Playwright tests against a real backend
  unit/                   # Vitest unit tests
src/
  app/                    # Next.js App Router pages
    api/                  # Frontend API proxy routes
    workspace/            # Main workspace pages
    (auth)/               # Optional login/setup routes
  components/
    ui/                   # Reusable UI primitives
    workspace/            # Workspace-specific components
    ai-elements/          # AI message and composer elements
  core/                   # API clients, domain types, hooks, settings
  hooks/                  # Shared React hooks
  lib/                    # Shared utilities
  styles/                 # Global styles
```

## Scripts

| Command             | Description                             |
| ------------------- | --------------------------------------- |
| `pnpm dev`          | Start development server with Turbopack |
| `pnpm build`        | Build for production                    |
| `pnpm start`        | Start production server                 |
| `pnpm test`         | Run unit tests with Vitest              |
| `pnpm test:e2e`     | Run E2E tests with Playwright           |
| `pnpm format`       | Check formatting with Prettier          |
| `pnpm format:write` | Apply formatting with Prettier          |
| `pnpm lint`         | Run ESLint                              |
| `pnpm lint:fix`     | Fix ESLint issues                       |
| `pnpm typecheck`    | Run TypeScript type checking            |
| `pnpm check`        | Run lint and typecheck                  |

## Development Notes

- Local auth is disabled by default for the base console.
- Static demo routes and bundled demo data are not part of the default base.
- Backend API URLs are optional in nginx-backed local development.

## License

MIT License. See [LICENSE](../LICENSE) for details.
