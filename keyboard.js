"use strict";
const keyMap = {
    "0": "zero",
    "1": "one",
    "2": "two",
    "3": "three",
    "4": "four",
    "5": "five",
    "6": "six",
    "7": "seven",
    "8": "eight",
    "9": "nine",
    ".": "dot",
    "+": "add",
    "-": "subtract",
    "*": "multiply",
    "/": "divide",
    "%": "modulas",
};
document.addEventListener("keydown", (e) => {
    const btnId = keyMap[e.key];
    e.preventDefault();
    if (btnId) {
        document.getElementById(btnId)?.click();
    }
    if (e.key === "Enter" || e.key === "=") {
        document.getElementById("result")?.click();
    }
    if (e.key === "Backspace") {
        document.getElementById("delete")?.click();
    }
    if (e.key === "Escape") {
        document.getElementById("ac")?.click();
    }
});
