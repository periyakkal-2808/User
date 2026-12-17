import React, { useState, useEffect } from "react";
import "./TaskCard.css";

function TaskCard() {
  const [task, setTask] = useState({});

  useEffect(() => {
    fetch("http://localhost:5000/tasks")
      .then(res => res.json())
      .then(data => setTask(data[0]));
  }, []);

  if (!task.details) return <p>Loading...</p>;

  const { id, title, details: { priority, isCompleted } } = task;

  const handleChange = (e) => {
    const newTitle = e.target.value;

    setTask({
      ...task,
      title: newTitle
    });
  };

  const markDone = () => {
    fetch(http://localhost:5000/tasks/${id},{
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        isCompleted: true,
        title: task.title
      })
    })
    .then(res => res.json())
    .then(() => {
      setTask({
        ...task,
        details: { ...task.details, isCompleted: true }
      });
    });
  };

  return (
    <div
      className="card"
      style={{
        backgroundColor: isCompleted ? "lightgreen" : "lightyellow"
      }}
    >
      <h2>Task: {title}</h2>

      {priority === "High" && <span className="badge">URGENT!!</span>}

      <br />

      <input
        type="text"
        value={title}
        onChange={handleChange}
      />

      <br />

      <button onClick={markDone}>
        Mark as Done
      </button>

      <p>Status: {isCompleted ? "Completed" : "Pending"}</p>
    </div>
  );
}

export default TaskCard;