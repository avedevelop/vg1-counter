'use strict';

// ==================================================
// 1. НАЛАШТУВАННЯ І МЕНЮ (уже готово, змінювати не треба)
// ==================================================
const DISCOUNT_AT = 150;

const MENU = {
  cappuccino: { name: 'Капучино', price: 45 },
  toast: { name: 'Сирний тост', price: 65 },
  croissant: { name: 'Круасан', price: 35 },
  smoothie: { name: 'Ягідний смузі', price: 55 },
};

// ==================================================
// 2. СТАН ЗАМОВЛЕННЯ (ці числа змінюються при кліках)
// ==================================================
let totalItems = 0;
let subtotal = 0;

// ==================================================
// 3. ЕЛЕМЕНТИ НА СТОРІНЦІ (куди виводимо числа)
// ==================================================
const totalItemsEl = document.getElementById('totalItems');
const subtotalEl = document.getElementById('subtotalPrice');
const finalPriceEl = document.getElementById('finalPrice');
const discountBannerEl = document.getElementById('discountBanner');
const clearCartBtn = document.getElementById('clearCartBtn');

// ==================================================
// 4. ОНОВЛЕННЯ ЕКРАНА
// ==================================================
function updateCartUI() {
  totalItemsEl.textContent = String(totalItems);
  subtotalEl.textContent = subtotal + ' kr';

  // Для Рівня 2: тут можна додати знижку 10%, якщо subtotal >= DISCOUNT_AT
  finalPriceEl.textContent = subtotal + ' kr';
}

// ==================================================
// 5. ГОТОВИЙ ПРИКЛАД: кнопка "+" біля Капучино вже працює!
// ==================================================
const cappuccinoBtn = document.querySelector('.plus[data-id="cappuccino"]');
cappuccinoBtn.addEventListener('click', function () {
  totalItems += 1;
  subtotal += MENU.cappuccino.price;
  updateCartUI();
});

// ==================================================
// 6. ПОЧИНАЙ ЗВІДСИ (твоя зона для коду)
//    Детальні підказки по всіх рівнях є в uk/README.md
// ==================================================

// КРОК А: Оживи кнопку "Очистити кошик"
// Коли на неї натискають, обнули totalItems та subtotal, а потім виклич updateCartUI().
clearCartBtn.addEventListener('click', function () {
  // Твій код тут:
});

// КРОК Б: Оживи кнопки "+" для решти страв (toast, croissant, smoothie)
// Простий спосіб: скопіюй приклад Капучино вище й заміни "cappuccino" на "toast" тощо.
// Або подивись в uk/README.md коротший спосіб через document.querySelectorAll('.plus').

updateCartUI();
