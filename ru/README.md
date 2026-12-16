> **[5. Счётчик → counter.html](counter.html)** · Открой файл в браузере и в VS Code. Кафе (index.html) не нужно.

---

# Заказ в школьном кафе · папка `ru`

Не пугайся размера проекта. Весь дизайн и разметка уже готовы — тебе нужно редактировать только файл `app.js` (и по желанию менять названия или цвета в `index.html` и `style.css`).

## Что где лежит

- `index.html` — кнопки и карточки блюд (уже готово)
- `style.css` — цвета и отступы (уже готово)
- `app.js` — вся логика на JavaScript (сюда пишем код)

## С чего начать (первые 2 минуты)

1. Открой `index.html` в браузере (или через кнопку **Go Live** / Live Server в VS Code).
2. Нажми `+` на карточке **Капучино** — сумма справа вырастет на `45 kr`. Остальные кнопки пока не подключены, их ты и оживишь.
3. Открой `app.js` и прокрути вниз до блока `// 6. НАЧИНАЙ ОТСЮДА`.

---

## Уровень 1 · Старт

### Шаг 1. Оживи кнопку «Очистить корзину»
В `app.js` в самом низу уже есть заготовка `clearCartBtn.addEventListener('click', ...)`. Сделай так, чтобы при клике количество и сумма сбрасывались в `0`, а экран обновлялся.

<details>
<summary>Подсказка</summary>

Поставь `totalItems = 0;`, `subtotal = 0;` и в конце обязательно вызови `updateCartUI();`, чтобы числа обновились на странице.

</details>

<details>
<summary>Посмотреть пример решения</summary>

Замени этим примером существующую заготовку обработчика, а не добавляй рядом второй обработчик.

```js
clearCartBtn.addEventListener('click', function () {
  totalItems = 0;
  subtotal = 0;
  updateCartUI();
});
```

</details>

### Шаг 2. Оживи кнопки `+` у остальных блюд
Их три: `toast` (Сырный тост), `croissant` (Круассан) и `smoothie` (Ягодный смузи).

<details>
<summary>Подсказка (простой способ — скопировать блок Капучино)</summary>

Можно просто скопировать готовый блок для Капучино из шага 5 и поменять слово `cappuccino` на `toast`, потом на `croissant` и на `smoothie`.

</details>

<details>
<summary>Подсказка (способ короче для всех кнопок сразу)</summary>

```js
const allPlusBtns = document.querySelectorAll('.plus');

allPlusBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    const id = btn.dataset.id; // прочитает "cappuccino", "toast" и т.д.
    totalItems += 1;
    subtotal += MENU[id].price;
    updateCartUI();
  });
});
```
Если используешь этот цикл, закомментируй старый пример с `cappuccinoBtn`, чтобы Капучино не считался дважды.

</details>

### Шаг 3. Настрой кафе под себя
Поменяй названия блюд, цены в `MENU` (и в `index.html`, чтобы они совпадали на экране) или цвета в `style.css`.

---

## Уровень 2 · База

1. **Считай количество каждого блюда отдельно:** создай объект `const counts = { cappuccino: 0, toast: 0, croissant: 0, smoothie: 0 };` и обновляй элемент `document.getElementById('qty-' + id).textContent = counts[id];`.
2. **Оживи кнопки `−`:** проверяй `if (counts[id] > 0)`, чтобы количество не ушло в минус.
3. **Скидка 10% от 150 kr:** внутри `updateCartUI()` проверь условие.

На этом уровне `counts` — источник всех чисел. Теперь кнопки `+` и `−` меняют только `counts[id]` (по-прежнему не ниже 0). В `updateCartUI()` сначала обнули `totalItems` и `subtotal`, затем пройдись по `Object.keys(MENU)`: обнови каждый `qty-*`, прибавь `counts[id]` к количеству и `counts[id] * MENU[id].price` к сумме. Не оставляй старое прибавление суммы в обработчиках: иначе две версии корзины начнут расходиться.

Для «Очистить корзину» выставь `counts[id] = 0` для всех блюд и вызови `updateCartUI()`. Проверь: нажми `+` пару раз, очисти корзину и снова нажми `+`. Должно появиться ровно одно блюдо.

<details>
<summary>Подсказка для скидки в updateCartUI()</summary>

```js
const hasDiscount = subtotal >= DISCOUNT_AT;
const finalTotal = hasDiscount ? Math.round(subtotal * 0.9) : subtotal;

discountBannerEl.classList.toggle('active', hasDiscount);
discountBannerEl.textContent = hasDiscount
  ? "Скидка 10% применена"
  : "До скидки осталось " + (DISCOUNT_AT - subtotal) + " kr";
finalPriceEl.textContent = finalTotal + ' kr';
```

Проверь скидку: три смузи по 55 kr дают 165 kr, цена со скидкой — 149 kr (округление до целой кроны). Убери один смузи: итог снова 110 kr, скидки нет.

</details>

---

## Уровень 3 · Продвинутый

1. **Чек в корзине (`#receiptList`):** собирай строки только для блюд, где `counts[id] > 0` (или пиши «Корзина пока пуста», если все по нулям).
2. **Фильтр меню (`.filter-btn`):** при клике на кнопку читай `btn.dataset.filter` (`all`, `food`, `drink`) и добавляй/убирай класс `hidden` у карточек `.item-card` по их `card.dataset.category`.
3. **Память в браузере (`localStorage`):** сохраняй `counts` через `localStorage.setItem('cafe_cart', JSON.stringify(counts))` и загружай при старте страницы.

После восстановления загружай только известные ключи из `MENU` с целым неотрицательным количеством; если сохранение испорчено или недоступно, начни с пустой корзины. Затем вызови `updateCartUI()` для выбранных блюд, суммы, скидки и чека. Сохраняй изменения и после очистки, чтобы удалённые блюда не вернулись после перезагрузки.

---

## Как сохранить изменения в Git

- **Если ты создал свою копию через «Use this template»** и склонировал её:
  ```bash
  git status
  git add .
  git commit -m "Сделал мини-кафе"
  git push
  ```
- **Если ты клонировал без копии (только локально):** команда `git push` выдаст ошибку прав, и это нормально — твоя работа всё равно сохранена на твоём ноутбуке.
