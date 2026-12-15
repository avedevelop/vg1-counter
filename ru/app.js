'use strict';

// Порог для скидки 10% (в кронах NOK)
const DISCOUNT_AT = 150;

// Меню с ценами по id
const MENU = {
  cappuccino: { name: 'Капучино', price: 45 },
  toast: { name: 'Сырный тост', price: 65 },
  croissant: { name: 'Круассан', price: 35 },
  smoothie: { name: 'Ягодный смузи', price: 55 },
};

// Начальное состояние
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

  // УРОВЕНЬ 2: если subtotal >= DISCOUNT_AT, примени скидку 10%
  // и добавь/убери класс 'active' у discountBannerEl
  finalPriceEl.textContent = subtotal + ' kr';
}

// Пример: первая кнопка "+" уже работает из коробки
const firstPlusBtn = document.querySelector('.plus[data-id="cappuccino"]');
if (firstPlusBtn) {
  firstPlusBtn.addEventListener('click', function () {
    totalItems += 1;
    subtotal += MENU.cappuccino.price;
    updateCartUI();
  });
}

// УРОВЕНЬ 1 (Старт):
// 1. Подключи ВСЕ кнопки "+" через document.querySelectorAll('.plus') вместо одного капучино.
// 2. Подключи clearCartBtn: при клике сбрасывай totalItems = 0, subtotal = 0 и вызывай updateCartUI().
// 3. Поменяй названия, цены или цвета карточек в index.html и style.css под свой вкус.

// УРОВЕНЬ 2 (База):
// 1. Храни количество каждой позиции (например, объект { cappuccino: 0, ... }) и обновляй #qty-<id>.
// 2. Подключи ВСЕ кнопки "−", чтобы они убирали 1 штуку (и не уходили ниже 0).
// 3. Добавь скидку 10% при subtotal >= 150 внутри updateCartUI().

// УРОВЕНЬ 3 (Продвинутый):
// 1. Выводи список выбранных блюд внутри #receiptList (например: "2x Сырный тост · 130 kr").
// 2. Подключи кнопки .filter-btn ("all" / "food" / "drink"), чтобы скрывать и показывать карточки .item-card.
// 3. Сохраняй и восстанавливай корзину через localStorage.

updateCartUI();
