export function moveToTrash(tasks, trash, taskId, deletedAt = new Date().toISOString()) {
  if (!Array.isArray(tasks) || !Array.isArray(trash) || !taskId) {
    return { tasks: tasks || [], trash: trash || [], changed: false };
  }
  const targetTask = tasks.find((task) => task.id === taskId);
  if (!targetTask) {
    return { tasks, trash, changed: false };
  }
  const remainingTasks = tasks.filter((task) => task.id !== taskId);
  const trashedTask = {
    id: targetTask.id,
    name: targetTask.name,
    completed: Boolean(targetTask.completed),
    deletedAt,
  };
  return {
    tasks: remainingTasks,
    trash: [trashedTask, ...trash],
    changed: true,
  };
}

export function restoreFromTrash(tasks, trash, taskId) {
  if (!Array.isArray(tasks) || !Array.isArray(trash) || !taskId) {
    return { tasks: tasks || [], trash: trash || [], changed: false };
  }
  const trashedTask = trash.find((item) => item.id === taskId);
  if (!trashedTask) {
    return { tasks, trash, changed: false };
  }
  const remainingTrash = trash.filter((item) => item.id !== taskId);
  const alreadyExists = tasks.some((t) => t.id === trashedTask.id);
  if (alreadyExists) {
    return { tasks, trash: remainingTrash, changed: true };
  }
  const restoredTask = {
    id: trashedTask.id,
    name: trashedTask.name,
    completed: Boolean(trashedTask.completed),
  };
  return {
    tasks: [...tasks, restoredTask],
    trash: remainingTrash,
    changed: true,
  };
}

export function deletePermanently(trash, taskId) {
  if (!Array.isArray(trash) || !taskId) {
    return { trash: trash || [], changed: false };
  }
  const remainingTrash = trash.filter((item) => item.id !== taskId);
  return {
    trash: remainingTrash,
    changed: remainingTrash.length !== trash.length,
  };
}

export function formatDeletedAt(isoString) {
  const date = new Date(isoString);
  if (!isoString || Number.isNaN(date.getTime())) {
    return "Дата не указана";
  }
  return date.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}