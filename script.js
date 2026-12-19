"use strict";
let str = "";
let historyArr = [];
let parsedStoredHistory = [];
const sidebar = document.getElementById("sidebar");
const input = document.getElementById("input-box");
const historyEl = document.getElementById("history");
const closeBtn = document.getElementById("close-btn");
const trashBtn = document.getElementById("trash-btn");
const historyBtn = document.getElementById("history-btn");
const buttons = document.querySelectorAll("button");
function loadHistory() {
    const storedHistory = localStorage.getItem("history");
    if (storedHistory) {
        parsedStoredHistory = JSON.parse(storedHistory);
    }
    if (parsedStoredHistory.length === 0 ||
        parsedStoredHistory[0] === "" ||
        storedHistory === null) {
        historyEl.classList.add("no-history");
        historyEl.classList.remove("has-history");
        historyEl.innerHTML = `
    <div class="flex flex-col items-center gap-3 justify-center w-full">
      <i class="fa-solid fa-clock-rotate-left text-white/70 text-5xl"></i>
      <div class="flex flex-col">
          <h2 class="text-white font-bold text-xl">No history exist</h2>
          <p class="text-center text-sm max-w-50">your past calculations will appear here</p>
      </div>
    </div>
    `;
    }
    else {
        historyEl.classList.remove("no-history");
        historyEl.classList.add("has-history");
        historyEl.innerHTML = "";
        for (let i = 0; i < parsedStoredHistory.length; i++) {
            historyEl.innerHTML += `<article class="flex items-center text-white/70 justify-start history-model text-lg md:text-2xl font-bold">${parsedStoredHistory[i]}</article>`;
        }
    }
}
for (let i = 0; i < buttons.length; i++) {
    const buttonEl = buttons[i];
    buttonEl.addEventListener("click", (e) => {
        const target = e.target;
        const value = target.textContent.trim();
        if (value === "AC") {
            str = "";
        }
        else if (value === "DEL") {
            str = str.substring(0, str.length - 1);
        }
        else if (value === "=") {
            const operation = str;
            str = eval(str).toString();
            if (/[+\-*\/%]/.test(operation)) {
                historyArr.push(`${operation} = ${str}`);
                localStorage.setItem("history", JSON.stringify(historyArr));
                loadHistory();
            }
        }
        else if (value === ".") {
            const currentNumber = str.split(/[+\-*/]/).pop();
            if (currentNumber?.includes("."))
                return;
        }
        else {
            str += value;
        }
        input.value = str;
    });
}
// closing history drawer
closeBtn.addEventListener("click", () => {
    sidebar.classList.remove("open-sidebar");
    sidebar.classList.add("close-sidebar");
});
// opening history drawer
historyBtn.addEventListener("click", () => {
    sidebar.classList.add("open-sidebar");
    sidebar.classList.remove("close-sidebar");
    loadHistory();
});
// removing history
trashBtn.addEventListener("click", () => {
    localStorage.removeItem("history");
    loadHistory();
});
loadHistory();
