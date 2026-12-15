# Bestilling i skolekafeen · `nb`-mappen

Ikke bli skremt av størrelsen på prosjektet. Designet og HTML-en er allerede ferdig — du trenger bare å redigere `app.js` (og eventuelt endre navn eller farger i `index.html` og `style.css`).

## Hva som ligger i mappen

- `index.html` — menykort og knapper (ferdig)
- `style.css` — farger og avstander (ferdig)
- `app.js` — JavaScript-logikken (her skriver du koden din)

## Hvor skal jeg starte? (første 2 minutter)

1. Åpne `index.html` i nettleseren (eller med **Go Live** / Live Server i VS Code).
2. Trykk `+` på **Cappuccino** — totalsummen til høyre øker med `45 kr`. De andre knappene er ikke koblet til ennå; det skal du ordne.
3. Åpne `app.js` og bla ned til `// 6. START HER`.

---

## Nivå 1 · Start

### Steg 1. Få «Tøm handlekurven»-knappen til å virke
Nederst i `app.js` ligger `clearCartBtn.addEventListener('click', ...)` allerede klar. Nullstill antall og sum til `0`, og oppdater skjermen.

<details>
<summary>Hint</summary>

Sett `totalItems = 0;`, `subtotal = 0;`, og husk å kalle `updateCartUI();` til slutt så tallene på siden oppdateres.

</details>

<details>
<summary>Se eksempel på løsning</summary>

```js
clearCartBtn.addEventListener('click', function () {
  totalItems = 0;
  subtotal = 0;
  updateCartUI();
});
```

</details>

### Steg 2. Koble til `+`-knappene for de andre varene
Det er tre igjen: `toast`, `croissant` og `smoothie`.

<details>
<summary>Hint (enkel måte — kopier Cappuccino-blokken)</summary>

Kopier den ferdige Cappuccino-blokken fra steg 5 og bytt `cappuccino` til `toast`, deretter `croissant` og `smoothie`.

</details>

<details>
<summary>Hint (kortere løsning for alle knappene samtidig)</summary>

```js
const allPlusBtns = document.querySelectorAll('.plus');

allPlusBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    const id = btn.dataset.id; // leser "cappuccino", "toast", osv.
    totalItems += 1;
    subtotal += MENU[id].price;
    updateCartUI();
  });
});
```
Hvis du bruker denne løkken, kommenter ut det gamle `cappuccinoBtn`-eksempelet så Cappuccino ikke telles dobbelt.

</details>

### Steg 3. Tilpass kafeen
Endre varenavn, priser i `MENU` (og i `index.html`), eller farger i `style.css`.

---

## Nivå 2 · Basis

1. **Tell antall per vare:** lag `const counts = { cappuccino: 0, toast: 0, croissant: 0, smoothie: 0 };` og oppdater `document.getElementById('qty-' + id).textContent = counts[id];`.
2. **Koble til `−`-knappene:** sjekk `if (counts[id] > 0)` før du trekker fra, så antallet aldri blir negativt.
3. **10 % rabatt fra 150 kr:** sjekk grensen inne i `updateCartUI()`.

<details>
<summary>Hint til rabatt i updateCartUI()</summary>

```js
const hasDiscount = subtotal >= DISCOUNT_AT;
const finalTotal = hasDiscount ? Math.round(subtotal * 0.9) : subtotal;

discountBannerEl.classList.toggle('active', hasDiscount);
finalPriceEl.textContent = finalTotal + ' kr';
```

</details>

---

## Nivå 3 · Viderekommen

1. **Kvittering (`#receiptList`):** vis rader for varer der `counts[id] > 0` (eller «Handlekurven er tom» når alle er `0`).
2. **Kategorifilter (`.filter-btn`):** les `btn.dataset.filter` (`all`, `food`, `drink`) og legg til/fjern klassen `hidden` på `.item-card` basert på `card.dataset.category`.
3. **Lagring i nettleseren (`localStorage`):** lagre `counts` med `localStorage.setItem('cafe_cart', JSON.stringify(counts))` og hent det når siden lastes.

---

## Slik lagrer du endringene med Git

- **Hvis du laget din egen kopi med «Use this template»** og klonet den:
  ```bash
  git status
  git add .
  git commit -m "Fullførte skolekafé-oppgaven"
  git push
  ```
- **Hvis du klonet uten kopi (kun lokalt):** `git push` vil gi tilgangsfeil fordi du ikke kan pushe til en annens repo, og det går helt fint — koden er fortsatt lagret på PC-en din.
