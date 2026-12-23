import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  moveToTrash,
  restoreFromTrash,
  deletePermanently,
  formatDeletedAt,
} from "../src/modules/trashModule.js";

const sampleData = JSON.parse(
  readFileSync(new URL("../test-data/sample-tasks.json", import.meta.url), "utf8")
);
const TASKS = sampleData.initialTasks;

test("Б1/Б2: moveToTrash переносит задачу в корзину с датой удаления", () => {
  const m = moveToTrash(TASKS, [], "todo-0", "2026-12-18T10:15:30.000Z");
  assert.equal(m.changed, true);
  assert.equal(m.error, null);
  assert.equal(m.tasks.length, 2);
  assert.equal(m.trash.length, 1);
  assert.equal(m.trash[0].id, "todo-0");
});

test("В1/В2: restoreFromTrash возвращает задачу с прежним id и без deletedAt", () => {
  const m = moveToTrash(TASKS, [], "todo-0", "2026-12-18T10:15:30.000Z");
  const r = restoreFromTrash(m.tasks, m.trash, "todo-0");
  assert.equal(r.changed, true);
  assert.equal(r.error, null);
  assert.equal(r.trash.length, 0);
  assert.deepStrictEqual(
    r.tasks.find((t) => t.id === "todo-0"),
    { id: "todo-0", name: "Eat", completed: true }
  );
});

test("В3: restoreFromTrash при дубликате id возвращает DUPLICATE_ID и сохраняет запись в корзине", () => {
  const m = moveToTrash(TASKS, [], "todo-0", "2026-12-18T10:15:30.000Z");
  const tasksWithDup = [...m.tasks, sampleData.boundaryCases.duplicateTask];
  const r = restoreFromTrash(tasksWithDup, m.trash, "todo-0");
  assert.equal(r.changed, false);
  assert.equal(r.error, "DUPLICATE_ID");
  assert.equal(r.trash.length, 1);
  assert.equal(r.trash[0].id, "todo-0");
});

test("В5: deletePermanently удаляет задачу из корзины", () => {
  const m = moveToTrash(TASKS, [], "todo-1", "2026-12-18T10:15:30.000Z");
  const d = deletePermanently(m.trash, "todo-1");
  assert.equal(d.changed, true);
  assert.equal(d.error, null);
  assert.equal(d.trash.length, 0);
});

test("Б4/Б5: ошибочный и пробельный id возвращают NOT_FOUND и INVALID_INPUT", () => {
  const notFound = moveToTrash(TASKS, [], sampleData.invalidCases.unknownId);
  assert.equal(notFound.changed, false);
  assert.equal(notFound.error, "NOT_FOUND");

  const invalid = deletePermanently([], sampleData.boundaryCases.whitespaceId);
  assert.equal(invalid.changed, false);
  assert.equal(invalid.error, "INVALID_INPUT");
});

test("Б6: formatDeletedAt корректно обрабатывает невалидную дату", () => {
  assert.equal(formatDeletedAt(sampleData.invalidCases.badDate), "Дата не указана");
  assert.equal(formatDeletedAt(sampleData.invalidCases.nullDate), "Дата не указана");
});