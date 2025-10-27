import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

interface StudentDetail {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: { city: string; street: string; suite: string };
}

const ChiTietSinhVien: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<StudentDetail | null>(null);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await axios.get(https://jsonplaceholder.typicode.com/users/${id});
        setStudent(res.data);
      } catch (err) {
        setError("Không lấy được thông tin sinh viên.");
      }
    };

    fetchStudent();
  }, [id]);

  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!student) return <p>Đang tải...</p>;

  return (
    <div>
      <h2>Chi tiết sinh viên</h2>
      <p>Họ tên: {student.name}</p>
      <p>Email: {student.email}</p>
      <p>Username: {student.username}</p>
      <p>Địa chỉ: {student.address.street}, {student.address.suite}, {student.address.city}</p>
      <p>Phone: {student.phone}</p>
      <p>Website: {student.website}</p>
    </div>
  );
};

export default ChiTietSinhVien;
jsonplaceholder.typicode.com