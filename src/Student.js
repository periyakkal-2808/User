import { useState } from "react";
import './Student.css'

export default function App() {
  // 1. One state object for all form values
  const [form, setForm] = useState({ name: "", age: "", course: "" });

  // 2. Array of students
  const [students, setStudents] = useState([]);

  // 3. Filter toggle (18+ only)
  const [showAdults, setShowAdults] = useState(false);

  // 4. Counter
  const [count, setCount] = useState(0);

  // 5. Theme
  const [dark, setDark] = useState(false);

  // 6. Accordion
  const [open, setOpen] = useState(false);

  // 7. Modal: id of student to delete (null = modal closed)
  const [deleteId, setDeleteId] = useState(null);

  // Form handling: one handler updates any field by its "name"
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.age || !form.course) return;
    setStudents([...students, { id: Date.now(), ...form, age: Number(form.age) }]);
    setForm({ name: "", age: "", course: "" });
  };

  const confirmDelete = () => {
    setStudents(students.filter((s) => s.id !== deleteId));
    setDeleteId(null);
  };

  // 3. filter() for students 18 or above
  const visibleStudents = showAdults
    ? students.filter((s) => s.age >= 18)
    : students;

  const theme = {
    background: dark ? "#222" : "#fff",
    color: dark ? "#fff" : "#000",
    minHeight: "100vh",
    padding: 20,
    fontFamily: "sans-serif",
  };

  return (
    <div style={theme}>
      <h1>Student Management App</h1>

      {/* 5. Theme button */}
      <button onClick={() => setDark(!dark)}>
        Switch to {dark ? "Light" : "Dark"} theme
      </button>

      {/* 1. Form */}
      import React from "react";
import { Rating } from "@mui/material";

function ProductCard({ product }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "8px", width: "200px" }}>
      <img src={product.image} alt={product.title} width="100" height="100" style={{ objectFit: "contain" }} />
      <h3 style={{ fontSize: "16px", margin: "10px 0" }}>{product.title}</h3>
      <p style={{ fontWeight: "bold", margin: "5px 0" }}>Price: ${product.price}</p>
      <div style={{ marginTop: "10px" }}>
        <Rating 
          value={product.rating ? product.rating.rate : 0} 
          precision={0.5} 
          readOnly 
        />
      </div>
    </div>
  );
}

export default ProductCard;

      {/* 2 & 3. List with map() and filter() */}
      <h2>Students</h2>
      <button onClick={() => setShowAdults(!showAdults)}>
        {showAdults ? "Show All" : "Show 18+ Only"}
      </button>

      {visibleStudents.length === 0 ? (
        <p>No students to show.</p>
      ) : (
        <ul>
          {visibleStudents.map((s) => (
            <li key={s.id}>
              {s.name} | Age: {s.age} | Course: {s.course}{" "}
              <button onClick={() => setDeleteId(s.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}

      {/* 4. Counter */}
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>+</button>{" "}
      <button onClick={() => setCount(count - 1)}>-</button>{" "}
      <button onClick={() => setCount(0)}>Reset</button>

      {/* 6. Accordion */}
      <h2>FAQ</h2>
      <button onClick={() => setOpen(!open)}>
        What is React? {open ? "▲" : "▼"}
      </button>
      {open && (
        <p>React is a JavaScript library for building user interfaces using components.</p>
      )}

      {/* 7. Modal */}
      {deleteId !== null && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ background: "#fff", color: "#000", padding: 20, borderRadius: 8 }}>
            <p>Are you sure?</p>
            <button onClick={() => setDeleteId(null)}>Cancel</button>{" "}
            <button onClick={confirmDelete}>Delete</button>
          </div>
        </div>
      )}
    </div>
  );
}