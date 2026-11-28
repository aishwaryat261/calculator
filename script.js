
let currentInput = "0";
let previousInput = "";
let operator = null;
let shouldReset = false;

const result = document.getElementById("result");
const previous = document.getElementById("previous");

// Update display
function updateDisplay() {
    result.value = currentInput;
    previous.textContent = previousInput;
}

// Enter numbers
function appendNumber(number) {

    if (shouldReset || currentInput === "Error") {
        currentInput = number;
        shouldReset = false;
    } else {
        currentInput = currentInput === "0"
            ? number
            : currentInput + number;
    }

    updateDisplay();
}

// Decimal
function appendDecimal() {

    if (shouldReset || currentInput === "Error") {
        currentInput = "0.";
        shouldReset = false;
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

// Select operator
function chooseOperator(selectedOperator) {

    if (currentInput === "Error") return;

    if (operator && !shouldReset) {
        calculate();
    }

    previousInput = currentInput;
    operator = selectedOperator;
    shouldReset = true;

    updateDisplay();
}

// Calculate result
function calculate() {

    if (!operator || shouldReset) return;

    let first = parseFloat(previousInput);
    let second = parseFloat(currentInput);
    let answer;

    switch (operator) {

        case "+":
            answer = first + second;
            break;

        case "-":
            answer = first - second;
            break;

        case "*":
            answer = first * second;
            break;

        case "/":
            answer = second === 0
                ? NaN
                : first / second;
            break;
    }

    currentInput = Number.isFinite(answer)
        ? String(Number(answer.toPrecision(12)))
        : "Error";

    previousInput = "";
    operator = null;
    shouldReset = true;

    updateDisplay();
}

// Clear all
function clearDisplay() {

    currentInput = "0";
    previousInput = "";
    operator = null;
    shouldReset = false;

    updateDisplay();
}

// Delete last digit
function deleteLast() {

    if (shouldReset || currentInput === "Error") {
        currentInput = "0";
        shouldReset = false;
    } else {
        currentInput = currentInput.length > 1
            ? currentInput.slice(0, -1)
            : "0";
    }

    updateDisplay();
}

// Percentage
function percentage() {

    if (currentInput !== "Error") {
        currentInput = String(
            parseFloat(currentInput) / 100
        );
        shouldReset = true;
        updateDisplay();
    }
}

updateDisplay();
  