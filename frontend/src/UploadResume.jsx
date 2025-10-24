import React, { useState } from "react";

export default function UploadResume({ onUploaded }) {
  const [name, setName] = useState("");
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!file) {
      setMsg("⚠️ Please select a resume file first.");
      return;
    }

    const fd = new FormData();
    fd.append("name", name);
    fd.append("resume", file);

    setMsg("⏳ Uploading...");
    try {
      const res = await fetch("http://localhost:4000/api/upload", {
        method: "POST",
        body: fd,
      });
      const j = await res.json();
      if (j.ok) {
        setMsg(
          "✅ Uploaded successfully! Score: " +
            (j.student.resume_score ?? "N/A")
        );
        setName("");
        setFile(null);
        if (onUploaded) onUploaded();
      } else {
        setMsg("❌ Error: " + (j.error || "Unknown"));
      }
    } catch (err) {
      console.error(err);
      setMsg("❌ Upload failed. Please try again.");
    }
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "720px",
        margin: "40px auto",
        background: "#ffffff",
        borderRadius: "12px",
        boxShadow: "0 6px 20px rgba(0, 0, 0, 0.08)",
        padding: "40px 50px",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "1.8rem",
          color: "#1e293b",
          marginBottom: "30px",
          fontWeight: "700",
        }}
      >
        Upload Your Resume for Instant Feedback
      </h1>

      <form onSubmit={submit} style={{ textAlign: "left" }}>
        {/* 🔹 Full Name */}
        <div style={{ marginBottom: 20 }}>
          <label
            style={{
              display: "block",
              fontWeight: "600",
              marginBottom: "6px",
              color: "#1e293b",
            }}
          >
            Full Name:
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            required
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
              fontSize: "1rem",
              outlineColor: "#2563eb",
            }}
          />
        </div>

        {/* 🔹 Upload Box */}
        <div
          style={{
            background: "#e0f2f1",
            border: "2px dashed #26a69a",
            borderRadius: "10px",
            padding: "30px",
            textAlign: "center",
            marginBottom: "25px",
            transition: "all 0.3s ease",
          }}
        >
          <p
            style={{
              fontSize: "1.1rem",
              color: "#00695c",
              marginBottom: "10px",
              fontWeight: "500",
            }}
          >
            📄 Drag & Drop File Here or{" "}
            <label
              htmlFor="file-upload"
              style={{
                color: "#0d9488",
                fontWeight: "600",
                cursor: "pointer",
                textDecoration: "underline",
              }}
            >
              Browse
            </label>
          </p>

          <p style={{ color: "#475569", fontSize: "0.9rem", marginBottom: "12px" }}>
            Max file size: 5MB | Accepted formats: PDF, DOCX
          </p>

          <input
            id="file-upload"
            type="file"
            accept=".pdf,.docx"
            onChange={(e) => setFile(e.target.files[0])}
            style={{ display: "none" }}
          />

          {file && (
            <p
              style={{
                color: "#1e293b",
                fontWeight: "600",
                marginTop: "10px",
                fontSize: "0.95rem",
              }}
            >
              ✅ Selected: {file.name}
            </p>
          )}
        </div>

        {/* 🔹 Upload Button */}
        <div style={{ textAlign: "center" }}>
          <button
            type="submit"
            style={{
              backgroundColor: "#2563eb",
              color: "white",
              border: "none",
              padding: "12px 24px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "1rem",
              boxShadow: "0 4px 12px rgba(37, 99, 235, 0.2)",
              transition: "background 0.3s ease, transform 0.2s ease",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#1d4ed8")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#2563eb")}
          >
            Upload & Get Feedback
          </button>
        </div>
      </form>

      {/* 🔹 Message */}
      <div
        style={{
          marginTop: "20px",
          color: "#0f172a",
          textAlign: "center",
          fontWeight: "500",
        }}
      >
        {msg}
      </div>
    </div>
  );
}
