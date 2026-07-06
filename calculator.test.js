"use strict";

// Task 4.1 — DOM-free unit tests for the evaluation engine (calculator.js).
// Run: node --test
var test = require("node:test");
var assert = require("node:assert");
var C = require("./calculator.js");

test("four operations", function () {
  assert.strictEqual(C.evaluate([7, "+", 5]), 12);
  assert.strictEqual(C.evaluate([9, "−", 4]), 5);
  assert.strictEqual(C.evaluate([6, "×", 7]), 42);
  assert.strictEqual(C.evaluate([8, "÷", 2]), 4);
});

test("chained operations, left-to-right within same precedence", function () {
  assert.strictEqual(C.evaluate([1, "+", 2, "+", 3, "+", 4]), 10);
  assert.strictEqual(C.evaluate([20, "−", 5, "−", 5]), 10);
  assert.strictEqual(C.evaluate([2, "×", 3, "×", 4]), 24);
  assert.strictEqual(C.evaluate([100, "÷", 5, "÷", 2]), 10);
});

test("precedence: × / ÷ bind tighter than + / −", function () {
  // The canonical PRD case.
  assert.strictEqual(C.evaluate([5, "+", 3, "×", 2]), 11); // not 16
  assert.strictEqual(C.evaluate([10, "−", 8, "÷", 4]), 8); // not 0.5
  assert.strictEqual(C.evaluate([2, "+", 3, "×", 4, "−", 1]), 13);
});

test("divide-by-zero throws (routes to Error state)", function () {
  assert.throws(function () { C.evaluate([5, "÷", 0]); }, /DIV_BY_ZERO/);
  assert.throws(function () { C.evaluate([1, "+", 4, "÷", 0]); }, /DIV_BY_ZERO/);
});

test("non-finite / overflow throws instead of leaking Infinity or NaN", function () {
  assert.throws(function () { C.evaluate([1e308, "×", 1e308]); }, /NON_FINITE/);
  assert.throws(function () { C.evaluate([1e308, "×", 10, "−", 1e308, "×", 10]); }, /NON_FINITE/);
});

test("decimal inputs", function () {
  assert.strictEqual(C.evaluate([0.1, "+", 0.2, "×", 0]), 0.1);
  assert.strictEqual(C.evaluate([1.5, "×", 2]), 3);
  assert.strictEqual(C.evaluate([2.5, "−", 0.5]), 2);
});

test("single number with no operator returns itself", function () {
  assert.strictEqual(C.evaluate([42]), 42);
});
