# 🚀 React Enterprise Boilerplate

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

Продакшн-готовый стартер для React-приложений с **enterprise-grade архитектурой**. Не просто «ещё один бойлерплейт» — здесь каждое решение осознанное и задокументированное.

## 📸 Скриншоты

<!-- TODO: Добавить скриншоты главной страницы, дашборда и формы логина -->

| Главная | Дашборд | Авторизация |
|---------|---------|-------------|
| ![Home](docs/screenshots/home.png) | ![Dashboard](docs/screenshots/dashboard.png) | ![Auth](docs/screenshots/auth.png) |

## ✨ Возможности

- 🔒 **Аутентификация** — JWT mock, auth guards, защищённые маршруты
- 🎨 **Тёмная тема** — определение системных настроек + ручной переключатель
- 📱 **Адаптивный дизайн** — мобильное меню, sidebar, responsive layout-ы
- 📋 **Формы** — React Hook Form + Zod валидация с типизацией
- 🔄 **Серверный стейт** — React Query с настроенным кешированием
- 🏪 **Клиентский стейт** — Zustand с persist middleware
- 🛡️ **Error Boundary** — перехват ошибок рендеринга с recovery UI
- ⚡ **Axios интерсепторы** — автоматическая инъекция токена, 401 → logout
- 🎯 **Строгий TypeScript** — strict mode, zero `any`, typed env variables

## 🏗️ Структура проекта

```
src/
├── app/                        # Каркас приложения
│   ├── routes/                 # Страницы (route per file)
│   │   ├── index.tsx           # Главная — лендинг с фичами
│   │   ├── dashboard.tsx       # Дашборд со статистикой
│   │   ├── auth/
│   │   │   ├── login.tsx       # Страница входа
│   │   │   └── register.tsx    # Страница регистрации
│   │   └── not-found.tsx       # 404 страница
│   ├── layouts/                # Layout-обёртки для групп страниц
│   │   ├── RootLayout.tsx      # Публичные страницы (header + footer)
│   │   ├── AuthLayout.tsx      # Авторизация (центрированная форма)
│   │   └── DashboardLayout.tsx # Дашборд (sidebar + header)
│   └── providers.tsx           # Композиция всех провайдеров
│
├── components/                 # Переиспользуемые компоненты
│   ├── ui/                     # UI-примитивы (Button, Input, Card...)
│   │   └── index.ts            # Barrel export для чистых импортов
│   ├── forms/                  # Компоненты форм (LoginForm, RegisterForm)
│   └── shared/                 # Общие компоненты (Header, Sidebar, Footer)
│
├── features/                   # Feature-based модули
│   ├── auth/                   # Всё, что связано с аутентификацией
│   │   ├── api.ts              # API вызовы (mock)
│   │   ├── store.ts            # Zustand store с persist
│   │   ├── hooks.ts            # useLogin, useRegister, useAuth
│   │   ├── types.ts            # Типы + Zod-схемы
│   │   └── guards/             # AuthGuard, GuestGuard
│   └── users/                  # Модуль пользователей
│       ├── api.ts              # CRUD через Axios
│       ├── hooks.ts            # React Query hooks
│       └── types.ts            # Типы
│
├── lib/                        # Инфраструктурные утилиты
│   ├── axios.ts                # Axios instance + interceptors
│   ├── query-client.ts         # React Query client config
│   └── utils.ts                # cn(), formatDate(), etc.
│
├── hooks/                      # Переиспользуемые хуки
│   ├── useMediaQuery.ts        # Подписка на CSS media query
│   ├── useDebounce.ts          # Дебаунс значения
│   ├── useLocalStorage.ts      # useState с localStorage sync
│   └── useClickOutside.ts      # Клик вне элемента
│
├── types/                      # Глобальные типы
│   ├── api.ts                  # ApiResponse<T>, PaginatedResponse<T>
│   └── global.d.ts             # ImportMeta расширения
│
├── config/                     # Конфигурация
│   ├── env.ts                  # Типизированные env-переменные через Zod
│   └── constants.ts            # Роуты, ключи, pagination defaults
│
├── styles/
│   └── index.css               # Tailwind + CSS variables для темы
│
├── App.tsx                     # Router setup
└── main.tsx                    # Entry point
```

### Почему такая структура?

| Паттерн | Зачем | Альтернатива |
|---------|-------|--------------|
| `features/` | Группировка по бизнес-домену, а не по типу файла | Flat structure — не масштабируется |
| `components/ui/` | UI Kit независим от бизнес-логики | Всё в `components/` — каша |
| `lib/` | Инфраструктура отдельно от бизнеса | Размазать по фичам — дублирование |
| `config/env.ts` | Fail fast при старте, а не при первом API-вызове | Сырые `import.meta.env` — нет валидации |
| Barrel exports | Чистые импорты `from '@/components/ui'` | Длинные пути — шум |

## 🚀 Быстрый старт

### Требования

- Node.js 18+
- npm 9+

### Установка

```bash
# Клонировать репозиторий
git clone https://github.com/your-username/react-enterprise-boilerplate.git
cd react-enterprise-boilerplate

# Установить зависимости
npm install

# Скопировать env-файл
cp .env.example .env

# Запустить dev-сервер
npm run dev
```

Приложение откроется на [http://localhost:3000](http://localhost:3000)

## ⚙️ Переменные окружения

| Переменная | Описание | По умолчанию |
|------------|----------|--------------|
| `VITE_API_URL` | URL бэкенд API | `http://localhost:8080/api` |
| `VITE_APP_NAME` | Название приложения | `React Enterprise Boilerplate` |
| `VITE_APP_ENV` | Окружение (`development` / `staging` / `production`) | `development` |

Все переменные валидируются через Zod при старте — если что-то не так, приложение упадёт сразу, а не после первого API-запроса.

## 📜 Скрипты

| Команда | Описание |
|---------|----------|
| `npm run dev` | Запуск dev-сервера (Vite, port 3000) |
| `npm run build` | Сборка для продакшна |
| `npm run preview` | Превью продакшн-сборки |
| `npm run lint` | Проверка ESLint |
| `npm run lint:fix` | Авто-исправление ESLint |
| `npm run format` | Форматирование Prettier |
| `npm run format:check` | Проверка форматирования |
| `npm run typecheck` | Проверка типов без сборки |
| `npm run validate` | Все проверки разом (types + lint + format) |

## 🏛️ Архитектурные решения

| Решение | Почему | Рассматривал |
|---------|--------|-------------|
| **Vite** | Мгновенный HMR, ESM-native, zero-config | CRA (мёртвый), Webpack (медленный) |
| **Zustand** | Минимальный API, нет бойлерплейта, persist из коробки | Redux Toolkit (оверинжиниринг для 90% случаев), Jotai (атомарный — другая парадигма) |
| **React Query** | Серверный стейт ≠ клиентский, кеширование, retry, stale-while-revalidate | SWR (меньше фич), самописный — зачем? |
| **React Hook Form** | Минимум ре-рендеров, uncontrolled by default | Formik (controlled, больше ре-рендеров) |
| **Zod** | Runtime + compile-time валидация, вывод типов из схемы | Yup (нет type inference), io-ts (переусложнён) |
| **Tailwind CSS** | Utility-first, zero CSS-in-JS runtime, design tokens из коробки | CSS Modules (нет design system), styled-components (runtime cost) |
| **Axios** | Interceptors, автоматическая инъекция токена, отмена запросов | fetch (нет interceptors нативно, больше бойлерплейта) |
| **React Router v7** | Стандарт де-факто, layout routes, guards через обёртки | TanStack Router (новый, меньше ecosystem) |

## 🔒 Аутентификация

Реализована mock-аутентификация для демонстрации архитектуры:

1. **Формы** — React Hook Form + Zod валидация
2. **Хранение** — JWT в localStorage (в продакшне — httpOnly cookies)
3. **Guards** — `AuthGuard` (только для авторизованных), `GuestGuard` (только для гостей)
4. **Interceptors** — автоматическая инъекция токена + 401 → logout

Для подключения реального бэкенда — замените функции в `features/auth/api.ts`.

## 🎨 Тёмная тема

- Определяет системные настройки через `prefers-color-scheme`
- Ручной переключатель с сохранением в localStorage
- Zustand store для реактивного обновления
- CSS-переменные для кастомизации

## 🤝 Contributing

1. Fork репозитория
2. Создайте feature branch (`git checkout -b feature/amazing-feature`)
3. Commit изменения (`git commit -m 'feat: add amazing feature'`)
4. Push в branch (`git push origin feature/amazing-feature`)
5. Откройте Pull Request

### Conventional Commits

Используем [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` — новая функциональность
- `fix:` — исправление бага
- `docs:` — изменения документации
- `style:` — форматирование (без изменения логики)
- `refactor:` — рефакторинг
- `test:` — добавление тестов
- `chore:` — обслуживание

## 📄 Лицензия

[MIT](LICENSE)

---

**Сделано с ❤️ и TypeScript**
