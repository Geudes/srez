# Coworking API (lab-8)

REST API для коворкинга: зоны (`Space`), бронирования (`Booking`), отзывы (`Review`), пользователи с ролями (`guest`, `client`, `manager`, `admin`), JWT (access + refresh).

Стек и стиль как в примере `groups_2-6/2026-04-17/ads`: Node.js, Express, Sequelize, SQLite.

## Требования

- Node.js 18+

## Установка и запуск

```bash
cd labs/lab-8/back
cp .env.example .env
npm install
npm run migrate
npm run seed
npm run dev
```

По умолчанию сервер: `http://localhost:3008`. Проверка:

```bash
curl -s http://localhost:3008/health
```

## Учётные записи после сида

| Email | Пароль | Роль |
|--------|--------|------|
| admin@example.com | admin123 | admin |
| manager@example.com | manager123 | manager |
| client@example.com | client123 | client |

## Миграции и сиды

- **`npm run migrate`** — подключение к БД и `sequelize.sync()` (создание/обновление таблиц под модели, без `force: true`, данные не затираются).
- **`npm run seed`** — тестовые пользователи, зоны, брони, отзывы (идемпотентно через `findOrCreate` где возможно).

Файл SQLite: `labs/lab-8/back/database.sqlite` (в `.gitignore`).

## Основные эндпоинты

| Метод | Путь | Описание |
|--------|------|----------|
| GET | `/health` | Проверка работы |
| POST | `/auth/register` | Регистрация (`email`, `password`, `name`) → роль `client` |
| POST | `/auth/login` | Вход |
| POST | `/auth/refresh` | Обновление access-токена по `refreshToken` |
| POST | `/auth/logout` | Выход (очистка refresh-токенов), нужен `Authorization: Bearer` |
| GET | `/users/me` | Профиль |
| PATCH | `/users/me` | Обновление профиля (`name`, `email`, `password`) |
| GET | `/users` | Список пользователей (поиск `?search=`), только **admin** |
| PATCH | `/users/:id` | Смена `role`, `isActive`, только **admin** |
| GET | `/spaces/popular?limit=3` | Популярные зоны по рейтингу |
| GET | `/spaces` | Каталог: фильтры `zoneType`, `minPrice`, `maxPrice`, `minCapacity`, сортировка `sort=price_asc\|price_desc\|rating_desc\|id_asc` |
| GET | `/spaces/:id` | Зона по id |
| POST/PUT/DELETE | `/spaces`, `/spaces/:id` | CRUD зон, только **admin** |
| GET | `/bookings` | **client** — свои брони; **manager/admin** — все (фильтр `?status=pending` и т.д.) |
| POST | `/bookings` | Создать бронь (`spaceId`, `date`, `timeFrom`, `timeTo`, `comment`) — **client** (и manager/admin) |
| PATCH | `/bookings/:id/cancel` | Отмена, пока `pending`, владелец или manager/admin |
| PATCH | `/bookings/:id/status` | `approved` / `rejected` — **manager** или **admin** |
| GET | `/reviews?spaceId=` | Публичный список отзывов (без скрытых) |
| GET | `/reviews/manage?spaceId=` | Все отзывы по зоне, **manager/admin** |
| POST | `/reviews` | Один отзыв на зону на пользователя — **client** (и manager/admin) |
| PATCH | `/reviews/:id` | Модерация: `{ "isHidden": true }` — **manager/admin** |
| DELETE | `/reviews/:id` | Удаление отзыва — **manager/admin** |

Заголовок авторизации: `Authorization: Bearer <accessToken>`.

## Примеры (curl)

Логин клиента:

```bash
curl -s -X POST http://localhost:3008/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"client@example.com","password":"client123"}'
```

Список зон с фильтром:

```bash
curl -s "http://localhost:3008/spaces?zoneType=open-space&sort=rating_desc"
```

Создание брони (подставьте токен из ответа login):

```bash
curl -s -X POST http://localhost:3008/bookings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{"spaceId":1,"date":"2026-06-01","timeFrom":"09:00","timeTo":"11:00","comment":"Тест"}'
```
