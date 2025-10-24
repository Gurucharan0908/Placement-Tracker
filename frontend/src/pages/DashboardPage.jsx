// src/pages/DashboardPage.jsx
import React, { useState, useEffect } from "react";
import Dashboard from "../Dashboard";
import { useNavigate } from "react-router-dom";

export default function DashboardPage() {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  const fetchStudents = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/students");
      const j = await res.json();
      setStudents(j.students || []);
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f8fafc",
        minHeight: "100vh",
        padding: "40px",
        position: "relative",
      }}
    >
      {/* 🔹 Back button */}
      <button
        onClick={() => navigate("/upload")}
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          padding: "8px 16px",
          backgroundColor: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        ← Back
      </button>

      {/* 🔹 Header */}
      <h1
        style={{
          textAlign: "center",
          marginBottom: 30,
          color: "#1e293b",
          fontWeight: "bold",
        }}
      >
        📊 KVGCE Placement Tracker — Dashboard
      </h1>

      {/* 🔹 Dashboard Content */}
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <Dashboard students={students} refresh={fetchStudents} />
      </div>
    </div>
  );
}
