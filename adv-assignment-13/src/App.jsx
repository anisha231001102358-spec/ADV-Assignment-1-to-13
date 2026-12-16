import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addStudent,
  editStudent,
  deleteStudent,
  markAttendance,
  updateFilter,
  addSubject,
  selectAttendanceSummary
} from "./store";

import "./App.css";

function App() {
  const dispatch = useDispatch();

  const students = useSelector(state => state.students.list);
  const attendance = useSelector(state => state.attendance);
  const filters = useSelector(state => state.filters);
  const subjects = useSelector(state => state.subjects);
  const summary = useSelector(selectAttendanceSummary);

  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [semester, setSemester] = useState("4");
  const [section, setSection] = useState("A");
  const [editId, setEditId] = useState(null);
  const [newSubject, setNewSubject] = useState("");

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(filters.search.toLowerCase()) &&
    student.semester === filters.semester &&
    student.section === filters.section
  );

  const update = (key, value) => {
    dispatch(updateFilter({ key, value }));
  };

  const saveStudent = e => {
    e.preventDefault();

    if (!name.trim() || !roll.trim()) {
      alert("Please enter student name and roll number");
      return;
    }

    const student = {
      name,
      roll,
      semester,
      section
    };

    if (editId) {
      dispatch(editStudent({ ...student, id: editId }));
      setEditId(null);
    } else {
      dispatch(addStudent(student));
    }

    setName("");
    setRoll("");
  };

  const startEdit = student => {
    setName(student.name);
    setRoll(student.roll);
    setSemester(student.semester);
    setSection(student.section);
    setEditId(student.id);
  };

  const mark = (studentId, status) => {
    dispatch(markAttendance({
      studentId,
      date: filters.date,
      subject: filters.subject,
      status
    }));
  };

  const getStatus = studentId => {
    const record = attendance.find(
      a =>
        a.studentId === studentId &&
        a.date === filters.date &&
        a.subject === filters.subject
    );

    return record ? record.status : "-";
  };

  const total = filteredStudents.length;
  const present = filteredStudents.filter(
    s => getStatus(s.id) === "P"
  ).length;
  const absent = filteredStudents.filter(
    s => getStatus(s.id) === "A"
  ).length;
  const leave = filteredStudents.filter(
    s => getStatus(s.id) === "PL"
  ).length;
  const excused = filteredStudents.filter(
    s => getStatus(s.id) === "E"
  ).length;

  const exportCSV = () => {
    const rows = [
      ["Name", "Roll", "Date", "Subject", "Status"],
      ...filteredStudents.map(s => [
        s.name,
        s.roll,
        filters.date,
        filters.subject,
        getStatus(s.id)
      ])
    ];

    const csv = rows.map(row => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "attendance-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <header>
        <h1>Student Attendance System</h1>
        <p>Manage Students and Attendance Records</p>
      </header>

      <section className="summary">
        <div><h3>{students.length}</h3><p>Total Students</p></div>
        <div><h3>{present}</h3><p>Present</p></div>
        <div><h3>{absent}</h3><p>Absent</p></div>
        <div><h3>{leave}</h3><p>On Leave</p></div>
        <div><h3>{excused}</h3><p>Excused</p></div>
      </section>

      <section className="panel">
        <h2>{editId ? "Edit Student" : "Add New Student"}</h2>

        <form onSubmit={saveStudent} className="student-form">
          <input
            placeholder="Student Name"
            value={name}
            onChange={e => setName(e.target.value)}
          />

          <input
            placeholder="Roll Number"
            value={roll}
            onChange={e => setRoll(e.target.value)}
          />

          <select value={semester} onChange={e => setSemester(e.target.value)}>
            <option value="1">Semester 1</option>
            <option value="2">Semester 2</option>
            <option value="3">Semester 3</option>
            <option value="4">Semester 4</option>
            <option value="5">Semester 5</option>
            <option value="6">Semester 6</option>
          </select>

          <select value={section} onChange={e => setSection(e.target.value)}>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
          </select>

          <button type="submit">
            {editId ? "Update Student" : "Add Student"}
          </button>
        </form>
      </section>

      <section className="panel">
        <h2>Attendance Filters</h2>

        <div className="filters">
          <input
            type="date"
            value={filters.date}
            onChange={e => update("date", e.target.value)}
          />

          <select
            value={filters.subject}
            onChange={e => update("subject", e.target.value)}
          >
            {subjects.map(subject => (
              <option key={subject}>{subject}</option>
            ))}
          </select>

          <select
            value={filters.semester}
            onChange={e => update("semester", e.target.value)}
          >
            <option value="1">Semester 1</option>
            <option value="2">Semester 2</option>
            <option value="3">Semester 3</option>
            <option value="4">Semester 4</option>
            <option value="5">Semester 5</option>
            <option value="6">Semester 6</option>
          </select>

          <select
            value={filters.section}
            onChange={e => update("section", e.target.value)}
          >
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
          </select>

          <input
            placeholder="Search student..."
            value={filters.search}
            onChange={e => update("search", e.target.value)}
          />
        </div>
      </section>

      <section className="panel">
        <h2>Mark Attendance</h2>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Roll No.</th>
                <th>Attendance</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map(student => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.roll}</td>
                  <td>
                    <div className="attendance-buttons">
                      <button onClick={() => mark(student.id, "P")}>P</button>
                      <button onClick={() => mark(student.id, "A")}>A</button>
                      <button onClick={() => mark(student.id, "PL")}>PL</button>
                      <button onClick={() => mark(student.id, "E")}>E</button>
                    </div>
                  </td>
                  <td>{getStatus(student.id)}</td>
                  <td>
                    <button onClick={() => startEdit(student)}>Edit</button>
                    <button
                      className="delete"
                      onClick={() => dispatch(deleteStudent(student.id))}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="5">No students found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel">
        <h2>Attendance Report</h2>

        <div className="report">
          <p>Total: <b>{total}</b></p>
          <p>Present: <b>{present}</b></p>
          <p>Absent: <b>{absent}</b></p>
          <p>Leave: <b>{leave}</b></p>
          <p>Excused: <b>{excused}</b></p>
          <p>
            Attendance: <b>{total ? Math.round((present / total) * 100) : 0}%</b>
          </p>
        </div>

        <button onClick={exportCSV}>Export CSV Report</button>
      </section>

      <section className="panel">
        <h2>Manage Subjects</h2>
        <div className="subject-form">
          <input
            placeholder="Enter new subject"
            value={newSubject}
            onChange={e => setNewSubject(e.target.value)}
          />
          <button
            onClick={() => {
              if (newSubject.trim()) {
                dispatch(addSubject(newSubject.trim()));
                setNewSubject("");
              }
            }}
          >
            Add Subject
          </button>
        </div>
        <p>Subjects: {subjects.join(", ")}</p>
      </section>

      <section className="panel">
        <h2>Student Attendance Summary</h2>
        {summary.map(student => (
          <p key={student.id}>
            {student.name} — {student.present}/{student.total} present
            ({student.percentage}%)
          </p>
        ))}
      </section>

      <footer>
        <p>Student Attendance Management System | Redux Toolkit</p>
      </footer>
    </div>
  );
}

export default App;