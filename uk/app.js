'use strict';

// Поріг для знижки 10% (у кронах NOK)
const DISCOUNT_AT = 150;

// Меню з цінами за id
const MENU = {
  cappuccino: { name: 'Капучино', price: 45 },
  toast: { name: 'Сирний тост', price: 65 },
  croissant: { name: 'Круасан', price: 35 },
  smoothie: { name: 'Ягідний смузі', price: 55 },
};

// Початковий стан
let totalItems = 0;
let subtotal = 0;

const totalItemsEl = document.getElementById('totalItems');
const subtotalEl = document.getElementById('subtotalPrice');
const finalPriceEl = document.getElementById('finalPrice');
const discountBannerEl = document.getElementById('discountBanner');
const clearCartBtn = document.getElementById('clearCartBtn');

function updateCartUI() {
  totalItemsEl.textContent = String(totalItems);
  subtotalEl.textContent = subtotal + ' kr';

  // РІВЕНЬ 2: якщо subtotal >= DISCOUNT_AT, застосуй знижку 10%
  // і додай/прибери клас 'active' у discountBannerEl
  finalPriceEl.textContent = subtotal + ' kr';
}

// Приклад: перша кнопка "+" уже працює одразу
const firstPlusBtn = document.querySelector('.plus[data-id="cappuccino"]');
if (firstPlusBtn) {
  firstPlusBtn.addEventListener('click', function () {
    totalItems += 1;
    subtotal += MENU.cappuccino.price;
    updateCartUI();
  });
}

// РІВЕНЬ 1 (Старт):
// 1. Підключи ВСІ кнопки "+" через document.querySelectorAll('.plus') замість одного капучино.
// 2. Підключи clearCartBtn: при кліку скидай totalItems = 0, subtotal = 0 і викликай updateCartUI().
// 3. Зміни назви, ціни або кольори карток в index.html та style.css на свій смак.

// РІВЕНЬ 2 (База):
// 1. Зберігай кількість кожної позиції (наприклад, об'єкт { cappuccino: 0, ... }) і оновлюй #qty-<id>.
// 2. Підключи ВСІ кнопки "−", щоб вони прибирали 1 штуку (і не опускалися нижче 0).
// 3. Додай знижку 10% при subtotal >= 150 всередині updateCartUI().

// РІВЕНЬ 3 (Просунутий):
// 1. Виводь список обраних страв усередині #receiptList (наприклад: "2x Сирний тост · 130 kr").
// 2. Підключи кнопки .filter-btn ("all" / "food" / "drink"), щоб ховати та показувати картки .item-card.
// 3. Зберігай та відновлюй кошик через localStorage.

updateCartUI();
