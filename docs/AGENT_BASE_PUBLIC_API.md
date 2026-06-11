# Agent Base Public API

This document defines the recommended import surface for secondary development.
The internal implementation still uses the compatibility `deerflow` package in
many places; new application code should prefer the neutral `agent_base`
facade described here.

## Recommended Imports

Use these imports for new integrations:

```python
from agent_base.client import AgentBaseClient
from agent_base.agents import make_orchestrator_agent
from agent_base.config import get_app_config, get_paths
from agent_base.runtime import RunManager, RunStatus
from agent_base.subagents import get_available_subagent_names, list_subagents
```

The top-level package also exposes the most common helpers:

```python
from agent_base import AgentBaseClient, build_orchestrator_prompt, make_orchestrator_agent
```

## Embedded Client

`AgentBaseClient` is the neutral construction alias for the embedded sync
client:

```python
from agent_base.client import AgentBaseClient

client = AgentBaseClient(subagent_enabled=True)
answer = client.chat("Summarize the current workspace")

for event in client.stream("Inspect the repository structure"):
    print(event)
```

The object returned today is the compatibility implementation from
`deerflow.client.DeerFlowClient`. Treat that as an implementation detail. The
neutral import path is the migration-safe entrypoint.

## Orchestrator Factory

Use `make_orchestrator_agent()` when embedding the default lead-agent graph into
another runtime:

```python
from agent_base.agents import make_orchestrator_agent

agent = make_orchestrator_agent(config)
```

The default subagent decomposition strategy is preserved. Complex tasks can
still be decomposed, delegated through the `task` tool, and synthesized by the
lead agent.

## Configuration

Use `agent_base.config` for runtime configuration and filesystem paths:

```python
from agent_base.config import get_app_config, get_paths

config = get_app_config()
paths = get_paths()
```

The facade keeps imports lightweight. Underlying compatibility modules are
loaded only when the function or model is actually used.

## Runtime

Use `agent_base.runtime` for run management and stream bridge types:

```python
from agent_base.runtime import RunManager, RunStatus
```

This module re-exports the current runtime manager, status enum, stream bridge,
checkpointer, store, and serialization helpers through a neutral path.

## Subagents

Use `agent_base.subagents` for registry and subagent types:

```python
from agent_base.subagents import get_available_subagent_names, list_subagents
```

The built-in `general-purpose` and `bash` subagents remain available by default.
`bash` remains controlled by sandbox safety configuration.

## Compatibility Imports

These imports still work and are intentionally retained:

```python
from deerflow.client import DeerFlowClient
from deerflow.runtime import RunManager
from deerflow.subagents import list_subagents
```

Use them only for legacy code or when touching implementation modules that have
not yet moved behind a neutral facade.

## Package Name Boundary

The backend application package is named `agent-base-backend`, and the frontend
package is named `agent-base-frontend`. The harness distribution is still named
`deerflow-harness` because it currently carries the compatibility
implementation namespace and optional extras. Downstream projects should treat
that package name as an installation detail and import public integration
points from `agent_base.*`.

## Do Not Rename Yet

Do not mechanically rename all `deerflow.*` imports. Many internal modules still
use that package path as the compatibility implementation namespace. The current
migration pattern is:

1. New application code imports from `agent_base.*`.
2. Existing implementation code continues to use `deerflow.*` until a specific
   module receives a tested neutral facade.
3. New application configuration should use `AGENT_BASE_CONFIG_PATH`,
   `AGENT_BASE_EXTENSIONS_CONFIG_PATH`, `AGENT_BASE_SKILLS_PATH`,
   `AGENT_BASE_HOME`, and `AGENT_BASE_DB_PATH`.
4. Docker and sandbox host-path configuration should use
   `AGENT_BASE_DOCKER_SOCKET`, `AGENT_BASE_REPO_ROOT`,
   `AGENT_BASE_HOST_BASE_DIR`, `AGENT_BASE_HOST_SKILLS_PATH`,
   `AGENT_BASE_SANDBOX_HOST`, and `AGENT_BASE_SANDBOX_BIND_HOST`.
5. Channel and internal Gateway configuration should use
   `AGENT_BASE_INTERNAL_AUTH_TOKEN`, `AGENT_BASE_INTERNAL_GATEWAY_BASE_URL`,
   `AGENT_BASE_TRUSTED_ORIGINS`, `AGENT_BASE_CHANNELS_LANGGRAPH_URL`, and
   `AGENT_BASE_CHANNELS_GATEWAY_URL`.
6. Tracing environment labels should use `AGENT_BASE_ENV`; `DEER_FLOW_ENV` and
   `ENVIRONMENT` remain supported as fallbacks.
7. MCP stdio command policy should use
   `AGENT_BASE_MCP_STDIO_COMMAND_ALLOWLIST`; the legacy
   `DEER_FLOW_MCP_STDIO_COMMAND_ALLOWLIST` name remains supported as a
   fallback.
8. Sandbox write-file size policy should use
   `AGENT_BASE_WRITE_FILE_MAX_BYTES`; the legacy
   `DEERFLOW_WRITE_FILE_MAX_BYTES` name remains supported as a fallback.
9. Legacy `DEER_FLOW_*` variables and `.deer-flow` runtime homes remain
   supported as fallback compatibility while new defaults use `AGENT_BASE_*`,
   `.agent-base`, and `agent_base.db`.

## Stability Contract

- `agent_base.*` is the preferred public surface for secondary development.
- `deerflow.*` remains a compatibility implementation namespace.
- `deerflow-harness` remains the compatibility harness distribution name until
  a dedicated package-renaming migration is planned and tested.
- The subagent orchestration strategy is not removed or weakened by the facade.
- New neutral facades should be additive and covered by `test_agent_base_facade`.
