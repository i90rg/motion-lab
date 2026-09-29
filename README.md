# Motion Lab — анимации и переходы в вебе

**Live-демо:** https://fav3r.github.io/motion-lab/

Учебный сайт про веб-анимацию: CSS transitions, `@keyframes`,
JavaScript (requestAnimationFrame, Web Animations API, IntersectionObserver) и библиотека GSAP.
Вёрстка выполнена на CSS-фреймворке **Semantic UI** с кастомными стилями по методологии БЭМ.

## Страницы

| Файл | Содержание |
| --- | --- |
| `index.html` | Главная: о сайте, зачем нужна анимация, карточки разделов |
| `transitions.html` | CSS-переходы: синтаксис, таблица свойств, функции плавности, пример |
| `keyframes.html` | CSS-анимации: `@keyframes`, свойства `animation`, примеры |
| `javascript.html` | requestAnimationFrame, Web Animations API, IntersectionObserver |
| `gsap.html` | GSAP: подключение, методы, таймлайн, ScrollTrigger, видеоурок |
| `comparison.html` | Сравнительная таблица, производительность, что выбрать |
| `gallery.html` | Галерея с фильтром и модальным окном |
| `contacts.html` | Форма обратной связи, контакты, вопросы и ответы |

На каждой странице есть `<header>` с логотипом и меню (бургер на экранах меньше 992px), `<main>`,
`<aside>` (содержание страницы, ссылки, подписка; в галерее — фильтр) и `<footer>`.

## Технологии

- HTML5 (семантическая разметка, валидна по W3C Nu Validator)
- CSS3: свои стили в `css/style.css` (БЭМ, переменные, Grid/Flexbox, `@keyframes`)
- [Semantic UI 2.5](https://semantic-ui.com/) — сетка, меню, карточки, таблицы, формы, аккордеон, модальное окно
- JavaScript + jQuery 3.7 (нужен для Semantic UI)
- [GSAP 3.12](https://gsap.com/) + ScrollTrigger
- Изображения: WebP + JPEG в трёх размерах (480/800/1200), `<picture>`, `srcset`, `sizes`, `loading="lazy"`

## Адаптивность

Подход **mobile-first**. Контрольные точки совпадают с сеткой Semantic UI:

- мобильные — до 767px (одна колонка, бургер-меню);
- планшеты — от 768px (сайдбар под контентом в две колонки, галерея в 2 колонки);
- десктопы — от 992px (горизонтальное меню, сайдбар справа, галерея в 3 колонки).

## Структура

```
├── index.html … contacts.html   # 8 страниц
├── css/style.css                # исходные кастомные стили
├── css/style.min.css            # минифицированная версия (подключена на страницах)
├── js/main.js                   # исходный JS
├── js/main.min.js               # минифицированная версия
└── img/                         # оптимизированные изображения и favicon
```

## Запуск локально

Сборка не требуется — это статический сайт. Библиотеки загружаются с CDN (cdnjs), нужен интернет.

```bash
git clone https://github.com/FAV3R/motion-lab.git
cd motion-lab
python -m http.server 8080
```

Откройте http://localhost:8080. Можно также просто открыть `index.html` в браузере.

Пересборка минифицированных файлов после правок:

```bash
npx clean-css-cli -O1 -o css/style.min.css css/style.css
npx terser js/main.js -c -m -o js/main.min.js
```

## Деплой

GitHub Pages: *Settings → Pages → Deploy from a branch → `main` / `(root)`*.

## Автор

Гоглев Игорь Олегович, группа 335, 2026.
