import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:5000/api/users";

  // GET
  const fetchTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // POST
  const addTask = async () => {
  if (!input) return;

  if (editId) {
    // UPDATE
    await axios.put(`${API}/${editId}`, {
      name: input,
      email: "test@gmail.com",
      age: 20
    });
    setEditId(null);
  } else {
    // CREATE
    await axios.post(API, {
      name: input,
      email: "test@gmail.com",
      age: 20
    });
  }

  setInput("");
  fetchTasks();
};

  // DELETE
  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTasks();
  };

  return (
<div className="container">
  <h2>🚀 Full Stack To-Do App</h2>

  <div className="input-box">
    <input
      value={input}
      onChange={(e) => setInput(e.target.value)}
      placeholder="Enter task"
    />

    <p>Total Tasks: {tasks.length}</p>

    <button className="add-btn" onClick={addTask}>
      {editId ? "Update" : "Add"}
    </button>
  </div>

  {tasks.map((task) => (
    <div key={task.id} className="task">
      <span>{task.name}</span>
      <div>
        <button
          className="edit-btn"
          onClick={() => {
            setInput(task.name);
            setEditId(task.id);
          }}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  ))}
</div>
  );
}

export default App;