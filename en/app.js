'use strict';

// ==================================================
// 1. SETTINGS & MENU (ready to use, no need to edit)
// ==================================================
const DISCOUNT_AT = 150;

const MENU = {
  cappuccino: { name: 'Cappuccino', price: 45 },
  toast: { name: 'Cheese Toast', price: 65 },
  croissant: { name: 'Croissant', price: 35 },
  smoothie: { name: 'Berry Smoothie', price: 55 },
};

// ==================================================
// 2. ORDER STATE (numbers that change on clicks)
// ==================================================
let totalItems = 0;
let subtotal = 0;

// ==================================================
// 3. PAGE ELEMENTS (where numbers are displayed)
// ==================================================
const totalItemsEl = document.getElementById('totalItems');
const subtotalEl = document.getElementById('subtotalPrice');
const finalPriceEl = document.getElementById('finalPrice');
const discountBannerEl = document.getElementById('discountBanner');
const clearCartBtn = document.getElementById('clearCartBtn');

// ==================================================
// 4. UPDATE THE SCREEN
// ==================================================
function updateCartUI() {
  totalItemsEl.textContent = String(totalItems);
  subtotalEl.textContent = subtotal + ' kr';

  // For Level 2: apply a 10% discount here when subtotal >= DISCOUNT_AT
  finalPriceEl.textContent = subtotal + ' kr';
}

// ==================================================
// 5. WORKING EXAMPLE: the "+" button for Cappuccino works!
// ==================================================
const cappuccinoBtn = document.querySelector('.plus[data-id="cappuccino"]');
cappuccinoBtn.addEventListener('click', function () {
  totalItems += 1;
  subtotal += MENU.cappuccino.price;
  updateCartUI();
});

// ==================================================
// 6. START HERE (your coding area)
//    Step-by-step hints for all 3 levels are in en/README.md
// ==================================================

// STEP A: Wire the "Clear cart" button
// When clicked, reset totalItems and subtotal to 0, then call updateCartUI().
clearCartBtn.addEventListener('click', function () {
  // Your code here:
});

// STEP B: Wire the "+" buttons for the other items (toast, croissant, smoothie)
// Easy way: copy the Cappuccino example above and replace "cappuccino" with "toast", etc.
// Or check en/README.md for the shorter loop using document.querySelectorAll('.plus').

updateCartUI();
