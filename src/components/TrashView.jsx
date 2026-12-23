import { formatDeletedAt } from "../modules/trashModule";

function TrashView({ trashItems = [], onRestore, onPermanentDelete, errorMessage }) {
  return (
    <section className="trash-view" aria-labelledby="trash-heading">
      <h2 id="trash-heading" className="list-heading">
        Корзина задач ({trashItems.length})
      </h2>
      {errorMessage ? (
        <p className="trash-error" role="alert">
          {errorMessage}
        </p>
      ) : null}
      {trashItems.length === 0 ? (
        <p className="trash-empty">Корзина пуста.</p>
      ) : (
        <ul role="list" className="todo-list stack-large">
          {trashItems.map((item) => (
            <li key={item.id} className="todo trash-item">
              <p className="trash-name">{item.name}</p>
              <p className="trash-meta">
                Статус: {item.completed ? "Выполнена" : "Активна"}
              </p>
              <p className="trash-meta">
                Удалена: {formatDeletedAt(item.deletedAt)}
              </p>
              <div className="btn-group">
                <button
                  type="button"
                  className="btn"
                  onClick={() => onRestore(item.id)}
                >
                  Восстановить <span className="visually-hidden">{item.name}</span>
                </button>
                <button
                  type="button"
                  className="btn btn__danger"
                  onClick={() => onPermanentDelete(item.id, item.name)}
                >
                  Удалить Окончательно{" "}
                  <span className="visually-hidden">{item.name}</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default TrashView;