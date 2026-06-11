# Agent Base Release Checklist

This checklist captures the release gate for the DeerFlow-to-Agent-Base cleanup.

## Required Before Handoff

- Root README files describe Agent Base as the default entrypoint.
- Chinese secondary-development guide is available at
  `docs/AGENT_BASE_DEVELOPMENT_GUIDE_ZH.md`.
- New application code can import the neutral `agent_base.*` facade.
- The `deerflow-harness` package name is documented as a compatibility
  distribution name, not a recommended application import path.
- Default subagent strategy remains enabled and documented.
- Default runtime paths use `.agent-base` and `agent_base.db`.
- New deployments prefer `AGENT_BASE_*` environment variables.
- Legacy `DEER_FLOW_*` variables remain only as compatibility fallbacks.
- Dependencies are installed through either backend `uv` project environments
  or Docker containers, not system Python.
- Docker Compose exports Agent Base runtime variables to containers.
- Gateway defaults retain only Web, DingTalk, WeChat, WeCom, and Feishu.
- Built-in local auth, feedback API, and suggestions API are not enabled by
  default.
- Removed product/demo/marketing surfaces are listed in
  `docs/AGENT_BASE_CLEANUP_MANIFEST.md`.

## Verification Commands

Full local release verification:

```bash
make ci
cd backend && uv run python -m pytest tests/ -q
```

Lightweight release regression:

```bash
python scripts/ci_backend_light.py
python scripts/ci_frontend.py
python scripts/docker_smoke.py
```

CI matrix:

- `backend-light`: installs backend workspace dependencies and runs
  `scripts/ci_backend_light.py`.
- `backend-lint`: runs Ruff check and format verification.
- `frontend`: installs pnpm dependencies, then runs lint, typecheck, unit
  tests, and production build with environment validation skipped.
- `docker-smoke`: validates the production Docker Compose configuration using
  `scripts/docker_smoke.py`.
- `windows-smoke`: compiles release-hardening Python scripts on Windows to keep
  local development helpers cross-platform.

Focused static checks used during this cleanup:

```bash
rg -n -F "postgresql://deerflow" README.md README_zh.md README_AGENT_BASE.md .env.example docs backend/docs docker scripts backend/packages/harness backend/tests frontend/src
rg -n -F "deer-flow-sandbox" README.md README_zh.md README_AGENT_BASE.md .env.example docs backend/docs docker scripts backend/packages/harness backend/tests frontend/src
rg -n -F "Write a blog post" README.md README_zh.md README_AGENT_BASE.md .env.example docs backend/docs docker scripts backend/packages/harness backend/tests frontend/src
rg -n -F "博客文章" README.md README_zh.md README_AGENT_BASE.md .env.example docs backend/docs docker scripts backend/packages/harness backend/tests frontend/src
rg -n -F ".deer-flow/threads" README.md README_zh.md README_AGENT_BASE.md .env.example docs backend/docs docker scripts backend/packages/harness backend/tests frontend/src
```

Expected static-check notes:

- `deer-flow-sandbox` may appear in
  `backend/tests/test_gateway_runtime_cleanup.py` only as a negative assertion.
- `DEER_FLOW_*`, `.deer-flow`, `deerflow.*`, and `DeerFlowClient` may still
  appear where compatibility behavior or upstream attribution is explicitly
  documented.

## Known Local Verification Limits

The backend full test suite includes optional provider, MCP, Kubernetes
provisioner, filesystem-symlink, sandbox, and historical compatibility tests.
For local handoff, install all backend extras before attempting the complete
matrix:

```bash
cd backend && uv sync --all-packages --all-extras
```

On Windows without symlink privileges, symlink-security tests can fail with
`WinError 1314`. The Kubernetes provisioner tests also require their mocked
runtime imports to be isolated from unrelated full-suite module state. Treat a
Linux CI run with all extras installed as the authoritative full backend gate.
The lightweight regression command above is the local Agent Base cleanup gate.

Frontend dependency verification should be run in an environment with packages
installed:

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```
