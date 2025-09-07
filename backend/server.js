import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Temporary in-memory data
let projects = [];
let users = [];

// Routes
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Get all projects
app.get("/projects", (req, res) => {
  res.json(projects);
});

// Create project
app.post("/projects", (req, res) => {
  const newProject = { id: Date.now().toString(), ...req.body };
  projects.push(newProject);
  res.json(newProject);
});

// Delete project
app.delete("/projects/:id", (req, res) => {
  projects = projects.filter((p) => p.id !== req.params.id);
  res.json({ success: true });
});

// Example user login (mocked for now)
app.post("/login", (req, res) => {
  const { email } = req.body;
  let user = users.find((u) => u.email === email);
  if (!user) {
    user = { id: Date.now().toString(), email, created_date: new Date() };
    users.push(user);
  }
  res.json(user);
});

const PORT = 5173;
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
