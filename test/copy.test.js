import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";

const script = readFileSync(new URL("../site/assets/copy.js", import.meta.url), "utf8");

/** The few parts of an element that copy.js uses. */
class Element {
  attributes = {};
  children = [];
  listeners = {};
  textContent = "";

  append(child) {
    this.children.push(child);
  }

  replaceWith(other) {
    this.replacement = other;
  }

  setAttribute(name, value) {
    this.attributes[name] = value;
  }

  addEventListener(name, listener) {
    this.listeners[name] = listener;
  }
}

/** Runs copy.js on a page with [commands]; [writeText] is the clipboard's. Timers run when the test says. */
function load(commands, writeText) {
  const blocks = commands.map((command) => Object.assign(new Element(), { textContent: command }));
  const body = new Element();
  const timers = new Map();
  let last = 0;
  vm.runInNewContext(script, {
    navigator: { clipboard: { writeText } },
    document: { body, createElement: () => new Element(), querySelectorAll: () => blocks },
    setTimeout: (run) => {
      last += 1;
      timers.set(last, run);
      return last;
    },
    clearTimeout: (id) => timers.delete(id),
  });
  return { status: body.children[0], buttons: blocks.map((block) => block.replacement.children[1]), timers };
}

test("each button is named by its command, with the visible word first", () => {
  const { buttons } = load(["brew install a\n", "one\ntwo"], async () => {});
  assert.deepEqual(
    buttons.map((button) => button.attributes["aria-label"]),
    ["Copy: brew install a", "Copy: one two"],
  );
});

test("the result is announced, and the button says Copy again", async () => {
  const copied = [];
  const { status, buttons, timers } = load(["one\ntwo\n"], async (text) => copied.push(text));
  assert.equal(status.attributes.role, "status");
  await buttons[0].listeners.click();
  assert.deepEqual(copied, ["one\ntwo"]);
  assert.equal(status.textContent, "Copied");
  assert.equal(buttons[0].textContent, "Copied");
  for (const run of timers.values()) run();
  assert.equal(buttons[0].textContent, "Copy");
});

test("a second click starts the time again", async () => {
  const { buttons, timers } = load(["one"], async () => {});
  await buttons[0].listeners.click();
  await buttons[0].listeners.click();
  assert.equal(timers.size, 1);
});

test("a refused clipboard is announced too", async () => {
  const { status, buttons } = load(["one"], async () => {
    throw new Error("denied");
  });
  await buttons[0].listeners.click();
  assert.equal(status.textContent, "Not copied");
});
