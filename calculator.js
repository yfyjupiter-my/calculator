(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.Calculator = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var OPERATORS = ["+", "−", "×", "÷"];

  function isOperator(token) {
    return OPERATORS.indexOf(token) !== -1;
  }

  function formatNumber(value) {
    var str;
    if (typeof value === "number") {
      if (!isFinite(value)) return "Error";
      str = parseFloat(value.toPrecision(12)).toString();
    } else {
      str = value;
    }
    var parts = str.split(".");
    var intPart = parts[0];
    var decPart = parts[1];
    var negative = intPart.charAt(0) === "-";
    if (negative) intPart = intPart.slice(1);
    intPart = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    if (intPart === "") intPart = "0";
    var result = (negative ? "-" : "") + intPart;
    if (decPart !== undefined) result += "." + decPart;
    return result;
  }

  function evaluate(tokens) {
    // Pass 1: collapse × and ÷ left-to-right.
    var pass1 = [tokens[0]];
    for (var i = 1; i < tokens.length; i += 2) {
      var op = tokens[i];
      var num = tokens[i + 1];
      if (op === "×" || op === "÷") {
        var prev = pass1.pop();
        if (op === "÷" && num === 0) {
          throw new Error("DIV_BY_ZERO");
        }
        pass1.push(op === "×" ? prev * num : prev / num);
      } else {
        pass1.push(op, num);
      }
    }
    // Pass 2: collapse + and − left-to-right.
    var result = pass1[0];
    for (var j = 1; j < pass1.length; j += 2) {
      var op2 = pass1[j];
      var num2 = pass1[j + 1];
      result = op2 === "+" ? result + num2 : result - num2;
    }
    // Overflow / any non-finite result (e.g. Infinity, NaN) routes through the
    // same error path as divide-by-zero instead of leaking a raw JS value.
    if (!isFinite(result)) {
      throw new Error("NON_FINITE");
    }
    return result;
  }

  function createState() {
    return {
      tokens: [],       // alternating number/operator, e.g. [5, "+", 3, "×", 2]
      currentInput: "", // raw string being typed for the in-progress number
      error: false,
      justEvaluated: false
    };
  }

  function reset(state) {
    state.tokens = [];
    state.currentInput = "";
    state.error = false;
    state.justEvaluated = false;
  }

  function pressDigit(state, d) {
    if (state.error) reset(state);
    if (state.justEvaluated) {
      state.tokens = [];
      state.justEvaluated = false;
      state.currentInput = "";
    }
    if (state.currentInput === "0") {
      state.currentInput = d;
    } else {
      state.currentInput += d;
    }
  }

  function pressDecimal(state) {
    if (state.error) reset(state);
    if (state.justEvaluated) {
      state.tokens = [];
      state.justEvaluated = false;
      state.currentInput = "";
    }
    if (state.currentInput === "") {
      state.currentInput = "0.";
    } else if (state.currentInput.indexOf(".") === -1) {
      state.currentInput += ".";
    }
  }

  function pressOperator(state, op) {
    if (state.error) return;
    if (state.justEvaluated) {
      state.tokens = [parseFloat(state.currentInput)];
      state.justEvaluated = false;
      state.currentInput = "";
      state.tokens.push(op);
      return;
    }
    if (state.currentInput === "") {
      if (state.tokens.length > 0 && isOperator(state.tokens[state.tokens.length - 1])) {
        state.tokens[state.tokens.length - 1] = op;
      }
      return;
    }
    state.tokens.push(parseFloat(state.currentInput));
    state.tokens.push(op);
    state.currentInput = "";
  }

  function pressEquals(state) {
    if (state.error) return;
    var tokens = state.tokens.slice();
    if (state.currentInput === "") {
      if (tokens.length === 0) return;
      if (isOperator(tokens[tokens.length - 1])) tokens.pop();
      if (tokens.length === 0) return;
    } else {
      tokens.push(parseFloat(state.currentInput));
    }

    try {
      var result = evaluate(tokens);
      state.tokens = [];
      state.currentInput = String(result);
      state.justEvaluated = true;
      state.error = false;
    } catch (e) {
      state.error = true;
      state.tokens = [];
      state.currentInput = "";
    }
  }

  function pressBackspace(state) {
    if (state.error) {
      reset(state);
      return;
    }
    if (state.currentInput !== "") {
      state.currentInput = state.currentInput.slice(0, -1);
    } else if (state.tokens.length > 0) {
      var popped = state.tokens.pop();
      if (isOperator(popped) && state.tokens.length > 0) {
        state.currentInput = String(state.tokens.pop());
      }
    }
  }

  function pressClear(state) {
    reset(state);
  }

  return {
    OPERATORS: OPERATORS,
    isOperator: isOperator,
    formatNumber: formatNumber,
    evaluate: evaluate,
    createState: createState,
    reset: reset,
    pressDigit: pressDigit,
    pressDecimal: pressDecimal,
    pressOperator: pressOperator,
    pressEquals: pressEquals,
    pressBackspace: pressBackspace,
    pressClear: pressClear
  };
});
