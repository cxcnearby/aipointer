# Agent Note: aipointer 采用 DeepSeek Harness 的 Agent 控制布局

Status: implemented

## Problem

aipointer 需要一套 Agent 能发现、并且与 DeepSeek Harness 加载器一致的文档和控制文件。仓库起初只有一行 README。若自造目录名或交互动词，`dsh-agent-instructions` 与 skill 发现都不会读到它们，Agent 也无法按文档里的 `followup`、`steer`、`inject` 协作。

## Decision

控制布局采用 Harness 已经规定、并由项目填写内容的部分。

根 `AGENTS.md` 存放一至三行的常驻规则。`CLAUDE.md` 是指向它的符号链接。文档按归属放在 `docs/`：地图、交互模型、维护步骤、来源索引，以及 `docs/AGENTS.md`。决策记录放在 `.agents/notes/`，使用上游的生命周期、分类和文件头。项目 skill 放在 `.agents/skills/<name>/SKILL.md`。`AGENTS.local.md` 与 `CLAUDE.local.md` 不提交。

交互语义以 `dsh-agent` 的句柄和 `interaction/` 组为准：`followup` 开下一 turn，`steer` 进入下一步，`inject` 不唤醒 driver，approval 只在 `allowed-once` 时放行，需要人决定时走 `ask_user_question`。

面向人的正文用中文。`followup`、`steer`、`inject`、`turn`、`step`、`Session`、`Agent` 等官方术语保持英文。本仓库不附带 Harness 的双语配对门禁。

## Alternatives considered

**把 Harness 的 `packages/`、`vendor/`、`apps/` 一并复制进来。** 上游布局描述的是 Harness 自己的源码树。aipointer 不是那棵树，复制会变成第二份未实现的框架。

**只用一份自由格式的说明，不使用 `AGENTS.md` 与 skill 目录。** 默认加载器按这些文件名发现指令和 skill。换名字之后，基线和 skill 目录都为空。

**按上游 i18n 契约维护英文正文加中文对照。** 上游用英文做源、中文做配对，并由仓库门禁检查。本仓库的读者要求面向人的正文为中文，且这里没有那套配对门禁。官方术语仍保持英文，来源 URL 集中在 `docs/sources.md`。

**把交互协议只写进 skill。** skill 要人或模型主动加载，首个请求的基线装入的是 `AGENTS.md`。协议语义因此放在 `docs/interaction.md`，常驻指令只留一行入口，skill 只留步骤。

## Consequences

在 DeepSeek Harness 里打开本仓库时，首个请求会装入根 `AGENTS.md`。触及 `docs/` 或 `.agents/notes/` 的文件操作会追加对应子目录指令。本机覆盖不会进入 Git。读者从中文正文进入，并用英文术语对照上游契约。

本仓库不运行 Harness 的文档门禁、插件组合或 `cordis.yml`。那些行为仍以上游仓库为准。若上游修改候选文件名或句柄语义，先改 `docs/sources.md` 指向的契约，再改本仓库里对应的一句规则。
