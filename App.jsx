import { useState } from "react";
import Header from "./components/";
import StudentTable from "./component";
import AddStudentForm from "./components";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Mirnal", score: 78 },
    { id: 2, name: "Aman", score: 45 },
    { id: 3, name: "Karan", score: 90 },
    { id: 4, name: "Yatharth", score: 68 },
  ]);

  const addStudent = (name, score) => {
    setStudents([...students, { id: Date.now(), name, score: Number(score) }]);
  };

  const updateScore = (id, newScore) => {
    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, score: Number(newScore) } : s
      )
    );
  };

  const total = students.length;
  const passed = students.filter((s) => s.score >= 40).length;
  const avg =
    students.reduce((acc, s) => acc + s.score, 0) / students.length;

  return (
    <div className="container">
      <Header />

      <AddStudentForm addStudent={addStudent} />

      {/* Stats */}
      <div className="stats">
        <div className="card">Total<br />{total}</div>
        <div className="card">Passed<br />{passed}</div>
        <div className="card">Avg Score<br />{Math.round(avg)}</div>
      </div>

      <StudentTable students={students} updateScore={updateScore} />
    </div>
  );
}

export default App;