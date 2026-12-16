// СТАРТ. Меняй только код внутри трёх функций.
let count = 0;

function plus() {
  count = count + 1; // 1. Замени 1 на 2
  show();
}

function minus() {
  // 2. Вычти 1 и покажи число
}

function resetCount() {
  // 3. Поставь 0 и покажи число
}

// Готово, не меняй: show() выводит число на экран.
function show() {
  document.getElementById("value").textContent = count;
}
