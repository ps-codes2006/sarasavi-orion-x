import { useEffect, useState } from "react";
import api from "../api/api";

export default function Borrow() {
  const [students, setStudents] = useState([]);
  const [books, setBooks] = useState([]);

  const [studentId, setStudentId] = useState("");
  const [bookId, setBookId] = useState("");

  const [borrows, setBorrows] = useState([]);

  // =====================
  // LOAD DATA
  // =====================
  useEffect(() => {
    fetchStudents();
    fetchBooks();
    fetchBorrows();
  }, []);

  const fetchStudents = async () => {
    const res = await api.get("/students");
    setStudents(res.data);
  };

  const fetchBooks = async () => {
    const res = await api.get("/books");
    setBooks(res.data);
  };

  const fetchBorrows = async () => {
    const res = await api.get("/borrow");
    setBorrows(res.data);
  };

  // =====================
  // ISSUE BOOK
  // =====================
  const issueBook = async () => {
    if (!studentId || !bookId) {
      alert("Select student and book");
      return;
    }

    await api.post("/borrow/issue", {
      studentId: parseInt(studentId),
      bookId: parseInt(bookId),
    });

    alert("Book Issued Successfully 🔥");

    fetchBorrows();
  };

  // =====================
  // RETURN BOOK
  // =====================
  const returnBook = async (id) => {
    await api.post(`/borrow/return/${id}`);
    alert("Book Returned ✅");

    fetchBorrows();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📚 Borrow System</h1>

      {/* ISSUE SECTION */}
      <div style={{ marginBottom: "20px" }}>
        <h3>Issue Book</h3>

        <select onChange={(e) => setStudentId(e.target.value)}>
          <option>Select Student</option>
          {students.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <select onChange={(e) => setBookId(e.target.value)}>
          <option>Select Book</option>
          {books.map((b) => (
            <option key={b.id} value={b.id}>
              {b.title}
            </option>
          ))}
        </select>

        <button onClick={issueBook}>Issue</button>
      </div>

      {/* BORROW LIST */}
      <div>
        <h3>Borrow Records</h3>

        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Student ID</th>
              <th>Book ID</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {borrows.map((b) => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td>{b.studentId}</td>
                <td>{b.bookId}</td>
                <td>{b.isReturned ? "Returned" : "Borrowed"}</td>
                <td>
                  {!b.isReturned && (
                    <button onClick={() => returnBook(b.id)}>
                      Return
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}