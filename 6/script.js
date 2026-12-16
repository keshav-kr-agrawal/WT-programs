// Simple calculator: reads the two inputs and applies the chosen operation.

// Reads a value from one of the input boxes and returns it as a number,
// or null when the box is empty or does not hold a valid number.
function readNumber(id) {
    var box = document.getElementById(id);
    var value = box.value.trim();

    if (value === "") {
        return null;
    }

    var number = Number(value);
    if (isNaN(number)) {
        return null;
    }
    return number;
}

// Rounds a result so that long decimal answers stay readable.
function tidy(value) {
    return Math.round(value * 1000000) / 1000000;
}

// Shows the answer, and the expression that produced it.
function show(expression, answer) {
    document.getElementById("expression").textContent = expression;
    var answerBox = document.getElementById("answer");
    answerBox.textContent = answer;
    answerBox.className = "";
}

// Shows an error message instead of a number.
function showError(message) {
    document.getElementById("expression").textContent = "Cannot calculate";
    var answerBox = document.getElementById("answer");
    answerBox.textContent = message;
    answerBox.className = "error";
}

function clearResult() {
    document.getElementById("expression").textContent = "Press a button to calculate";
    var answerBox = document.getElementById("answer");
    answerBox.textContent = "0";
    answerBox.className = "";
}

// The main function. The operation name comes from the onclick attribute
// of each button in the page.
function calculate(operation) {
    var first = readNumber("num1");
    var second = readNumber("num2");

    // square root and square need only the first number
    var needsSecond = (operation !== "squareroot" && operation !== "square");

    if (first === null || (needsSecond && second === null)) {
        showError("Enter a valid number in both boxes");
        return;
    }

    var result;

    switch (operation) {
        case "sum":
            result = first + second;
            show(first + " + " + second, tidy(result));
            break;

        case "product":
            result = first * second;
            show(first + " * " + second, tidy(result));
            break;

        case "difference":
            result = first - second;
            show(first + " - " + second, tidy(result));
            break;

        case "remainder":
            if (second === 0) {
                showError("Remainder by zero is not allowed");
                return;
            }
            result = first % second;
            show(first + " % " + second, tidy(result));
            break;

        case "quotient":
            if (second === 0) {
                showError("Division by zero is not allowed");
                return;
            }
            result = first / second;
            show(first + " / " + second, tidy(result));
            break;

        case "power":
            result = Math.pow(first, second);
            show(first + " ^ " + second, tidy(result));
            break;

        case "squareroot":
            if (first < 0) {
                showError("Square root of a negative number is not a real number");
                return;
            }
            result = Math.sqrt(first);
            show("sqrt(" + first + ")", tidy(result));
            break;

        case "square":
            result = first * first;
            show(first + " * " + first, tidy(result));
            break;

        default:
            showError("Unknown operation");
    }
}
