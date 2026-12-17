# 增改控制文件

这篇教程说明怎样增改本仓库的文档和 Agent 控制文件。产品分工在 [interaction.md](interaction.md)，文件位置在 [architecture.md](architecture.md)，文档归属在 [AGENTS.md](AGENTS.md)。

## 增加一条常驻规则

打开根 [AGENTS.md](../AGENTS.md)。每条规则写一至三行，并链接到拥有细节的文档。细节留在归属页。

改完后确认 `CLAUDE.md` 仍指向 `AGENTS.md`。

## 增加子目录规则

某个目录有只在这里才需要的规则时，在该目录新增 `AGENTS.md`。全仓库规则留在根文件。

已有的子目录规则：

- [docs/AGENTS.md](AGENTS.md)
- [.agents/notes/AGENTS.md](../.agents/notes/AGENTS.md)
- [.agents/notes/implemented/AGENTS.md](../.agents/notes/implemented/AGENTS.md)

## 增加步骤

在 `.agents/skills/<name>/SKILL.md` 新建一份步骤。`<name>` 用小写英文和连字符，并与 frontmatter 的 `name` 相同。frontmatter 至少包含：

```yaml
---
name: example-skill
description: 用一两句说明何时按这份步骤做。
---
```

正文只写步骤。原因和产品分工链接到它们的归属页。

## 增加一份决定

只有现有文档解释不了的持久理由才写决定。按 [.agents/notes/README.md](../.agents/notes/README.md) 的格式，放在 `.agents/notes/implemented/` 下。同一件事已有记录时，改那一份。

## 本机副本

`AGENTS.local.md` 与 `CLAUDE.local.md` 可以留在本机，供一个人自己的补充。两者都在 `.gitignore` 中，不进入共享仓库。

## 提交前核对

- 面向人的正文是中文。
- 新事实只有一个归属；常驻规则只增加短句和链接。
- `CLAUDE.md` 仍指向 `AGENTS.md`。
- 标注写的是目的和控件。
- 点击、Enter 和命令仍由使用者完成。
