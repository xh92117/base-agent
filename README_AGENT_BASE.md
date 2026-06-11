# Agent Base

Agent Base is a secondary-development foundation derived from DeerFlow. It keeps
the orchestrator, subagent delegation strategy, sandbox execution, MCP tools,
skills framework, memory hooks, and LangGraph-compatible runtime while moving
product, demo, marketing, and channel integrations out of the core surface.

## Public Entry Points

Prefer the neutral facade for new integrations:

```python
from agent_base.agents import make_orchestrator_agent
from agent_base.config import get_app_config, get_paths
from agent_base.runtime import RunManager, RunStatus
from agent_base.subagents import get_available_subagent_names, list_subagents
```

For embedded Python callers that need the existing sync `chat()` / `stream()`
API, use the neutral construction alias:

```python
from agent_base.client import AgentBaseClient

client = AgentBaseClient(subagent_enabled=True)
print(client.chat("Analyze this repository"))
```

The existing `deerflow.*` internals remain available during the transition.
The harness installation package is still `deerflow-harness`; treat that as a
compatibility distribution name while using `agent_base.*` for new code.

## Configuration

Start from the split examples under `configs/`:

- `configs/base.example.yaml` - minimal runnable base.
- `configs/subagents.example.yaml` - default orchestrator/subagent strategy.
- `configs/tools.example.yaml` - sandbox tool groups.
- `configs/mcp.example.yaml` - external MCP tools.
- `configs/full.example.yaml` - composed advanced example.

## Optional Integrations

The default backend dependency set is for the core gateway and harness. Install
channel SDKs only when you need IM integrations:

```bash
uv sync --extra channels
```

Harness integrations are also split into extras. Examples:

```bash
uv sync --package deerflow-harness --extra openai
uv sync --package deerflow-harness --extra mcp
uv sync --package deerflow-harness --extra search
uv sync --package deerflow-harness --extra tracing
```

Built-in local user authentication is disabled by default to keep the base
runtime neutral. Enable it only when you want the legacy local
login/setup and owner-isolation flow:

```bash
GATEWAY_ENABLE_LOCAL_AUTH=true
NEXT_PUBLIC_ENABLE_LOCAL_AUTH=true
```

## Subagent Strategy

Agent Base intentionally keeps the upstream default subagent orchestration model:

- Decompose complex tasks into focused subtasks.
- Delegate independent subtasks to available subagents.
- Respect a strict per-turn concurrency limit.
- Synthesize all subagent results before responding.

The default subagents are `general-purpose` and `bash`; `bash` remains governed
by sandbox safety configuration.

## Refactor Tracking

See `docs/AGENT_BASE_PUBLIC_API.md`,
`docs/AGENT_BASE_REFACTOR_PLAN.md`, and
`docs/AGENT_BASE_CLEANUP_MANIFEST.md`. Chinese secondary-development teams can
start from `docs/AGENT_BASE_DEVELOPMENT_GUIDE_ZH.md`. Before handoff, use
`docs/AGENT_BASE_RELEASE_CHECKLIST.md`. Dependency isolation guidance lives in
`docs/DEPENDENCY_INSTALLATION_ZH.md`.
