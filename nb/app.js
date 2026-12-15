'use strict';

// ==================================================
// 1. INNSTILLINGER OG MENY (klar til bruk)
// ==================================================
const DISCOUNT_AT = 150;

const MENU = {
  cappuccino: { name: 'Cappuccino', price: 45 },
  toast: { name: 'Ostesmørbrød', price: 65 },
  croissant: { name: 'Croissant', price: 35 },
  smoothie: { name: 'Bærsmoothie', price: 55 },
};

// ==================================================
// 2. BESTILLINGSSTATUS (tall som endrer seg ved klikk)
// ==================================================
let totalItems = 0;
let subtotal = 0;

// ==================================================
// 3. ELEMENTER PÅ SIDEN (her vises tallene)
// ==================================================
const totalItemsEl = document.getElementById('totalItems');
const subtotalEl = document.getElementById('subtotalPrice');
const finalPriceEl = document.getElementById('finalPrice');
const discountBannerEl = document.getElementById('discountBanner');
const clearCartBtn = document.getElementById('clearCartBtn');

// ==================================================
// 4. OPPDATER SKJERMEN
// ==================================================
function updateCartUI() {
  totalItemsEl.textContent = String(totalItems);
  subtotalEl.textContent = subtotal + ' kr';

  // For Nivå 2: legg inn 10 % rabatt her når subtotal >= DISCOUNT_AT
  finalPriceEl.textContent = subtotal + ' kr';
}

// ==================================================
// 5. FERDIG EKSEMPEL: "+"-knappen for Cappuccino virker!
// ==================================================
const cappuccinoBtn = document.querySelector('.plus[data-id="cappuccino"]');
cappuccinoBtn.addEventListener('click', function () {
  totalItems += 1;
  subtotal += MENU.cappuccino.price;
  updateCartUI();
});

// ==================================================
// 6. START HER (ditt kodeområde)
//    Steg-for-steg hint for alle 3 nivåer ligger i nb/README.md
// ==================================================

// STEG A: Koble til "Tøm handlekurven"-knappen
// Når noen klikker, sett totalItems og subtotal til 0, og kall updateCartUI().
clearCartBtn.addEventListener('click', function () {
  // Din kode her:
});

// STEG B: Koble til "+"-knappene for de andre varene (toast, croissant, smoothie)
// Enkel måte: kopier Cappuccino-eksempelet over og bytt "cappuccino" til "toast", osv.
// Eller se i nb/README.md for en kortere løsning med document.querySelectorAll('.plus').

updateCartUI();
