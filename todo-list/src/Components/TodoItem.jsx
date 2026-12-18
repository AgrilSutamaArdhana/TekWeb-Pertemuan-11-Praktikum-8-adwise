
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="todo-item">
      <label className="todo-label">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />

        <span className={todo.completed ? "completed" : ""}>
          {todo.text}
        </span>
      </label>

      <button
        className="delete-btn"
        onClick={() => onDelete(todo.id)}
      >
        Hapus
      </button>
    </div>
  );
}

export default TodoItem;
