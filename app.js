'use strict';

// Discount threshold in NOK
const DISCOUNT_AT = 150;

// Menu prices by item id
const MENU = {
  cappuccino: { name: 'Cappuccino', price: 45 },
  toast: { name: 'Cheese Toast', price: 65 },
  croissant: { name: 'Croissant', price: 35 },
  smoothie: { name: 'Berry Smoothie', price: 55 },
};

// Simple starter state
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

  // LEVEL 2: apply a 10% discount when subtotal >= DISCOUNT_AT
  // and add/remove the 'active' class on discountBannerEl
  finalPriceEl.textContent = subtotal + ' kr';
}

// Example: first "+" button works out of the box
const firstPlusBtn = document.querySelector('.plus[data-id="cappuccino"]');
if (firstPlusBtn) {
  firstPlusBtn.addEventListener('click', function () {
    totalItems += 1;
    subtotal += MENU.cappuccino.price;
    updateCartUI();
  });
}

// LEVEL 1 (Start):
// 1. Wire ALL "+" buttons (document.querySelectorAll('.plus')) instead of only cappuccino.
// 2. Wire clearCartBtn so clicking it resets totalItems = 0, subtotal = 0, and calls updateCartUI().
// 3. Customize dish names, prices, or card colors in index.html & style.css.

// LEVEL 2 (Core):
// 1. Track per-item counts (e.g. an object { cappuccino: 0, ... }) and update #qty-<id>.
// 2. Wire ALL "−" buttons so they subtract 1 (and never go below 0!).
// 3. Implement the 10% discount when subtotal >= 150 inside updateCartUI().

// LEVEL 3 (Advanced):
// 1. Render itemized rows inside #receiptList (e.g. "2x Cheese Toast — 130 kr").
// 2. Wire .filter-btn clicks ("all" / "food" / "drink") to filter visible .item-card elements.
// 3. Save and restore the cart in localStorage.

updateCartUI();
