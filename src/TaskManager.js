import { useState } from "react";
export default function App() {
  const [form, setForm] = useState({ title: "" });
  const [tasks, setTasks] = useState([]);
  const [onlyCompleted, setOnlyCompleted] = useState(false);
  const [dark, setDark] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function addTask(e) {
    e.preventDefault();
    if (form.title.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), title: form.title, completed: false }]);
    setForm({ title: "" });
  }

  function toggleStatus(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  function deleteTask() {
    setTasks(tasks.filter((t) => t.id !== deleteId));
    setDeleteId(null);
  }

  const list = onlyCompleted ? tasks.filter((t) => t.completed) : tasks;

  return (
    <div
      style={{
        background: dark ? "black" : "white",
        color: dark ? "white" : "black",
        minHeight: "100vh",
        padding: 20,
      }}
    >
      <h1>Task Manager</h1>

      <button onClick={() => setDark(!dark)}>
        {dark ? "Light" : "Dark"} Theme
      </button>

      <h2>Total Tasks: {tasks.length}</h2>

      <form onSubmit={addTask}>
        <input
          name="title"
          placeholder="Enter task"
          value={form.title}
          onChange={handleChange}
        />
        <button type="submit">Add Task</button>
      </form>

      <button onClick={() => setOnlyCompleted(!onlyCompleted)}>
        {onlyCompleted ? "Show All" : "Show Completed"}
      </button>

      {list.length === 0 && <p>No tasks to show.</p>}

      {list.map((t) => (
        <p key={t.id}>
          {t.title} - <b>{t.completed ? "Completed" : "Pending"}</b>{" "}
          <button onClick={() => toggleStatus(t.id)}>
            Mark {t.completed ? "Pending" : "Completed"}
          </button>
          <button onClick={() => setDeleteId(t.id)}>Delete</button>
        </p>
      ))}

      <h2>Accordion</h2>
      <button onClick={() => setShowHelp(!showHelp)}>How to use this app</button>
      {showHelp && (
        <p>Type a task and click Add Task. Use the buttons to change its status or delete it.</p>
      )}

      {deleteId !== null && (
        <div
          style={{
            border: "2px solid red",
            background: "red",
            color: "black",
            padding: 20,
            marginTop: 20,
          }}
        >
          <p>Are you sure you want to delete this task?</p>
          <button onClick={() => setDeleteId(null)}>Cancel</button>
          <button onClick={deleteTask}>Delete</button>
        </div>
      )}
    </div>
  );
}