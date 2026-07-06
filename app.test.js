"use strict";

// Task 4.2 — interaction tests: prove keyboard input and click input hit the
// SAME handler path in app.js (single source of truth). Zero-dependency: we
// stub just enough DOM for app.js to attach its real listeners, then fire
// synthetic click and keydown events and compare the rendered display.
// Run: node --test
var test = require("node:test");
var assert = require("node:assert");
var path = require("node:path");

var CALC_PATH = require.resolve("./calculator.js");
var APP_PATH = require.resolve("./app.js");

// ---- minimal DOM element ----
function makeEl(attrs) {
  var listeners = {};
  return {
    attrs: attrs || {},
    textContent: "",
    classList: { toggle: function () {} },
    getAttribute: function (name) { return this.attrs[name] != null ? this.attrs[name] : null; },
    addEventListener: function (type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
    click: function () { (listeners.click || []).forEach(function (fn) { fn(); }); }
  };
}

// Build a button set identical to index.html's markup.
function buildButtons() {
  var btns = [];
  ["7", "8", "9", "4", "5", "6", "1", "2", "3", "0"].forEach(function (d) {
    btns.push(makeEl({ "class": "btn", "data-digit": d }));
  });
  ["÷", "×", "−", "+"].forEach(function (op) {
    btns.push(makeEl({ "class": "btn op", "data-op": op }));
  });
  ["clear", "backspace", "decimal", "equals"].forEach(function (a) {
    btns.push(makeEl({ "class": "btn func", "data-action": a }));
  });
  return btns;
}

// Very small selector matcher covering exactly what app.js queries.
function matches(el, selector) {
  if (selector === ".btn.op") return el.attrs["data-op"] != null;
  if (selector === ".btn[data-digit]") return el.attrs["data-digit"] != null;
  if (selector === ".btn[data-op]") return el.attrs["data-op"] != null;
  if (selector === ".btn[data-action]") return el.attrs["data-action"] != null;
  return false;
}

// Load a fresh app.js instance wired to a fresh DOM. Returns handles the
// driver needs: the current-display element and the keydown dispatcher.
function loadApp() {
  var buttons = buildButtons();
  var current = makeEl({ id: "display-current" });
  var history = makeEl({ id: "display-history" });
  var byId = { "display-current": current, "display-history": history };

  var keyListeners = [];
  global.document = {
    getElementById: function (id) { return byId[id]; },
    querySelectorAll: function (sel) { return buttons.filter(function (b) { return matches(b, sel); }); }
  };
  global.window = {
    addEventListener: function (type, fn) { if (type === "keydown") keyListeners.push(fn); }
  };
  global.Calculator = require(CALC_PATH);

  delete require.cache[APP_PATH];
  require(APP_PATH); // IIFE: attaches listeners + initial render

  function findByAttr(name, value) {
    return buttons.filter(function (b) { return b.attrs[name] === value; })[0];
  }
  return {
    current: current,
    clickDigit: function (d) { findByAttr("data-digit", d).click(); },
    clickOp: function (op) { findByAttr("data-op", op).click(); },
    clickAction: function (a) { findByAttr("data-action", a).click(); },
    key: function (k) {
      var ev = { key: k, preventDefault: function () {} };
      keyListeners.forEach(function (fn) { fn(ev); });
    }
  };
}

test("click sequence and key sequence produce the same display", function () {
  // 5 + 3 × 2 = 11 (precedence) via clicks
  var a = loadApp();
  a.clickDigit("5"); a.clickOp("+"); a.clickDigit("3"); a.clickOp("×"); a.clickDigit("2"); a.clickAction("equals");
  var clickResult = a.current.textContent;

  // Same expression via keyboard (note: '*' maps to ×, Enter maps to equals)
  var b = loadApp();
  b.key("5"); b.key("+"); b.key("3"); b.key("*"); b.key("2"); b.key("Enter");
  var keyResult = b.current.textContent;

  assert.strictEqual(clickResult, "11");
  assert.strictEqual(keyResult, "11");
  assert.strictEqual(clickResult, keyResult);
});

test("divide-by-zero shows Error through both input paths", function () {
  var a = loadApp();
  a.clickDigit("5"); a.clickOp("÷"); a.clickDigit("0"); a.clickAction("equals");
  assert.strictEqual(a.current.textContent, "Error");

  var b = loadApp();
  b.key("5"); b.key("/"); b.key("0"); b.key("Enter");
  assert.strictEqual(b.current.textContent, "Error");
});

test("mixed click+key on one instance stays consistent (shared state)", function () {
  var a = loadApp();
  a.clickDigit("9"); a.key("*"); a.clickDigit("9"); a.key("Enter");
  assert.strictEqual(a.current.textContent, "81");
});
