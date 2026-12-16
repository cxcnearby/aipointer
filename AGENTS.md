# AGENTS.md

aipointer 的常驻指令。改控制布局前读 [docs/architecture.md](docs/architecture.md)；写文档遵循 [docs/AGENTS.md](docs/AGENTS.md)。来源索引在 [docs/sources.md](docs/sources.md)。

## 项目身份

本仓库是 aipointer。控制文件按 DeepSeek Harness 的文档标准与 Agent 交互模型填写项目名和常驻指令。Harness 的 `packages/`、`vendor/`、`apps/` 留在上游仓库。

## 交互

对人协作时，下一 turn 的任务用 `followup`，当前 step 边界的输入用 `steer`，留给下一次被接纳 step 的模型上下文用 `inject`。`cancel` 中止活动，并在未设置 `keepInbox` 时清空待处理输入；`whenIdle` 等到整个 Agent 静止。语义在 [docs/interaction.md](docs/interaction.md)，操作步骤在 skill `harness-interaction`。

需要人做决定时用 `ask_user_question`（`ctx.userQuestions`）。敏感操作走一次性 approval：唯一放行结果是 `allowed-once`。斜杠命令走 `ctx.commands`，直接对 Agent 执行。

## 指令文件

根 `AGENTS.md` 只放每条一至三行、并链到归属文档的常驻规则。子目录 `AGENTS.md` 只写该子树的规则。更具体的文件优先。这些文件不覆盖 system、developer 或用户的直接指令。

`CLAUDE.md` 是指向 `AGENTS.md` 的符号链接，两份正文在去掉首尾空白后保持相同。`AGENTS.local.md` 与 `CLAUDE.local.md` 是本机覆盖，不提交。

## 技能与决策

项目 skill 放在 `.agents/skills/<name>/SKILL.md`。`name` 为 kebab-case，frontmatter 必须含 `name` 与 `description`。

持久决策写成 Agent Note，路径 `.agents/notes/{lifecycle}/{class}/yyyy-mm-dd-topic.md`，格式见 [.agents/notes/README.md](.agents/notes/README.md)。机械性修改与局部界面调整不必写 Note。

## 文风

面向人的正文用中文。Harness 的英文术语保持原文，包括 `followup`、`steer`、`inject`、`turn`、`step`、`Session`、`Agent`、`AGENTS.md`、`skill`。一条事实只放在它的归属文档里，别处用链接。
