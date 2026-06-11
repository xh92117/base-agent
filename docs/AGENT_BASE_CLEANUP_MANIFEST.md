# Agent Base Cleanup Manifest

This manifest separates completed cleanup from pending removals that need a
build/test pass before deletion.

## Removed In Phase 1

- `pr-build/` - PR screenshots and comparison images.
- `docs/pr-evidence/` - PR evidence screenshots.
- `README_ja.md`, `README_fr.md`, `README_ru.md` - multilingual product
  README files.
- `frontend/src/app/blog/` - product blog routes.
- `frontend/src/app/[lang]/` - Nextra documentation routes.
- `frontend/src/content/` - Nextra content tree.
- `frontend/src/components/landing/` - marketing landing components.
- `frontend/src/core/blog/` - blog route helpers.
- `frontend/src/mdx-components.ts` - Nextra MDX component bridge.
- `frontend/src/app/mock/` - local demo/mock API routes backed by bundled demo
  thread data.
- `frontend/public/demo/` - bundled demo threads and generated artifacts.
- `nextra`, `nextra-theme-docs`, and `nuxt-og-image` were removed from
  frontend dependencies.
- Static demo thread loading and `/demo/threads` artifact URL handling were
  removed from the frontend runtime.
- `NEXT_PUBLIC_STATIC_WEBSITE_ONLY`, `static-mode.ts`, and static website auth
  fallbacks were removed from the frontend runtime.
- Demo-only i18n labels were removed.
- Channel SDK dependencies were moved from default backend dependencies to the
  `channels` extra.
- Harness provider/search/document/tracing/ACP/Kubernetes dependencies were
  moved from default dependencies to optional extras.
- `skills/public/music-generation/`
- `skills/public/video-generation/`
- `skills/public/podcast-generation/`
- `skills/public/newsletter-generation/`
- `skills/public/vercel-deploy-claimable/`
- `skills/public/surprise-me/`
- `skills/public/academic-paper-review/`
- `skills/public/chart-visualization/`
- `skills/public/claude-to-deerflow/`
- `skills/public/consulting-analysis/`
- `skills/public/data-analysis/`
- `skills/public/deep-research/`
- `skills/public/frontend-design/`
- `skills/public/github-deep-research/`
- `skills/public/image-generation/`
- `skills/public/ppt-generation/`
- `skills/public/systematic-literature-review/`
- Media-generation skill tests and orphaned skill script loader tests were
  removed with the generated media skills.
- Historical product-change notes and MiniMax generation-provider planning
  docs were removed from `docs/`.
- `backend/app/channels/discord.py`, `backend/app/channels/slack.py`, and
  `backend/app/channels/telegram.py` were removed from the Gateway channel
  surface.
- Discord, Slack, and Telegram optional dependencies were removed from
  `backend/pyproject.toml` and `backend/uv.lock`.
- Channel examples and docs were narrowed to the retained Gateway channels:
  Web, DingTalk, WeChat, WeCom, and Feishu.
- `backend/app/gateway/routers/suggestions.py` and its router tests were
  removed. The frontend no longer calls `/api/threads/{thread_id}/suggestions`;
  only local welcome-screen quick suggestions remain.
- Feedback API surfaces were removed from the default base:
  `backend/app/gateway/routers/feedback.py`, `/api/runs/{run_id}/feedback`,
  frontend feedback API helpers, message thumb controls, and router tests.
- The default runtime no longer initializes `FeedbackRepository` or registers
  `FeedbackRow` in the base ORM model set. The feedback persistence package is
  retained only as optional source for projects that want to build an audit or
  rating extension.
- Built-in local auth is now opt-in through `GATEWAY_ENABLE_LOCAL_AUTH=true`.
  The default base does not mount `/api/v1/auth`, add auth/CSRF middleware,
  run admin setup, or register the `users` table. Auth source remains available
  as an optional Gateway module for projects that need the legacy owner
  isolation flow.
- The Web frontend now defaults to no local-auth flow through
  `NEXT_PUBLIC_ENABLE_LOCAL_AUTH=false`. Workspace routes render directly with
  the base anonymous user context, while login/setup/account-management calls
  remain available only when local auth is explicitly enabled.
- Frontend test/e2e auth bypass now prefers `AGENT_BASE_AUTH_DISABLED=1`;
  `DEER_FLOW_AUTH_DISABLED=1` remains a legacy fallback for existing fixtures.
- Backend user-facing naming was neutralized across Gateway OpenAPI metadata,
  IM channel docs/card titles, auth credential comments, memory examples,
  tracing defaults, and harness persistence/config docstrings. The default
  internal auth header is now `X-Agent-Base-Internal-Token`, with
  `X-DeerFlow-Internal-Token` kept as a legacy compatibility alias.
- Runtime state now defaults to `.agent-base` through `AGENT_BASE_HOME` and
  `AGENT_BASE_PROJECT_ROOT`. Legacy `DEER_FLOW_HOME`,
  `DEER_FLOW_PROJECT_ROOT`, `DEER_FLOW_HOST_BASE_DIR`, and existing
  `.deer-flow` directories remain supported for migration compatibility.
- Docker/provisioner defaults now use Agent Base resource names:
  `agent-base` Docker compose projects/networks, `agent-base-*` containers,
  the `agent-base` Kubernetes namespace, `app=agent-base-sandbox` labels, and
  PVC subPaths under `agent-base/users/...`. Legacy deployment names can still
  be supplied explicitly through environment overrides such as `K8S_NAMESPACE`.
- AIO sandbox local-container defaults now use the `agent-base-sandbox`
  container prefix. Projects that need to discover or clean up older containers
  can still set `sandbox.container_prefix` explicitly.
- Sandbox path examples in tests now use Agent Base host paths such as
  `/tmp/agent-base`, `C:\agent-base`, and `/home/user/agent-base/skills` for
  ordinary cases. Explicit `.deer-flow` compatibility path tests remain.
- Ordinary memory/sqlite and sandbox mount path examples now use `.agent-base`
  paths. Explicit `.deer-flow` legacy-runtime-home tests remain as migration
  coverage.
- Root README files now describe Agent Base as the default project entrypoint
  instead of the upstream DeerFlow product page. Upstream attribution is kept
  through explicit links and migration notes.
- Backend entry docs were reset to Agent Base defaults:
  `backend/README.md`, `backend/docs/README.md`, `backend/docs/SETUP.md`, and
  `backend/docs/CONFIGURATION.md` now document the neutral base runtime,
  `.agent-base` paths, optional auth, and retained channel extras.
- Frontend product surfaces were neutralized: settings now defaults to base
  capability sections, account settings are shown only with local auth enabled,
  notification settings and DeerFlow product links were removed from the
  default workspace menu, and the About panel now describes Agent Base.
- Frontend storage and bootstrap labels were migrated to Agent Base naming:
  local settings, per-thread model overrides, artifact-preview scroll markers,
  memory export filenames, stream-mode warnings, and custom-agent creation
  hints now use neutral names while reading legacy DeerFlow keys when needed.
- Custom-agent UI naming was neutralized: `AgentGallery` became
  `AgentCatalog`, `backToGallery` became `backToAgents`, and unused workspace
  product-link translation fields were removed.
- Summarization middleware runtime naming now uses
  `AgentBaseSummarizationMiddleware`; the old `DeerFlowSummarizationMiddleware`
  name remains as a compatibility alias and historical frontend stream key.
- Deployment/provisioner user-facing names were tightened: the sandbox
  provisioner OpenAPI title now says Agent Base, and `scripts/deploy.sh` writes
  `.better-auth-secret` under `AGENT_BASE_HOME` while keeping legacy
  `DEER_FLOW_HOME` as a compatibility alias.
- Active backend docs for sandbox memory profiling, Apple Container,
  blocking-IO detection, MCP servers, guardrails, memory review, summarization,
  and Docker auth gaps now use Agent Base naming and `.agent-base` runtime
  paths where applicable. Import paths such as `deerflow.*` remain documented
  only where they are still the real compatibility package path.
- Old DeerFlow 2.0 frontend design drafts were removed from `docs/`:
  `docs/README.md`, `docs/welcome.html`, and `docs/v1-oklch/`.
- Remaining old HTML design drafts were removed from `docs/`:
  `docs/agents-gallery.html` and `docs/thread.html`.
- The legacy local-auth full release test plan was removed from default
  backend docs: `backend/docs/AUTH_TEST_PLAN.md`. Local auth is now optional,
  and the retained docs only describe current opt-in behavior and Docker test
  gaps.
- `backend/docs/plan_mode_usage.md` was rewritten as an Agent Base capability
  note while preserving the default subagent delegation strategy.
- Historical planning and investigation notes were removed from default docs:
  `docs/plans/` and `docs/superpowers/`.
- Historical backend RFCs were removed from default docs:
  `backend/docs/rfc-create-deerflow-agent.md`,
  `backend/docs/rfc-extract-shared-modules.md`, and
  `backend/docs/rfc-grep-glob-tools.md`.
- `backend/docs/STREAMING.md` was rewritten as a current Agent Base streaming
  note. The Gateway stream and the embedded compatibility `DeerFlowClient`
  stream are both retained.
- The historical middleware execution-flow note was removed from default
  backend docs: `backend/docs/middleware-execution-flow.md`.
- `agent_base.client.AgentBaseClient` was added as a neutral lazy construction
  alias for the embedded compatibility client. Existing `DeerFlowClient`
  behavior remains unchanged.
- `AgentBaseClient` facade tests now verify lazy construction and `StreamEvent`
  exposure without importing optional embedded-client dependencies. Existing
  `DeerFlowClient` tests remain as compatibility coverage.
- Neutral facades now cover common config, runtime, and subagent imports:
  `agent_base.config`, `agent_base.runtime`, and `agent_base.subagents`.
  These modules re-export stable compatibility implementations without
  renaming internal packages.
- Facade tests now also cover lazy forwarding for `agent_base.config`,
  `agent_base.runtime`, and `agent_base.subagents` using lightweight stub
  modules, so public Agent Base imports remain testable without optional
  embedded-runtime dependencies.
- Facade tests also cover `agent_base.agents.make_orchestrator_agent` and
  `agent_base.prompt.build_orchestrator_prompt`, including the default
  subagent-enabled prompt contract.
- `docs/AGENT_BASE_PUBLIC_API.md` documents the recommended `agent_base.*`
  import surface, compatibility boundaries, and the rule against mechanical
  wholesale renames of internal `deerflow.*` imports.
- SQLite database defaults now use `agent_base.db` under the configured
  `sqlite_dir`. `AGENT_BASE_DB_PATH` can override the exact file, and existing
  `deerflow.db` files remain readable when no `agent_base.db` exists in the
  same directory.
- Config, extensions, and skills path resolution now prefer
  `AGENT_BASE_CONFIG_PATH`, `AGENT_BASE_EXTENSIONS_CONFIG_PATH`, and
  `AGENT_BASE_SKILLS_PATH`. Legacy `DEER_FLOW_CONFIG_PATH`,
  `DEER_FLOW_EXTENSIONS_CONFIG_PATH`, and `DEER_FLOW_SKILLS_PATH` remain
  fallback aliases.
- Docker/socket/host path configuration now has Agent Base-first names:
  `AGENT_BASE_DOCKER_SOCKET`, `AGENT_BASE_REPO_ROOT`,
  `AGENT_BASE_HOST_BASE_DIR`, `AGENT_BASE_HOST_SKILLS_PATH`,
  `AGENT_BASE_SANDBOX_HOST`, and `AGENT_BASE_SANDBOX_BIND_HOST`. Legacy
  `DEER_FLOW_*` counterparts remain synchronized or fallback aliases for
  existing deployments.
- Channel and internal Gateway configuration now has Agent Base-first names:
  `AGENT_BASE_INTERNAL_AUTH_TOKEN`, `AGENT_BASE_INTERNAL_GATEWAY_BASE_URL`,
  `AGENT_BASE_TRUSTED_ORIGINS`, `AGENT_BASE_CHANNELS_LANGGRAPH_URL`, and
  `AGENT_BASE_CHANNELS_GATEWAY_URL`. Legacy `DEER_FLOW_*` names remain
  synchronized or fallback aliases.
- Docker Compose frontend services now export only
  `AGENT_BASE_INTERNAL_GATEWAY_BASE_URL` for the internal Gateway URL; the
  frontend runtime still reads `DEER_FLOW_INTERNAL_GATEWAY_BASE_URL` as a
  compatibility fallback for older local scripts and tests.
- Docker Compose frontend services now also export only
  `AGENT_BASE_TRUSTED_ORIGINS` for the frontend-to-Gateway origin allowlist;
  the expression still accepts a host-level `DEER_FLOW_TRUSTED_ORIGINS` value
  during migration, and frontend runtime code keeps the legacy fallback.
- Docker Compose Gateway services now export only
  `AGENT_BASE_CHANNELS_LANGGRAPH_URL` and
  `AGENT_BASE_CHANNELS_GATEWAY_URL` for retained IM channel routing. The
  expressions still accept host-level `DEER_FLOW_CHANNELS_*` values, and
  `ChannelService` keeps the legacy fallback for older `.env` files.
- Docker Compose Gateway services now export only
  `AGENT_BASE_INTERNAL_AUTH_TOKEN` for shared internal Gateway authentication.
  The Gateway runtime and deployment helper still accept
  `DEER_FLOW_INTERNAL_AUTH_TOKEN` as a migration fallback.
- Docker Compose Gateway services now export only the Agent Base runtime path
  variables (`AGENT_BASE_PROJECT_ROOT`, `AGENT_BASE_HOME`,
  `AGENT_BASE_CONFIG_PATH`, `AGENT_BASE_EXTENSIONS_CONFIG_PATH`, and
  `AGENT_BASE_SKILLS_PATH`). Host-side volume expressions and runtime path
  resolvers still accept the corresponding `DEER_FLOW_*` values as migration
  fallbacks.
- Docker Compose Gateway services now export only Agent Base host/sandbox
  translation variables (`AGENT_BASE_HOST_BASE_DIR`,
  `AGENT_BASE_HOST_SKILLS_PATH`, and `AGENT_BASE_SANDBOX_HOST`). The harness
  path resolver, skills mount setup, and local sandbox backend still accept
  `DEER_FLOW_HOST_BASE_DIR`, `DEER_FLOW_HOST_SKILLS_PATH`, and
  `DEER_FLOW_SANDBOX_HOST` as legacy fallbacks.
- MCP stdio command policy now prefers
  `AGENT_BASE_MCP_STDIO_COMMAND_ALLOWLIST`; the legacy
  `DEER_FLOW_MCP_STDIO_COMMAND_ALLOWLIST` name remains a fallback alias.
- Sandbox write-file size policy now prefers
  `AGENT_BASE_WRITE_FILE_MAX_BYTES`; the legacy
  `DEERFLOW_WRITE_FILE_MAX_BYTES` name remains a fallback alias.
- Record/replay gateway scripts now install hermetic
  `AGENT_BASE_HOME`, `AGENT_BASE_CONFIG_PATH`, and
  `AGENT_BASE_EXTENSIONS_CONFIG_PATH` values first, while exporting matching
  `DEER_FLOW_*` aliases for compatibility.
- Local serve/docker helpers now use Agent Base names for internal process/root
  tracking; `DEER_FLOW_ROOT` remains only as a Docker script compatibility
  fallback alias.
- Local dev entrypoints now stop re-exporting `DEER_FLOW_HOME` and
  `DEER_FLOW_PROJECT_ROOT` to child Gateway processes. `scripts/serve.sh`
  still accepts those legacy variables as input fallbacks, then launches with
  Agent Base-first runtime variables.
- Deployment and Docker helper scripts now stop re-exporting legacy
  `DEER_FLOW_*` values after resolving Agent Base-first variables. They still
  accept old inputs such as `DEER_FLOW_HOME`, `DEER_FLOW_CONFIG_PATH`,
  `DEER_FLOW_REPO_ROOT`, `DEER_FLOW_DOCKER_SOCKET`, and `DEER_FLOW_ROOT` as
  migration fallbacks.
- Ordinary E2E/test isolation fixtures now prefer `AGENT_BASE_HOME`,
  `AGENT_BASE_PROJECT_ROOT`, `AGENT_BASE_CONFIG_PATH`, and
  `AGENT_BASE_EXTENSIONS_CONFIG_PATH`. Legacy `DEER_FLOW_*` usage remains in
  dedicated fallback-contract tests and historical compatibility examples.
- Ordinary test fixture text now uses Agent Base terminology for memory facts
  and channel thread descriptions. Compatibility class names such as
  `DeerFlowClient`, historical middleware stream keys, package imports, and
  upstream issue references are intentionally left unchanged.
- Test support comments and warning-regression docstrings now refer to Agent
  Base business code/tools while preserving the real `deerflow.*`
  compatibility import paths.
- Replay/record test helpers now prefer `AGENT_BASE_RECORD_OUT`,
  `AGENT_BASE_WRITE_GOLDEN`, and `AGENT_BASE_ENABLE_TEST_SEED`; the legacy
  `DEERFLOW_*` names remain fallback aliases for existing local workflows.
- Root README files and backend configuration docs now list the preferred
  `AGENT_BASE_*` environment variables for new deployments; `README_zh.md` was
  restored as readable Chinese text.
- `.env.example` now exposes Agent Base-first runtime path examples and no
  longer advertises removed Slack, Telegram, or Discord channel tokens.
- Publish-facing docs now include `docs/AGENT_BASE_DEVELOPMENT_GUIDE_ZH.md`
  for secondary-development teams and `docs/AGENT_BASE_RELEASE_CHECKLIST.md`
  for handoff verification.
- JSONL run-event storage, present-files examples, and default frontend quick
  suggestions were tightened to avoid `.deer-flow` runtime-path defaults and
  blog-oriented wording in the Agent Base release surface.
- Dependency installation guidance now explicitly recommends local `uv`
  virtual environments or Docker isolation. `make install` documents its
  project-local install behavior, and `make clean` removes `.agent-base`
  runtime state instead of the legacy `.deer-flow` directory.

## Pending Removal Or Migration

No product/demo skill packages remain in `skills/public/`, the old frontend
design drafts and historical planning notes have been removed from `docs/`, and
the legacy local-auth release test plan has been removed from default backend
docs. Future cleanup should focus on deciding whether remaining historical
backend design notes should be archived outside the default docs, then
optionalizing gateway features and shrinking default runtime configuration.

## Optionalization Candidates

- `backend/app/channels/`
- `backend/app/gateway/routers/channels.py`
- Further packaging of `backend/app/gateway/auth/` and
  `backend/app/gateway/routers/auth.py` as an optional install extra
- `backend/packages/harness/deerflow/persistence/feedback/` migration into an
  optional extension package
- Channel dependencies in `backend/pyproject.toml`
- Search/provider dependencies in `backend/packages/harness/pyproject.toml`

## Keep

- Subagent orchestration prompt and runtime.
- `task` tool.
- Built-in `general-purpose` and `bash` subagents.
- Sandbox safety checks controlling bash availability.
