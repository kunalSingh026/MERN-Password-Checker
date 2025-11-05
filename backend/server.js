const express = require("express");
const cors = require("cors");
const passwordRoutes = require("./routes/passwordRoute");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/password", passwordRoutes);

app.get("/", (req, res) => {
  res.send("Password Strength Checker Backend is running!");
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
