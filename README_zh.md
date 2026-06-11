# Agent Base

Agent Base 是基于 [bytedance/deer-flow](https://github.com/bytedance/deer-flow)
改造的智能体二次开发底座。它保留核心 agent runtime、默认 subagent 编排策略、
sandbox 执行、memory hooks、skills framework、MCP 集成、guardrails 以及
LangGraph-compatible Gateway，同时清理默认发行中的产品官网、营销、演示和非必要功能面。

详细改造范围见：

- [README_AGENT_BASE.md](README_AGENT_BASE.md)
- [docs/AGENT_BASE_REFACTOR_PLAN.md](docs/AGENT_BASE_REFACTOR_PLAN.md)
- [docs/AGENT_BASE_CLEANUP_MANIFEST.md](docs/AGENT_BASE_CLEANUP_MANIFEST.md)
- [docs/AGENT_BASE_DEVELOPMENT_GUIDE_ZH.md](docs/AGENT_BASE_DEVELOPMENT_GUIDE_ZH.md)
- [docs/AGENT_BASE_RELEASE_CHECKLIST.md](docs/AGENT_BASE_RELEASE_CHECKLIST.md)
- [docs/DEPENDENCY_INSTALLATION_ZH.md](docs/DEPENDENCY_INSTALLATION_ZH.md)

## 快速开始

1. 生成本地配置：

   ```bash
   make setup
   ```

2. 检查环境：

   ```bash
   make doctor
   ```

3. 启动本地开发运行时：

   ```bash
   make dev
   ```

如需手动配置，可复制 `config.example.yaml` 为 `config.yaml`，也可以参考
`configs/` 目录下拆分后的配置示例。

## 默认策略

- 运行状态目录默认使用 `.agent-base`。
- 新部署优先使用 `AGENT_BASE_*` 环境变量，例如：
  `AGENT_BASE_PROJECT_ROOT`、`AGENT_BASE_HOME`、`AGENT_BASE_CONFIG_PATH`、
  `AGENT_BASE_EXTENSIONS_CONFIG_PATH`、`AGENT_BASE_SKILLS_PATH`、
  `AGENT_BASE_DB_PATH`、`AGENT_BASE_HOST_BASE_DIR`、
  `AGENT_BASE_HOST_SKILLS_PATH` 和 `AGENT_BASE_DOCKER_SOCKET`。
- 旧的 `DEER_FLOW_*` 环境变量和已有 `.deer-flow` 目录仍保留迁移兼容。
- 内置本地登录默认关闭。确实需要时再设置
  `GATEWAY_ENABLE_LOCAL_AUTH=true` 和
  `NEXT_PUBLIC_ENABLE_LOCAL_AUTH=true`。
- 默认保留 Web、钉钉、微信、企业微信、飞书通道；其他 IM 通道已从默认底座清理。

## Subagent 能力

Agent Base 保留上游默认 subagent 策略：

- 将复杂任务拆解为聚焦的子任务。
- 将独立子任务委派给可用 subagent。
- 限制 subagent 并发。
- 在最终回复前综合所有 subagent 结果。

默认 subagent 仍为 `general-purpose` 和 `bash`；`bash` 继续受 sandbox
安全配置约束。

## 许可与来源

本项目基于 DeerFlow 改造，并保留上游来源说明。许可条款见 [LICENSE](LICENSE)。
