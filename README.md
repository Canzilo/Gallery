# 🖼️ Галерея искусства

Веб-приложение-галерея, реализованное в рамках итогового задания.  
Проект выполнен на **Vue 3** с использованием **Vue Router**, **Pinia**, **Axios** и **json-server**.

## Возможности

- Просмотр 9 картин в виде галереи (сетка 3×3)
- Клик по карточке → переход на страницу с детальным описанием картины
- Динамические маршруты: `/painting/:id`
- Данные загружаются из `db.json` через REST API, созданный `json-server`
- Разделение на компоненты: `Header`, `Footer`, `Main`, `PaintingCard`
- Полностью адаптивная вёрстка

## Технологии

- Vue 3 (Composition API)
- Vue Router 4
- Pinia (глобальное хранилище)
- Axios (HTTP-запросы)
- json-server (фейковый REST API)
- Vite (сборка)
- CSS Grid / Flexbox

## Установка и запуск

### 1. Клонируйте репозиторий (или просто скопируйте файлы проекта)

```bash
git clone <url-репозитория>
cd art-gallery

### 2. Установите зависимости

```bash
npm install

### 3. Запустите json-server (отдельный терминал)

```bash
npx json-server --watch db.json --port 3000

Сервер будет доступен по адресу: http://localhost:3000/paintings

### 4. Запустите приложение Vue (второй терминал)

```bash
npm run dev

Перейдите по адресу, указанному в терминале (обычно http://localhost:5173)

## Структура проекта

art-gallery/
├── db.json                     # файл с данными картин
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── App.vue
│   ├── main.js
│   ├── components/
│   │   ├── Header.vue
│   │   ├── Footer.vue
│   │   ├── Main.vue
│   │   └── PaintingCard.vue
│   ├── pages/
│   │   ├── GalleryPage.vue
│   │   └── PaintingPage.vue
│   ├── router/
│   │   └── index.js
│   └── store/
│       └── paintingsStore.js

## Возможные проблемы

Ошибка Network Error – не запущен json-server или он работает на другом порту. Запустите его в отдельном терминале и проверьте URL в store/paintingsStore.js.

Не найдены компоненты – убедитесь, что все папки и файлы созданы в точном соответствии со структурой выше.

Пустая галерея – проверьте, что db.json содержит массив paintings из 9 объектов.

## Лицензия

Проект создан в учебных целях.
# Gallery
