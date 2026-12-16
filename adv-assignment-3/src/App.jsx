import { useState } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Anisha Ghosh",
      department: "IT",
      gender: "Female",
      phone: "9876543210",
      localAddress: "Kolkata",
      permanentAddress: "Murshidabad",
    },
    {
      id: 2,
      name: "Rahul Sharma",
      department: "HR",
      gender: "Male",
      phone: "9876543211",
      localAddress: "Salt Lake",
      permanentAddress: "Howrah",
    },
  ]);

  const [form, setForm] = useState({
    name: "",
    department: "",
    gender: "",
    phone: "",
    localAddress: "",
    permanentAddress: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (editingId !== null) {
      setEmployees(employees.map((emp) =>
        emp.id === editingId ? { ...form, id: editingId } : emp
      ));
      setEditingId(null);
    } else {
      setEmployees([
        ...employees,
        { ...form, id: Date.now() },
      ]);
    }

    setForm({
      name: "",
      department: "",
      gender: "",
      phone: "",
      localAddress: "",
      permanentAddress: "",
    });
  }

  function editEmployee(emp) {
    setForm({
      name: emp.name,
      department: emp.department,
      gender: emp.gender,
      phone: emp.phone,
      localAddress: emp.localAddress,
      permanentAddress: emp.permanentAddress,
    });
    setEditingId(emp.id);
  }

  function deleteEmployee(id) {
    setEmployees(employees.filter((emp) => emp.id !== id));
  }

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.department.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      filter === "All" || emp.department === filter;

    return matchesSearch && matchesDepartment;
  });

  return (
    <div className="container">
      <header>
        <h1>Employee Directory</h1>
        <p>Employee Management System</p>
      </header>

      <h2>Total Employees: {employees.length}</h2>

      <form onSubmit={handleSubmit}>
        <h2>{editingId ? "Edit Employee" : "Add Employee"}</h2>

        <input name="name" placeholder="Employee Name"
          value={form.name} onChange={handleChange} required />

        <input name="department" placeholder="Department Name"
          value={form.department} onChange={handleChange} required />

        <select name="gender" value={form.gender}
          onChange={handleChange} required>
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <input name="phone" placeholder="Phone Number"
          value={form.phone} onChange={handleChange} required />

        <input name="localAddress" placeholder="Local Address"
          value={form.localAddress} onChange={handleChange} required />

        <input name="permanentAddress" placeholder="Permanent Address"
          value={form.permanentAddress}
          onChange={handleChange} required />

        <button type="submit">
          {editingId ? "Update Employee" : "Add Employee"}
        </button>
      </form>

      <div className="controls">
        <input
          placeholder="Search Employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All Departments</option>
          {[...new Set(employees.map((e) => e.department))].map((dept) => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
      </div>

      <div className="employee-list">
        {filteredEmployees.map((emp) => (
          <div className="employee-card" key={emp.id}>
            <h3>{emp.name}</h3>
            <p><b>Department:</b> {emp.department}</p>
            <p><b>Gender:</b> {emp.gender}</p>
            <p><b>Phone:</b> {emp.phone}</p>
            <p><b>Local Address:</b> {emp.localAddress}</p>
            <p><b>Permanent Address:</b> {emp.permanentAddress}</p>

            <button onClick={() => editEmployee(emp)}>Edit</button>
            <button onClick={() => deleteEmployee(emp.id)}>Delete</button>
          </div>
        ))}
      </div>

      {filteredEmployees.length === 0 && <p>No employees found.</p>}
    </div>
  );
}

export default App;