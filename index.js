console.log("Script loaded...");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let phaseOne = true;

const display = document.querySelector("#display");
const numBtns = document.querySelectorAll(".number");
const opBtns = document.querySelectorAll(".operator");
const equalsBtn = document.querySelector("#btn-equals");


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
  return a / b;
}

function operate(op, num1, num2) {
  switch (op) {
    case "+":
      return add(num1, num2);
      break;
    case "-":
      return subtract(num1, num2);
      break;
    case "x":
      return multiply(num1, num2);
      break;
    case "/":
      return divide(num1, num2);
      break;
  
    default:
      break;
  }
}

function clear() {
  firstNumber = "";
  secondNumber = "";
  phaseOne = true;
  display.textContent = firstNumber;
}

numBtns.forEach(btn => {
  btn.addEventListener("click", e => {
    if (phaseOne) {
      firstNumber += e.target.textContent;
      display.textContent = firstNumber;
    } else {
      secondNumber += e.target.textContent;
      display.textContent = secondNumber;
    }
  });
});

opBtns.forEach(btn => {
  btn.addEventListener("click", e => {
    if (phaseOne) {
      operator = e.target.textContent;
      phaseOne = false;
    } //else {
     // firstNumber = operate(operator, firstNumber, secondNumber);
    //}
  });
});

equalsBtn.addEventListener("click", e => {
  if (!phaseOne) {
    let value = operate(operator, Number(firstNumber), Number(secondNumber));
    display.textContent = value;
  }
})

