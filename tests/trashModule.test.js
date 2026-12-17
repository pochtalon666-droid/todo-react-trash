import test from "node:test";
import assert from "node:assert/strict";
import {
  moveToTrash,
  restoreFromTrash,
  deletePermanently,
  formatDeletedAt,
} from "../src/modules/trashModule.js";

const initialTasks = [
  { id: "todo-0", name: "Eat", completed: true },
  { id: "todo-1", name: "Sleep", completed: false },
];

test("TC-01/TC-02: moveToTrash переносит задачу в корзину с датой удаления", () => {
  const fixedDate = "2026-12-17T10:00:00.000Z";
  const res = moveToTrash(initialTasks, [], "todo-0", fixedDate);

  assert.equal(res.changed, true);
  assert.equal(res.tasks.length, 1);
  assert.equal(res.trash.length, 1);
  assert.deepEqual(res.trash[0], {
    id: "todo-0",
    name: "Eat",
    completed: true,
    deletedAt: fixedDate,
  });
});

test("TC-03: restoreFromTrash возвращает задачу с прежним id и без deletedAt", () => {
  const moved = moveToTrash(initialTasks, [], "todo-1", "2026-12-17T10:00:00.000Z");
  const restored = restoreFromTrash(moved.tasks, moved.trash, "todo-1");

  assert.equal(restored.changed, true);
  assert.equal(restored.trash.length, 0);
  assert.equal(restored.tasks.length, 2);
  const task = restored.tasks.find((t) => t.id === "todo-1");
  assert.deepEqual(task, { id: "todo-1", name: "Sleep", completed: false });
  assert.equal("deletedAt" in task, false);
});

test("TC-04: deletePermanently удаляет задачу из корзины", () => {
  const moved = moveToTrash(initialTasks, [], "todo-1", "2026-12-17T10:00:00.000Z");
  const deleted = deletePermanently(moved.trash, "todo-1");

  assert.equal(deleted.changed, true);
  assert.equal(deleted.trash.length, 0);
});

test("TC-07: ошибочный id не изменяет состояние", () => {
  const res = moveToTrash(initialTasks, [], "unknown-id");
  assert.equal(res.changed, false);
  assert.equal(res.tasks.length, 2);
  assert.equal(res.trash.length, 0);
});

test("formatDeletedAt корректно обрабатывает невалидную дату", () => {
  assert.equal(formatDeletedAt("not-a-date"), "Дата не указана");
  assert.equal(formatDeletedAt(""), "Дата не указана");
});
