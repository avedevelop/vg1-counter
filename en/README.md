> **[5. Counter → counter.html](counter.html)** · Open the file in your browser and in VS Code. Skip the café (index.html).

---

# School Café Order · `en` folder

Don’t worry about the size of the project. The layout and styling are already done — you mainly edit `app.js` (and optionally tweak names or colors in `index.html` and `style.css`).

## What is in this folder

- `index.html` — menu cards and buttons (ready to use)
- `style.css` — colors and spacing (ready to use)
- `app.js` — JavaScript logic (this is where you write code)

## Where to start (first 2 minutes)

1. Open `index.html` in a browser (or with **Go Live** / VS Code Live Server).
2. Click `+` on **Cappuccino** — the total on the right goes up by `45 kr`. The other buttons are not wired yet; that’s your job.
3. Open `app.js` and scroll down to `// 6. START HERE`.

---

## Level 1 · Start

### Step 1. Wire the «Clear cart» button
At the bottom of `app.js`, `clearCartBtn.addEventListener('click', ...)` is already waiting for you. Reset the count and subtotal to `0` and update the screen.

<details>
<summary>Hint</summary>

Set `totalItems = 0;`, `subtotal = 0;`, and remember to call `updateCartUI();` at the end so the numbers on the page refresh.

</details>

<details>
<summary>See example solution</summary>

Replace the existing placeholder handler with this example. Do not add a second click handler.

```js
clearCartBtn.addEventListener('click', function () {
  totalItems = 0;
  subtotal = 0;
  updateCartUI();
});
```

</details>

### Step 2. Wire the `+` buttons for the other items
There are three left: `toast`, `croissant`, and `smoothie`.

<details>
<summary>Hint (simple way — copy the Cappuccino block)</summary>

Copy the working Cappuccino block from step 5 and replace `cappuccino` with `toast`, then `croissant`, then `smoothie`.

</details>

<details>
<summary>Hint (shorter loop for all buttons at once)</summary>

```js
const allPlusBtns = document.querySelectorAll('.plus');

allPlusBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    const id = btn.dataset.id; // reads "cappuccino", "toast", etc.
    totalItems += 1;
    subtotal += MENU[id].price;
    updateCartUI();
  });
});
```
If you use this loop, comment out the old `cappuccinoBtn` example so Cappuccino doesn’t add twice.

</details>

### Step 3. Make it yours
Change item names, prices in `MENU` (and in `index.html`), or card colors in `style.css`.

---

## Level 2 · Core

1. **Track per-item counts:** create `const counts = { cappuccino: 0, toast: 0, croissant: 0, smoothie: 0 };` and update `document.getElementById('qty-' + id).textContent = counts[id];`.
2. **Wire `−` buttons:** check `if (counts[id] > 0)` before subtracting so a count never goes below `0`.
3. **10% discount from 150 kr:** handle the threshold inside `updateCartUI()`.

At this level, `counts` is the single source for all numbers. The `+` and `−` handlers now only change `counts[id]`, never below zero. In `updateCartUI()`, first set `totalItems` and `subtotal` to zero, then loop over `Object.keys(MENU)`: refresh each `qty-*`, add `counts[id]` to the item count and `counts[id] * MENU[id].price` to the subtotal. Remove the old subtotal and item-count updates from the button handlers so the figures cannot drift apart.

For “Clear cart”, set `counts[id] = 0` for every item and call `updateCartUI()`. Try adding a few items, clearing the cart, then clicking `+` once. The screen should show exactly one item.

<details>
<summary>Hint for the discount inside updateCartUI()</summary>

```js
const hasDiscount = subtotal >= DISCOUNT_AT;
const finalTotal = hasDiscount ? Math.round(subtotal * 0.9) : subtotal;

discountBannerEl.classList.toggle('active', hasDiscount);
discountBannerEl.textContent = hasDiscount
  ? "10% discount applied"
  : "Add " + (DISCOUNT_AT - subtotal) + " kr to unlock the discount";
finalPriceEl.textContent = finalTotal + ' kr';
```

Check the discount: three smoothies at 55 kr each give 165 kr, or 149 kr after the discount and rounding. Remove one smoothie. The total should return to 110 kr with no discount.

</details>

---

## Level 3 · Advanced

1. **Itemized receipt (`#receiptList`):** render rows for items where `counts[id] > 0` (or show «Cart is empty» when all are `0`).
2. **Category filters (`.filter-btn`):** read `btn.dataset.filter` (`all`, `food`, `drink`) and toggle the `hidden` class on `.item-card` elements using `card.dataset.category`.
3. **Save in browser (`localStorage`):** save `counts` with `localStorage.setItem('cafe_cart', JSON.stringify(counts))` and restore on page load.

When restoring, load only known `MENU` keys with nonnegative whole quantities. If the saved data is unreadable or unavailable, start with an empty cart. Then call `updateCartUI()` to update item counts, totals, discount and receipt. Save changes after clearing too so removed items do not reappear on reload.

---

## Saving your work with Git

- **If you created your own copy via «Use this template»** and cloned it:
  ```bash
  git status
  git add .
  git commit -m "Complete cafe cart track"
  git push
  ```
- **If you cloned without making a copy (local only):** `git push` will fail with a permission error because you can’t push to someone else’s repository, and that’s totally fine — your code is still saved on your laptop.
