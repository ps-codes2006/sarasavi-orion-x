import { useEffect, useState } from "react";
import { getStudents, addStudent, deleteStudent } from "../services/studentApi";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    department: ""
  });

  const loadStudents = async () => {
    const res = await getStudents();
    setStudents(res.data);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addStudent(form);
    loadStudents();
  };

  const handleDelete = async (id) => {
    await deleteStudent(id);
    loadStudents();
  };

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase()) ||
    s.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>

      <h2>👨‍🎓 Student Management</h2>

      <input
        placeholder="Search students..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="phone" placeholder="Phone" onChange={handleChange} />
        <input name="department" placeholder="Department" onChange={handleChange} />

        <button type="submit">➕ Add Student</button>
      </form>

      {/* TABLE */}
      {filtered.map((s) => (
        <div key={s.id} style={{ marginBottom: "10px" }}>
          <b>{s.name}</b> - {s.email} - {s.department}

          <button onClick={() => handleDelete(s.id)}>
            Delete
          </button>
        </div>
      ))}

    </div>
  );
}