🚀 Notes API

REST API для управления заметками с авторизацией, бизнес-логикой и очередями задач.

📌 Описание

Notes API — это backend-приложение, построенное на Node.js + TypeScript, которое реализует полноценную систему работы с заметками:

регистрация и авторизация пользователей
управление заметками (CRUD)
фильтрация, поиск и сортировка
система ролей
очереди задач (BullMQ)
кеширование (Redis)
документация (Swagger)
тестирование
🛠️ Stack
Node.js
TypeScript
Express
PostgreSQL
Prisma
Redis
BullMQ
Zod
Swagger (OpenAPI)
JWT Auth
🔐 Аутентификация

Реализовано:

Register
Login
Refresh Token
Logout

Используется:

Access Token
Refresh Token
Role-based access control
⚙️ Основные возможности
📝 Notes
Создание заметки
Получение списка заметок
Получение одной заметки
Обновление
Удаление
🔍 Фильтрация и поиск
Pagination (page, limit)
Search (title, content)
Sort (createdAt)
🧠 Бизнес-логика
Привязка заметок к пользователю
Ограничение доступа
Работа с ролями
Возможность расширения (архивация, статусы и т.д.)
⚡ Очереди (BullMQ)
Фоновая обработка задач
Масштабируемая архитектура
🧊 Redis
Кеширование
Хранение refresh токенов
Улучшение производительности
🛡️ Валидация и ошибки
Валидация через Zod
validationMiddleware
Централизованный обработчик ошибок
📄 Документация API

Swagger доступен по адресу:

http://localhost:3000/api-docs
📦 Установка и запуск
git clone https://github.com/arturarzumanyan300-afk/Notes Api.git

▶️ Запуск
npm run dev
🧪 Тестирование

Проект покрыт тестами (укажи свой инструмент, если хочешь):

unit tests
integration tests

👨‍💻 Автор

Артур Арзуманян
📧 arturarzumanyan300@gmail.com
📍 Ереван
