require("dotenv").config();
const express = require("express");
const authRoutes = require("./routes/authRoutes");
const { ensureUsersFile } = require("./utils/userStorage");

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "CodeOrbit User Authentication API is running",
    endpoints: ["/api/auth/signup", "/api/auth/login", "/api/auth/profile"]
  });
});

app.use("/api/auth", authRoutes);
app.use((req, res) => res.status(404).json({ success: false, message: "Route not found" }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ success: false, message: "Internal server error" });
});

ensureUsersFile();
app.listen(PORT, () => console.log(`Server is running at http://localhost:${PORT}`));
