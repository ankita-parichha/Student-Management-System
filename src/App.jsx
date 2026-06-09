import React, { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [course, setCourse] = useState("");
  const [search, setSearch] = useState("");

  const addStudent = () => {
    if (!name || !roll || !course) {
      alert("Please fill all fields");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name,
      roll,
      course,
    };

    setStudents([...students, newStudent]);

    setName("");
    setRoll("");
    setCourse("");
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>🎓 Student Management System</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Roll Number"
          value={roll}
          onChange={(e) => setRoll(e.target.value)}
        />

        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />

        <button onClick={addStudent}>
          Add Student
        </button>
      </div>

      <input
        className="search"
        type="text"
        placeholder="🔍 Search Student"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="student-list">
        {filteredStudents.length === 0 ? (
          <p>No Students Found</p>
        ) : (
          filteredStudents.map((student) => (
            <div className="card" key={student.id}>
              <h2>{student.name}</h2>

              <p>
                <strong>Roll:</strong> {student.roll}
              </p>

              <p>
                <strong>Course:</strong> {student.course}
              </p>

              <button
                className="delete-btn"
                onClick={() => deleteStudent(student.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;