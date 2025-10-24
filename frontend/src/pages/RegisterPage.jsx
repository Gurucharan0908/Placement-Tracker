import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RegisterPage({ onRegisterSuccess }) {
  const [form, setForm] = useState({
    name: "",
    usn: "",
    email: "",
    mobile: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:4000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed");
        return;
      }

      // ✅ After successful registration
      if (res.ok) {
        alert("Registration successful! Please log in.");
        if (onRegisterSuccess) onRegisterSuccess();
        else navigate("/");
      }
    } catch (err) {
      console.error(err);
      setError("Server error");
    }
  };

  return (
    <div style={styles.background}>
      <div style={styles.registerBox}>
        <div style={styles.icon}>
          <span role="img" aria-label="register" style={{ fontSize: "50px" }}>
            🧑‍🎓
          </span>
        </div>

        <h2 style={styles.title}>Student Registration</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* 👤 Name */}
          <div style={styles.inputGroup}>
            <span style={styles.emoji}>👤</span>
            <input
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              style={styles.input}
            />
          </div>

          {/* 🎓 USN */}
          <div style={styles.inputGroup}>
            <span style={styles.emoji}>🎓</span>
            <input
              type="text"
              placeholder="USN"
              value={form.usn}
              onChange={(e) => setForm({ ...form, usn: e.target.value })}
              required
              style={styles.input}
            />
          </div>

          {/* 📧 Email */}
          <div style={styles.inputGroup}>
            <span style={styles.emoji}>📧</span>
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              style={styles.input}
            />
          </div>

          {/* 📱 Mobile */}
          <div style={styles.inputGroup}>
            <span style={styles.emoji}>📱</span>
            <input
              type="text"
              placeholder="Mobile No"
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              required
              style={styles.input}
            />
          </div>

          {/* 🔒 Password */}
          <div style={styles.inputGroup}>
            <span style={styles.emoji}>🔒</span>
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              style={styles.input}
            />
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" style={styles.button}>
            REGISTER
          </button>
        </form>

        <p style={styles.loginText}>
          Already registered?{" "}
          <a href="/" style={styles.link}>
            Login here
          </a>
        </p>
      </div>
    </div>
  );
}

const styles = {
  background: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, rgba(255,136,0,0.8), rgba(173,0,255,0.6))",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Poppins', sans-serif",
  },
  registerBox: {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(15px)",
    borderRadius: "12px",
    padding: "40px 50px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
    width: "360px",
    textAlign: "center",
  },
  icon: { marginBottom: 10 },
  title: { fontSize: "22px", color: "#fff", marginBottom: 25 },
  form: { display: "flex", flexDirection: "column", alignItems: "center" },
  inputGroup: {
    width: "100%",
    background: "rgba(255,255,255,0.25)",
    borderRadius: 8,
    marginBottom: 15,
    display: "flex",
    alignItems: "center",
    paddingLeft: 10,
  },
  emoji: { marginRight: 8, fontSize: "18px", color: "#fff" },
  input: {
    width: "100%",
    padding: "10px",
    border: "none",
    outline: "none",
    background: "transparent",
    color: "#fff",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "rgba(255,255,255,0.25)",
    border: "none",
    borderRadius: 8,
    color: "#fff",
    fontWeight: "bold",
    letterSpacing: "1px",
    cursor: "pointer",
    transition: "background 0.3s",
  },
  error: { color: "#ffcccc", fontSize: "13px", marginBottom: "10px" },
  loginText: { color: "#eee", fontSize: "13px", marginTop: 20 },
  link: { color: "#fff", textDecoration: "underline" },
};
