# 在 aipointer 里维护 Agent 控制

这篇教程说明如何增改本仓库的文档和 Agent 控制文件。Harness 上游的 Node、pnpm 与 CI 见其开发指南，链接在 [sources.md](sources.md#仓库与开发文档)。本仓库不复制那套工具链。

## 先读

1. [architecture.md](architecture.md)：文件放在哪里、加载器如何发现它们。
2. [AGENTS.md](AGENTS.md)：文档写在哪一层。
3. [interaction.md](interaction.md)：要改交互规则时，先改语义页，再改常驻指令里的一行链接。

## 增加一条常驻规则

打开根 [AGENTS.md](../AGENTS.md)。每条规则写一至三行，并链接到拥有细节的文档。细节写进归属页，不在常驻指令里展开。

改完后确认 `CLAUDE.md` 仍是指向 `AGENTS.md` 的符号链接。两份正文若在去掉首尾空白后分叉，加载器会把两份都送进会话。

## 增加子目录指令

在该目录新增 `AGENTS.md`，只写工作进入这个目录之后才需要的规则。全仓库规则留在根文件。Agent 在成功 `read`、`write` 或 `edit` 触及该目录后，才会在下一次请求里看到这份文件。

本仓库已经有的子目录指令：

- [docs/AGENTS.md](AGENTS.md)
- [.agents/notes/AGENTS.md](../.agents/notes/AGENTS.md)
- [.agents/notes/implemented/AGENTS.md](../.agents/notes/implemented/AGENTS.md)

## 增加 skill

在 `.agents/skills/<name>/SKILL.md` 新建目录包。`<name>` 与 frontmatter 的 `name` 同为 kebab-case（`^[a-z0-9]+(?:-[a-z0-9]+)*$`）。frontmatter 至少包含：

```yaml
---
name: example-skill
description: 用一两句说明何时加载这份 skill。
---
```

`description` 会出现在模型的 skill 目录里。正文写步骤，协议语义链接到 [interaction.md](interaction.md)。省略 `disable-model-invocation` 与 `user-invocable` 时，两者都默认为可调用。

项目内 `.dsh/skills` 的优先级高于 `.agents/skills`。与上游仓库一致，本仓库的 skill 放在 `.agents/skills`。

## 增加 Agent Note

只有代码和现有文档解释不了的持久决策才写 Note。按 [.agents/notes/README.md](../.agents/notes/README.md) 的路径和骨架新建文件。已经有归属 Note 时更新那一份，不另起平行记录。

## 本机覆盖

`AGENTS.local.md` 与 `CLAUDE.local.md` 可以放在任意项目目录，加载器会在该层的基础文件之后附加它们。两者都在 `.gitignore` 中。不要把只属于一台机器的指令提交进仓库。

## 提交前核对

- 面向人的正文是中文，官方术语仍是英文。
- 新事实只有一个归属；常驻指令只增加链接。
- `CLAUDE.md` 仍指向 `AGENTS.md`。
- 没有把 Harness 的 `packages/`、`vendor/` 或 `apps/` 复制进来。
- `git diff --check` 通过，文件以一个换行结束。
