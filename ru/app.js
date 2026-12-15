'use strict';

// ==================================================
// 1. НАСТРОЙКИ И МЕНЮ (уже готово, менять не нужно)
// ==================================================
const DISCOUNT_AT = 150;

const MENU = {
  cappuccino: { name: 'Капучино', price: 45 },
  toast: { name: 'Сырный тост', price: 65 },
  croissant: { name: 'Круассан', price: 35 },
  smoothie: { name: 'Ягодный смузи', price: 55 },
};

// ==================================================
// 2. СОСТОЯНИЕ ЗАКАЗА (эти числа меняются при кликах)
// ==================================================
let totalItems = 0;
let subtotal = 0;

// ==================================================
// 3. ЭЛЕМЕНТЫ НА СТРАНИЦЕ (куда выводим числа)
// ==================================================
const totalItemsEl = document.getElementById('totalItems');
const subtotalEl = document.getElementById('subtotalPrice');
const finalPriceEl = document.getElementById('finalPrice');
const discountBannerEl = document.getElementById('discountBanner');
const clearCartBtn = document.getElementById('clearCartBtn');

// ==================================================
// 4. ОБНОВЛЕНИЕ ЭКРАНА
// ==================================================
function updateCartUI() {
  totalItemsEl.textContent = String(totalItems);
  subtotalEl.textContent = subtotal + ' kr';

  // Для Уровня 2: тут можно добавить скидку 10%, если subtotal >= DISCOUNT_AT
  finalPriceEl.textContent = subtotal + ' kr';
}

// ==================================================
// 5. ГОТОВЫЙ ПРИМЕР: кнопка "+" у Капучино уже работает!
// ==================================================
const cappuccinoBtn = document.querySelector('.plus[data-id="cappuccino"]');
cappuccinoBtn.addEventListener('click', function () {
  totalItems += 1;
  subtotal += MENU.cappuccino.price;
  updateCartUI();
});

// ==================================================
// 6. НАЧИНАЙ ОТСЮДА (твоя зона для кода)
//    Подробные подсказки по всем уровням лежат в ru/README.md
// ==================================================

// ШАГ А: Оживи кнопку "Очистить корзину"
// Когда на неё нажимают, обнули totalItems и subtotal, а потом вызови updateCartUI().
clearCartBtn.addEventListener('click', function () {
  // Твой код здесь:
});

// ШАГ Б: Оживи кнопки "+" у остальных блюд (toast, croissant, smoothie)
// Простой способ: скопируй пример Капучино выше и поменяй "cappuccino" на "toast", и т.д.
// Или посмотри в ru/README.md способ короче через document.querySelectorAll('.plus').

updateCartUI();
