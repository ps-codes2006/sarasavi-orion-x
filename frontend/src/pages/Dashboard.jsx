import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import BorrowChart from "../components/BorrowChart";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // =====================
  // AUTH CHECK (SECURITY LAYER)
  // =====================
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    const userData = localStorage.getItem("user");

    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, [navigate]);

  // =====================
  // DASHBOARD STATS
  // =====================
  const stats = [
    { title: "📚 Books", count: 150, color: "#4f46e5" },
    { title: "🎓 Students", count: 60, color: "#16a34a" },
    { title: "🔄 Borrowed", count: 25, color: "#f59e0b" },
  ];

  // =====================
  // CHART DATA
  // =====================
  const chartData = [
    { name: "Books", count: 150 },
    { name: "Students", count: 60 },
    { name: "Borrowed", count: 25 },
  ];

  return (
    <div style={styles.container}>

      {/* ===================== */}
      {/* SIDEBAR */}
      {/* ===================== */}
      <Sidebar />

      {/* ===================== */}
      {/* MAIN CONTENT */}
      {/* ===================== */}
      <div style={styles.main}>

        {/* HEADER */}
        <div style={styles.header}>
          <h1>🚀 Orion X Dashboard</h1>
          <p>Next Generation Library Management System</p>
        </div>

        {/* USER INFO CARD */}
        {user && (
          <div style={styles.userCard}>
            <h2>👋 Welcome, {user.name}</h2>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role}</p>
          </div>
        )}

        {/* STATS CARDS */}
        <div style={styles.grid}>
          {stats.map((item, index) => (
            <div
              key={index}
              style={{ ...styles.card, borderLeft: `6px solid ${item.color}` }}
            >
              <h3>{item.title}</h3>
              <h2>{item.count}</h2>
            </div>
          ))}
        </div>

        {/* CHART SECTION */}
        <div style={styles.chartBox}>
          <h3>📊 Analytics Overview</h3>
          <BorrowChart data={chartData} />
        </div>

        {/* FOOTER */}
        <div style={styles.footer}>
          <p>🔥 Orion X System • SaaS Level Library Project • 2026</p>
        </div>

      </div>
    </div>
  );
}

// =====================
// STYLES
// =====================
const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    background: "#f4f6fa",
  },

  main: {
    marginLeft: "220px",
    padding: "20px",
    width: "100%",
  },

  header: {
    marginBottom: "20px",
  },

  userCard: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    transition: "0.3s",
  },

  chartBox: {
    marginTop: "30px",
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  },

  footer: {
    marginTop: "30px",
    textAlign: "center",
    color: "#666",
  },
};