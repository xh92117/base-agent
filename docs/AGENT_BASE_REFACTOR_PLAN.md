# Agent Base Refactor Plan

This document tracks the DeerFlow-to-Agent-Base refactor. The target is a
secondary-development foundation, not a bundled product.

## Principles

- Keep DeerFlow's orchestrator and subagent decomposition strategy.
- Expose neutral `agent_base` import paths before renaming internals.
- Keep runtime, tools, sandbox, MCP, memory, guardrails, and skills framework.
- Remove product, marketing, demo, channel, and nonessential built-in examples
  from the core distribution.
- Make optional integrations installable through extras instead of default
  dependencies.

## Core To Keep

- `backend/packages/harness/deerflow/agents`
- `backend/packages/harness/deerflow/subagents`
- `backend/packages/harness/deerflow/tools`
- `backend/packages/harness/deerflow/sandbox`
- `backend/packages/harness/deerflow/mcp`
- `backend/packages/harness/deerflow/models`
- `backend/packages/harness/deerflow/runtime`
- `backend/packages/harness/deerflow/config`
- `backend/packages/harness/deerflow/skills` framework
- `backend/packages/harness/deerflow/guardrails`

## Product Surface To Remove Or Optionalize

- Website, blog, multilingual docs, and demo data from the frontend.
- IM channels from the default backend install.
- Nonessential public skills such as media generation and deployment demos.
- PR evidence, screenshots, and historical product release artifacts.

## Refactor Phases

1. Add neutral facades and split configuration examples.
2. Neutralize orchestrator prompt wording while preserving subagent strategy.
3. Move optional product routers and channel SDK dependencies behind extras.
4. Trim frontend to a developer console.
5. Move sample skills and demo integrations to `examples/`.

## Current Phase

The base cleanup and neutral facade phase is complete enough for secondary
development. New code should prefer `agent_base.*` imports for public
integration points while the existing `deerflow.*` internals remain available as
the compatibility implementation namespace.

Remaining work is delivery hardening: run full backend/frontend verification in
an environment with all optional dependencies installed, decide whether more
historical backend notes should be archived outside the default docs, and
continue extracting optional Gateway features only when a downstream product
needs that boundary.
