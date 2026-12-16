# 5 · JavaScript · + / − / 0

**[Счётчик → ru/counter.html](ru/counter.html)** · Открой файл в браузере и в VS Code. Кафе (index.html) не нужно.

**[Лічильник → uk/counter.html](uk/counter.html)** · Відкрий файл у браузері та VS Code. Кафе (index.html) не потрібне.

**[Counter → en/counter.html](en/counter.html)** · Open the file in your browser and in VS Code. Skip the café (index.html).

**[Teller → nb/counter.html](nb/counter.html)** · Åpne filen i nettleseren og i VS Code. Du trenger ikke kaféen (index.html).

```sh
git clone https://github.com/avedevelop/vg1-cafe-cart.git
```

---

<details>
<summary>Дополнительно · Додатково · Optional · Ekstra: Café</summary>

# School Café Order · VG1 IM (`vg1-cafe-cart`)

Язык / Мова / Language / Språk: [Русский](#русский) | [Українська](#українська) | [English](#english) | [Norsk bokmål](#norsk-bokmål)

---

## Какую папку открыть (выбери свой язык)

Внутри папки лежит уже готовая страница (`index.html`), стили (`style.css`), файл для кода (`app.js`) и подробная пошаговая инструкция с подсказками:

- [Русский → `ru/README.md`](ru/README.md)
- [Українська → `uk/README.md`](uk/README.md)
- [English → `en/README.md`](en/README.md)
- [Norsk bokmål → `nb/README.md`](nb/README.md)

---

## Русский

### Два способа работать с проектом

1. **Способ 1 (своя копия на GitHub, чтобы работал `git push`):**
   - Нажми зелёную кнопку **«Use this template» → «Create a new repository»** наверху этой страницы.
   - У тебя создастся **твой собственный** репозиторий с этим проектом.
   - Склонируй **свою** ссылку:
     ```bash
     git clone https://github.com/<твой-ник>/vg1-cafe-cart.git
     cd vg1-cafe-cart/ru
     ```
   - Теперь в конце можно делать `git add .`, `git commit -m "..."` и `git push` — всё улетит в твой GitHub.

2. **Способ 2 (просто скачать к себе на ноутбук, без `git push`):**
   - Если не хочется создавать копию на GitHub, можешь сразу склонировать этот репозиторий:
     ```bash
     git clone https://github.com/avedevelop/vg1-cafe-cart.git
     cd vg1-cafe-cart/ru
     ```
   - **Почему здесь нельзя делать `git push`?** Это чужой (наш общий) репозиторий, и GitHub не даст в него записать (`403 Permission denied`). Работать локально, проверять сайт в браузере и коммитить к себе на ноутбук можно, просто `git push` не нужен.

### С чего начать после скачивания

Открой `ru/index.html` в браузере и загляни в [ru/README.md](ru/README.md) — там пошагово расписано, куда нажать и с какой строки `ru/app.js` начать, плюс есть раскрывающиеся подсказки.

---

## Українська

### Два способи працювати з проєктом

1. **Спосіб 1 (власна копія на GitHub, щоб працював `git push`):**
   - Натисни зелену кнопку **«Use this template» → «Create a new repository»** вгорі цієї сторінки.
   - У тебе з’явиться **твій власний** репозиторій із цим проєктом.
   - Склонуй **своє** посилання:
     ```bash
     git clone https://github.com/<твій-нік>/vg1-cafe-cart.git
     cd vg1-cafe-cart/uk
     ```
   - Тоді наприкінці можна виконати `git add .`, `git commit -m "..."` і `git push` — усе збережеться на твоєму GitHub.

2. **Спосіб 2 (просто завантажити на ноутбук, без `git push`):**
   - Якщо не хочеться створювати копію на GitHub, можеш одразу клонувати цей репозиторій:
     ```bash
     git clone https://github.com/avedevelop/vg1-cafe-cart.git
     cd vg1-cafe-cart/uk
     ```
   - **Чому тут не можна робити `git push`?** Це чужий репозиторій-шаблон, і GitHub заблокує запис (`403 Permission denied`). Працювати локально та тестувати сайт у браузері можна без проблем, просто `git push` тут не потрібен.

### З чого почати після завантаження

Відкрий `uk/index.html` у браузері та подивись [uk/README.md](uk/README.md) — там покроково показано, з якого рядка `uk/app.js` почати, та є підказки, які можна розгорнути.

---

## English

### Two ways to work with this project

1. **Option 1 (your own GitHub copy so `git push` works):**
   - Click the green **«Use this template» → «Create a new repository»** button at the top of this page.
   - That creates **your own** repository with all starter files.
   - Clone **your own** URL:
     ```bash
     git clone https://github.com/<your-username>/vg1-cafe-cart.git
     cd vg1-cafe-cart/en
     ```
   - When done, `git add .`, `git commit -m "..."`, and `git push` will push straight to your GitHub.

2. **Option 2 (local only, without `git push`):**
   - If you prefer not to create a new repository on GitHub, clone this repo directly:
     ```bash
     git clone https://github.com/avedevelop/vg1-cafe-cart.git
     cd vg1-cafe-cart/en
     ```
   - **Why can’t you `git push` here?** This is a shared template repository you don’t have write access to (`403 Permission denied`). You can still edit everything locally and preview in the browser — just skip `git push`.

### Where to start

Open `en/index.html` in your browser and read [en/README.md](en/README.md) for a step-by-step walkthrough and expandable hints.

---

## Norsk bokmål

### To måter å jobbe med prosjektet på

1. **Alternativ 1 (din egen kopi på GitHub så `git push` virker):**
   - Klikk den grønne knappen **«Use this template» → «Create a new repository»** øverst på denne siden.
   - Da får du **ditt eget** repo med startprosjektet.
   - Klon **din egen** lenke:
     ```bash
     git clone https://github.com/<ditt-brukernavn>/vg1-cafe-cart.git
     cd vg1-cafe-cart/nb
     ```
   - Da kan du gjøre `git add .`, `git commit -m "..."` og `git push` rett til din egen GitHub.

2. **Alternativ 2 (kun lokalt på PC-en, uten `git push`):**
   - Hvis du ikke vil lage et nytt repo på GitHub, kan du klone dette direkte:
     ```bash
     git clone https://github.com/avedevelop/vg1-cafe-cart.git
     cd vg1-cafe-cart/nb
     ```
   - **Hvorfor kan du ikke kjøre `git push` her?** Dette er et felles mal-repo du ikke har skrivetilgang til (`403 Permission denied`). Du kan fint redigere og teste lokalt i nettleseren — bare hopp over `git push`.

### Hvor skal jeg begynne?

Åpne `nb/index.html` i nettleseren og se i [nb/README.md](nb/README.md) for steg-for-steg veiledning og hint.

</details>
