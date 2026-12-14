const display = document.querySelector("#display");
const numBtns = document.querySelectorAll(".number");
const opBtns = document.querySelectorAll(".operator");
const equalsBtn = document.querySelector("#btn-equals");
const clearBtn = document.querySelector("#btn-clear");

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return b === 0 ? null : a / b; // null == "cannot compute"
}

function operate(op, a, b) {
  switch (op) {
    case "+":
      return add(a, b);
    case "-":
      return subtract(a, b);
    case "x":
      return multiply(a, b);
    case "/":
      return divide(a, b);
    default:
      return null;
  }
}

const ERROR = "Error";

let accumulator = null;
let pendingOperator = null;
let currentInput = "0";
let replaceInput = true;
let lastResult = null;

function currentValue() {
  return lastResult !== null ? lastResult : Number(currentInput);
}

function format(n) {
  if (n === null || !Number.isFinite(n)) return ERROR;
  return String(Number(n.toPrecision(12)));
}

function render() {
  display.textContent = currentInput;
}

function reset() {
  accumulator = null;
  pendingOperator = null;
  currentInput = "0";
  replaceInput = true;
  lastResult = null;
  render();
}

function fail() {
  accumulator = null;
  pendingOperator = null;
  currentInput = ERROR;
  replaceInput = true;
  lastResult = null;
  render();
}

function inputDigit(digit) {
  if (currentInput === ERROR) reset();

  lastResult = null;

  if (replaceInput) {
    currentInput = digit;
    replaceInput = false;
  } else if (currentInput === "0") {
    currentInput = digit;
  } else {
    currentInput += digit;
  }

  render();
}

function handleOperator(op) {
  if (currentInput === ERROR) return;

  if (pendingOperator !== null && !replaceInput) {
    const result = operate(pendingOperator, accumulator, currentValue());
    if (result === null) return fail();

    accumulator = result;
    currentInput = format(result);
    lastResult = result;
  } else {
    accumulator = currentValue();
  }

  pendingOperator = op;
  replaceInput = true;
  render();
}

function handleEquals() {
  if (currentInput === ERROR || pendingOperator === null) return;

  if (replaceInput) {
    pendingOperator = null;
    return;
  }

  const result = operate(pendingOperator, accumulator, currentValue());

  pendingOperator = null;
  accumulator = null;

  if (result === null) return fail();

  currentInput = format(result);
  lastResult = result;
  replaceInput = true;
  render();
}

numBtns.forEach(btn => {
  btn.addEventListener("click", () => inputDigit(btn.textContent.trim()));
});

opBtns.forEach(btn => {
  btn.addEventListener("click", () => handleOperator(btn.textContent.trim()));
});

equalsBtn.addEventListener("click", handleEquals);
clearBtn.addEventListener("click", reset);

render();
