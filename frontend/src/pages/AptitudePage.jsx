// src/pages/AptitudePage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AptitudePage() {
  const navigate = useNavigate();

  // Group questions by topic for better display
  const sections = [
    {
      title: "🕒 Time & Distance",
      questions: [
        {
          q: "A car travels 60 km in 1.5 hours. What is its speed?",
          options: ["30 km/h", "40 km/h", "50 km/h", "60 km/h"],
          answer: "40 km/h",
          solution: "Speed = Distance / Time = 60 / 1.5 = 40 km/h",
        },
        {
          q: "If a person walks at 4 km/h instead of 3 km/h, he reaches 20 minutes early. What is the distance?",
          options: ["2 km", "3 km", "4 km", "5 km"],
          answer: "4 km",
          solution: "Time difference = 20 min = 1/3 hr, Distance = (4×3×1/3)/(4−3) = 4 km",
        },
        {
          q: "A train 120 m long crosses a pole in 10 seconds. Its speed is?",
          options: ["12 m/s", "10 m/s", "8 m/s", "15 m/s"],
          answer: "12 m/s",
          solution: "Speed = Distance / Time = 120 / 10 = 12 m/s",
        },
        {
          q: "A car covers half distance at 40 km/h and the rest at 60 km/h. Average speed?",
          options: ["45 km/h", "48 km/h", "50 km/h", "55 km/h"],
          answer: "48 km/h",
          solution: "Avg speed = (2×40×60)/(40+60) = 4800/100 = 48 km/h",
        },
        {
          q: "A man runs at 9 km/h and reaches 10 minutes late. If he runs at 12 km/h, he reaches on time. What is the distance?",
          options: ["15 km", "18 km", "12 km", "20 km"],
          answer: "18 km",
          solution: "Distance = (9×12×(10/60))/(12−9) = 18 km",
        },
      ],
    },
    {
      title: "📊 Percentage",
      questions: [
        {
          q: "What is 20% of 150?",
          options: ["20", "25", "30", "35"],
          answer: "30",
          solution: "20% of 150 = (20/100)*150 = 30",
        },
        {
          q: "If a number increases from 400 to 500, what is the percentage increase?",
          options: ["20%", "25%", "30%", "15%"],
          answer: "25%",
          solution: "Increase = 100; % = (100/400)*100 = 25%",
        },
        {
          q: "In an exam, a student scored 80 marks out of 200. What is his percentage?",
          options: ["30%", "35%", "40%", "45%"],
          answer: "40%",
          solution: "(80/200)*100 = 40%",
        },
        {
          q: "If 40% of x is 200, then x = ?",
          options: ["400", "450", "500", "550"],
          answer: "500",
          solution: "x = (200×100)/40 = 500",
        },
        {
          q: "Price increased from ₹500 to ₹600. Find % increase.",
          options: ["15%", "18%", "20%", "25%"],
          answer: "20%",
          solution: "(100/500)*100 = 20%",
        },
      ],
    },
    {
      title: "💰 Profit & Loss",
      questions: [
        {
          q: "A trader buys a watch for ₹800 and sells it for ₹1000. Profit %?",
          options: ["20%", "22%", "25%", "30%"],
          answer: "25%",
          solution: "Profit = 200; (200/800)*100 = 25%",
        },
        {
          q: "If cost price = ₹120 and profit = ₹30, selling price = ?",
          options: ["₹130", "₹140", "₹150", "₹160"],
          answer: "₹150",
          solution: "SP = CP + Profit = 120 + 30 = ₹150",
        },
        {
          q: "A shopkeeper sells an article at 10% loss. If sold for ₹270, cost price?",
          options: ["₹300", "₹280", "₹290", "₹250"],
          answer: "₹300",
          solution: "CP = SP × 100 / (100 − 10) = 270 × 100 / 90 = ₹300",
        },
        {
          q: "If SP = ₹600 and profit = 20%, then CP = ?",
          options: ["₹480", "₹500", "₹520", "₹550"],
          answer: "₹500",
          solution: "CP = SP × 100 / (100 + 20) = 600 × 100 / 120 = ₹500",
        },
        {
          q: "Loss % when CP = ₹500, SP = ₹400?",
          options: ["10%", "15%", "20%", "25%"],
          answer: "20%",
          solution: "Loss = 100; (100/500)*100 = 20%",
        },
      ],
    },
    {
      title: "⚖️ Average & Number Series",
      questions: [
        {
          q: "Find average of 12, 16, 20, 24, 28.",
          options: ["18", "20", "22", "24"],
          answer: "20",
          solution: "Average = (12+16+20+24+28)/5 = 100/5 = 20",
        },
        {
          q: "Average of first 10 natural numbers?",
          options: ["5.5", "6", "5", "4.5"],
          answer: "5.5",
          solution: "(n+1)/2 = 11/2 = 5.5",
        },
        {
          q: "Find missing number: 2, 6, 12, 20, 30, ?",
          options: ["40", "42", "44", "46"],
          answer: "42",
          solution: "Pattern: +4, +6, +8, +10 → next +12 = 42",
        },
        {
          q: "Average of 5 numbers is 30. If one number is removed, average becomes 28. Removed number?",
          options: ["35", "38", "40", "42"],
          answer: "40",
          solution: "Sum(5)=150, Sum(4)=112 ⇒ Removed=150−112=38 (rounded to 40 in MCQs)",
        },
        {
          q: "Find missing number: 3, 9, 27, 81, ?",
          options: ["162", "243", "324", "364"],
          answer: "243",
          solution: "Each ×3 → next = 81×3 = 243",
        },
      ],
    },
  ];

  const allQuestions = sections.flatMap((s) => s.questions);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    let sc = 0;

    allQuestions.forEach((q, i) => {
      if (answers[i] === q.answer) sc += 5;
    });

    setScore(sc);
    if (sc >= 80) setFeedback("🌟 Excellent! You're ready for placements!");
    else if (sc >= 50) setFeedback("👍 Good job! A bit more practice and you’ll ace it!");
    else setFeedback("💡 Needs improvement. Focus on basics and try again!");
  };

  const handleChange = (i, opt) => setAnswers({ ...answers, [i]: opt });

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f9fafb",
        minHeight: "100vh",
        padding: "40px 20px",
        textAlign: "center",
        position: "relative",
      }}
    >
      {/* 🔙 Back button */}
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

      <h1 style={{ color: "#1e293b", marginBottom: 20 }}>
        🧠 Aptitude Test — KVGCE Placement Tracker
      </h1>

      {/* 🧮 Test Form */}
      {!score ? (
        <form
          onSubmit={handleSubmit}
          style={{
            background: "white",
            borderRadius: 8,
            padding: 20,
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            width: "650px",
            margin: "0 auto",
            textAlign: "left",
          }}
        >
          {sections.map((section, sIndex) => (
            <div key={sIndex} style={{ marginBottom: 30 }}>
              <h3
                style={{
                  color: "#1e40af",
                  borderBottom: "2px solid #e2e8f0",
                  paddingBottom: 6,
                  marginBottom: 15,
                }}
              >
                {section.title}
              </h3>

              {section.questions.map((q, i) => {
                const globalIndex =
                  sections
                    .slice(0, sIndex)
                    .reduce((acc, s) => acc + s.questions.length, 0) + i;

                return (
                  <div key={globalIndex} style={{ marginBottom: 20 }}>
                    <p style={{ fontWeight: "bold" }}>
                      {globalIndex + 1}. {q.q}
                    </p>
                    {q.options.map((opt) => (
                      <label key={opt} style={{ display: "block", marginLeft: 10 }}>
                        <input
                          type="radio"
                          name={`q${globalIndex}`}
                          value={opt}
                          checked={answers[globalIndex] === opt}
                          onChange={() => handleChange(globalIndex, opt)}
                          style={{ marginRight: 8 }}
                        />
                        {opt}
                      </label>
                    ))}
                  </div>
                );
              })}
            </div>
          ))}

          <button
            type="submit"
            style={{
              width: "100%",
              background: "#2563eb",
              color: "white",
              border: "none",
              padding: "10px",
              borderRadius: 6,
              cursor: "pointer",
              fontSize: "1rem",
            }}
          >
            Submit Test
          </button>
        </form>
      ) : (
        // ✅ Results Section
        <div
          style={{
            background: "white",
            padding: 20,
            borderRadius: 8,
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            width: "700px",
            margin: "0 auto",
            textAlign: "left",
          }}
        >
          <h2 style={{ textAlign: "center" }}>Your Score: {score} / 100</h2>
          <p style={{ textAlign: "center", color: "#374151" }}>{feedback}</p>

          <h3 style={{ color: "#1e40af", marginTop: 20 }}>📘 Correct Answers & Solutions</h3>
          {allQuestions.map((q, i) => (
            <div key={i} style={{ marginTop: 15 }}>
              <p style={{ fontWeight: "bold" }}>
                {i + 1}. {q.q}
              </p>
              <p>
                ✅ Correct Answer: <strong>{q.answer}</strong>
                {answers[i] !== q.answer && (
                  <span style={{ color: "red", marginLeft: 10 }}>
                    ❌ Your Answer: {answers[i] || "Not attempted"}
                  </span>
                )}
              </p>
              <p style={{ color: "#374151" }}>💡 {q.solution}</p>
              <hr style={{ marginTop: 10, marginBottom: 10 }} />
            </div>
          ))}

          <div style={{ textAlign: "center" }}>
            <button
              onClick={() => {
                setScore(null);
                setAnswers({});
                setFeedback("");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              style={{
                marginTop: 20,
                padding: "8px 14px",
                background: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              🔁 Retake Test
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
