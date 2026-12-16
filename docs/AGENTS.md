# AGENTS.md — 本仓库的文档标准

本文件只约束 `docs/` 与仓库里面向人的 Markdown。Agent Note 的格式在 [.agents/notes/README.md](../.agents/notes/README.md)。上游全文在 [文档标准](sources.md#仓库与开发文档)。

## 文档怎么分类

每篇面向人的文档是教程或参考。教程按完成一件事的顺序写，每一步只引入该步需要的概念。参考划定查阅范围，写当前行为，不写成教学顺序。

先确定这篇文档在树里的位置和允许写到哪一层，再选择教程或参考，把更低一层的细节换成指向归属文档的链接。

## 一条事实一个归属

| 层级 | 归属 | 不写在这里 |
|---|---|---|
| 根 `AGENTS.md` | 每个会话都要看到的常驻规则，每条一至三行，并链接归属 | 故事、示例、分步骤流程、已在归属文档写过的复述 |
| 子目录 `AGENTS.md` | 只属于该子树的规则 | 根文件已经写过的全仓库规则 |
| [architecture.md](architecture.md) | 控制文件如何组成、指令如何进入会话 | 交互方法的语义（→ [interaction.md](interaction.md)）、决策理由（→ Agent Note） |
| [interaction.md](interaction.md) | `followup`、`steer`、`inject` 与人机协作平面的当前语义 | 操作步骤（→ skill `harness-interaction`）、决策理由 |
| [development.md](development.md) | 在本仓库里增改控制文件的步骤 | Harness 上游的安装与 CI |
| [sources.md](sources.md) | 官方 URL | 对 URL 所载契约的转述 |
| Agent Note | 为什么这样定、放弃了什么、带来什么后果 | 当前操作步骤 |
| `.agents/skills/` | 可重复的操作流程 | 协议语义 |

放置：理由 → Agent Note；步骤 → skill 或 [development.md](development.md)；协议语义 → [interaction.md](interaction.md)；常驻规则 → 根 `AGENTS.md`。

## 写作

- 写当前状态。历史留在提交、PR 和 Agent Note 里。
- 一段落一行。代码块、表格和列表保持自身格式。
- 面向人的正文用中文。官方术语保持英文，见根 `AGENTS.md`。
- 链接用相对路径，不带行号。
- 本仓库不运行 Harness 的 `verify-doc-budgets` 与双语配对门禁。仍然保持常驻规则简短，并把英文术语固定为上游用词。
