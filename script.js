const currentDisplay = document.getElementById("currentOperand");
const previousDisplay = document.getElementById("previousOperand");

const numberButtons = document.querySelectorAll("[data-number]");
const operationButtons = document.querySelectorAll("[data-operation]");
const actionButtons = document.querySelectorAll("[data-action]");

let currentValue = "0";
let previousValue = null;
let operation = null;
let resetScreen = false;

function updateDisplay() {
    currentDisplay.textContent = currentValue;

    previousDisplay.textContent =
        operation !== null
            ? `${previousValue} ${operation}`
            : "";
}

function appendNumber(number) {

    if (currentValue === "Error") {
        currentValue = "0";
    }

    if (resetScreen) {
        currentValue = number;
        resetScreen = false;
    } else if (currentValue === "0") {
        currentValue = number;
    } else if (currentValue.replace("-", "").length < 15) {
        currentValue += number;
    }

    updateDisplay();
}

function appendDecimal() {

    if (currentValue === "Error") {
        currentValue = "0";
    }

    if (resetScreen) {
        currentValue = "0";
        resetScreen = false;
    }

    if (!currentValue.includes(".")) {
        currentValue += ".";
    }

    updateDisplay();
}

function chooseOperation(selectedOperation) {

    if (currentValue === "Error") return;

    if (operation !== null && !resetScreen) {
        calculate();
    }

    previousValue = currentValue;
    operation = selectedOperation;
    resetScreen = true;

    updateDisplay();
}

function calculate() {

    if (operation === null || previousValue === null || resetScreen) {
        return;
    }

    const first = Number(previousValue);
    const second = Number(currentValue);

    let result;

    switch (operation) {

        case "+":
            result = first + second;
            break;

        case "-":
            result = first - second;
            break;

        case "×":
            result = first * second;
            break;

        case "÷":
            result = second === 0 ? null : first / second;
            break;
    }

    if (result === null || !Number.isFinite(result)) {
        currentValue = "Error";
    } else {
        currentValue = String(Number(result.toPrecision(12)));
    }

    previousValue = null;
    operation = null;
    resetScreen = true;

    updateDisplay();
}

function clearCalculator() {

    currentValue = "0";
    previousValue = null;
    operation = null;
    resetScreen = false;

    updateDisplay();
}

function deleteNumber() {

    if (currentValue === "Error" || resetScreen) {
        currentValue = "0";
        resetScreen = false;
    } else {
        currentValue = currentValue.slice(0, -1);

        if (currentValue === "" || currentValue === "-") {
            currentValue = "0";
        }
    }

    updateDisplay();
}

function percentage() {

    if (currentValue === "Error") return;

    currentValue = String(Number(currentValue) / 100);
    resetScreen = true;

    updateDisplay();
}

function toggleSign() {

    if (currentValue === "Error" || currentValue === "0") return;

    currentValue = currentValue.startsWith("-")
        ? currentValue.slice(1)
        : "-" + currentValue;

    updateDisplay();
}

numberButtons.forEach(button => {

    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });

});

operationButtons.forEach(button => {

    button.addEventListener("click", () => {
        chooseOperation(button.dataset.operation);
    });

});

actionButtons.forEach(button => {

    button.addEventListener("click", () => {

        const action = button.dataset.action;

        switch (action) {

            case "clear":
                clearCalculator();
                break;

            case "delete":
                deleteNumber();
                break;

            case "percent":
                percentage();
                break;

            case "sign":
                toggleSign();
                break;

            case "decimal":
                appendDecimal();
                break;

            case "calculate":
                calculate();
                break;

        }

    });

});

updateDisplay();