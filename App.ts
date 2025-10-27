import React from "react"
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom"
import Weather from "./Weather"
import Students from "./Students"
import StudentDetail from "./StudentDetail"
import TinTuc from "./TinTuc"

const App: React.FC = () => {
  return (
    <Router>
      <nav style={{ display: "flex", gap: "20px", padding: "10px", background: "#eee" }}>
        <Link to="/">Thời tiết</Link>
        <Link to="/students">Sinh viên</Link>
        <Link to="/news">Tin tức</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Weather />} />
        <Route path="/students" element={<Students />} />
        <Route path="/students/:id" element={<StudentDetail />} />
        <Route path="/news" element={<TinTuc />} />
      </Routes>
    </Router>
  )
}

export default App
