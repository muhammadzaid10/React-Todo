import React, { useState } from "react";
import "./App.css"; 

const App = () => {
  const [todoValue, setTodoValue] = useState("");
  const [todos, setTodos] = useState([]);

  const handleAdd = () => {
    if (todoValue.trim() === "") return;
    setTodos([...todos, todoValue]);
    setTodoValue("");
  };

  const handleDelete = (index) => {
    const newTodos = todos.filter((_,i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div className="app-container">
      <h1 className="title">React Todo App</h1>

      <div className="input-section">
        <input
          type="text"
          value={todoValue}
          onChange={(e) => setTodoValue(e.target.value)}
          placeholder="Write your task..."
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo, index) => (
          <li key={index} className="todo-item">
            <span>{todo}</span>
            <button onClick={() => handleDelete(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
