import { formatDeletedAt } from "../modules/trashModule";

function TrashView({ trashItems, onRestore, onPermanentDelete }) {
  return (
    <section className="trash-view" aria-labelledby="trash-heading">
      <h2 id="trash-heading" className="list-heading">
        Корзина задач ({trashItems.length})
      </h2>
      {trashItems.length === 0 ? (
        <p className="trash-empty">Корзина пуста.</p>
      ) : (
        <ul role="list" className="todo-list stack-large">
          {trashItems.map((item) => (
            <li key={item.id} className="todo stack-small trash-item">
              <div className="trash-item-info">
                <strong>{item.name}</strong>
                <div>Статус: {item.completed ? "Выполнена" : "Активна"}</div>
                <div>Удалена: {formatDeletedAt(item.deletedAt)}</div>
              </div>
              <div className="btn-group">
                <button
                  type="button"
                  className="btn"
                  onClick={() => onRestore(item.id)}
                >
                  Восстановить
                </button>
                <button
                  type="button"
                  className="btn btn__danger"
                  onClick={() => onPermanentDelete(item.id, item.name)}
                >
                  Удалить окончательно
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