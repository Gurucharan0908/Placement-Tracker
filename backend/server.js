const express = require("express");
const multer = require("multer");
const path = require("path");
const { spawnSync } = require("child_process");
const fs = require("fs");
const cors = require("cors");
const bcrypt = require("bcryptjs");

const app = express();
app.use(cors());
app.use(express.json());

// ------------------ FILE PATHS ------------------
const DB_FILE = path.join(__dirname, "db.json");
const UPLOAD_DIR = path.join(__dirname, "uploads");
const CERT_DIR = path.join(__dirname, "certificates");
const PYTHON_SCORER = path.join(__dirname, "..", "python-scorer", "resume_score.py");

if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });
if (!fs.existsSync(CERT_DIR)) fs.mkdirSync(CERT_DIR, { recursive: true });

// ------------------ HELPER FUNCTIONS ------------------
function readDB() {
  try {
    if (!fs.existsSync(DB_FILE))
      return { students: [], users: [], offices: [], profileRecords: [], interviewInsights: [] };

    const raw = fs.readFileSync(DB_FILE, "utf8");
    const parsed = JSON.parse(raw || "{}");

    return {
      students: parsed.students || [],
      users: parsed.users || [],
      offices: parsed.offices || [],
      profileRecords: parsed.profileRecords || [],
      interviewInsights: parsed.interviewInsights || [],
    };
  } catch (e) {
    console.error("readDB error", e);
    return { students: [], users: [], offices: [], profileRecords: [], interviewInsights: [] };
  }
}

function writeDB(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch (e) {
    console.error("writeDB error:", e);
  }
}

// ------------------ STUDENT AUTH ------------------
app.post("/api/register", async (req, res) => {
  try {
    const { name, usn, email, mobile, password } = req.body;
    if (!name || !usn || !email || !mobile || !password)
      return res.status(400).json({ error: "All fields are required" });

    const db = readDB();
    if (db.users.find((u) => u.usn === usn || u.email === email))
      return res.status(400).json({ error: "User already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: Date.now(),
      name,
      usn,
      email,
      mobile,
      password: hashedPassword,
      created_at: new Date().toISOString(),
    };

    db.users.push(newUser);
    writeDB(db);
    res.json({ ok: true, user: { name, usn, email, mobile } });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: "Server error during registration" });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { usn, password } = req.body;
    const db = readDB();
    const user = db.users.find((u) => u.usn === usn);
    if (!user) return res.status(400).json({ error: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid password" });

    res.json({ ok: true, user: { name: user.name, usn: user.usn, email: user.email } });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Server error during login" });
  }
});

app.post("/api/reset-password", async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    if (!email || !newPassword)
      return res.status(400).json({ error: "Email and new password required" });

    const db = readDB();
    const user = db.users.find((u) => u.email === email);
    if (!user)
      return res.status(404).json({ error: "No user found with this email" });

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    writeDB(db);

    res.json({ ok: true, message: "Password reset successful" });
  } catch (err) {
    console.error("Password reset error:", err);
    res.status(500).json({ error: "Server error during password reset" });
  }
});

// ------------------ ADMIN / OFFICE AUTH ------------------
app.post("/api/office-register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ error: "All fields are required" });

    const db = readDB();
    if (db.offices.find((o) => o.email === email))
      return res.status(400).json({ error: "Admin already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const newOffice = {
      id: Date.now(),
      name,
      email,
      password: hashed,
      created_at: new Date().toISOString(),
    };

    db.offices.push(newOffice);
    writeDB(db);

    res.json({ ok: true, message: "Admin registered successfully", office: { name, email } });
  } catch (err) {
    console.error("Office register error:", err);
    res.status(500).json({ error: "Server error during admin registration" });
  }
});

app.post("/api/office-login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const db = readDB();
    const office = db.offices.find((o) => o.email === email);
    if (!office) return res.status(400).json({ error: "Admin not found" });

    const valid = await bcrypt.compare(password, office.password);
    if (!valid) return res.status(400).json({ error: "Invalid password" });

    res.json({ ok: true, office: { name: office.name, email: office.email } });
  } catch (err) {
    console.error("Office login error:", err);
    res.status(500).json({ error: "Server error during admin login" });
  }
});

// ------------------ MULTER UPLOAD ------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = file.fieldname === "certificate" ? CERT_DIR : UPLOAD_DIR;
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, `${unique}-${file.originalname}`);
  },
});
const upload = multer({ storage });

// ------------------ RESUME UPLOAD ------------------
app.post("/api/upload", upload.single("resume"), (req, res) => {
  try {
    const { name, email } = req.body || {};
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const filePath = req.file.path;
    const py = spawnSync("python", [PYTHON_SCORER, filePath], { encoding: "utf-8", timeout: 20000 });

    console.log("🧠 Python stdout:", py.stdout);
    console.log("⚠️ Python stderr:", py.stderr);

    let scoreObj = {};
    try {
      scoreObj = JSON.parse(py.stdout.trim());
    } catch (err) {
      console.error("❌ Failed to parse Python output:", err);
      scoreObj = { score: 0, suggestions: ["Resume scoring failed."] };
    }

    const db = readDB();
    const student = {
      id: Date.now(),
      name,
      email,
      resume_path: filePath,
      resume_score: scoreObj.score || 0,
      resume_meta: scoreObj,
      created_at: new Date().toISOString(),
    };

    db.students.unshift(student);
    writeDB(db);
    res.json({ ok: true, student });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ error: "Server error during upload" });
  }
});

// ------------------ PROFILE RECORDS ------------------
const certStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, CERT_DIR),
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, `${unique}-${file.originalname}`);
  },
});
const certUpload = multer({ storage: certStorage });

app.post("/api/profile-records", certUpload.single("certificate"), (req, res) => {
  try {
    const { email, type, title, description, organization, date } = req.body;
    console.log("📥 Incoming record data:", req.body);
    if (!email || !type || !title)
      return res.status(400).json({ error: "Missing required fields" });

    const db = readDB();
    if (!db.profileRecords) db.profileRecords = [];

    const record = {
      id: Date.now(),
      email,
      type,
      title,
      description: description || "",
      organization: organization || "",
      date: date || new Date().toISOString(),
      certificate_path: req.file ? req.file.filename : null,
      created_at: new Date().toISOString(),
    };

    db.profileRecords.unshift(record);
    writeDB(db);
    res.json({ ok: true, record });
  } catch (err) {
    console.error("❌ Profile record error:", err);
    res.status(500).json({ error: "Failed to save record" });
  }
});

// ------------------ INTERVIEW INSIGHTS ------------------
app.post("/api/interview-insights", (req, res) => {
  const { email, date, interviewer, rating, communication, comments } = req.body;
  if (!email || !date || !rating) return res.status(400).json({ error: "Missing fields" });
  const db = readDB();
  if (!db.interviewInsights) db.interviewInsights = [];
  const record = {
    id: Date.now(),
    email,
    date,
    interviewer,
    rating: +rating,
    communication: +communication,
    comments,
    created_at: new Date().toISOString(),
  };
  db.interviewInsights.unshift(record);
  writeDB(db);
  res.json({ ok: true, record });
});

app.get("/api/interview-insights/:email", (req, res) => {
  const db = readDB();
  const { email } = req.params;
  const records = (db.interviewInsights || []).filter((r) => r.email === email);
  res.json({ ok: true, records });
});

// ------------------ STUDENT ROUTES ------------------
app.get("/api/students", (req, res) => {
  const db = readDB();
  res.json({ students: db.students });
});

// ------------------ ✅ ADMIN DASHBOARD ROUTE ------------------
app.get("/api/admin-dashboard", (req, res) => {
  try {
    const db = readDB();
    res.json({
      students: db.students || [],
      users: db.users || [],
      profileRecords: db.profileRecords || [],
      interviewInsights: db.interviewInsights || [],
    });
  } catch (err) {
    console.error("❌ Admin dashboard data fetch error:", err);
    res.status(500).json({ error: "Failed to fetch dashboard data" });
  }
});

// ------------------ FILE SERVING ------------------
app.get("/uploads/:filename", (req, res) => {
  const filePath = path.join(UPLOAD_DIR, req.params.filename);
  if (!fs.existsSync(filePath)) return res.status(404).send("Not found");
  res.sendFile(filePath);
});

app.get("/certificates/:filename", (req, res) => {
  const filePath = path.join(CERT_DIR, req.params.filename);
  if (!fs.existsSync(filePath)) return res.status(404).send("Not found");
  res.sendFile(filePath);
});

// ------------------ START SERVER ------------------
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`✅ Backend running at http://localhost:${PORT}`));
