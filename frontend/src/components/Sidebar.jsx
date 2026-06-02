import { Link, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div style={styles.sidebar}>
      <h2 style={{ color: "white" }}>📚 Orion X</h2>

      <Link to="/dashboard" style={styles.link}>🏠 Dashboard</Link>
      <Link to="/borrow" style={styles.link}>📖 Borrow</Link>

      <button onClick={logout} style={styles.logout}>
        🚪 Logout
      </button>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    height: "100vh",
    background: "#111",
    padding: "20px",
    position: "fixed",
    left: 0,
    top: 0,
  },
  link: {
    display: "block",
    color: "white",
    margin: "15px 0",
    textDecoration: "none",
  },
  logout: {
    marginTop: "30px",
    padding: "10px",
    width: "100%",
    background: "red",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};