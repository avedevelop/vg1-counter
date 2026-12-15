# Замовлення у шкільному кафе · папка `uk`

Не лякайся розміру проєкту. Весь дизайн і розмітка вже готові — тобі потрібно редагувати лише файл `app.js` (і за бажанням змінювати назви або кольори в `index.html` і `style.css`).

## Що де лежить

- `index.html` — кнопки та картки страв (уже готово)
- `style.css` — кольори та відступи (уже готово)
- `app.js` — уся логіка на JavaScript (сюди пишемо код)

## З чого почати (перші 2 хвилини)

1. Відкрий `index.html` у браузері (або через **Go Live** / Live Server у VS Code).
2. Натисни `+` на картці **Капучино** — сума справа зросте на `45 kr`. Інші кнопки поки не підключені, їх ти й будеш оживляти.
3. Відкрий `app.js` і прогорни вниз до блоку `// 6. ПОЧИНАЙ ЗВІДСИ`.

---

## Рівень 1 · Старт

### Крок 1. Оживи кнопку «Очистити кошик»
У `app.js` у самому низу вже є заготовка `clearCartBtn.addEventListener('click', ...)`. Зроби так, щоб при кліку кількість і сума скидалися в `0`, а екран оновлювався.

<details>
<summary>Підказка</summary>

Запиши `totalItems = 0;`, `subtotal = 0;` і в кінці обов’язково виклич `updateCartUI();`, щоб числа оновилися на сторінці.

</details>

<details>
<summary>Подивитись приклад рішення</summary>

```js
clearCartBtn.addEventListener('click', function () {
  totalItems = 0;
  subtotal = 0;
  updateCartUI();
});
```

</details>

### Крок 2. Оживи кнопки `+` біля решти страв
Їх три: `toast` (Сирний тост), `croissant` (Круасан) і `smoothie` (Ягідний смузі).

<details>
<summary>Підказка (простий спосіб — скопіювати блок Капучино)</summary>

Можна просто скопіювати готовий блок для Капучино з кроку 5 і замінити слово `cappuccino` на `toast`, потім на `croissant` і на `smoothie`.

</details>

<details>
<summary>Підказка (коротший спосіб для всіх кнопок одразу)</summary>

```js
const allPlusBtns = document.querySelectorAll('.plus');

allPlusBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    const id = btn.dataset.id; // прочитає "cappuccino", "toast" тощо
    totalItems += 1;
    subtotal += MENU[id].price;
    updateCartUI();
  });
});
```
Якщо береш цей цикл, закоментуй старий приклад із `cappuccinoBtn`, щоб Капучино не рахувався двічі.

</details>

### Крок 3. Налаштуй кафе під себе
Зміни назви страв, ціни в `MENU` (і в `index.html`, щоб збігалися на екрані) або кольори в `style.css`.

---

## Рівень 2 · База

1. **Рахуй кількість кожної страви окремо:** створи об’єкт `const counts = { cappuccino: 0, toast: 0, croissant: 0, smoothie: 0 };` і оновлюй елемент `document.getElementById('qty-' + id).textContent = counts[id];`.
2. **Оживи кнопки `−`:** перевіряй `if (counts[id] > 0)`, щоб кількість не йшла в мінус.
3. **Знижка 10% від 150 kr:** усередині `updateCartUI()` перевір умову.

<details>
<summary>Підказка для знижки в updateCartUI()</summary>

```js
const hasDiscount = subtotal >= DISCOUNT_AT;
const finalTotal = hasDiscount ? Math.round(subtotal * 0.9) : subtotal;

discountBannerEl.classList.toggle('active', hasDiscount);
finalPriceEl.textContent = finalTotal + ' kr';
```

</details>

---

## Рівень 3 · Просунутий

1. **Чек у кошику (`#receiptList`):** збирай рядки лише для страв, де `counts[id] > 0` (або пиши «Кошик порожній», якщо все по нулях).
2. **Фільтр меню (`.filter-btn`):** при кліку на кнопку читай `btn.dataset.filter` (`all`, `food`, `drink`) і додавай/прибирай клас `hidden` у карток `.item-card` за їхнім `card.dataset.category`.
3. **Пам’ять у браузері (`localStorage`):** зберігай `counts` через `localStorage.setItem('cafe_cart', JSON.stringify(counts))` і завантажуй при старті сторінки.

---

## Як зберегти зміни в Git

- **Якщо ти створив свою копію через «Use this template»** і склонував її:
  ```bash
  git status
  git add .
  git commit -m "Зробив мінікафе"
  git push
  ```
- **Якщо ти клонував без копії (лише локально):** команда `git push` видасть помилку доступу, і це нормально — твоя робота все одно збережена на твоєму ноутбуці.
