// СТАРТ. Змінюй лише код усередині трьох функцій.
let count = 0;

function plus() {
  count = count + 1; // 1. Заміни 1 на 2
  show();
}

function minus() {
  // 2. Відніми 1 і покажи число
}

function resetCount() {
  // 3. Встанови 0 і покажи число
}

// Готово, не змінюй: show() виводить число на екран.
function show() {
  document.getElementById("value").textContent = count;
}
