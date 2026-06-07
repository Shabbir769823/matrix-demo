let mainScreen = document.getElementById("main-screen");
let smallScreen = document.getElementById("small-screen");
let allButtons = document.querySelectorAll(".btn");

let currentValue = "0";
let oldValue = "";
let currentOp = "";
let finished = false;

function show() {
    if (currentValue === "" || currentValue === null) {
        mainScreen.textContent = "0";
    } else {
        mainScreen.textContent = currentValue;
    }

    if (oldValue && currentOp) {
        smallScreen.textContent = oldValue + " " + currentOp;
    } else {
        smallScreen.textContent = "";
    }
}

function pressNumber(n) {
    if (finished) {
        currentValue = n;
        finished = false;
        return;
    }
    if (currentValue === "0") {
        currentValue = n;
    } else {
        currentValue += n;
    }
}

function pressDot() {
    if (finished) {
        currentValue = "0.";
        finished = false;
        return;
    }
    if (!currentValue.includes(".")) {
        currentValue += ".";
    }
}

function clearAll() {
    currentValue = "0";
    oldValue = "";
    currentOp = "";
    finished = false;
}

function deleteOne() {
    if (finished) {
        return;
    }
    if (currentValue.length <= 1) {
        currentValue = "0";
    } else {
        currentValue = currentValue.slice(0, currentValue.length - 1);
    }
}

function percentValue() {
    let num = parseFloat(currentValue);
    if (isNaN(num)) return;
    currentValue = String(num / 100);
}

function setOp(op) {
    if (currentValue === "" && oldValue === "") return;

    if (oldValue && currentOp && !finished) {
        calculate();
    }

    oldValue = currentValue;
    currentValue = "0";
    currentOp = op;
    finished = false;
}

function calculate() {
    let a = parseFloat(oldValue);
    let b = parseFloat(currentValue);

    if (isNaN(a) || isNaN(b) || currentOp === "") return;

    let res;

    if (currentOp === "+") {
        res = a + b;
    } else if (currentOp === "-") {
        res = a - b;
    } else if (currentOp === "*") {
        res = a * b;
    } else if (currentOp === "/") {
        if (b === 0) {
            currentValue = "Cannot divide by zero";
            oldValue = "";
            currentOp = "";
            finished = true;
            show();
            return;
        }
        res = a / b;
    }

    let str = String(res);
    if (str.includes(".") && str.length > 12) {
        currentValue = String(parseFloat(res.toFixed(8)));
    } else {
        currentValue = str;
    }

    oldValue = "";
    currentOp = "";
    finished = true;
}

allButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        let num = btn.getAttribute("data-num");
        let dot = btn.getAttribute("data-dot");
        let op = btn.getAttribute("data-op");
        let action = btn.getAttribute("data-action");

        if (num !== null) {
            pressNumber(num);
        } else if (dot !== null) {
            pressDot();
        } else if (op !== null) {
            setOp(op);
        } else if (action === "clear") {
            clearAll();
        } else if (action === "del") {
            deleteOne();
        } else if (action === "percent") {
            percentValue();
        } else if (action === "equal") {
            calculate();
        }

        show();
    });
});

function handleKeys(e) {
    let key = e.key;

    if (key >= "0" && key <= "9") {
        pressNumber(key);
        show();
        return;
    }

    if (key === ".") {
        pressDot();
        show();
        return;
    }

    if (key === "+" || key === "-" || key === "*" || key === "/") {
        setOp(key);
        show();
        return;
    }

    if (key === "Enter" || key === "=") {
        e.preventDefault();
        calculate();
        show();
        return;
    }

    if (key === "Backspace") {
        deleteOne();
        show();
        return;
    }

    if (key.toLowerCase() === "c") {
        clearAll();
        show();
    }
}

window.addEventListener("keydown", handleKeys);

show();
