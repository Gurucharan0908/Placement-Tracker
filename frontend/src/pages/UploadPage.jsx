import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import UploadResume from "../UploadResume";

export default function UploadPage({ user, onLogout }) {
  const [report, setReport] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (window.location.pathname === "/upload" && !user) navigate("/");
  }, [user, navigate]);

  const handleLogout = () => {
    if (onLogout) onLogout();
    navigate("/");
  };

  const handleUploadComplete = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/students");
      const data = await res.json();
      if (data.students && data.students.length > 0) {
        const latest = data.students.find((s) => s.email === user?.email);
        if (latest) setReport(latest.resume_meta);
      }
    } catch (err) {
      console.error("Failed to load report:", err);
    }
  };

  return (
    <div
      style={{
        fontFamily: "Inter, Poppins, sans-serif",
        display: "flex",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)",
      }}
    >
      {/* ✅ Fixed Sidebar */}
      <div
        style={{
          width: "250px",
          background: "linear-gradient(180deg, #d0ebff 0%, #e8f3ff 100%)",
          display: "flex",
          flexDirection: "column",
          padding: "25px 20px",
          boxShadow: "4px 0 12px rgba(0,0,0,0.05)",
        }}
      >
        {/* 🔹 Logo + Title */}
        <div style={{ textAlign: "center", marginBottom: 30 }}>
          <img
            src="/logo.png"
            alt="KVGCE Logo"
            style={{
              width: "150px",
              height: "150px",
              objectFit: "contain",
              margin: "0 auto 10px",
            }}
          />
          <h3
            style={{
              color: "#0f172a",
              fontWeight: "700",
              fontSize: "1rem",
              marginBottom: "4px",
            }}
          >
            NAVIGATION MENU
          </h3>
        </div>

        {/* 🔹 Sidebar Buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {[
            { label: "👤 My Profile", action: () => setProfileOpen(true) },
            { label: "📊 View Dashboard", action: () => navigate("/dashboard") },
            { label: "🧠 Aptitude Test", action: () => navigate("/aptitude") },
            { label: "🎯 View Openings", action: () => navigate("/placements") },
            {
              label: "🏅 Certifications & Internships",
              action: () => navigate("/profile-records"),
            },
            {
              label: "🗣️ Interview Readiness",
              action: () => navigate("/interview-insights"),
            },
          ].map((btn, i) => (
            <button
              key={i}
              onClick={btn.action}
              style={{
                background: "none",
                border: "none",
                textAlign: "left",
                fontSize: "15px",
                padding: "10px 14px",
                borderRadius: "8px",
                cursor: "pointer",
                color: "#0f172a",
                fontWeight: "500",
                transition: "all 0.25s ease",
              }}
              onMouseOver={(e) => (e.target.style.background = "#cfe5ff")}
              onMouseOut={(e) => (e.target.style.background = "transparent")}
            >
              {btn.label}
            </button>
          ))}

          {/* ✅ Logout placed right below Interview Readiness */}
          <button
            onClick={handleLogout}
            style={{
              background: "#ef4444",
              color: "white",
              border: "none",
              borderRadius: "8px",
              padding: "10px 16px",
              fontWeight: "600",
              cursor: "pointer",
              marginTop: "10px",
            }}
          >
            🚪 Logout
          </button>
        </div>
      </div>

      {/* ✅ Main Content */}
      <div style={{ flex: 1, padding: "40px 60px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h1
            style={{
              fontSize: "2.3rem",
              fontWeight: "700",
              color: "#0f172a",
              marginBottom: "12px",
            }}
          >
            KVGCE Placement Tracker —{" "}
            <span style={{ color: "#eb2525ff" }}>CodeRED!</span>
          </h1>
          <p style={{ color: "#475569", fontSize: "1rem" }}>
            Welcome {user?.name ? `, ${user.name}` : ""}! Upload your resume to
            get instant feedback.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
          }}
        >
          <UploadResume onUploaded={handleUploadComplete} />
        </div>

        {/* 🔹 Info Sections */}
        {[
          {
            title: "🧠 Aptitude Test",
            text: "Take our aptitude test to evaluate your logical reasoning, verbal ability, and problem-solving skills.",
            btn: "Start Test",
            nav: "/aptitude",
          },
          {
            title: "🎯 Placement Updates",
            text: "Stay updated with the latest campus placement drives, recruiter visits, and job openings.",
            btn: "View Openings",
            nav: "/placements",
          },
          {
            title: "🏅 Certifications, Projects & Internships",
            text: "Record your certifications, projects, and internships to highlight your career strengths.",
            btn: "Record Details",
            nav: "/profile-records",
          },
          {
            title: "🗣️ Interview Readiness Insights",
            text: "Get insights into mock interview performance and communication skill assessments.",
            btn: "View Insights",
            nav: "/interview-insights",
          },
        ].map((sec, i) => (
          <div key={i} style={styles.sectionBox}>
            <h2 style={styles.sectionTitle}>{sec.title}</h2>
            <p style={styles.sectionText}>{sec.text}</p>
            <button
              style={styles.sectionButton}
              onClick={() => navigate(sec.nav)}
            >
              {sec.btn}
            </button>
          </div>
        ))}
      </div>

      {/* 🔹 My Profile Modal */}
      <AnimatePresence>
        {profileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={styles.overlay}
            onClick={() => setProfileOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              transition={{ duration: 0.3 }}
              style={styles.profileBox}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 style={{ color: "#1e3a8a", marginBottom: "20px" }}>
                👤 My Profile
              </h2>
              {user ? (
                <div>
                  <p>
                    <strong>Name:</strong> {user.name}
                  </p>
                  <p>
                    <strong>Email:</strong> {user.email}
                  </p>
                  <p>
                    <strong>USN:</strong> {user.usn || "N/A"}
                  </p>
                </div>
              ) : (
                <p>No user data available.</p>
              )}
              <button
                style={{
                  marginTop: "20px",
                  background: "#2563eb",
                  color: "white",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
                onClick={() => setProfileOpen(false)}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ✅ Shared Styles */
const styles = {
  sectionBox: {
    marginTop: "60px",
    background: "white",
    padding: "35px",
    borderRadius: "14px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.05)",
    width: "80%",
    marginLeft: "auto",
    marginRight: "auto",
    textAlign: "center",
    borderTop: "4px solid #2563eb",
  },
  sectionTitle: {
    color: "#0f172a",
    fontSize: "1.6rem",
    fontWeight: "600",
    marginBottom: "12px",
  },
  sectionText: {
    color: "#475569",
    fontSize: "1rem",
    marginBottom: "22px",
  },
  sectionButton: {
    padding: "10px 20px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background 0.3s",
  },
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0, 0, 0, 0.45)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 200,
  },
  profileBox: {
    background: "white",
    borderRadius: "12px",
    padding: "30px",
    width: "320px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
    textAlign: "left",
  },
};
