import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage({ onLoginSuccess }) {
  const [mode, setMode] = useState("student"); // NEW ✅ toggle between student/admin
  const [usn, setUsn] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [forgotMode, setForgotMode] = useState(false);
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const navigate = useNavigate();

  // ✅ Handle login (student or admin)
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const endpoint =
        mode === "student"
          ? "http://localhost:4000/api/login"
          : "http://localhost:4000/api/office-login";

      const body =
        mode === "student" ? { usn, password } : { email, password };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }

      if (mode === "student") {
        localStorage.setItem("user", JSON.stringify(data.user));
        if (onLoginSuccess) onLoginSuccess(data.user);
        else navigate("/upload");
      } else {
        localStorage.setItem("office", JSON.stringify(data.office));
        navigate("/office-dashboard");
      }
    } catch (err) {
      console.error(err);
      setError("Server error");
    }
  };

  return (
    <div style={styles.background}>
      <div style={styles.loginBox}>
        <div style={styles.icon}>
          <span role="img" aria-label="user" style={{ fontSize: "50px" }}>
            👤
          </span>
        </div>

        {/* Title */}
        <h2 style={styles.title}>
          {forgotMode ? "Reset Password" : "Student Login"}
        </h2>

        {/* ✅ Student/Admin toggle buttons */}
        {!forgotMode && (
          <div style={styles.toggleContainer}>
            <button
              onClick={() => setMode("student")}
              style={{
                ...styles.toggleButton,
                backgroundColor:
                  mode === "student" ? "rgba(255,255,255,0.35)" : "transparent",
                color: mode === "student" ? "#fff" : "#ddd",
              }}
            >
              Student
            </button>
            <button
              onClick={() => setMode("admin")}
              style={{
                ...styles.toggleButton,
                backgroundColor:
                  mode === "admin" ? "rgba(255,255,255,0.35)" : "transparent",
                color: mode === "admin" ? "#fff" : "#ddd",
              }}
            >
              Admin
            </button>
          </div>
        )}

        {/* ✅ Forgot Password Mode */}
        {forgotMode ? (
          <form onSubmit={handleLogin} style={styles.form}>
            <div style={styles.inputGroup}>
              <span style={styles.iconInput}>📧</span>
              <input
                type="email"
                placeholder="Registered Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={styles.input}
              />
            </div>
            <div style={styles.inputGroup}>
              <span style={styles.iconInput}>🔑</span>
              <input
                type="password"
                placeholder="New Password"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                required
                style={styles.input}
              />
            </div>
            <div style={styles.inputGroup}>
              <span style={styles.iconInput}>✅</span>
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
                required
                style={styles.input}
              />
            </div>
            {error && <p style={styles.error}>{error}</p>}
            <button type="submit" style={styles.button}>
              Reset Password
            </button>
            <p
              onClick={() => setForgotMode(false)}
              style={{ ...styles.link, marginTop: 15, cursor: "pointer" }}
            >
              🔙 Back to Login
            </p>
          </form>
        ) : (
          // ✅ Login Mode (student/admin)
          <form onSubmit={handleLogin} style={styles.form}>
            {mode === "student" ? (
              <div style={styles.inputGroup}>
                <span style={styles.iconInput}>🧾</span>
                <input
                  type="text"
                  placeholder="USN"
                  value={usn}
                  onChange={(e) => setUsn(e.target.value)}
                  required
                  style={styles.input}
                />
              </div>
            ) : (
              <div style={styles.inputGroup}>
                <span style={styles.iconInput}>📧</span>
                <input
                  type="email"
                  placeholder="Admin Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={styles.input}
                />
              </div>
            )}

            <div style={styles.inputGroup}>
              <span style={styles.iconInput}>🔒</span>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={styles.input}
              />
            </div>

            {error && <p style={styles.error}>{error}</p>}

            <div style={styles.remember}>
              <label>
                <input type="checkbox" style={{ marginRight: 6 }} /> Remember me
              </label>
              <span
                onClick={() => setForgotMode(true)}
                style={{ ...styles.forgot, cursor: "pointer" }}
              >
                Forgot Password?
              </span>
            </div>

            <button type="submit" style={styles.button}>
              LOGIN
            </button>
          </form>
        )}

        {!forgotMode && mode === "student" && (
          <p style={styles.registerText}>
            Don’t have an account?{" "}
            <a href="/register" style={styles.link}>
              Register here
            </a>
          </p>
        )}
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
  loginBox: {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(15px)",
    borderRadius: "12px",
    padding: "40px 50px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
    width: "360px",
    textAlign: "center",
  },
  icon: { marginBottom: 10 },
  title: { fontSize: "22px", color: "#fff", marginBottom: 15 },
  toggleContainer: {
    display: "flex",
    justifyContent: "space-between",
    background: "rgba(255,255,255,0.1)",
    borderRadius: "8px",
    padding: "4px",
    marginBottom: "20px",
  },
  toggleButton: {
    flex: 1,
    padding: "8px 0",
    border: "none",
    borderRadius: "6px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "background 0.3s ease",
  },
  form: { display: "flex", flexDirection: "column", alignItems: "center" },
  inputGroup: {
    display: "flex",
    alignItems: "center",
    background: "rgba(255,255,255,0.25)",
    borderRadius: 8,
    marginBottom: 15,
    width: "100%",
  },
  iconInput: { marginLeft: 10, fontSize: "18px" },
  input: {
    flex: 1,
    padding: "10px",
    border: "none",
    outline: "none",
    background: "transparent",
    color: "#fff",
    fontSize: "14px",
  },
  remember: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    fontSize: "13px",
    color: "#eee",
    marginBottom: 15,
  },
  forgot: { color: "#f8f8f8", textDecoration: "none" },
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
  registerText: { color: "#eee", fontSize: "13px", marginTop: 20 },
  link: { color: "#fff", textDecoration: "underline" },
};
