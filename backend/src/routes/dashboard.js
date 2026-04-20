const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const { getDashboardSummary } = require("../controllers/dashboardController");

router.get("/", protect, getDashboardSummary);

module.exports = router;