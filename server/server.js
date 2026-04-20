const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./src/config/db");

dotenv.config();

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

// 👇 লোকাল ডেভেলপমেন্টের জন্য সার্ভার চালু করো
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 5000;
  connectDB(); // লোকালে ডাটাবেস কানেক্ট করা দরকার
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

// 👇 Vercel সার্ভারলেস ফাংশনের জন্য এক্সপোর্ট (শুধু প্রোডাকশনে কাজ করবে)
module.exports = app;