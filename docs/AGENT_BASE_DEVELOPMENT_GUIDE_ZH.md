# Agent Base 二次开发指南

本文面向基于 Agent Base 做业务智能体、行业智能体或内部自动化平台的团队。
Agent Base 来自 DeerFlow，但默认发行目标已经调整为“智能体底座”，而不是一个
绑定特定产品形态的完整应用。

## 开发边界

默认底座保留：

- 主智能体编排运行时。
- DeerFlow 默认 subagent 拆解、委派、汇总策略。
- `general-purpose` 与 `bash` 内置 subagent。
- sandbox 执行与安全控制。
- MCP、skills、memory、guardrails、runtime、Gateway。
- Web、钉钉、微信、企业微信、飞书通道。

默认底座不再内置：

- 官网、博客、营销页、多语言产品文档。
- 静态演示 thread 与演示 artifact。
- 默认 Slack、Telegram、Discord 通道。
- 默认反馈接口、建议接口、内置本地账号体系。
- 媒体生成、部署演示、深度研究等产品化示例 skill。

## 推荐扩展方式

新业务代码优先从 `agent_base.*` 导入公共能力：

```python
from agent_base.client import AgentBaseClient
from agent_base.agents import make_orchestrator_agent
from agent_base.config import get_app_config, get_paths
from agent_base.runtime import RunManager, RunStatus
from agent_base.subagents import list_subagents
```

内部 `deerflow.*` 包名仍作为兼容实现命名空间保留。不要一次性机械重命名所有
`deerflow.*` 导入；新增业务入口、SDK、插件和二开适配层应优先使用
`agent_base.*`。

## Subagent 策略

默认 subagent 策略必须保留，除非某个业务智能体明确需要关闭：

1. 主智能体先判断任务是否需要拆解。
2. 可独立完成的子任务通过 `task` 工具委派给 subagent。
3. 并发数量受配置约束。
4. 主智能体在最终回复前综合 subagent 结果。

`bash` subagent 继续受 sandbox 策略控制。业务侧不应通过提示词绕过 sandbox
限制。

## 环境变量迁移表

新部署使用 `AGENT_BASE_*` 名称。旧名称仍作为迁移兼容读取。

| 新变量 | 旧变量 | 用途 |
| --- | --- | --- |
| `AGENT_BASE_HOME` | `DEER_FLOW_HOME` | 运行状态目录，默认 `.agent-base` |
| `AGENT_BASE_PROJECT_ROOT` | `DEER_FLOW_PROJECT_ROOT` | 项目根目录 |
| `AGENT_BASE_CONFIG_PATH` | `DEER_FLOW_CONFIG_PATH` | 主配置文件 |
| `AGENT_BASE_EXTENSIONS_CONFIG_PATH` | `DEER_FLOW_EXTENSIONS_CONFIG_PATH` | 扩展配置文件 |
| `AGENT_BASE_SKILLS_PATH` | `DEER_FLOW_SKILLS_PATH` | skills 目录 |
| `AGENT_BASE_DB_PATH` | `DEER_FLOW_DB_PATH` | SQLite 数据库文件 |
| `AGENT_BASE_DOCKER_SOCKET` | `DEER_FLOW_DOCKER_SOCKET` | Docker socket |
| `AGENT_BASE_REPO_ROOT` | `DEER_FLOW_REPO_ROOT` | 宿主机仓库根目录 |
| `AGENT_BASE_HOST_BASE_DIR` | `DEER_FLOW_HOST_BASE_DIR` | sandbox 宿主机状态目录 |
| `AGENT_BASE_HOST_SKILLS_PATH` | `DEER_FLOW_HOST_SKILLS_PATH` | sandbox 宿主机 skills 目录 |
| `AGENT_BASE_SANDBOX_HOST` | `DEER_FLOW_SANDBOX_HOST` | sandbox 访问主机 |
| `AGENT_BASE_INTERNAL_AUTH_TOKEN` | `DEER_FLOW_INTERNAL_AUTH_TOKEN` | Gateway 内部鉴权 token |
| `AGENT_BASE_INTERNAL_GATEWAY_BASE_URL` | `DEER_FLOW_INTERNAL_GATEWAY_BASE_URL` | 前端 SSR 访问 Gateway |
| `AGENT_BASE_TRUSTED_ORIGINS` | `DEER_FLOW_TRUSTED_ORIGINS` | 浏览器可信来源 |
| `AGENT_BASE_CHANNELS_LANGGRAPH_URL` | `DEER_FLOW_CHANNELS_LANGGRAPH_URL` | 通道访问 LangGraph API |
| `AGENT_BASE_CHANNELS_GATEWAY_URL` | `DEER_FLOW_CHANNELS_GATEWAY_URL` | 通道访问 Gateway |
| `AGENT_BASE_ENV` | `DEER_FLOW_ENV` | tracing 环境标签 |
| `AGENT_BASE_MCP_STDIO_COMMAND_ALLOWLIST` | `DEER_FLOW_MCP_STDIO_COMMAND_ALLOWLIST` | MCP stdio 命令白名单 |
| `AGENT_BASE_WRITE_FILE_MAX_BYTES` | `DEERFLOW_WRITE_FILE_MAX_BYTES` | sandbox 写文件大小限制 |

## 本地启动

```bash
make setup
make doctor
make dev
```

需要 Docker 部署时使用：

```bash
make up
```

默认本地账号体系关闭。需要启用旧的本地登录、初始化管理员和用户隔离时，再设置：

```bash
GATEWAY_ENABLE_LOCAL_AUTH=true
NEXT_PUBLIC_ENABLE_LOCAL_AUTH=true
```

## 验证建议

底座改造后的最小回归建议覆盖：

```bash
python -m pytest backend/tests/test_agent_base_facade.py \
  backend/tests/test_gateway_runtime_cleanup.py \
  backend/tests/test_channel_service_env.py \
  backend/tests/test_internal_auth.py \
  backend/tests/test_trace_environment.py \
  backend/tests/test_mcp_stdio_allowlist_env.py \
  backend/tests/test_aio_sandbox_local_backend.py \
  backend/tests/test_sandbox_memory_profile_script.py \
  backend/tests/test_dev_entrypoint.py \
  backend/tests/test_record_replay_gateway_env.py \
  backend/tests/test_sandbox_limits.py \
  backend/tests/test_docker_sandbox_mode_detection.py \
  backend/tests/test_detect_uv_extras.py -q
```

如果要跑全量测试，需要先安装后端和前端完整依赖。当前默认底座把部分 provider、
channel、search、tracing、sandbox SDK 拆成可选依赖，因此缺依赖时全量测试可能
在收集阶段失败。

## 新业务模块落点

- 新 agent 编排入口：优先封装在 `agent_base.*` 之上。
- 新工具：放入 harness tools 或 MCP server，不要写进 Gateway router。
- 新业务 skill：放入独立 skill 包或业务仓库，避免污染默认 `skills/public/`。
- 新通道：作为可选 channel 集成接入，不进入默认依赖集合。
- 新账号体系：建议在业务网关层接入企业 SSO 或 IAM，而不是恢复默认内置账号。

## 交付检查

交付二开底座前至少确认：

- 默认 README 指向 Agent Base。
- 默认环境变量使用 `AGENT_BASE_*`。
- 默认运行状态目录为 `.agent-base`。
- Docker Compose 不向容器显式注入旧 `DEER_FLOW_*` 默认值。
- 默认子代理策略开启。
- 仅保留 Web、钉钉、微信、企业微信、飞书通道。
- 本地 auth、反馈、建议接口不在默认运行时启用。
