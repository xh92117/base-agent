# Agent Base

Agent Base is a secondary-development foundation derived from
[bytedance/deer-flow](https://github.com/bytedance/deer-flow). It keeps the
core agent runtime, default subagent orchestration strategy, sandbox execution,
memory hooks, skills framework, MCP integration, guardrails, and
LangGraph-compatible gateway while removing product, marketing, demo, and
nonessential surfaces from the default base.

For the detailed refactor scope, see:

- [README_AGENT_BASE.md](README_AGENT_BASE.md)
- [docs/AGENT_BASE_REFACTOR_PLAN.md](docs/AGENT_BASE_REFACTOR_PLAN.md)
- [docs/AGENT_BASE_CLEANUP_MANIFEST.md](docs/AGENT_BASE_CLEANUP_MANIFEST.md)
- [docs/AGENT_BASE_DEVELOPMENT_GUIDE_ZH.md](docs/AGENT_BASE_DEVELOPMENT_GUIDE_ZH.md)
- [docs/AGENT_BASE_RELEASE_CHECKLIST.md](docs/AGENT_BASE_RELEASE_CHECKLIST.md)
- [docs/DEPENDENCY_INSTALLATION_ZH.md](docs/DEPENDENCY_INSTALLATION_ZH.md)

## Quick Start

1. Generate local configuration:

   ```bash
   make setup
   ```

2. Verify the environment:

   ```bash
   make doctor
   ```

3. Start the local development runtime:

   ```bash
   make dev
   ```

For manual configuration, copy `config.example.yaml` to `config.yaml` and start
from the split examples under `configs/`.

## Defaults

- Runtime state defaults to `.agent-base`.
- Prefer `AGENT_BASE_*` environment variables for new deployments:
  `AGENT_BASE_PROJECT_ROOT`, `AGENT_BASE_HOME`, `AGENT_BASE_CONFIG_PATH`,
  `AGENT_BASE_EXTENSIONS_CONFIG_PATH`, `AGENT_BASE_SKILLS_PATH`,
  `AGENT_BASE_DB_PATH`, `AGENT_BASE_HOST_BASE_DIR`,
  `AGENT_BASE_HOST_SKILLS_PATH`, and `AGENT_BASE_DOCKER_SOCKET`.
- Legacy `DEER_FLOW_*` variables and existing `.deer-flow` directories remain
  supported during migration.
- Built-in local auth is disabled by default. Enable it with
  `GATEWAY_ENABLE_LOCAL_AUTH=true` and
  `NEXT_PUBLIC_ENABLE_LOCAL_AUTH=true` only when needed.
- Web, DingTalk, WeChat, WeCom, and Feishu channels are retained; other IM
  channels were removed from the default base.

## Subagents

Agent Base intentionally keeps the upstream default subagent strategy:

- Decompose complex work into focused subtasks.
- Delegate independent subtasks to available subagents.
- Enforce bounded subagent concurrency.
- Synthesize subagent results before responding.

The default subagents remain `general-purpose` and `bash`; bash is still gated
by sandbox safety settings.

## License And Attribution

This project is based on DeerFlow and keeps upstream attribution. See
[LICENSE](LICENSE) for license terms.
