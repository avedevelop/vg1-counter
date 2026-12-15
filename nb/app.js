'use strict';

// Rabattgrense i NOK
const DISCOUNT_AT = 150;

// Meny med priser per id
const MENU = {
  cappuccino: { name: 'Cappuccino', price: 45 },
  toast: { name: 'Ostesmørbrød', price: 65 },
  croissant: { name: 'Croissant', price: 35 },
  smoothie: { name: 'Bærsmoothie', price: 55 },
};

// Enkel starttilstand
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

  // NIVÅ 2: gi 10 % rabatt når subtotal >= DISCOUNT_AT
  // og legg til/fjern klassen 'active' på discountBannerEl
  finalPriceEl.textContent = subtotal + ' kr';
}

// Eksempel: den første "+"-knappen virker allerede
const firstPlusBtn = document.querySelector('.plus[data-id="cappuccino"]');
if (firstPlusBtn) {
  firstPlusBtn.addEventListener('click', function () {
    totalItems += 1;
    subtotal += MENU.cappuccino.price;
    updateCartUI();
  });
}

// NIVÅ 1 (Start):
// 1. Koble til ALLE "+"-knappene (document.querySelectorAll('.plus')) i stedet for bare cappuccino.
// 2. Koble til clearCartBtn så den nullstiller totalItems = 0, subtotal = 0 og kaller updateCartUI().
// 3. Tilpass varenavn, priser eller farger i index.html og style.css.

// NIVÅ 2 (Basis):
// 1. Hold styr på antall per vare (f.eks. objektet { cappuccino: 0, ... }) og oppdater #qty-<id>.
// 2. Koble til ALLE "−"-knappene så de trekker fra 1 (og aldri går under 0).
// 3. Legg inn 10 % rabatt når subtotal >= 150 inne i updateCartUI().

// NIVÅ 3 (Viderekommen):
// 1. Vis én linje per valgt vare inne i #receiptList (f.eks. "2x Ostesmørbrød · 130 kr").
// 2. Koble til .filter-btn ("all" / "food" / "drink") for å filtrere .item-card-elementene.
// 3. Lagre og hent handlekurven fra localStorage.

updateCartUI();
