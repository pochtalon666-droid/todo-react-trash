import { useState, useRef, useEffect } from "react";
import Form from "./components/Form";
import FilterButton from "./components/FilterButton";
import Todo from "./components/Todo";
import TrashView from "./components/TrashView";
import { nanoid } from "nanoid";
import {
  moveToTrash,
  restoreFromTrash,
  deletePermanently,
} from "./modules/trashModule";

function usePrevious(value) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}

const FILTER_MAP = {
  All: () => true,
  Active: (task) => !task.completed,
  Completed: (task) => task.completed,
};

const FILTER_NAMES = Object.keys(FILTER_MAP);

function App(props) {
  const [tasks, setTasks] = useState(props.tasks);
  const [trash, setTrash] = useState([]);
  const [filter, setFilter] = useState("All");
  const [activeView, setActiveView] = useState("tasks");

  function toggleTaskCompleted(id) {
    const updatedTasks = tasks.map((task) => {
      if (id === task.id) {
        return { ...task, completed: !task.completed };
      }
      return task;
    });
    setTasks(updatedTasks);
  }

  function deleteTask(id) {
    const result = moveToTrash(tasks, trash, id);
    if (result.changed) {
      setTasks(result.tasks);
      setTrash(result.trash);
    }
  }

  function handleRestoreTask(id) {
    const result = restoreFromTrash(tasks, trash, id);
    if (result.changed) {
      setTasks(result.tasks);
      setTrash(result.trash);
    }
  }

  function handlePermanentDeleteTask(id, name) {
    const confirmed = window.confirm(
      `Вы уверены, что хотите окончательно удалить задачу "${name}"? Это действие нельзя отменить.`
    );
    if (!confirmed) return;

    const result = deletePermanently(trash, id);
    if (result.changed) {
      setTrash(result.trash);
    }
  }

  function editTask(id, newName) {
    const editedTaskList = tasks.map((task) => {
      if (id === task.id) {
        return { ...task, name: newName };
      }
      return task;
    });
    setTasks(editedTaskList);
  }

  const taskList = tasks
    ?.filter(FILTER_MAP[filter])
    .map((task) => (
      <Todo
        id={task.id}
        name={task.name}
        completed={task.completed}
        key={task.id}
        toggleTaskCompleted={toggleTaskCompleted}
        deleteTask={deleteTask}
        editTask={editTask}
      />
    ));

  const filterList = FILTER_NAMES.map((name) => (
    <FilterButton
      key={name}
      name={name}
      isPressed={name === filter}
      setFilter={setFilter}
    />
  ));

  function addTask(name) {
    const newTask = { id: "todo-" + nanoid(), name: name, completed: false };
    setTasks([...tasks, newTask]);
  }

  const tasksNoun = taskList.length !== 1 ? "tasks" : "task";
  const headingText = `${taskList.length} ${tasksNoun} remaining`;

  const listHeadingRef = useRef(null);
  const prevTaskLength = usePrevious(tasks.length);

  useEffect(() => {
    if (tasks.length < prevTaskLength && listHeadingRef.current) {
      listHeadingRef.current.focus();
    }
  }, [tasks.length, prevTaskLength]);

  return (
    <div className="todoapp stack-large">
      <h1>TodoMatic</h1>

      <div className="filters btn-group stack-exception">
        <button
          type="button"
          className="btn toggle-btn"
          aria-pressed={activeView === "tasks"}
          onClick={() => setActiveView("tasks")}
        >
          Задачи ({tasks.length})
        </button>
        <button
          type="button"
          className="btn toggle-btn"
          aria-pressed={activeView === "trash"}
          onClick={() => setActiveView("trash")}
        >
          Корзина ({trash.length})
        </button>
      </div>

      {activeView === "tasks" ? (
        <>
          <Form addTask={addTask} />
          <div className="filters btn-group stack-exception">{filterList}</div>
          <h2 id="list-heading" tabIndex="-1" ref={listHeadingRef}>
            {headingText}
          </h2>
          <ul
            aria-labelledby="list-heading"
            className="todo-list stack-large stack-exception"
            role="list"
          >
            {taskList}
          </ul>
        </>
      ) : (
        <TrashView
          trashItems={trash}
          onRestore={handleRestoreTask}
          onPermanentDelete={handlePermanentDeleteTask}
        />
      )}
    </div>
  );
}

export default App;