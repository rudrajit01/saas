require('dotenv').config();

const mongoose = require('mongoose');
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/db");

const app = express();

app.use(cors());
app.use(express.json());

// Routes - শুধু এখানেই একবার ডিক্লেয়ার
const authRoutes = require("./src/routes/auth");
const dashboardRoutes = require("./src/routes/dashboard");
const noteRoutes = require("./src/routes/note");
const taskRoutes = require("./src/routes/task");
const debugRoutes = require("./src/routes/debug");

app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/debug", debugRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SaaS Productivity Platform API Running ✅",
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

if (require.main === module) {
  const startServer = async () => {
    try {
      await connectDB();
      const PORT = process.env.PORT || 5001;
      app.listen(PORT, () => {
        console.log(`✅ Server running on port ${PORT}`);
      });
    } catch (error) {
      console.error("❌ Failed to connect database:", error.message);
      process.exit(1);
    }
  };
  startServer();
} else {
  connectDB().catch(console.error);
}

module.exports = app;