> **[5. Лічильник → counter.html](counter.html)** · Відкрий файл у браузері та VS Code. Кафе (index.html) не потрібне.

---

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

Заміни цим прикладом наявну заготовку обробника. Не додавай поруч другий обробник.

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

На цьому рівні `counts` — джерело всіх чисел. Тепер кнопки `+` і `−` змінюють лише `counts[id]` (не нижче 0). У `updateCartUI()` спочатку занули `totalItems` і `subtotal`, а потім пройдися по `Object.keys(MENU)`: онови кожен `qty-*`, додай `counts[id]` до кількості та `counts[id] * MENU[id].price` до суми. Прибери старе додавання суми в обробниках, щоб дві версії кошика не розходилися.

Для «Очистити кошик» встанови `counts[id] = 0` для всіх страв і виклич `updateCartUI()`. Перевір: натисни `+` кілька разів, очисти кошик і знову натисни `+`. Має з’явитися рівно одна страва.

<details>
<summary>Підказка для знижки в updateCartUI()</summary>

```js
const hasDiscount = subtotal >= DISCOUNT_AT;
const finalTotal = hasDiscount ? Math.round(subtotal * 0.9) : subtotal;

discountBannerEl.classList.toggle('active', hasDiscount);
discountBannerEl.textContent = hasDiscount
  ? "Знижку 10% застосовано"
  : "До знижки залишилося " + (DISCOUNT_AT - subtotal) + " kr";
finalPriceEl.textContent = finalTotal + ' kr';
```

Перевір знижку: три смузі по 55 kr дають 165 kr, ціна зі знижкою — 149 kr після округлення. Прибери один смузі: сума знову 110 kr, знижки немає.

</details>

---

## Рівень 3 · Просунутий

1. **Чек у кошику (`#receiptList`):** збирай рядки лише для страв, де `counts[id] > 0` (або пиши «Кошик порожній», якщо все по нулях).
2. **Фільтр меню (`.filter-btn`):** при кліку на кнопку читай `btn.dataset.filter` (`all`, `food`, `drink`) і додавай/прибирай клас `hidden` у карток `.item-card` за їхнім `card.dataset.category`.
3. **Пам’ять у браузері (`localStorage`):** зберігай `counts` через `localStorage.setItem('cafe_cart', JSON.stringify(counts))` і завантажуй при старті сторінки.

Під час відновлення завантажуй лише відомі ключі з `MENU` з цілою невід’ємною кількістю. Якщо збереження пошкоджене або недоступне, почни з порожнього кошика. Потім виклич `updateCartUI()` для страв, суми, знижки та чека. Зберігай зміни й після очищення, щоб видалені страви не повернулися після перезавантаження.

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
