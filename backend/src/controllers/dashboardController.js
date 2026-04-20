const Note = require("../models/Note");
const Task = require("../models/Task");

exports.getDashboardSummary = async (req, res) => {
  try {
    const userId = req.user._id;

    const totalNotes = await Note.countDocuments({ user: userId });
    const totalTasks = await Task.countDocuments({ user: userId });
    const pendingTasks = await Task.countDocuments({
      user: userId,
      status: "pending",
    });
    const completedTasks = await Task.countDocuments({
      user: userId,
      status: "completed",
    });

    const upcomingTasks = await Task.find({
      user: userId,
      status: "pending",
      dueDate: { $ne: null },
    })
      .sort({ dueDate: 1 })
      .limit(5)
      .select("title priority dueDate status");

    res.status(200).json({
      success: true,
      summary: {
        totalNotes,
        totalTasks,
        pendingTasks,
        completedTasks,
        upcomingTasks,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Server error",
    });
  }
};
