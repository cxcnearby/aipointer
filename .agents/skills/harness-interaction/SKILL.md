---
name: harness-interaction
description: 按 DeepSeek Harness 的 Agent 交互模型处理 aipointer 的会话。在要 followup、steer、inject、cancel、whenIdle，或要人 approval、提问时加载。
---

# Harness 交互步骤

语义在 [docs/interaction.md](../../../docs/interaction.md)。本文件只写选择顺序。system、developer 和用户的直接指令优先于这里的步骤；更具体目录的 `AGENTS.md` 也优先于本 skill。

## 步骤

1. 确认输入属于哪一种：新的一轮任务、对当前 step 的修正、留给后续 step 的上下文、停止、或等待结束。
2. 新的一轮任务调用 `followup`，并带上 `source`。这会唤醒 driver，进入下一 turn。
3. 对尚未开始准备的当前 step 的修正调用 `steer`。这会唤醒 driver。
4. 只补充模型可见上下文、且这一刻不需要唤醒 driver 时调用 `inject`。内容进入下一次被接纳的 step。
5. 停止时调用 `cancel`。要保留已排队输入时传入 `keepInbox: true`。
6. 需要知道整个 Agent 已经静止时，再 `await whenIdle()`。不要在 `agent/created` 监听器里等待它。
7. 缺人的决定就无法继续时，用 `ask_user_question` 或 `ctx.userQuestions.ask()`。可以先做无关工作时用 `askTimed()`。
8. 敏感操作等待 `ctx.approval`。只有结果为 `allowed-once` 时执行所问的那一次动作。
9. 不经过模型回合的即时动作注册或调用 `ctx.commands`，不要把它包进 `followup`。
