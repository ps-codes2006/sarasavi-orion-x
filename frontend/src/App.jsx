import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Borrow from "./pages/Borrow";

import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <Router>
      <Routes>

        {/* ===================== */}
        {/* PUBLIC ROUTE */}
        {/* ===================== */}
        <Route path="/" element={<Login />} />

        {/* ===================== */}
        {/* PROTECTED ROUTES */}
        {/* ===================== */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/borrow"
          element={
            <ProtectedRoute>
              <Borrow />
            </ProtectedRoute>
          }
        />

      </Routes>
    </Router>
  );
}