(function () {
  "use strict";

  var state = Calculator.createState();

  var historyEl = document.getElementById("display-history");
  var currentEl = document.getElementById("display-current");
  var opButtons = {};
  Array.prototype.forEach.call(document.querySelectorAll(".btn.op"), function (btn) {
    opButtons[btn.getAttribute("data-op")] = btn;
  });

  function render() {
    currentEl.classList.toggle("error", state.error);
    if (state.error) {
      currentEl.textContent = "Error";
      historyEl.textContent = "";
    } else {
      var displayValue = state.currentInput !== "" ? state.currentInput : "0";
      currentEl.textContent = Calculator.formatNumber(displayValue);
      historyEl.textContent = state.tokens.map(function (t) {
        return typeof t === "number" ? Calculator.formatNumber(t) : t;
      }).join(" ");
    }

    var activeOp = null;
    if (!state.error && state.currentInput === "" && state.tokens.length > 0) {
      var last = state.tokens[state.tokens.length - 1];
      if (Calculator.isOperator(last)) activeOp = last;
    }
    Object.keys(opButtons).forEach(function (op) {
      opButtons[op].classList.toggle("is-active", op === activeOp);
    });
  }

  document.querySelectorAll(".btn[data-digit]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      Calculator.pressDigit(state, btn.getAttribute("data-digit"));
      render();
    });
  });
  document.querySelectorAll(".btn[data-op]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      Calculator.pressOperator(state, btn.getAttribute("data-op"));
      render();
    });
  });
  document.querySelectorAll(".btn[data-action]").forEach(function (btn) {
    var action = btn.getAttribute("data-action");
    btn.addEventListener("click", function () {
      if (action === "clear") Calculator.pressClear(state);
      else if (action === "backspace") Calculator.pressBackspace(state);
      else if (action === "decimal") Calculator.pressDecimal(state);
      else if (action === "equals") Calculator.pressEquals(state);
      render();
    });
  });

  var KEY_OP_MAP = { "+": "+", "-": "−", "*": "×", "/": "÷" };

  window.addEventListener("keydown", function (e) {
    if (e.key >= "0" && e.key <= "9") {
      Calculator.pressDigit(state, e.key);
    } else if (e.key === ".") {
      Calculator.pressDecimal(state);
    } else if (KEY_OP_MAP[e.key]) {
      Calculator.pressOperator(state, KEY_OP_MAP[e.key]);
    } else if (e.key === "Enter" || e.key === "=") {
      e.preventDefault();
      Calculator.pressEquals(state);
    } else if (e.key === "Backspace") {
      e.preventDefault();
      Calculator.pressBackspace(state);
    } else if (e.key === "Escape") {
      Calculator.pressClear(state);
    } else {
      return;
    }
    render();
  });

  render();
})();
