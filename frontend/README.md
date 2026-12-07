# Frontend

Фронтенд сайта парка на React, Vite и TypeScript.

## Стек

- React
- Vite
- TypeScript
- Feature-Sliced Design
- React Router
- REST API
- Tailwind CSS

## Запуск

```bash
npm install
npm run dev
```

Запросы к `/api` проксируются на `http://localhost:3000`. Адрес API можно
переопределить переменной `VITE_API_URL`.

## Структура

```text
src/
├── app/       # Инициализация приложения, роутер и глобальные стили
├── pages/     # Страницы маршрутов
├── widgets/   # Крупные самостоятельные блоки интерфейса
├── features/  # Пользовательские сценарии
├── entities/  # Бизнес-сущности
└── shared/    # Переиспользуемые API, UI и утилиты
```
