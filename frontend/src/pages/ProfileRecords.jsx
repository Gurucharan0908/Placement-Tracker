import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function ProfileRecords({ user }) {
  const [records, setRecords] = useState([]);
  const [formData, setFormData] = useState({
    type: "certification",
    title: "",
    description: "",
    organization: "",
    date: "",
    certificate: null,
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const API_URL = "http://localhost:4000/api/profile-records";

  // ✅ Fetch all records for logged-in user
  useEffect(() => {
    if (user?.email) fetchRecords();
  }, [user]);

  const fetchRecords = async () => {
    try {
      const res = await fetch(`${API_URL}/${user.email}`);
      const data = await res.json();
      if (data.ok) setRecords(data.records);
    } catch (err) {
      console.error("Fetch records error:", err);
    }
  };

  // ✅ Handle form input
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // ✅ Handle record submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user?.email) return alert("Login required");

    console.log("Submitting record for:", user.email); // ✅ Added Debug Log

    const form = new FormData();
    form.append("email", user.email);
    Object.entries(formData).forEach(([key, value]) => {
      if (value) form.append(key, value);
    });

    try {
      setLoading(true);
      const res = await fetch(API_URL, { method: "POST", body: form });
      const data = await res.json();

      if (data.ok) {
        setRecords((prev) => [data.record, ...prev]);
        setFormData({
          type: "certification",
          title: "",
          description: "",
          organization: "",
          date: "",
          certificate: null,
        });
      } else {
        alert(data.error || "Failed to save record");
      }
    } catch (err) {
      console.error("Submit error:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Delete record
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.ok) {
        setRecords((prev) => prev.filter((r) => r.id !== id));
      }
    } catch (err) {
      console.error("Delete error:", err);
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
        <h2 style={{ color: "#1e3a8a", marginBottom: "20px", textAlign: "center" }}>
          🏅 Certifications, Projects & Internships
        </h2>
        <p style={{ textAlign: "center", color: "#555" }}>
          Record your certifications, projects, and internships to highlight your career strengths.
        </p>

        {/* ✅ Record Form */}
        <form onSubmit={handleSubmit} style={{ marginTop: "30px" }}>
          <div style={styles.formGroup}>
            <label>Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              style={styles.input}
            >
              <option value="certification">Certification</option>
              <option value="project">Project</option>
              <option value="internship">Internship</option>
            </select>
          </div>

          <div style={styles.formGroup}>
            <label>Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label>Organization / Institution</label>
            <input
              type="text"
              name="organization"
              value={formData.organization}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              style={{ ...styles.input, height: "80px" }}
            />
          </div>

          <div style={styles.formGroup}>
            <label>Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          {/* Only show certificate upload for certification or internship */}
          {(formData.type === "certification" ||
            formData.type === "internship") && (
            <div style={styles.formGroup}>
              <label>Upload Certificate (optional)</label>
              <input type="file" name="certificate" onChange={handleChange} />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? "Saving..." : "Record Details"}
          </button>
        </form>
      </motion.div>

      {/* ✅ Display Records */}
      <div style={{ maxWidth: "800px", margin: "40px auto" }}>
        <h3 style={{ color: "#1e293b", marginBottom: "15px" }}>Your Records</h3>
        <AnimatePresence>
          {records.length === 0 && (
            <p style={{ color: "#555", textAlign: "center" }}>No records added yet.</p>
          )}
          {records.map((rec) => (
            <motion.div
              key={rec.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={styles.recordCard}
            >
              <div>
                <h4 style={{ marginBottom: "5px" }}>
                  {rec.type === "project" ? "📁" : "🏅"} {rec.title}
                </h4>
                {rec.organization && (
                  <p style={styles.recordText}>
                    <strong>Organization:</strong> {rec.organization}
                  </p>
                )}
                {rec.date && (
                  <p style={styles.recordText}>
                    <strong>Date:</strong> {new Date(rec.date).toLocaleDateString()}
                  </p>
                )}
                {rec.description && (
                  <p style={styles.recordText}>
                    <strong>Description:</strong> {rec.description}
                  </p>
                )}
                {rec.certificate_path && (
                  <a
                    href={`http://localhost:4000/certificates/${rec.certificate_path}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "#2563eb",
                      textDecoration: "underline",
                      display: "block",
                      marginTop: "5px",
                    }}
                  >
                    📎 View Certificate
                  </a>
                )}
              </div>
              <button
                onClick={() => handleDelete(rec.id)}
                style={styles.deleteButton}
              >
                🗑 Delete
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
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
  recordCard: {
    background: "white",
    borderRadius: "10px",
    padding: "15px",
    marginBottom: "15px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  recordText: {
    color: "#444",
    fontSize: "14px",
    marginBottom: "4px",
  },
  deleteButton: {
    background: "#fee2e2",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    color: "#dc2626",
    cursor: "pointer",
  },
};
