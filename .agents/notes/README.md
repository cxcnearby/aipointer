# Agent Note

这里只放一种设计记录：影响本仓库的决定。正文写为什么这样定、放弃了什么。当前行为写在 `docs/`，操作步骤写在 skill 或 [development.md](../../docs/development.md)。上游格式说明见 [来源](../../docs/sources.md#指令文件与-skill)。

本仓库按该格式书写，以便和上游的 `verify-agent-note-format` 对齐。本仓库不附带 Harness 的校验脚本。

## 路径

`{lifecycle}/{class}/yyyy-mm-dd-topic-title.md`

文件名里的日期是主题首次提出的日期。Note 之间用相对 Markdown 链接互指。不另建 `INDEX.md`。

生命周期目录：

| 目录 | 状态 |
|---|---|
| `proposed/` | 尚未实现，或只实现了一部分 |
| `implemented/` | 已经落地，并用现在时写实际结果 |
| `rejected/` | 考虑过并否决。只在它还能阻止一次值得再犯的错误时保留 |

分类目录使用上游的闭合集合：

| 分类 | 记录什么 |
|---|---|
| `feature` | 新的、面向人或模型的能力 |
| `bug-fix` | 修正缺陷 |
| `simplification` | 去掉行为或面积，同时不增加能力 |
| `architecture` | 已交付结构如何组成 |
| `process` | 代码周围的工具、策略或流程 |
| `testing` | 测试基础设施与策略 |

## 何时写

同一次改动里，只有现有文档解释不了的持久理由才新增或更新 Note。已有归属 Note 时更新它。机械性修改和局部界面调整不写。不要把一份 Note 改成另一个决定；用新 Note 替代，并互相链接。

## 文件头

前三行固定为：

```markdown
# Agent Note: 标题

Status: implemented
```

标题可以用中文。`Status:` 这一行保持英文，并且必须与目录一致：

- `Status: proposed`
- `Status: implemented`
- `Status: rejected — 一行理由`

状态行不写日期。文件名保存首次提出日期。

## 正文骨架

每份 Note 以 `## Problem` 开头。

`proposed/`：

```markdown
## Problem
## Proposal
## Alternatives considered
## Acceptance criteria
## Risks
```

`implemented/` 用现在时，并且不使用 `## Proposal`、`## Plan`、`## Migration plan`、`## Acceptance criteria`：

```markdown
## Problem
## Decision
## Alternatives considered
## Consequences
```

`rejected/` 保留提出时的章节。否决理由写在 `Status:` 行。仍然要有 `## Problem`、`## Proposal` 和 `## Alternatives considered`。

`## Alternatives considered` 记录真实考虑过的替代方案，以及它们为什么没被采用。每个方案一段，用粗体领起。
