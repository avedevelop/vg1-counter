# School Café Order · VG1 IM (`vg1-cafe-cart`)

Язык / Мова / Language / Språk: [Русский](#русский) | [Українська](#українська) | [English](#english) | [Norsk bokmål](#norsk-bokmål)

Открой папку со своим языком (`ru/`, `uk/`, `en/` или `nb/`) — внутри готовый `index.html`, `style.css`, `app.js` с комментариями на выбранном языке и своя инструкция.

```
vg1-cafe-cart/
├── ru/   # Русский
├── uk/   # Українська
├── en/   # English
└── nb/   # Norsk bokmål
```

---

## Русский

### Как начать

1. Склонируй репозиторий (или сделай Fork в свой аккаунт, если хочешь пушить к себе):
   ```bash
   git clone https://github.com/avedevelop/vg1-cafe-cart.git
   cd vg1-cafe-cart/ru
   ```
2. Открой `ru/index.html` в браузере (или через Live Server в VS Code) и редактируй `ru/app.js`, `ru/index.html`, `ru/style.css`.

### Три уровня на выбор

1. **Уровень 1 (Старт):** подключи все кнопки `+` в `app.js` (через `document.querySelectorAll('.plus')`), оживи кнопку «Очистить корзину» и настрой названия, цены или цвета карточек под себя.
2. **Уровень 2 (База):** считай количество каждого товара (`#qty-<id>`), подключи кнопки `−` (не ниже `0`) и сделай скидку 10% при сумме от `150 kr`.
3. **Уровень 3 (Продвинутый):** выводи строки чека в `#receiptList`, оживи фильтр «Всё / Еда / Напитки» (`.filter-btn`) и сохраняй корзину в `localStorage`.

### Как отправить в GitHub

```bash
git status
git add .
git commit -m "Выполнил задания проекта кафе"
git push
```

---

## Українська

### Як почати

1. Склонуй репозиторій (або зроби Fork у свій акаунт, якщо хочеш пушити до себе):
   ```bash
   git clone https://github.com/avedevelop/vg1-cafe-cart.git
   cd vg1-cafe-cart/uk
   ```
2. Відкрий `uk/index.html` у браузері (або через Live Server у VS Code) та редагуй `uk/app.js`, `uk/index.html`, `uk/style.css`.

### Три рівні на вибір

1. **Рівень 1 (Старт):** підключи всі кнопки `+` в `app.js` (через `document.querySelectorAll('.plus')`), оживи кнопку «Очистити кошик» і підлаштуй назви, ціни або кольори карток.
2. **Рівень 2 (База):** рахуй кількість кожного товару (`#qty-<id>`), підключи кнопки `−` (не нижче `0`) та зроби знижку 10% при сумі від `150 kr`.
3. **Рівень 3 (Просунутий):** виводь рядки чека в `#receiptList`, оживи фільтр «Усе / Їжа / Напої» (`.filter-btn`) та зберігай кошик у `localStorage`.

### Як відправити в GitHub

```bash
git status
git add .
git commit -m "Виконав завдання проєкту кафе"
git push
```

---

## English

### Getting started

1. Clone the repository (or fork it to your own account before pushing):
   ```bash
   git clone https://github.com/avedevelop/vg1-cafe-cart.git
   cd vg1-cafe-cart/en
   ```
2. Open `en/index.html` in a browser (or via VS Code Live Server) and edit `en/app.js`, `en/index.html`, and `en/style.css`.

### Three levels to choose from

1. **Level 1 (Start):** wire all `+` buttons in `app.js` (`document.querySelectorAll('.plus')`), wire `Clear cart`, and customize item names, prices, or colors.
2. **Level 2 (Core):** track per-item counts (`#qty-<id>`), wire `−` buttons (never below `0`), and apply a 10% discount when `subtotal >= 150`.
3. **Level 3 (Advanced):** render itemized rows inside `#receiptList`, wire `All / Food / Drinks` (`.filter-btn`), and persist the cart in `localStorage`.

### Push to GitHub

```bash
git status
git add .
git commit -m "Complete cafe cart track"
git push
```

---

## Norsk bokmål

### Slik kommer du i gang

1. Klon repoet (eller lag en Fork på din egen konto hvis du vil pushe dit):
   ```bash
   git clone https://github.com/avedevelop/vg1-cafe-cart.git
   cd vg1-cafe-cart/nb
   ```
2. Åpne `nb/index.html` i nettleseren (eller med Live Server i VS Code) og rediger `nb/app.js`, `nb/index.html` og `nb/style.css`.

### Tre nivåer å velge mellom

1. **Nivå 1 (Start):** koble til alle `+`-knappene i `app.js` (`document.querySelectorAll('.plus')`), få «Tøm handlekurven» til å virke, og tilpass varenavn, priser eller farger.
2. **Nivå 2 (Basis):** hold styr på antall per vare (`#qty-<id>`), koble til `−`-knappene (ikke under `0`) og legg inn 10 % rabatt når `subtotal >= 150`.
3. **Nivå 3 (Viderekommen):** vis varelinjer i `#receiptList`, koble til filterknappene «Alle / Mat / Drikke» (`.filter-btn`) og lagre handlekurven i `localStorage`.

### Push til GitHub

```bash
git status
git add .
git commit -m "Fullførte skolekafé-oppgaven"
git push
```
