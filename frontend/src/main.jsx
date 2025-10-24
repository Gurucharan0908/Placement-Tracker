// src/main.jsx
import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import UploadPage from "./pages/UploadPage";
import DashboardPage from "./pages/DashboardPage";
import AptitudePage from "./pages/AptitudePage";
import PlacementsPage from "./pages/PlacementsPage";
import ProfileRecords from "./pages/ProfileRecords"; // ✅ Import new page
import InterviewInsights from "./pages/InterviewInsights"; // 🆕 Add this import


// ✅ Import Office (Admin) pages
import OfficeLogin from "./pages/OfficeLogin";
import OfficeDashboard from "./pages/OfficeDashboard";

function Main() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // ✅ Load user session from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  // ✅ Student login handler
  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    navigate("/upload");
  };

  // ✅ Logout handler
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    navigate("/");
  };

  // ✅ Registration success handler
  const handleRegisterSuccess = () => navigate("/");

  return (
    <Routes>
      {/* 🧑‍🎓 Student Routes */}
      <Route
        path="/"
        element={
          user ? (
            <Navigate to="/upload" replace />
          ) : (
            <LoginPage onLoginSuccess={handleLoginSuccess} />
          )
        }
      />
      <Route
        path="/register"
        element={
          user ? (
            <Navigate to="/upload" replace />
          ) : (
            <RegisterPage onRegisterSuccess={handleRegisterSuccess} />
          )
        }
      />
      <Route
        path="/upload"
        element={
          user ? (
            <UploadPage user={user} onLogout={handleLogout} />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route
        path="/dashboard"
        element={user ? <DashboardPage /> : <Navigate to="/" replace />}
      />
      <Route
        path="/aptitude"
        element={user ? <AptitudePage /> : <Navigate to="/" replace />}
      />
      <Route
        path="/placements"
        element={user ? <PlacementsPage /> : <Navigate to="/" replace />}
      />

      {/* ✅ New Route for Certifications / Projects / Internships */}
      <Route
        path="/profile-records"
        element={
          user ? (
            <ProfileRecords user={user} /> // 👈 Pass logged-in user data
          ) : (
            <Navigate to="/" replace />
          )
        }
      />

      {/* 🧑‍💼 Admin (Office) Routes */}
            {/* 🧑‍💼 Admin (Office) Routes */}
      <Route path="/office-login" element={<OfficeLogin />} />
      <Route path="/office-dashboard" element={<OfficeDashboard />} />

      {/* 🗣️ Interview Readiness Insights */}
      <Route
        path="/interview-insights"
        element={
          user ? <InterviewInsights user={user} /> : <Navigate to="/" replace />
        }
      />

      {/* 🧭 Fallback Route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>

  );
}

function Root() {
  return (
    <BrowserRouter>
      <Main />
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Root />);
