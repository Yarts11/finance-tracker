# Мои финансы: сервис учёта личных финансов (Вариант 2)

Одностраничное приложение на React для учёта доходов и расходов. На главной странице находится дашборд: сводка баланса, панель фильтров и лента операций с живым поиском. Операции можно добавлять, просматривать, редактировать и удалять, а раздел «Аналитика» показывает суммы и доли расходов и доходов по категориям. Данные хранятся в `localStorage`, а загрузка и поиск идут через асинхронный mock-API с задержкой и отменой устаревших запросов.

## Технологический стек

- React 19, react-dom 19
- Vite 8, @vitejs/plugin-react
- react-router-dom 7
- JavaScript (ES2023+), CSS Modules, CSS Grid, Flexbox, CSS-переменные
- oxlint (линтер)
- Fetch-подобный mock-API с `AbortController`, `localStorage`
- Git / GitHub

## Реализованный функционал и карта маршрутов

| Маршрут | Страница |
|---|---|
| `/` | Дашборд: сводка по выборке, фильтры, лента операций |
| `/transaction/:id` | Детальная страница операции: просмотр, редактирование, удаление, возврат назад |
| `/add` | Форма добавления новой операции |
| `/analytics` | Суммы и доли (%) расходов и доходов по категориям |
| `*` | Страница 404 |

Ключевые возможности:

- живой поиск по названию и заметке (`useDebounce` 300 мс + `AbortController`);
- фильтры: тип (все / доход / расход), категория, статус (проведена / запланирована), диапазон сумм «от/до» с валидацией (неотрицательность, min <= max);
- полный CRUD операций с сохранением в `localStorage`;
- расчёты в `useMemo`: баланс, доходы, расходы, суммы и доли категорий, формат через `toLocaleString('ru-RU')`;
- управляемая форма с `noValidate`, валидацией по `touched`/`onBlur`/`onSubmit`, счётчиком символов заметки (мягкий лимит 180) и атрибутами `aria-invalid`, `aria-describedby`, `role="alert"`;
- состояния загрузки: loading, error (с кнопкой «Повторить»), success, пустой список;
- адаптивная вёрстка (проверено на ширинах 375, 768, 1280 px), активный пункт меню подсвечивается.

## Структура проекта

```
src/
├── api/          mock-API (client.js) и стартовые данные (seedData.js)
├── components/   Layout, FilterBar, StatusView, TransactionCard, TransactionForm,
│                 SummaryCards, CategoryList, Badge (у каждого свой *.module.css)
├── context/      FinanceContext.jsx: состояние операций, CRUD, localStorage
├── hooks/        useDebounce.js
├── pages/        HomePage, DetailsPage, AddPage, AnalyticsPage, NotFoundPage
├── styles/       variables.css: переменные :root и базовый reset
└── utils/        validators.js, calculations.js, filters.js, formatters.js,
                  storage.js, constants.js
```

## Запуск

```bash
git clone <адрес-репозитория>
cd finance-tracker
npm install
cp .env.example .env      # необязательно: задержка mock-API
npm run dev               # запуск на http://localhost:5173
npm run lint              # oxlint: 0 ошибок
npm run build             # production-сборка в папку dist/
```

## Источник данных и ограничения

- Внешний API не используется: данные дают async mock-API (`src/api/client.js`) и стартовый набор операций (`src/api/seedData.js`). Задержка mock-API по умолчанию 400 мс, её можно изменить переменной `VITE_API_DELAY_MS` в `.env`.
- Чтобы увидеть состояние ошибки с кнопкой «Повторить», введите в поиск `!error`.
- Данные сохраняются в `localStorage` под ключом `finance-transactions`. Сбросить их можно кнопкой «Сбросить данные» в боковой панели или командой `localStorage.removeItem('finance-transactions')` в консоли браузера с последующей перезагрузкой страницы.
- Состояние фильтров не хранится в адресной строке: при возврате на дашборд фильтры сбрасываются.
- У операций нет изображений, поэтому SVG-заглушка в этом варианте не требуется.
