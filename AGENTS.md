# AGENTS.md

aipointer 是屏幕向导。标注说明目的，并指出要用哪个控件。点击、Enter 和命令由使用者自己完成。分工见 [docs/interaction.md](docs/interaction.md)。写这类说明时按 skill `on-screen-guide` 的步骤。

改控制文件的位置前读 [docs/architecture.md](docs/architecture.md)。写文档遵循 [docs/AGENTS.md](docs/AGENTS.md)。

根上的常驻规则每条一至三行，并链接到归属文档。子目录的 `AGENTS.md` 只写该目录自己的规则。更具体的规则优先。

决定写在 `.agents/notes/`，步骤写在 `.agents/skills/`。格式见 [.agents/notes/README.md](.agents/notes/README.md)。

`CLAUDE.md` 指向本文件。两处读到的是同一份常驻规则。

面向人的正文用中文。一条事实只放在它的归属文档里。
