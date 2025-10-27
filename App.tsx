import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ThoiTiet from "./components/ThoiTiet";
import DanhSachSinhVien from "./components/DanhSachSinhVien";
import ChiTietSinhVien from "./components/ChiTietSinhVien";
import TinTuc from "./components/TinTuc";

const App: React.FC = () => {
  return (
    <Router>
      <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
        <nav style={{ marginBottom: "20px" }}>
          <Link to="/" style={{ marginRight: "15px", textDecoration: "none" }}>Thời tiết</Link>
          <Link to="/students" style={{ marginRight: "15px", textDecoration: "none" }}>Sinh viên</Link>
          <Link to="/news" style={{ textDecoration: "none" }}>Tin tức</Link>
        </nav>

        <Routes>
          <Route path="/" element={<ThoiTiet />} />
          <Route path="/students" element={<DanhSachSinhVien />} />
          <Route path="/students/:id" element={<ChiTietSinhVien />} />
          <Route path="/news" element={<TinTuc />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
export {};