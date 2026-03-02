import React, { useState, useEffect } from "react";

function Attendance() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    console.log("Component Mounted - Attendance Loaded ✅");
  }, []);

  useEffect(() => {
    if (students.length !== 0) {
      console.log("Attendance Updated 🔄");
    }
  }, [students]);

  const addStudent = () => {
    if (name.trim() === "") return;

    const newStudent = {
      id: Date.now(),
      name: name,
      status: "Absent"
    }; 

    setStudents([...students, newStudent]);
    setName("");
  };

  const toggleStatus = (id) => {
    const updated = students.map((student) =>
      student.id === id
        ? {
            ...student,
            status:
              student.status === "Present" ? "Absent" : "Present"
          }
        : student
    );

    setStudents(updated);
  };

  const deleteStudent = (id) => {
    const filtered = students.filter(
      (student) => student.id !== id
    );
    setStudents(filtered);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter student name"
        // placeholder="Enter SIN Number"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input type="text"
      placeholder="" />

      <button onClick={addStudent}>Add</button>

      <ul style={{ listStyle: "none" }}>
        {students.map((student) => (
          <li key={student.id} style={{ margin: "10px" }}>
            {student.name} - {student.status}

            <button onClick={() => toggleStatus(student.id)}>
              Toggle
            </button>

            <button onClick={() => deleteStudent(student.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Attendance;