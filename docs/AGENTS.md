# AGENTS.md — 文档怎么写

本文件只约束 `docs/` 和仓库里面向人的 Markdown。决定记录的格式在 [.agents/notes/README.md](../.agents/notes/README.md)。

## 教程还是参考

每篇面向人的文档是教程或参考。教程按完成一件事的顺序写，每一步只引入该步需要的内容。参考写当前行为，供查阅。

先确定这篇文档的位置和它该写到哪一层，再把更细的内容换成指向归属文档的链接。

## 一条事实一个归属

| 文档 | 归属 | 写到别处时 |
|---|---|---|
| 根 `AGENTS.md` | 每次都要遵守的短规则，每条一至三行，并链接归属 | 只留链接 |
| 子目录 `AGENTS.md` | 只属于该目录的规则 | 不重复全仓库规则 |
| [architecture.md](architecture.md) | 控制文件放在哪里 | 向导与使用者的分工 |
| [interaction.md](interaction.md) | 标注说明什么，以及谁完成点击、Enter 和命令 | 操作步骤 |
| [development.md](development.md) | 怎样增改这些控制文件 | 产品分工的展开说明 |
| [sources.md](sources.md) | 控制布局参照了哪份外部文档 | 不把参照文档的做法写进规则 |
| `.agents/notes/` | 为什么这样定 | 步骤 |
| `.agents/skills/` | 可重复的步骤 | 为什么 |

## 写作

面向人的正文用中文。一段只说一件事。链接用相对路径。历史留在决定记录里，正文写当前做法。
