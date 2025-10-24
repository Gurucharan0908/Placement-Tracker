// src/App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import UploadResume from "./UploadResume";
import Dashboard from "./Dashboard";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import UploadPage from "./pages/UploadPage";
import OfficeLogin from "./pages/OfficeLogin";
import OfficeDashboard from "./pages/OfficeDashboard";
import AptitudePage from "./pages/AptitudePage";
import PlacementsPage from "./pages/PlacementsPage";


export default function App() {
  const [students, setStudents] = useState([]);
  const [showDashboard, setShowDashboard] = useState(false);
  const [user, setUser] = useState(() => {
    // ✅ Persist login session
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const fetchStudents = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/students");
      const j = await res.json();
      setStudents(j.students || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // ✅ Logout handler (shared)
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  // ✅ Keep user logged in across reloads
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    }
  }, [user]);

  return (
    <Router>
      <div
        style={{
          fontFamily: "Arial, sans-serif",
          minHeight: "100vh",
          backgroundColor: "#dbdee2ff",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          paddingTop: 40,
        }}
      >
        {/* 🔹 Logo */}
        <img
          src="/logo.png"
          alt="KVGCE Logo"
          style={{
            position: "absolute",
            top: 20,
            left: 50,
            width: "200px",
            height: "200px",
            objectFit: "contain",
          }}
        />

        {/* 🔹 Optional three-dot toggle */}
        <div
          onClick={() => setShowDashboard(!showDashboard)}
          style={{
            position: "absolute",
            top: 40,
            right: 60,
            fontSize: "28px",
            fontWeight: "bold",
            cursor: "pointer",
            userSelect: "none",
            color: "#1e293b",
          }}
          title={showDashboard ? "Go to Upload Page" : "View Dashboard"}
        >
          ⋮
        </div>

        {/* 🔹 Title */}
        <h1
          style={{
            textAlign: "center",
            marginBottom: 30,
            fontSize: "2.4rem",
            fontWeight: "bold",
            color: "#1e293b",
          }}
        >
          KVGCE Placement Tracker
        </h1>

        {/* ✅ Routes setup */}
        <Routes>
          {/* Student Routes */}
          <Route path="/" element={<LoginPage setUser={setUser} />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* UploadPage now receives user + logout props */}
          <Route
            path="/upload"
            element={<UploadPage user={user} onLogout={handleLogout} />}
          />

          {/* Aptitude & Placements pages */}
          <Route path="/aptitude" element={<AptitudePage />} />
          <Route path="/placements" element={<PlacementsPage />} />

          <Route path="/office-login" element={<OfficeLogin />} />
<Route path="/office-dashboard" element={<OfficeDashboard />} />


          {/* Legacy Fallback */}
          <Route
            path="/legacy"
            element={
              !showDashboard ? (
                <UploadResume
                  onUploaded={() => {
                    fetchStudents();
                    setShowDashboard(true);
                  }}
                />
              ) : (
                <div style={{ marginTop: 60, width: "100%" }}>
                  <Dashboard students={students} refresh={fetchStudents} />
                </div>
              )
            }
          />
        </Routes>
      </div>
    </Router>
  );
}
