# 来源

本页是本仓库引用的 DeepSeek Harness 官方文档索引。其他页面链接到这里的条目，避免把同一 URL 抄进多处。阅读日期为 2026-12-16。上游若更新，以这些地址的当前正文为准。

官方网站的英文页在 `/en/` 下，中文页在去掉 `/en/` 的对应路径。下面列出本次采用的英文契约页；中文对照页用同一路径去掉 `/en/`。

## 仓库与开发文档

- [仓库](https://github.com/deepseek-ai/deepseek-harness)：`deepseek-ai/deepseek-harness`。
- [根 AGENTS.md](https://github.com/deepseek-ai/deepseek-harness/blob/master/AGENTS.md)：常驻指令的职责、仓库布局、`CLAUDE.md` 指向 `AGENTS.md`。
- [文档标准](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/AGENTS.md)：文档分层、一条事实一个归属、教程与参考的区分、Agent Note 与 skill 的位置。
- [开发指南](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/development.md)：贡献者环境与日常流程。本仓库只采用其中「文档与 Agent 控制如何放置」的约束，不复制 Harness 的工具链。
- [架构](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/architecture.md)：`turn` / `step` 流程，以及 `followup`、`steer`、`inject` 在扩展点表中的位置。发布页：[Architecture](https://deepseek-harness.github.io/deepseek-harness/en/reference/)。

## Agent 交互

- [dsh-agent](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/core/agent/README.md)：`Agent` 句柄。`followup` 排队下一 turn 并唤醒 driver；`steer` 提交下一步输入并唤醒；`inject` 加入模型可见上下文且不唤醒；`cancel` 与 `whenIdle` 的结算方式。
- [Core 子系统](https://deepseek-harness.github.io/deepseek-harness/en/reference/subsystems/core)：循环、模型选择与 `Agent` 句柄的发布参考。
- [interaction 组](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/interaction/README.md)：斜杠命令、一次性 approval、permission presets、提问、`ask_user_question`、action cards。
- [Approval](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/subsystems/approval.md)：`ApprovalOutcome` 为 `allowed-once` | `rejected` | `cancelled` | `unavailable`；调用方只在 `allowed-once` 时放行。
- [User Interaction](https://deepseek-harness.github.io/deepseek-harness/en/reference/subsystems/user-questions)：`ctx.userQuestions` 的提问、回答与计时问题。

## 指令文件与 skill

- [dsh-agent-instructions](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/context/agent-instructions/README.md)：从项目根到会话工作目录加载 `AGENTS.md` 与 `CLAUDE.md`，再加载 `AGENTS.local.md` 与 `CLAUDE.local.md`。更深目录在成功的 `read` / `write` / `edit` 之后进入下一次请求。
- [Skills](https://deepseek-harness.github.io/deepseek-harness/en/reference/subsystems/skills)：项目 skill 根目录 `.dsh/skills`（优先级 100）与 `.agents/skills`（优先级 200）；`<name>/SKILL.md` 或扁平 `<name>.md`；frontmatter 需要 `name` 与 `description`。
- [Agent Notes](https://github.com/deepseek-ai/deepseek-harness/blob/master/.agents/notes/README.md)：路径 `{lifecycle}/{class}/yyyy-mm-dd-topic.md`，以及 `proposed` / `implemented` / `rejected` 的正文骨架。

## 本仓库没有采用的上游材料

[入门插件教程](https://deepseek-harness.github.io/deepseek-harness/en/develop/basic/) 与 [Cordis 教程](https://deepseek-harness.github.io/deepseek-harness/en/develop/cordis-tutorial/) 说明如何在 Harness 仓库里写插件。aipointer 本次只建立文档与 Agent 控制，不添加插件或 `cordis.yml`。
