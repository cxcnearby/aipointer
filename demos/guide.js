"use strict";

const screen = document.querySelector("#screen");
const overlay = document.querySelector("#overlay");
const bubble = document.querySelector("#bubble");
const ring = document.querySelector("#ring");
const ringIndex = document.querySelector("#ring-index");
const arrowLine = document.querySelector("#arrow-line");
const keyEnter = document.querySelector("#key-enter");
const replay = document.querySelector("#replay");
const chord = document.querySelector("#chord-win-r");
const runWindow = document.querySelector("#run-window");
const cmdWindow = document.querySelector("#cmd-window");
const runInput = document.querySelector("#run-input");
const cmdInput = document.querySelector("#cmd-input");
const cmdLive = document.querySelector("#cmd-live");
const cmdFrozen = document.querySelector("#cmd-frozen");
const cmdTyped = document.querySelector("#cmd-typed");
const cmdOutput = document.querySelector("#cmd-output");

const kickerEl = document.querySelector("#step-kicker");
const purposeEl = document.querySelector("#step-purpose");
const askEl = document.querySelector("#step-ask");
const indicateEl = document.querySelector("#step-indicate");
const showRow = document.querySelector("#step-show-row");
const showEl = document.querySelector("#step-show");
const warnEl = document.querySelector("#step-warn");

const pressed = new Set();
let flow = null;
let index = 0;
let advancing = false;

function norm(value) {
  return value.trim().toLowerCase();
}

function current() {
  return flow.steps[index] || null;
}

function anchorElement(id) {
  return document.querySelector(`[data-anchor="${id}"]`);
}

function applyScene(scene) {
  chord.hidden = scene !== "desktop";
  runWindow.hidden = scene !== "run";
  cmdWindow.hidden = scene !== "cmd" && scene !== "cmd-result";
  if (scene !== "cmd-result") {
    cmdLive.hidden = false;
    cmdFrozen.hidden = true;
  }
}

function prepare(step) {
  pressed.clear();
  chord.querySelectorAll(".keycap").forEach((key) => key.classList.remove("is-down"));
  cmdInput.style.width = "";
  if (step.handoff && step.handoff.type === "type") {
    const input = document.getElementById(step.handoff.target);
    input.readOnly = false;
    input.value = "";
    input.focus();
  }
  if (step.handoff && step.handoff.type === "confirm") {
    const expect = step.handoff.expect;
    const input = document.getElementById(expect.target);
    input.readOnly = true;
    if (input === cmdInput) input.style.width = `${Math.max(input.value.length, 1)}ch`;
    input.focus();
  }
}

function fillBubble(step, kicker) {
  bubble.hidden = false;
  kickerEl.textContent = kicker;
  purposeEl.textContent = step.purpose;
  askEl.textContent = step.ask || "请你来";
  indicateEl.textContent = step.indicate;
  if (step.show) {
    showRow.hidden = false;
    showEl.textContent = step.show;
  } else {
    showRow.hidden = true;
    showEl.textContent = "";
  }
  warnEl.textContent = "";
  bubble.classList.remove("shake");
  bubble.classList.remove("pop");
  void bubble.offsetWidth;
  bubble.classList.add("pop");
}

function placeEnterKey(anchor, step) {
  const show = Boolean(step.handoff && step.handoff.type === "confirm");
  keyEnter.hidden = !show;
  if (!show) return;
  const root = overlay.getBoundingClientRect();
  const box = anchor.getBoundingClientRect();
  const width = keyEnter.offsetWidth || 92;
  const height = keyEnter.offsetHeight || 52;
  const host = anchor.closest(".window");
  let left = box.right - root.left + 10;
  let top = box.top - root.top + (box.height - height) / 2;
  if (host && host.classList.contains("cmd")) {
    const caret = document.querySelector("#cmd-caret");
    const mark = caret ? caret.getBoundingClientRect() : box;
    left = mark.left - root.left;
    top = box.bottom - root.top + 12;
  } else if (host && host.classList.contains("run")) {
    left = box.left - root.left + (box.width - width) / 2;
    top = host.getBoundingClientRect().bottom - root.top + 12;
  }
  left = Math.max(16, Math.min(left, root.width - width - 16));
  top = Math.max(16, Math.min(top, root.height - height - 64));
  keyEnter.style.left = `${left}px`;
  keyEnter.style.top = `${top}px`;
}

function layout(step) {
  const anchor = anchorElement(step.anchor);
  if (!anchor) {
    purposeEl.textContent = "画面上找不到这一步要指的位置。";
    return;
  }
  placeEnterKey(anchor, step);
  const root = overlay.getBoundingClientRect();
  const box = anchor.getBoundingClientRect();
  const pad = 8;
  ring.style.left = `${box.left - root.left - pad}px`;
  ring.style.top = `${box.top - root.top - pad}px`;
  ring.style.width = `${box.width + pad * 2}px`;
  ring.style.height = `${box.height + pad * 2}px`;
  ringIndex.textContent = flow.steps[index] ? String(index + 1) : "完";

  const bubbleWidth = bubble.offsetWidth;
  const bubbleHeight = bubble.offsetHeight;
  const gap = 22;
  const host = anchor.closest(".window");
  const hostBox = host ? host.getBoundingClientRect() : box;
  let left = hostBox.right - root.left + gap;
  let top = box.top - root.top + box.height / 2 - bubbleHeight / 2;
  let side = "right";
  if (left + bubbleWidth > root.width - 12) {
    left = hostBox.left - root.left - gap - bubbleWidth;
    side = "left";
  }
  if (left < 12) {
    left = Math.min(Math.max(12, box.left - root.left), root.width - bubbleWidth - 12);
    top = hostBox.bottom - root.top + gap;
    side = "bottom";
  }
  const siblings = anchor.parentElement
    ? [...anchor.parentElement.querySelectorAll("button")].filter((el) => el !== anchor)
    : [];
  const crowded = side === "right" && siblings.some((el) => el.getBoundingClientRect().left > box.right - 4);
  if (crowded) top = box.top - root.top - bubbleHeight - 18;
  const replayClearance = 52;
  if (left + bubbleWidth > root.width - 120 && top < replayClearance) top = replayClearance;
  top = Math.max(12, Math.min(top, root.height - bubbleHeight - 64));
  left = Math.max(12, Math.min(left, root.width - bubbleWidth - 12));
  bubble.style.left = `${left}px`;
  bubble.style.top = `${top}px`;

  const fromX = side === "left" ? left + bubbleWidth : side === "right" ? left : left + bubbleWidth / 2;
  const fromY = side === "bottom" ? top : top + bubbleHeight / 2;
  const cx = box.left - root.left + box.width / 2;
  const cy = box.top - root.top + box.height / 2;
  let toX = cx;
  let toY = cy;
  if (crowded) {
    toX = cx;
    toY = box.top - root.top - 6;
  } else {
    const dx = cx - fromX;
    const dy = cy - fromY;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist;
    const uy = dy / dist;
    const edgePad = 12;
    const halfW = box.width / 2 + edgePad;
    const halfH = box.height / 2 + edgePad;
    const alongX = Math.abs(ux) > 0.001 ? halfW / Math.abs(ux) : Infinity;
    const alongY = Math.abs(uy) > 0.001 ? halfH / Math.abs(uy) : Infinity;
    const back = Math.max(0, Math.min(alongX, alongY, dist - 8));
    toX = cx - ux * back;
    toY = cy - uy * back;
  }
  arrowLine.setAttribute("x1", fromX);
  arrowLine.setAttribute("y1", fromY);
  arrowLine.setAttribute("x2", toX);
  arrowLine.setAttribute("y2", toY);
  replay.style.left = "auto";
  replay.style.right = "14px";
}

function render() {
  const step = current();
  if (!step) {
    showResult();
    return;
  }
  screen.dataset.scene = step.scene;
  screen.dataset.step = step.id;
  applyScene(step.scene);
  prepare(step);
  fillBubble(step, `第 ${index + 1} 步 / 共 ${flow.steps.length} 步`);
  layout(step);
}

function showResult() {
  const result = flow.result;
  screen.dataset.scene = result.scene;
  screen.dataset.step = "result";
  applyScene(result.scene);
  cmdLive.hidden = true;
  cmdFrozen.hidden = false;
  cmdTyped.textContent = flow.command;
  cmdOutput.textContent = flow.output.join("\n");
  keyEnter.hidden = true;
  fillBubble(result, "完成");
  layout(result);
}

function showWarn(text) {
  warnEl.textContent = text;
  bubble.classList.remove("shake");
  void bubble.offsetWidth;
  bubble.classList.add("shake");
  layout(current() || flow.result);
}

function advance() {
  if (advancing) return;
  advancing = true;
  index += 1;
  render();
  advancing = false;
}

function matchesExpect(step) {
  const expect = step.handoff.expect;
  if (!expect) return true;
  const input = document.getElementById(expect.target);
  return norm(input.value) === expect.value.toLowerCase();
}

function confirm() {
  const step = current();
  if (!step || step.handoff.type !== "confirm") return;
  if (!matchesExpect(step)) {
    showWarn(`先输入 ${step.handoff.expect.value}。`);
    return;
  }
  advance();
}

function pressChord(id) {
  const step = current();
  if (!step || step.handoff.type !== "chord") return;
  pressed.add(id);
  document.getElementById(id).classList.add("is-down");
  if (step.handoff.keys.every((key) => pressed.has(key))) advance();
}

function onType() {
  const step = current();
  if (!step || step.handoff.type !== "type") return;
  const input = document.getElementById(step.handoff.target);
  const typed = norm(input.value);
  const expected = step.handoff.value.toLowerCase();
  if (typed === expected) {
    advance();
    return;
  }
  if (typed !== "" && !expected.startsWith(typed)) {
    showWarn(`请输入 ${step.show}`);
  } else {
    warnEl.textContent = "";
  }
}

function onKey(event) {
  const step = current();
  if (!step) return;
  if (step.handoff.type === "chord" && event.key.toLowerCase() === "r" && event.metaKey && !event.repeat) {
    event.preventDefault();
    step.handoff.keys.forEach((id) => {
      pressed.add(id);
      document.getElementById(id).classList.add("is-down");
    });
    advance();
    return;
  }
  if (event.key !== "Enter") return;
  event.preventDefault();
  if (event.repeat) return;
  if (step.handoff.type === "confirm") {
    confirm();
    return;
  }
  if (step.handoff.type === "type") {
    const typed = norm(document.getElementById(step.handoff.target).value);
    if (typed === step.handoff.value.toLowerCase()) {
      advance();
      return;
    }
    showWarn(`先把 ${step.show} 输入完整，再按 Enter。`);
  }
}

function onClick(event) {
  if (event.target.closest("#replay")) return;
  const act = event.target.closest("[data-act]");
  if (!act) return;
  const step = current();
  if (!step) {
    showWarn("这一例已经做完。要再看一遍，点「重新演示」。");
    return;
  }
  if (act.dataset.act === "chord") {
    if (step.handoff.type !== "chord") {
      showWarn("请按气泡里写的操作。");
      return;
    }
    pressChord(act.id);
    return;
  }
  if (act.dataset.act === "confirm") {
    if (step.handoff.type !== "confirm" || !step.handoff.click.includes(act.id)) {
      showWarn(step.show ? `先输入 ${step.show}。` : "请按气泡里写的操作。");
      return;
    }
    confirm();
    return;
  }
  showWarn("不是这里。请看气泡指向的键或按钮。");
}

function reset() {
  index = 0;
  advancing = false;
  runInput.value = "";
  cmdInput.value = "";
  runInput.readOnly = false;
  cmdInput.readOnly = false;
  cmdOutput.textContent = "";
  cmdTyped.textContent = "";
  render();
}

async function main() {
  const response = await fetch("flows/open-cmd.json");
  if (!response.ok) throw new Error(`无法读取流程（${response.status}）`);
  flow = await response.json();
  document.title = `讲解：${flow.title}`;
  runInput.addEventListener("input", onType);
  cmdInput.addEventListener("input", onType);
  document.addEventListener("keydown", onKey, true);
  screen.addEventListener("click", onClick);
  replay.addEventListener("click", (event) => {
    event.stopPropagation();
    reset();
  });
  window.addEventListener("resize", () => {
    const step = current() || flow.result;
    layout(step);
  });
  render();
}

main().catch((error) => {
  console.error(error);
  bubble.hidden = false;
  purposeEl.textContent = "没有载入这一步的流程。请在仓库根目录运行 python3 -m http.server 4173，再用浏览器打开 /demos/ 。";
});
