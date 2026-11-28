const prob = document.getElementById("problem");


function onClick(event) {
    let problem = document.getElementById("problem");
    let button = event.target;

    if (button.id === "equal") {
        return;
    }

    if (button.id === "remove") {
        problem.value = problem.value.slice(0, -1);
        return;
    }

    problem.value += button.textContent;
}

function init() {
    let buttons = document.getElementsByTagName("button");

    for (let button of buttons) {
        button.addEventListener("click", onClick);
    }
}

function evaluate(expression) {

    expression = expression.replaceAll(",", ".");
    expression = expression.replace(/\s/g, "");

    let i = 0;

    function addition() {
        let value = multiplication();

        while (expression[i] === "+" || expression[i] === "-") {
            let operator = expression[i++];
            let number = multiplication();

            if (operator === "+") {
                value += number;
            } else {
                value -= number;
            }
        }

        return value;
    }

    function multiplication() {
        let value = negative();

        while (expression[i] === "*" || expression[i] === "/") {
            let operator = expression[i++];
            let number = negative();

            if (operator === "*") {
                value *= number;
            } else {
                value /= number;
            }
        }

        return value;
    }

    function negative() {
        if (expression[i] === "-") {
            i++;
            return -negative();
        }

        if (expression[i] === "+") {
            i++;
            return negative();
        }

        return power();
    }

    function power() {
        let value = number();

        if (expression[i] === "^") {
            i++;
            value = Math.pow(value, negative());
        }

        return value;
    }

    function number() {

        if (expression[i] === "(") {
            i++;

            let value = addition();

            if (expression[i++] !== ")") {
                throw new Error("Missing parenthesis");
            }

            return value;
        }

        if (expression[i] === "π") {
            i++;
            return Math.PI;
        }

        if (expression[i] === "e") {
            i++;
            return Math.E;
        }

        const functions = {
            "√": Math.sqrt,
            "sin": Math.sin,
            "cos": Math.cos,
            "tan": Math.tan
        };

        for (let name in functions) {

            if (expression.startsWith(name, i)) {
                i += name.length;

                if (expression[i] !== "(") {
                    throw new Error("Missing parenthesis");
                }

                return functions[name](number());
            }
        }

        let match = expression.slice(i).match(
            /^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/
        );

        if (!match) {
            throw new Error("Invalid number");
        }

        i += match[0].length;

        return Number(match[0]);
    }

    let result = addition();

    if (i !== expression.length || !Number.isFinite(result)) {
        throw new Error("Invalid calculation");
    }

    return result;
}

function calculate() {

    let problem = document.getElementById("problem");
    let output = document.getElementById("output");
    let solved = document.getElementById("solved");

    if (problem.value === "") {
        return;
    }

    try {
        let expression = problem.value;

        let open = (expression.match(/\(/g) || []).length;
        let closed = (expression.match(/\)/g) || []).length;

        if (open > closed) {
            expression += ")".repeat(open - closed);
        }

        let result = evaluate(expression);

        output.textContent = "";

        problem.value = String(result).replace(".", ",");

        let historyItem = document.createElement("p");

        historyItem.textContent = expression + " = " + problem.value;

        solved.appendChild(historyItem);
        solved.scrollTop = solved.scrollHeight;

    } catch (error) {
        problem.value = "Error";
    }
}

function onClick(event) {

    let problem = document.getElementById("problem");
    let button = event.currentTarget;

    if (problem.value === "Error") {
        problem.value = "";
    }

    switch (button.id) {

        case "equal":
            calculate();
            return;

        case "remove":
            problem.value = problem.value.slice(0, -1);
            return;

        case "root":
            problem.value += "√(";
            return;

        case "sin":
            problem.value += "sin(";
            return;

        case "cos":
            problem.value += "cos(";
            return;

        case "tan":
            problem.value += "tan(";
            return;

        case "swapMinus":
            problem.value = "-(" + problem.value + ")";
            return;

        case "parenthesis":

            let open = (problem.value.match(/\(/g) || []).length;
            let closed = (problem.value.match(/\)/g) || []).length;

            if (open > closed) {
                problem.value += ")";
            } else {
                problem.value += "(";
            }

            return;

            case "clear":
                problem.value = "";
                return;

        default:
            problem.value += button.textContent;
    }
}

document.addEventListener('keydown', (event) => {
    if (event.key === '1') {
        event.preventDefault();
        const knapp = document.getElementById('number1');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === '2') {
        event.preventDefault();
        const knapp = document.getElementById('number2');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === '3') {
        event.preventDefault();
        const knapp = document.getElementById('number3');
        if (knapp) {
            knapp.click();
        }
    }
}

);


document.addEventListener('keydown', (event) => {
    if (event.key === '4') {
        event.preventDefault();
        const knapp = document.getElementById('number4');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === '5') {
        event.preventDefault();
        const knapp = document.getElementById('number5');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === '6') {
        event.preventDefault();
        const knapp = document.getElementById('number6');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === '7') {
        event.preventDefault();
        const knapp = document.getElementById('number7');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === '8') {
        event.preventDefault();
        const knapp = document.getElementById('number8');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === '9') {
        event.preventDefault();
        const knapp = document.getElementById('number9');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === '0') {
        event.preventDefault();
        const knapp = document.getElementById('number0');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === '+') {
        event.preventDefault();
        const knapp = document.getElementById('plus');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === '-') {
        event.preventDefault();
        const knapp = document.getElementById('minus');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === '*') {
        event.preventDefault();
        const knapp = document.getElementById('times');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === '/') {
        event.preventDefault();
        const knapp = document.getElementById('divide');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === '=' || event.key === 'Enter') {
        event.preventDefault();
        const knapp = document.getElementById('equal');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === 'p') {
        event.preventDefault();
        const knapp = document.getElementById('pi');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === 'r') {
        event.preventDefault();
        const knapp = document.getElementById('root');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === '^') {
        event.preventDefault();
        const knapp = document.getElementById('raisedTo');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === ',' || event.key === '.') {
        event.preventDefault();
        const knapp = document.getElementById('comma');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === '(' || event.key === ')') {
        event.preventDefault();
        const knapp = document.getElementById('parenthesis');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === 'Backspace') {
        event.preventDefault();
        const knapp = document.getElementById('remove');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === 't') {
        event.preventDefault();
        const knapp = document.getElementById('tan');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === 's') {
        event.preventDefault();
        const knapp = document.getElementById('sin');
        if (knapp) {
            knapp.click();
        }
    }
}

);

document.addEventListener('keydown', (event) => {
    if (event.key === 'c') {
        event.preventDefault();
        const knapp = document.getElementById('cos');
        if (knapp) {
            knapp.click();
        }
    }
}

);

window.onload = init;