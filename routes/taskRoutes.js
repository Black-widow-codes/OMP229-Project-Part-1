
const express = require("express");
const router = express.Router();

const { createTask, getTasks, updateTask, deleteTask } = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware");

// Create a task (authentication required)
router.post("/", protect, createTask);

// Get all tasks belonging to the logged-in user
router.get("/", protect, getTasks);

// Update a task belonging to the logged-in user
router.put("/:id", protect, updateTask);

// Delete a task belonging to the logged-in user
router.delete("/:id", protect, deleteTask);

module.exports = router;
