# Express + Passport Auth Server
🚀 Запуск

Клонувати або створити папку проєкту

git clone <home-work-63>
cd <test63>


Встановити залежності

npm install


Створити .env у корені проєкту:

PORT=3000
SESSION_SECRET=твій_секрет
NODE_ENV=development
TRUST_PROXY=false


Створити папку data та файл db.json:

mkdir data
echo '{"users":[]}' > data/db.json


Запустити сервер

npx nodemon server.js


Сервер запуститься на: http://localhost:3000

📦 Маршрути
1️⃣ Реєстрація

POST /register

Body → x-www-form-urlencoded

email: test@gmail.com
password: 12345
displayName: Test User


У відповідь:

{
  "message": "Registered and logged in",
  "user": { "id": "...", "email": "...", "displayName": "..." }
}

2️⃣ Логін

POST /login

Body → x-www-form-urlencoded

email: test@gmail.com
password: 12345


У відповідь:

{
  "message": "Logged in",
  "user": { "id": "...", "email": "...", "displayName": "..." }
}

3️⃣ Захищений маршрут

GET /protected

Потрібно бути залогіненим (сесія у cookies)

У відповідь:

{ "message": "Welcome to protected route, test@gmail.com" }

4️⃣ Вихід

GET /logout

Видаляє сесію

У відповідь:

{ "message": "Logged out" }
