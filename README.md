# Motion Lab — анимации и переходы в вебе

**Live-демо:** https://fav3r.github.io/motion-lab/

Учебный многостраничный сайт-справочник по веб-анимации: CSS transitions, `@keyframes`,
JavaScript (requestAnimationFrame, Web Animations API, IntersectionObserver) и библиотека GSAP.
Вёрстка выполнена на CSS-фреймворке **Semantic UI** с кастомными стилями по методологии БЭМ.

## Страницы

| Файл | Содержание |
| --- | --- |
| `index.html` | Главная: зачем нужна анимация, принципы, карточки разделов |
| `transitions.html` | CSS transitions, таблица свойств, демо, анимация `height: auto` |
| `keyframes.html` | `@keyframes`, свойства `animation`, `steps()`, scroll-driven анимации |
| `javascript.html` | requestAnimationFrame, Web Animations API, IntersectionObserver |
| `gsap.html` | GSAP: твины, таймлайны, stagger, ScrollTrigger, видеоурок (RuTube) |
| `easing.html` | Функции плавности, гонка кривых, кривые GSAP, видеоурок |
| `performance.html` | Конвейер рендеринга, стоимость свойств, демо `left` vs `transform`, доступность |
| `comparison.html` | Сравнительная таблица CSS / WAAPI / GSAP, аккордеон, чек-лист |
| `gallery.html` | Галерея с фильтрами (сайдбар) и модальным окном |
| `contacts.html` | Форма обратной связи с валидацией, контакты, FAQ |

На каждой странице: `<header>` с логотипом и адаптивным меню (бургер < 992px), `<main>`,
`<aside>` (оглавление, совет, форма подписки / фильтры), `<footer>`.

## Технологии

- HTML5 (семантическая разметка, валидна по W3C Nu Validator)
- CSS3: кастомные стили `css/style.css` (БЭМ, CSS-переменные, Grid/Flexbox, `@keyframes`, `prefers-reduced-motion`)
- [Semantic UI 2.5](https://semantic-ui.com/) — сетка, меню, карточки, таблицы, формы, аккордеон, вкладки, модальные окна, шаги
- JavaScript (ES5, без сборки) + jQuery 3.7 (зависимость Semantic UI)
- [GSAP 3.12](https://gsap.com/) + ScrollTrigger
- Изображения: WebP + JPEG в трёх размерах (480/800/1200), `<picture>`, `srcset`, `sizes`, `loading="lazy"`

## Адаптивность

Подход **mobile-first**. Контрольные точки совпадают с сеткой Semantic UI:

- мобильные — до 767px (одна колонка, бургер-меню);
- планшеты — от 768px (сайдбар под контентом в две колонки, сетки по 2–3 элемента);
- десктопы — от 992px (горизонтальное меню, липкий сайдбар справа).

## Структура

```
├── index.html … contacts.html   # 10 страниц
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
