let currentInput = "";
let previousInput = "";
let operation = null;

function appendnumber(number) {
    if (number === "." && currentInput.includes(".")) return;
    currentInput += number;
    updatedisplay();
}

function cleardisplay() {
    currentInput = "";
    previousInput = "";
    operation = null;
    updatedisplay("0");
}

function deletelast() {
    currentInput = currentInput.slice(0, -1);
    updatedisplay();
}

function setoperation(op) {
    if (currentInput === "") return;
    if (previousInput !== "") {
        calculate();
    }
    operation = op;
    previousInput = currentInput;
    currentInput = "";
}

function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const curr = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(curr)) return;

    switch (operation) {
        case "add":
            result = prev + curr;
            break;
        case "subtract":
            result = prev - curr;
            break;
        case "multiply":
            result = prev * curr;
            break;
        case "divisible":
            result = prev / curr;
            break;
        default:
            return;
    }

    currentInput = result.toString();
    operation = null;
    previousInput = "";
    updatedisplay();
}

function updatedisplay(value) {
    document.getElementById("display").innerText = value || currentInput || "0";
}