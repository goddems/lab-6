# Лабораторна робота №6 — Перший API на Nest.js

## Опис

Task Manager API — серверний застосунок на Nest.js для управління задачами (в пам’яті).

Підтримує:
- отримання списку задач
- фільтрацію задач за статусом
- отримання задачі за `id`
- створення задачі
- видалення задачі

## Ендпоінти

| Метод  | URL | Опис |
| ------ | --- | ---- |
| GET | `/tasks` | Отримати всі задачі |
| GET | `/tasks/search?status=...` | Фільтрація за статусом |
| GET | `/tasks/:id` | Отримати задачу за `id` |
| POST | `/tasks` | Створити нову задачу |
| DELETE | `/tasks/:id` | Видалити задачу |

## Параметри задачі

`POST /tasks` приймає JSON:
- `title: string`
- `description?: string`
- `priority: "low" | "medium" | "high"`

Створена задача автоматично матиме:
- `status: "pending"`
- `id: Date.now().toString()`
- `createdAt: new Date().toISOString()`

## Запуск

1. Скопіюйте `.env.example` у `.env`
2. Встановіть залежності: `npm install`
3. Запустіть: `npm run start:dev`

Після старту API доступне за адресою:
- `http://localhost:3000`

## Приклади curl

```bash
curl http://localhost:3000/tasks
curl "http://localhost:3000/tasks/search?status=pending"
curl http://localhost:3000/tasks/1

curl -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d "{\"title\": \"Нова задача\", \"description\": \"Опис\", \"priority\": \"medium\"}"

curl -X DELETE http://localhost:3000/tasks/1
