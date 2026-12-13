# Лабораторна робота №19 — Інтеграція сторонніх UI-бібліотек через CDN у проєкт «TechShop»

## 1. Мета роботи
Навчитися підключати та налаштовувати сторонні UI-бібліотеки (`Swiper`, `Lucide Icons`, `AOS`, `Toastify.js`) через мережі доставки контенту (CDN) без використання збирачів проєктів, дотримуватися коректного порядку завантаження CSS і JS, інтегрувати плагіни з динамічним DOM-рендерингом і CSS-змінними тем оформлення, а також забезпечувати безпечну ініціалізацію за принципом *graceful degradation*.

---

## 2. Фрагменти реалізації

### Підключення CDN-бібліотек у `index.html`
CSS-файли плагінів підключено у `<head>` **до** `assets/css/style.css`, а JS-скрипти — перед локальними модулями `orderService.js`, `uiPlugins.js` та `main.js` із фіксацією конкретних версій:

```html
<!-- У секції <head> перед style.css -->
<link rel="stylesheet" href="[https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css](https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css)" crossorigin="anonymous">
<link rel="stylesheet" href="[https://unpkg.com/aos@2.3.4/dist/aos.css](https://unpkg.com/aos@2.3.4/dist/aos.css)" crossorigin="anonymous">
<link rel="stylesheet" href="[https://cdn.jsdelivr.net/npm/toastify-js@1.12.0/src/toastify.min.css](https://cdn.jsdelivr.net/npm/toastify-js@1.12.0/src/toastify.min.css)" crossorigin="anonymous">
<link rel="stylesheet" href="./assets/css/style.css">

<!-- Перед закриваючим тегом </body> -->
<script src="[https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js](https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js)" crossorigin="anonymous"></script>
<script src="[https://unpkg.com/aos@2.3.4/dist/aos.js](https://unpkg.com/aos@2.3.4/dist/aos.js)" crossorigin="anonymous"></script>
<script src="[https://cdn.jsdelivr.net/npm/toastify-js@1.12.0/src/toastify.min.js](https://cdn.jsdelivr.net/npm/toastify-js@1.12.0/src/toastify.min.js)" crossorigin="anonymous"></script>
<script src="[https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js](https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js)" crossorigin="anonymous"></script>

<script src="./assets/scripts/orderService.js"></script>
<script src="./assets/scripts/uiPlugins.js"></script>
<script src="./assets/scripts/main.js"></script>
```

# Відповіді на контрольні запитання
Що таке CDN (Content Delivery Network) і які переваги та ризики має підключення UI-бібліотек через публічні CDN порівняно з локальним зберіганням файлів?
CDN — це географічно розподілена мережа серверів, яка доставляє статичні файли (CSS, JS, шрифти, зображення) користувачу з найближчого до нього вузла.

Переваги: швидке підключення без завантаження файлів у репозиторій, мінімальна затримка (latency) завдяки географічній близькості серверів, шанс кешування популярної бібліотеки в браузері користувача з інших сайтів, зменшення навантаження на власний сервер.

Ризики: залежність від доступності стороннього сервера (якщо CDN впаде або заблокується, плагіни не завантажаться), відсутність роботи в офлайн-режимі без локального кешу, потенційні ризики безпеки при компрометації CDN (вирішується через SRI).

Чому в URL CDN-посилань рекомендується явно фіксувати версію бібліотеки (наприклад, @11 або @2.3.4), а не використовувати тег @latest?
Тег @latest завжди віддає найсвіжіший реліз бібліотеки. Якщо автори випустять нову мажорну версію зі зміненим API або назвами CSS-класів (breaking changes), інтерфейс сайту зламається без будь-яких змін у нашому коді. Явна фіксація версії гарантує стабільність та передбачуваність роботи.

Для чого призначені атрибути integrity (Subresource Integrity, SRI) та crossorigin="anonymous" у тегах <link> та <script>?

integrity містить криптографічний хеш (наприклад, sha384-...) еталонного файлу. Браузер перевіряє хеш завантаженого ресурсу перед виконанням і блокує файл, якщо його вміст було підмінено або пошкоджено.

crossorigin="anonymous" вказує браузеру завантажувати ресурс через CORS без передачі облікових даних (cookies, заголовків авторизації) на сторонній домен — це обов'язкова умова для коректної роботи перевірки SRI.

Чому CSS-файли сторонніх бібліотек потрібно підключати у <head> перед власним style.css, а JS-файли бібліотек — перед локальними скриптами uiPlugins.js і main.js?

CSS: у таблицях стилів працює каскад — при однаковій специфічності селекторів перемагає правило, підключене пізніше. Розміщення style.css після CDN дозволяє перевизначати стандартні кольори та стилі плагінів нашими CSS-змінними тем.

JS: браузер виконує скрипти послідовно. До запуску uiPlugins.js і main.js глобальні об'єкти Swiper, AOS, lucide та Toastify уже мають бути завантажені та ініціалізовані в глобальній області видимості window.

Чому після динамічного оновлення списку товарів або кошика через innerHTML необхідно повторно викликати lucide.createIcons() та AOS.refresh()?
При початковому завантаженні сторінки lucide.createIcons() і AOS.init() обробляють лише ті вузли, які вже існують у DOM. Коли innerHTML перезаписує вміст #products-grid або #cartItemsContainer, у DOM з'являються нові теги <i data-lucide="..."> та елементи з data-aos, про які бібліотеки ще не знають. Повторний виклик конвертує нові іконки у <svg> та перераховує координати елементів для анімацій прокручування.

Навіщо обгортати ініціалізацію зовнішніх плагінів у перевірки на кшталт typeof window.Swiper !== 'undefined' (принцип graceful degradation)?
Якщо CDN тимчасово недоступний або заблокований розширенням браузера, глобальна змінна бібліотеки буде undefined. Без перевірки виклик new Swiper(...) спричинить помилку ReferenceError і зупинить виконання всього подальшого JavaScript-коду на сторінці. Перевірка забезпечує graceful degradation — плагін просто не запускається, але основний функціонал магазину (каталог, фільтри, кошик, форма замовлення) залишається повністю робочим.

У яких випадках доцільно використовувати готові рішення через CDN, а коли краще перейти на локальне встановлення пакетів через npm та збирач модулів?

CDN доцільний для прототипів, навчальних проєктів, невеликих лендингів або статичних сайтів без етапу збірки (build step), коли потрібно швидко підключити 1–4 легкі бібліотеки.

npm та збирачі (Vite, Webpack) кращі для великих вебзастосунків та командної розробки, оскільки дозволяють контролювати всі залежності у package-lock.json, використовувати tree-shaking (видалення невикористаного коду бібліотек), мініфікувати все в один бандл, писати на TypeScript і не залежати від зовнішніх CDN-серверів у продакшені.

### Оновлений інтерфейс «TechShop»
![Темна тема](./image.png)
![Світла тема](./image1.png)
### Toast-сповіщення Toastify після оформлення замовлення
![Сповіщення](./image2.png)