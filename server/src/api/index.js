const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./src/config/db");

dotenv.config();
connectDB(); // Connect to MongoDB

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/debug", require("./src/routes/debug"));
app.use("/api/auth", require("./src/routes/auth"));
app.use("/api/dashboard", require("./src/routes/dashboard"));
app.use("/api/notes", require("./src/routes/note"));

app.get("/", (req, res) => {
  res.json({ message: "SaaS Productivity Platform API Running ✅" });
});

// Export for Vercel serverless function
module.exports = app;