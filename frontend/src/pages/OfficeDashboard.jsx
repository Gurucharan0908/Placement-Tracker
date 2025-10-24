import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function OfficeDashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    students: [],
    users: [],
    profileRecords: [],
    interviewInsights: [],
  });

  const admin = JSON.parse(localStorage.getItem("admin"));

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/admin-dashboard");
      const result = await res.json();
      setData(result);
    } catch (err) {
      console.error("Failed to load admin dashboard data:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin");
    navigate("/");
  };

  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        minHeight: "100vh",
        backgroundColor: "#f1f5f9",
        padding: "40px",
      }}
    >
      <button
        onClick={handleLogout}
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          backgroundColor: "#dc2626",
          color: "white",
          border: "none",
          borderRadius: "6px",
          padding: "8px 14px",
          cursor: "pointer",
        }}
      >
        🚪 Logout
      </button>

      <h1 style={{ color: "#1e3a8a", textAlign: "center", marginBottom: 40 }}>
        Welcome, {admin?.name || "Admin"} 👋
      </h1>

      {/* ------------------ STUDENTS ------------------ */}
      <Section
        title="📄 Uploaded Resumes"
        subtitle="All student resume uploads and scores"
      >
        <DataTable
          headers={["Name", "Resume Score", "Resume"]}
          rows={
            data.students.length > 0
              ? data.students.map((s) => [
                  s.name,
                  s.resume_score || "N/A",
                  s.resume_path ? (
                    <a
                      href={`http://localhost:4000/uploads/${s.resume_path
                        .split("\\")
                        .pop()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#2563eb" }}
                    >
                      View Resume
                    </a>
                  ) : (
                    "—"
                  ),
                ])
              : []
          }
          emptyMessage="No student uploads found."
        />
      </Section>

      {/* ------------------ USERS ------------------ */}
      <Section
        title="👥 Registered Users"
        subtitle="All student user accounts"
      >
        <DataTable
          headers={["Name", "USN", "Email", "Mobile", "Created"]}
          rows={
            data.users.length > 0
              ? data.users.map((u) => [
                  u.name,
                  u.usn,
                  u.email,
                  u.mobile,
                  new Date(u.created_at).toLocaleDateString(),
                ])
              : []
          }
          emptyMessage="No registered users found."
        />
      </Section>

      {/* ------------------ PROFILE RECORDS ------------------ */}
      <Section
        title="🏅 Certifications / Projects / Internships"
        subtitle="Student-added professional experience records"
      >
        <DataTable
          headers={[
            "Email",
            "Type",
            "Title",
            "Organization",
            "Date",
            "Certificate",
          ]}
          rows={
            data.profileRecords.length > 0
              ? data.profileRecords.map((r) => [
                  r.email,
                  r.type,
                  r.title,
                  r.organization || "-",
                  new Date(r.date).toLocaleDateString(),
                  r.certificate_path ? (
                    <a
                      href={`http://localhost:4000/certificates/${r.certificate_path}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#2563eb" }}
                    >
                      View File
                    </a>
                  ) : (
                    "—"
                  ),
                ])
              : []
          }
          emptyMessage="No profile records found."
        />
      </Section>

      {/* ------------------ INTERVIEW INSIGHTS ------------------ */}
      <Section
        title="🗣️ Interview Readiness Insights"
        subtitle="Mock interview feedback and communication ratings"
      >
        <DataTable
          headers={[
            "Email",
            "Date",
            "Interviewer",
            "Rating",
            "Comm.",
            "Comments",
          ]}
          rows={
            data.interviewInsights.length > 0
              ? data.interviewInsights.map((i) => [
                  i.email,
                  new Date(i.date).toLocaleDateString(),
                  i.interviewer || "-",
                  i.rating,
                  i.communication,
                  i.comments || "—",
                ])
              : []
          }
          emptyMessage="No interview insights found."
        />
      </Section>
    </div>
  );
}

/* ✅ Reusable Section Component */
function Section({ title, subtitle, children }) {
  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "12px",
        padding: "25px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        marginBottom: "40px",
      }}
    >
      <h2 style={{ color: "#1e3a8a" }}>{title}</h2>
      <p style={{ color: "#64748b", marginBottom: "20px" }}>{subtitle}</p>
      {children}
    </div>
  );
}

/* ✅ Reusable DataTable Component */
function DataTable({ headers, rows, emptyMessage }) {
  if (!rows || rows.length === 0) {
    return (
      <p style={{ color: "#64748b", textAlign: "center" }}>{emptyMessage}</p>
    );
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "15px",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#1e3a8a", color: "white" }}>
            {headers.map((h, i) => (
              <th
                key={i}
                style={{
                  padding: "12px",
                  textAlign: "left",
                  borderBottom: "2px solid #cbd5e1",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              style={{
                backgroundColor: i % 2 === 0 ? "#f9fafb" : "#ffffff",
              }}
            >
              {row.map((cell, j) => (
                <td
                  key={j}
                  style={{
                    padding: "10px 12px",
                    borderBottom: "1px solid #e2e8f0",
                  }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
