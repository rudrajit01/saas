const express = require("express");
const { protect } = require("../middleware/auth");
const { 
  getTasks, 
  createTask, 
  updateTask, 
  deleteTask 
} = require("../controllers/taskController");

const router = express.Router();

router.use(protect); // All routes protected

router.route("/tasks")
  .get(getTasks)
  .post(createTask);

router.route("/tasks/:id")
  .put(updateTask)
  .delete(deleteTask);

module.exports = router;