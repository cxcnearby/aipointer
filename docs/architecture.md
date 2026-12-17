# 控制文件

本页说明 aipointer 的规则、决定和步骤分别放在哪里。向导和使用者的分工在 [interaction.md](interaction.md)。布局的外部参照只写在 [sources.md](sources.md)。

## 目录

```text
AGENTS.md                         常驻规则
CLAUDE.md                         指向 AGENTS.md，两处是同一份规则
docs/AGENTS.md                    文档怎么写
docs/architecture.md              本页
docs/interaction.md               标注与使用者的分工
docs/development.md               怎样增改这些文件
docs/sources.md                   布局参照
.agents/notes/                    为什么这样定
.agents/skills/<name>/SKILL.md    步骤
```

根 `AGENTS.md` 给每次进入仓库的工作看。`docs/AGENTS.md` 与 `.agents/notes/` 下的 `AGENTS.md` 只在改到这些目录时需要。

skill 按名字放在 `.agents/skills/<name>/SKILL.md`。需要按步骤做事时再打开它。决定不写进 skill。

`AGENTS.local.md` 与 `CLAUDE.local.md` 是本机副本，不提交。见 [.gitignore](../.gitignore)。
