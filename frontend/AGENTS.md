# Frontend Architecture

## Overview

The Agent Base frontend is a Next.js workspace console for a LangGraph-compatible
agent runtime. It keeps the product surface intentionally small so downstream
teams can build professional or domain-specific agents on top of it.

## Core Flow

```text
User input
  -> workspace composer
  -> thread hooks and upload handling
  -> LangGraph-compatible Gateway API
  -> streamed messages, tool calls, artifacts, todos, and token usage
  -> workspace message and artifact views
```

## Project Structure

```text
tests/
  e2e/                    # Playwright tests with mocked backend
  e2e-real-backend/       # Playwright tests against a real backend
  e2e-record/             # Record/replay coverage
  unit/                   # Vitest tests mirroring src/ layout
src/
  app/                    # Next.js App Router pages
    api/                  # API proxy routes
    workspace/            # Main workspace and chat routes
    (auth)/               # Optional local-auth login/setup routes
  components/
    ui/                   # Reusable UI primitives
    workspace/            # Workspace-specific components
    ai-elements/          # AI message/composer elements
  core/
    agents/               # Custom-agent API and hooks
    api/                  # API client and stream mode helpers
    artifacts/            # Artifact loading and previews
    auth/                 # Optional local-auth helpers
    i18n/                 # Locale detection and translations
    mcp/                  # MCP client state
    memory/               # Memory API and hooks
    messages/             # Message normalization and usage helpers
    models/               # Model API and types
    settings/             # Local settings store
    skills/               # Skills API and hooks
    threads/              # Thread API, hooks, export, token usage
    todos/                # Todo state helpers
    uploads/              # Upload validation and prompt-file mapping
    utils/                # Shared utilities
  hooks/                  # Shared React hooks
  lib/                    # Utility modules
  styles/                 # Global styles
```

## Technology Stack

- LangGraph SDK for thread creation, run streaming, and state history.
- TanStack Query for server-state caching.
- React hooks for workspace state and user interactions.
- Shadcn UI, MagicUI, React Bits, and Tailwind CSS for the UI layer.

## Ownership Notes

- `src/app/workspace/chats/[thread_id]/page.tsx` owns composer busy-state wiring.
- `src/core/threads/hooks.ts` owns pre-submit upload state and thread submission.
- `src/core/api/stream-mode.ts` owns stream mode selection and fallbacks.
- `src/core/auth/*` is optional and should stay gated by local-auth flags.

## Contributing

When adding frontend agent features:

1. Follow the existing `src/core/*` domain boundaries.
2. Add TypeScript types before wiring UI state.
3. Keep optional product-layer flows behind feature flags.
4. Add unit tests under `tests/unit/` and E2E coverage for user workflows.
5. Update this file and `README.md` when routes, ownership, or commands change.

## License

This frontend is part of the Agent Base project.
