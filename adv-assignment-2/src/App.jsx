import "./App.css";

const students = [
  {
    name: "Anisha Ghosh",
    roll: "101",
    department: "BCA",
    semester: "4th",
    cgpa: 8.5,
    photo: "https://i.pravatar.cc/150?img=47",
  },
  {
    name: "Rahul Sharma",
    roll: "102",
    department: "BCA",
    semester: "4th",
    cgpa: 7.8,
    photo: "https://i.pravatar.cc/150?img=12",
  },
  {
    name: "Priya Das",
    roll: "103",
    department: "BCA",
    semester: "4th",
    cgpa: 9.2,
    photo: "https://i.pravatar.cc/150?img=44",
  },
  {
    name: "Aman Roy",
    roll: "104",
    department: "BCA",
    semester: "4th",
    cgpa: 8.1,
    photo: "https://i.pravatar.cc/150?img=13",
  },
];

function Header() {
  return (
    <header className="header">
      <h1>Student Management System</h1>
      <p>Student Information Dashboard</p>
    </header>
  );
}

function StudentCard({ student }) {
  return (
    <div className="student-card">
      <img src={student.photo} alt={student.name} />
      <h2>{student.name}</h2>
      <p><b>Roll Number:</b> {student.roll}</p>
      <p><b>Department:</b> {student.department}</p>
      <p><b>Semester:</b> {student.semester}</p>
      <p><b>CGPA:</b> {student.cgpa}</p>
    </div>
  );
}

function StudentList({ students }) {
  const sortedStudents = [...students].sort(
    (a, b) => b.cgpa - a.cgpa
  );

  return (
    <div className="student-list">
      {sortedStudents.map((student) => (
        <StudentCard key={student.roll} student={student} />
      ))}
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 Student Management System</p>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <h2 className="title">Student Details</h2>
        <StudentList students={students} />
      </main>
      <Footer />
    </>
  );
}

export default App;