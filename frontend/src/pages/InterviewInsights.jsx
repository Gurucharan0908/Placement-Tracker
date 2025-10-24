// src/pages/InterviewInsights.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function InterviewInsights({ user }) {
  const navigate = useNavigate();
  const [records, setRecords] = useState([]);
  const [formData, setFormData] = useState({
    date: "",
    interviewer: "",
    rating: "",
    communication: "",
    comments: "",
  });
  const API_URL = "http://localhost:4000/api/interview-insights";

  // 🧭 Load data when the page opens
  useEffect(() => {
    if (user?.email) fetchRecords();
  }, [user]);

  const fetchRecords = async () => {
    try {
      const res = await fetch(`${API_URL}/${user.email}`);
      const data = await res.json();
      if (data.ok) setRecords(data.records);
    } catch (err) {
      console.error("Error fetching insights:", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user?.email) return alert("Login required");

    const body = {
      email: user.email,
      ...formData,
    };

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (data.ok) {
        setRecords((prev) => [data.record, ...prev]);
        setFormData({
          date: "",
          interviewer: "",
          rating: "",
          communication: "",
          comments: "",
        });
      } else {
        alert(data.error || "Failed to save record");
      }
    } catch (err) {
      console.error("Submit error:", err);
    }
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#f8fafc",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      {/* 🔙 Back Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate("/upload")}
        style={{
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "8px",
          padding: "8px 16px",
          marginBottom: "20px",
          cursor: "pointer",
          fontSize: "14px",
          fontWeight: "bold",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        }}
      >
        ← Back to Upload Page
      </motion.button>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          background: "white",
          borderRadius: "12px",
          padding: "30px",
          maxWidth: "800px",
          margin: "0 auto",
          boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ color: "#1e3a8a", textAlign: "center", marginBottom: "20px" }}>
          🗣️ Interview Readiness Insights
        </h2>
        <p style={{ textAlign: "center", color: "#555" }}>
          Get insights into your mock interview performance and communication skills.
        </p>

        {/* 🧩 Form */}
        <form onSubmit={handleSubmit} style={{ marginTop: "30px" }}>
          <div style={styles.formGroup}>
            <label>Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label>Interviewer</label>
            <input
              type="text"
              name="interviewer"
              value={formData.interviewer}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label>Technical Rating (1–10)</label>
            <input
              type="number"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              style={styles.input}
              min="1"
              max="10"
            />
          </div>

          <div style={styles.formGroup}>
            <label>Communication Rating (1–10)</label>
            <input
              type="number"
              name="communication"
              value={formData.communication}
              onChange={handleChange}
              style={styles.input}
              min="1"
              max="10"
            />
          </div>

          <div style={styles.formGroup}>
            <label>Comments</label>
            <textarea
              name="comments"
              value={formData.comments}
              onChange={handleChange}
              style={{ ...styles.input, height: "80px" }}
            />
          </div>

          <button type="submit" style={styles.button}>
            Save Insights
          </button>
        </form>
      </motion.div>

      {/* ✅ Display Section */}
      <div style={{ maxWidth: "800px", margin: "40px auto" }}>
        <h3 style={{ color: "#1e293b", marginBottom: "15px" }}>Your Insights</h3>
        {records.length === 0 && (
          <p style={{ color: "#555", textAlign: "center" }}>
            No insights recorded yet.
          </p>
        )}
        {records.map((rec) => (
          <motion.div
            key={rec.id}
            style={styles.card}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div>
              <p><strong>Date:</strong> {new Date(rec.date).toLocaleDateString()}</p>
              <p><strong>Interviewer:</strong> {rec.interviewer}</p>
              <p><strong>Technical:</strong> {rec.rating}/10</p>
              <p><strong>Communication:</strong> {rec.communication}/10</p>
              <p><strong>Comments:</strong> {rec.comments}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  formGroup: { marginBottom: "15px" },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "15px",
  },
  button: {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "bold",
  },
  card: {
    background: "white",
    borderRadius: "10px",
    padding: "15px",
    marginBottom: "15px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
  },
};
