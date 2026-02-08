var display = document.getElementById("current-display");
var previous = document.getElementById("previous-op");

var firstNumber = "";
var secondNumber = "";
var currentOperator = "";

function appendNumber(num) {
    if (currentOperator === "") {
        firstNumber += num;
        display.innerHTML = firstNumber;
    } else {
        secondNumber += num;
        display.innerHTML = secondNumber;
    }
}

function setOperator(op) {
    if (firstNumber === "") return;

    currentOperator = op;
    previous.innerHTML = firstNumber + " " + op;
    display.innerHTML = "";
}

function answer() {
    if (firstNumber === "" || secondNumber === "") return;

    var a = Number(firstNumber);
    var b = Number(secondNumber);
    var result;

    if (currentOperator === "+") result = a + b;
    else if (currentOperator === "-") result = a - b;
    else if (currentOperator === "*") result = a * b;
    else if (currentOperator === "÷") result = b === 0 ? "Error" : a / b;
    else if (currentOperator === "%") result = a % b;

    display.innerHTML = result;
    previous.innerHTML = "";

    firstNumber = result.toString();
    secondNumber = "";
    currentOperator = "";
}

function clearDisplay() {
    display.innerHTML = "";
    previous.innerHTML = "";
    firstNumber = "";
    secondNumber = "";
    currentOperator = "";
}
