# Agent 交互模型

本页是参考：DeepSeek Harness 文档中的 Agent 交互模型，以及 aipointer 的 Agent 如何选用这些入口。操作步骤在 skill `harness-interaction`。来源见 [sources.md](sources.md#agent-交互)。

## turn 与 step

一个 **step** 是一次模型请求加上它调用的工具。一个 **turn** 由零个或多个 step 组成：在认领第一条输入之前打开，在不再欠任何工作时关闭。

上游架构里的主路径是：`turn/start`，认领下一步输入和一条排队消息，快照模型选择并组装提示，经过 `agent/pre-step` 后拒绝或进入；进入后 `step/start`，提交 system 与 user 消息，从 Session 日志导出模型历史，流式得到 assistant 消息，执行工具，`step/end`。工具还欠下一次请求，或已经到达下一步输入时，认领并进入下一个 step。随后 `agent/turn-stopping`，再 `turn/end`。

`turn/*`、`step/*` 和消息事件写入 Session 日志。到达模型的内容必须能从这份日志重建。

## 驱动会话

`dsh-agent` 提供 `Agent` 句柄。驱动会话的是 `dsh-agent-loop` 这类 driver。句柄方法把带 `source` 的 user 角色消息送进 inbox。

| 方法 | 进入的队列 | 是否唤醒 driver |
|---|---|---|
| `followup` | 下一 turn 的普通提示 | 唤醒 |
| `steer` | 下一步输入 | 唤醒 |
| `inject` | 模型可见上下文，留到下一次被接纳的 step | 不唤醒 |

`inbox` 分开保存 `nextTurn` 与 `nextStep`。`inject` 的内容等待一次唤醒之后才会进入请求。

```text
agent.followup({
  content: [{ type: 'text', text: '...' }],
  source: { kind: 'user' },
})
agent.steer({
  content: [{ type: 'text', text: '...' }],
  source: { kind: 'user' },
})
await agent.whenIdle()
```

`cancel(cause)` 中止当前活动。未传 `keepInbox: true` 时，同时清空排队和 steering 中的待处理项。`cancel(cause, { keepInbox: true })` 只中止当前 turn，保留待处理项。没有一种只中止 step、同时让 turn 继续跑的取消。

`whenIdle()` 在整个 Agent 静止后完成。`agent/created` 的监听器不要等待 `whenIdle()`，也不要等待自己所属者的销毁。

每条追加的 `UserMessage` 带恰好一个 `MessageSource`。`source.kind` 使用调用方自己的标识；人发出的消息用 `user`。

`agent.model.select({ provider, model, reasoningEffort? })` 为尚未开始准备的下一步指定完整模型选择。省略的 `reasoningEffort` 使用适配器默认值。

## 人机协作平面

交互组把人引导正在运行的 Agent 的方式分成下面几条。自动化会话通过 ACP 处理自己的 approval。

| 能力 | 入口 | 何时使用 |
|---|---|---|
| 斜杠命令 | `ctx.commands` | 不经过模型回合的即时动作 |
| 一次性 approval | `ctx.approval` | 敏感操作是否放行 |
| Permission presets | `ctx.permissionPresets` | 把 sandbox 模式和 approval 策略合成一个 Permissions 选择 |
| 结构化提问 | `ctx.userQuestions` | 工具或权限流程需要人的回答 |
| 模型提问 | `ask_user_question` | 模型自己要人做决定；注册在 `ctx.tools` |
| Action cards | `ctx.actionCards` | 回答下方的可选动作卡片 |

`ApprovalOutcome` 是闭合集合：`allowed-once`、`rejected`、`cancelled`、`unavailable`。只有 `allowed-once` 放行所问的那一次动作。缺少应答方、应答方抛错或返回集合外的值时，结果是 `unavailable`。会话策略 `ask` 把问题交给应答链；`never` 直接返回 `rejected`。`ctx.approval.request` 要求 Session 处于打开的 turn 中。

`ask()` 在得到回答之前停住。`askTimed()` 在前台窗口结束后可以让 Agent 继续独立工作，问题仍可回答；超时结果是 `{ pending: true, callId }`，这不是空回答，也不是拒绝。单选问题里，自由输入 `custom` 覆盖所选标签。多选问题里，`custom` 可以附加在 `selected` 之后。`selected` 为空且没有 `custom` 表示用户跳过该题。

## 在本仓库如何选择

- 人给出的新任务进入下一 turn：`followup`。
- 要改变尚未准备完成的当前 step：`steer`。
- 只为后续 step 补充模型可见上下文，并且此刻不需要唤醒 driver：`inject`。
- 停掉当前工作：`cancel`。需要留下已排队的输入时带 `keepInbox: true`。
- 确认整段工作已经静止：`whenIdle`。
- 缺了人的决定就无法继续：`ask_user_question` 或 `ctx.userQuestions.ask()`。
- 敏感操作等待 approval。结果不是 `allowed-once` 时，不执行该动作。

更具体目录中的 `AGENTS.md` 优先于本页的一般选择。system、developer 和用户的直接指令优先于全部仓库指令。
