# Перечень изменений (CHANGES)

## Добавленные файлы
- `src/modules/trashModule.js` — чистые функции бизнес-логики корзины (`moveToTrash`, `restoreFromTrash`, `deletePermanently`, `formatDeletedAt`).
- `src/components/TrashView.jsx` — React-компонент экрана корзины с отображением даты удаления, статуса и кнопок «Восстановить» / «Удалить окончательно».
- `tests/trashModule.test.js` — автоматизированные модульные тесты.
- `tests/TESTING.md` — тестовые сценарии и протокол проверки.
- `test-data/sample-tasks.json` — корректные, граничные и ошибочные тестовые данные.
- `README.md`, `TASK.md`, `BASELINE.md`, `docs/CHANGES.md` — документация репозитория.

## Изменённые файлы
- `src/App.jsx` — добавлены состояния `trash` и `activeView`, переключатель экранов «Задачи» / «Корзина», перенаправление `deleteTask` в `moveToTrash`, обработчики восстановления и окончательного удаления с подтверждением `window.confirm`.

## Соответствие требованиям варианта 5
Все требования индивидуального задания выполнены в полном объёме; исходный функционал Todo React сохранён без регрессий.
## Исправления по результатам проверки
- В `src/modules/trashModule.js` добавлен возврат кодов ошибок `INVALID_INPUT`, `NOT_FOUND` и `DUPLICATE_ID`.
- В `restoreFromTrash()` при совпадении `id` с задачей в `tasks` возвращается `DUPLICATE_ID`, а запись сохраняется в корзине `trash`.
- В `src/App.jsx` и `src/components/TrashView.jsx` подключено состояние `trashError` для вывода ошибки конфликта `id` и передача названия задачи в диалог подтверждения окончательного удаления.
- В `tests/trashModule.test.js` добавлен тест сценария В3; все 6 модульных тестов, `npm run lint` и `npm run build` проходят без ошибок.