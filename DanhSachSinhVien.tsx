import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

interface Student {
  id: number;
  name: string;
  email: string;
}

const DanhSachSinhVien: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/users");
        setStudents(res.data);
      } catch (err) {
        setError("Không lấy được danh sách sinh viên.");
      }
    };

    fetchStudents();
  }, []);

  return (
    <div>
      <h2>Danh sách sinh viên</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ul>
        {students.map((student) => (
          <li key={student.id}>
            <Link to={`/students/${student.id}`}>
              {student.name} ({student.email})
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DanhSachSinhVien;
jsonplaceholder.typicode.com