import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import "./App.css";

import React, { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

function App() {
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [students, setStudents] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const addStudent = (student) => {
    if (editIndex !== null) {
      const updatedStudents = students.map((s, i) =>
        i === editIndex ? student : s
      );
      setStudents(updatedStudents);
      setEditIndex(null);
    } else {
      setStudents([...students, student]);
    }
  };

  const deleteStudent = (index) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );
    if (confirmDelete) {
      const newStudents = students.filter((_, i) => i !== index);
      setStudents(newStudents);
    }
  };

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(students);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const fileData = new Blob([excelBuffer]);
    saveAs(fileData, "students.xlsx");
  };

  const editStudent = (index) => {
    setEditIndex(index);
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

 return (
  <div className="container">

    <h1>Students Table</h1>
    <p>Total Students: {students.length}</p>

    {/* Student Form */}
    <StudentForm
      addStudent={addStudent}
      editStudent={students[editIndex]}
    />

    {/* Search + Download Row */}
    <div className="table-controls">

      <input
        type="text"
        placeholder="Search by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button className="download" onClick={downloadExcel}>
        Download Excel
      </button>

    </div>

    {/* Student Table */}
    <StudentTable
      students={filteredStudents}
      deleteStudent={deleteStudent}
      editStudent={editStudent}
    />

  </div>
);}

export default App;