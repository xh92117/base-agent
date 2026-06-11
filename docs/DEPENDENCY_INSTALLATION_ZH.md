# 依赖安装与隔离运行建议

Agent Base 推荐使用隔离环境安装依赖，避免污染系统 Python 或全局 Node.js
包环境。默认支持两条路径：本地 `uv` 虚拟环境和 Docker 容器环境。

## 推荐方式一：本地 uv 虚拟环境

本地开发使用：

```bash
make install
make setup
make dev
```

`make install` 会在 `backend/` 下通过 `uv sync` 同步 Python 依赖。`uv` 默认
使用项目级 `.venv`，不会把后端依赖安装到系统 Python。

前端依赖通过 `pnpm install` 安装到 `frontend/node_modules`，不需要全局安装项目
依赖。全局只需要具备 Node.js、pnpm/Corepack、uv、nginx 等工具。

## 推荐方式二：Docker

如果希望进一步隔离系统环境，优先使用 Docker：

```bash
make docker-init
make docker-start
```

生产式本地启动使用：

```bash
make up
```

Docker 模式会在容器内执行依赖安装和运行时启动，宿主机主要提供源码、配置、
Docker socket、skills 和 `.agent-base` 数据目录。

## 可选依赖

默认底座只安装核心依赖。需要通道、数据库或 provider 能力时，再按需安装 extras。

本地示例：

```bash
cd backend
uv sync --all-packages --extra channels
uv sync --all-packages --extra postgres
```

也可以通过环境变量让启动脚本自动追加 extras：

```bash
UV_EXTRAS=channels,postgres make dev
```

Docker dev entrypoint 和本地 `serve.sh` 都会校验 extras 名称，只允许
`[A-Za-z][A-Za-z0-9_-]*` 格式，避免把 shell 元字符传入安装命令。

## 不建议

- 不建议使用 `pip install -r ...` 安装到系统 Python。
- 不建议手动修改全局 `site-packages`。
- 不建议把 provider、channel、search、tracing 等可选依赖全部装入默认底座。
- 不建议在没有依赖隔离的情况下直接运行全量测试。

## 源码适配结论

当前源码不需要为 venv 或 Docker 做大规模改造：

- 本地路径已经通过 `AGENT_BASE_HOME`、`AGENT_BASE_PROJECT_ROOT` 等变量配置。
- Docker Compose 已把容器内运行目录与宿主机数据目录分开。
- `uv sync` 与 Docker entrypoint 已支持按需 extras。
- 兼容 `DEER_FLOW_*` 仅用于迁移，不作为新部署默认值。

发布前只需要确保团队按本文的两种方式安装依赖，并在 CI 中分别覆盖本地 uv
路径和 Docker 路径。
