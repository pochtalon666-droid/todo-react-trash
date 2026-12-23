export function validateTrashItem(item) {
  if (!item || typeof item !== "object") {
    return { valid: false, reason: "Некорректный объект" };
  }
  if (typeof item.id !== "string" || !item.id.trim()) {
    return { valid: false, reason: "Нет id" };
  }
  if (typeof item.name !== "string" || !item.name.trim()) {
    return { valid: false, reason: "Нет name" };
  }
  if (typeof item.completed !== "boolean") {
    return { valid: false, reason: "Неверный completed" };
  }
  if (
    typeof item.deletedAt !== "string" ||
    Number.isNaN(new Date(item.deletedAt).getTime())
  ) {
    return { valid: false, reason: "Некорректная дата" };
  }
  return { valid: true, reason: null };
}

export function moveToTrash(
  tasks,
  trash,
  taskId,
  deletedAt = new Date().toISOString()
) {
  if (
    !Array.isArray(tasks) ||
    !Array.isArray(trash) ||
    typeof taskId !== "string" ||
    !taskId.trim()
  ) {
    return {
      tasks: Array.isArray(tasks) ? tasks : [],
      trash: Array.isArray(trash) ? trash : [],
      changed: false,
      error: "INVALID_INPUT",
    };
  }
  const target = tasks.find((t) => t.id === taskId);
  if (!target) {
    return { tasks, trash, changed: false, error: "NOT_FOUND" };
  }
  const date = !Number.isNaN(new Date(deletedAt).getTime())
    ? deletedAt
    : new Date().toISOString();
  const entry = {
    id: target.id,
    name: target.name,
    completed: Boolean(target.completed),
    deletedAt: date,
  };
  return {
    tasks: tasks.filter((t) => t.id !== taskId),
    trash: [entry, ...trash],
    changed: true,
    error: null,
  };
}

export function restoreFromTrash(tasks, trash, taskId) {
  if (
    !Array.isArray(tasks) ||
    !Array.isArray(trash) ||
    typeof taskId !== "string" ||
    !taskId.trim()
  ) {
    return {
      tasks: Array.isArray(tasks) ? tasks : [],
      trash: Array.isArray(trash) ? trash : [],
      changed: false,
      error: "INVALID_INPUT",
    };
  }
  const item = trash.find((e) => e.id === taskId);
  if (!item || !validateTrashItem(item).valid) {
    return { tasks, trash, changed: false, error: "NOT_FOUND" };
  }
  if (tasks.some((t) => t.id === item.id)) {
    return { tasks, trash, changed: false, error: "DUPLICATE_ID" };
  }
  const restored = {
    id: item.id,
    name: item.name,
    completed: Boolean(item.completed),
  };
  return {
    tasks: [...tasks, restored],
    trash: trash.filter((e) => e.id !== taskId),
    changed: true,
    error: null,
  };
}

export function deletePermanently(trash, taskId) {
  if (!Array.isArray(trash) || typeof taskId !== "string" || !taskId.trim()) {
    return {
      trash: Array.isArray(trash) ? trash : [],
      changed: false,
      error: "INVALID_INPUT",
    };
  }
  const next = trash.filter((i) => i.id !== taskId);
  return next.length === trash.length
    ? { trash, changed: false, error: "NOT_FOUND" }
    : { trash: next, changed: true, error: null };
}

export function formatDeletedAt(isoString) {
  if (typeof isoString !== "string" || !isoString.trim()) {
    return "Дата не указана";
  }
  const parsed = new Date(isoString);
  return Number.isNaN(parsed.getTime())
    ? "Дата не указана"
    : parsed.toLocaleString("ru-RU");
}