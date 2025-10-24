// src/pages/PlacementsPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";


export default function PlacementsPage() {
  const navigate = useNavigate();

  const companies = [
    {
      name: "Infosys 🧠",
      role: "Software Engineer",
      package: "₹4.5 LPA",
      date: "25th October 2025",
      eligibility: "B.E/B.Tech (CS, IS, EC)",
      update: "Online test scheduled for 22nd October.",
    },
    {
      name: "TCS 💻",
      role: "System Engineer",
      package: "₹3.6 LPA",
      date: "5th November 2025",
      eligibility: "All Engineering Branches",
      update: "Registrations open till 30th October.",
    },
    {
      name: "Wipro 🌐",
      role: "Project Engineer",
      package: "₹3.5 LPA",
      date: "10th November 2025",
      eligibility: "B.E/B.Tech (All Branches)",
      update: "Aptitude test pattern updated for 2025 batch.",
    },
    {
      name: "Cognizant 🤖",
      role: "GenC Developer",
      package: "₹4.2 LPA",
      date: "15th November 2025",
      eligibility: "B.E/B.Tech, MCA",
      update: "Mock test link shared via email.",
    },
    {
      name: "Capgemini 🧩",
      role: "Analyst",
      package: "₹3.8 LPA",
      date: "20th November 2025",
      eligibility: "All Engineering Graduates",
      update: "Group discussion round added this year.",
    },
    {
      name: "Accenture 🚀",
      role: "Associate Software Engineer",
      package: "₹4.6 LPA",
      date: "28th November 2025",
      eligibility: "B.E/B.Tech, MCA",
      update: "Pre-placement talk on 26th November.",
    },
    {
      name: "IBM 🧮",
      role: "Associate Systems Engineer",
      package: "₹5.2 LPA",
      date: "2nd December 2025",
      eligibility: "CS, IT, ECE only",
      update: "Round 1: Coding + Aptitude scheduled soon.",
    },
    {
      name: "Tech Mahindra 🔧",
      role: "Graduate Trainee",
      package: "₹3.25 LPA",
      date: "5th December 2025",
      eligibility: "All Engineering Branches",
      update: "Campus drive registration ends 3rd Dec.",
    },
    {
      name: "Mindtree 🌱",
      role: "Junior Engineer",
      package: "₹4.0 LPA",
      date: "10th December 2025",
      eligibility: "CS, IS, EC",
      update: "Round 1 online test on 7th December.",
    },
    {
      name: "Dell Technologies 💼",
      role: "Software Developer Intern",
      package: "₹5.5 LPA",
      date: "15th December 2025",
      eligibility: "Final year students only",
      update: "Internship to full-time conversion opportunities.",
    },
  ];

  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        backgroundColor: "#f8f9fa",
        minHeight: "100vh",
        padding: "40px 20px",
      }}
    >
      {/* Back Button */}
      <button
        onClick={() => navigate("/upload")}
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          padding: "8px 14px",
          border: "none",
          background: "#2563eb",
          color: "white",
          borderRadius: 6,
          cursor: "pointer",
        }}
      >
        ← Back
      </button>

      {/* Title */}
      <h1
        style={{
          textAlign: "center",
          color: "#1e293b",
          fontWeight: "bold",
          fontSize: "2rem",
          marginBottom: "40px",
        }}
      >
        🎯 Placement Opportunities — 2025
      </h1>

      {/* Company List */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "20px",
          padding: "0 40px",
        }}
      >
        {companies.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            style={{
              background: "#fff",
              borderRadius: "10px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              padding: "20px",
            }}
          >
            <h2 style={{ color: "#1e3a8a", fontSize: "1.3rem", marginBottom: 10 }}>
              {c.name}
            </h2>
            <p><strong>Role:</strong> {c.role}</p>
            <p><strong>Package:</strong> {c.package}</p>
            <p><strong>Date:</strong> {c.date}</p>
            <p><strong>Eligibility:</strong> {c.eligibility}</p>
            <p style={{ color: "#16a34a", marginTop: "10px" }}>
              🔔 {c.update}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
