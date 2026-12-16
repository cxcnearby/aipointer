# aipointer 的 Agent 控制地图

读本文后再改控制文件的位置或加载关系。交互方法的语义在 [interaction.md](interaction.md)。官方架构与指令加载说明见 [sources.md](sources.md)。

## 目录

```text
AGENTS.md                         常驻指令。dsh-agent-instructions 在首个请求装入
CLAUDE.md                         指向 AGENTS.md 的符号链接
docs/AGENTS.md                    文档标准
docs/architecture.md              本页
docs/interaction.md               Agent 交互模型
docs/development.md               增改控制文件的步骤
docs/sources.md                   官方来源
.agents/notes/                    Agent Note
.agents/skills/<name>/SKILL.md    项目 skill，发现优先级低于 .dsh/skills
```

`.git` 标记项目根。会话工作目录位于仓库内时，加载器从根目录走到该工作目录，收集每一层的指令文件。

## 指令如何进入会话

`dsh-base` 默认启用 `dsh-agent-instructions`。每条指令链的默认预算是 65536 字节。用户全局链与项目链分开计预算。

首个请求包含一条持久的 user 消息，顺序是：

1. 用户全局链：`$DSH_HOME/AGENTS.md`（缺省 `~/.dsh/AGENTS.md`），然后 `$DSH_AGENTS_HOME/AGENTS.md`（缺省 `~/.agents/AGENTS.md`）。
2. 项目链：从项目根到会话工作目录，每一层先读 `AGENTS.md`、`CLAUDE.md`，再读 `AGENTS.local.md`、`CLAUDE.local.md`。

同一候选组里，去掉首尾空白后内容相同的文件只渲染一次。因此 `CLAUDE.md` 保持为 `AGENTS.md` 的符号链接，模型只看到一份根指令。

成功的 `read`、`write` 或 `edit` 到达更深目录后，下一次请求加入该目录新适用的指令文件。文件变化会替换内容；文件消失或变成同目录重复内容时，出现移除通知。`bash` 里的目录切换不触发这次发现。

模型看到的框架由插件拥有。更具体的指令优先。这些指令不覆盖 system、developer 或用户的直接指令。

## 各文件的职责

根 `AGENTS.md` 是每个会话都装入的常驻规则。`docs/AGENTS.md` 与 `.agents/notes/AGENTS.md` 只在工作触及这些目录时追加。skill 不自动进入基线；模型或人通过 `skill` 工具按 `name` 与 `description` 加载 `.agents/skills/` 下的包。

本机覆盖文件被 [.gitignore](../.gitignore) 排除。Harness 的忽略列表包含 `CLAUDE.local.md`；本仓库同时排除默认的另一份本机候选 `AGENTS.local.md`。

## 与上游布局的对应

上游根 `AGENTS.md` 描述的是 Harness 自己的 `packages/`、`vendor/`、`apps/`、`docs/`、`.agents/`。aipointer 采用其中属于「项目如何指示 Agent」的部分：`AGENTS.md`、`CLAUDE.md`、`docs/`、`.agents/notes/`、`.agents/skills/`。项目名、常驻规则、skill 正文和 Agent Note 由本仓库填写。

上游的子系统参考、生成目录、包 README 与 CI 门禁留在 Harness 仓库。本仓库用链接指向它们，不复制第二份契约。
