
import { useState } from "react";

function TodoForm({ onAddTodo }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (input.trim() === "") {
      alert("Tugas tidak boleh kosong!");
      return;
    }

    onAddTodo(input.trim());
    setInput("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Masukkan tugas baru..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button type="submit">+ Tambah</button>
    </form>
  );
}

export default TodoForm;
