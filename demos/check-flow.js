"use strict";

const fs = require("fs");
const path = require("path");

const root = __dirname;
const flow = JSON.parse(fs.readFileSync(path.join(root, "flows/open-cmd.json"), "utf8"));
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const guide = fs.readFileSync(path.join(root, "guide.js"), "utf8");

function fail(message) {
  console.error(message);
  process.exit(1);
}

function assert(condition, message) {
  if (!condition) fail(message);
}

function hasAnchor(id) {
  return html.includes(`data-anchor="${id}"`) || html.includes(`id="${id}"`);
}

assert(flow.id === "open-cmd", "流程 id 应为 open-cmd");
assert(Array.isArray(flow.steps) && flow.steps.length === 5, "这一例固定为 5 步");
assert(flow.command && flow.command.toLowerCase() !== "cmd", "CMD 打开之后要另有一条命令");
assert(Array.isArray(flow.output) && flow.output.length > 0, "命令需要可重看的输出");

const types = flow.steps.map((step) => step.handoff && step.handoff.type);
assert(JSON.stringify(types) === JSON.stringify(["chord", "type", "confirm", "type", "confirm"]), "步骤顺序应为：打开运行、输入、确认、再输入、再确认");

for (const step of flow.steps) {
  assert(step.purpose && step.purpose.length > 8, `${step.id} 缺少目的气泡`);
  assert(step.indicate && step.anchor && step.scene, `${step.id} 缺少要指的控件`);
  assert(step.ask === "请你来", `${step.id} 应交给人操作`);
  assert(hasAnchor(step.anchor), `${step.id} 的锚点 ${step.anchor} 不在画面上`);
  if (step.handoff.type === "type") {
    assert(html.includes(`id="${step.handoff.target}"`), `${step.id} 的输入框不在画面上`);
  }
  if (step.handoff.type === "confirm") {
    assert(step.handoff.key === "Enter", `${step.id} 要等人按 Enter`);
    for (const id of step.handoff.click) assert(hasAnchor(id), `${step.id} 的控件 ${id} 不在画面上`);
  }
}

assert(flow.steps[0].scene === "desktop", "第一步应落在桌面画面上");
assert(flow.steps[1].handoff.value === "cmd" && flow.steps[1].show === "CMD", "第二步应指出输入 CMD");
assert(flow.steps[1].scene === "run" && flow.steps[2].scene === "run", "按 Enter 之前应停在运行框");
assert(flow.steps[3].scene === "cmd", "Enter 之后才进入命令提示符");
assert(flow.steps[3].show === flow.command, "命令窗口打开后应展示要输入的命令");
assert(flow.steps[3].purpose.includes(flow.command), "命令旁边的气泡要说明为什么用这条命令");
assert(flow.steps[2].indicate.includes("Enter") && flow.steps[4].indicate.includes("Enter"), "确认步要标出 Enter");
assert(flow.result && flow.result.purpose && flow.result.anchor === "cmd-output", "做完后把结果指给用户看");
assert(flow.result.scene === "cmd-result", "结果仍留在命令窗口画面上");
assert(hasAnchor(flow.result.anchor), "结果锚点不在画面上");

const assignments = guide.match(/\.value\s*=\s*[^;\n]+/g) || [];
assert(assignments.length > 0, "播放器应能清空输入框");
assert(assignments.every((item) => item.includes('""')), `输入框只能被清空，不能替用户填字：${assignments.join(" | ")}`);

console.log("open-cmd 流程检查通过");
