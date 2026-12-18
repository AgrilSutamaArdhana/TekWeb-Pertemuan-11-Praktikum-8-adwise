
import { useState } from "react";
import TodoForm from "./Components/TodoForm";
import TodoList from "./Components/TodoList";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("semua");

  // Menambahkan tugas
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
    };

    setTodos((prevTodos) => [...prevTodos, newTodo]);
  };

  // Menandai tugas selesai
  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Menghapus tugas
  const deleteTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== id)
    );
  };

  // Filter tugas
  const filteredTodos = todos.filter((todo) => {
    if (filter === "aktif") return !todo.completed;
    if (filter === "selesai") return todo.completed;
    return true;
  });

  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length;

  return (
    <div className="app">
      <div className="container">
        <header>
          <h1>My Todo List</h1>
          <p>Atur aktivitasmu menjadi lebih produktif.</p>
        </header>

        <div className="stats">
          <div className="stat-card">
            <h2>{todos.length}</h2>
            <p>Total Tugas</p>
          </div>

          <div className="stat-card">
            <h2>{completedCount}</h2>
            <p>Tugas Selesai</p>
          </div>

          <div className="stat-card">
            <h2>{todos.length - completedCount}</h2>
            <p>Tugas Aktif</p>
          </div>
        </div>

        <TodoForm onAddTodo={addTodo} />

        <div className="filter">
          {["semua", "aktif", "selesai"].map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      </div>
    </div>
  );
}

export default App;
