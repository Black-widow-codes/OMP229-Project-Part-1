
const Task = require("../models/Task");

// Create a new task for the logged-in user
const createTask = async (req, res) => {
  try {
    const { title, description, status, dueDate } = req.body;

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required"
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description,
      status,
      dueDate,
      user: req.user._id
    });

    return res.status(201).json({
      message: "Task created successfully",
      task
    });

  } catch (error) {
    if (error.name === "ValidationError" ||
        error.name === "CastError") {
      return res.status(400).json({
        message: error.message
      });
    }

    console.error("Create task error:", error.message);

    return res.status(500).json({
      message: "Server error while creating task"
    });
  }
};


const getTasks = async (req, res) => {
  try {
    // Retrieve only tasks belonging to the logged-in user
    const tasks = await Task.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Tasks retrieved successfully",
      count: tasks.length,
      tasks
    });

  } catch (error) {
    console.error("Get tasks error:", error.message);

    return res.status(500).json({
      message: "Server error while retrieving tasks"
    });
  }
};


const updateTask = async (req, res) => {
  try {
    const { title, description, status, dueDate } = req.body;

    // Allow only supported task fields to be updated
    const updates = {};

    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
          message: "Task title cannot be empty"
        });
      }
      updates.title = title.trim();
    }

    if (description !== undefined) {
      updates.description = description;
    }

    if (status !== undefined) {
      updates.status = status;
    }

    if (dueDate !== undefined) {
      updates.dueDate = dueDate;
    }

    // Find the task and ensure it belongs to this user
    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id
      },
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    return res.status(200).json({
      message: "Task updated successfully",
      task
    });

  } catch (error) {
    if (error.name === "ValidationError" ||
        error.name === "CastError") {
      return res.status(400).json({
        message: error.message
      });
    }

    console.error("Update task error:", error.message);

    return res.status(500).json({
      message: "Server error while updating task"
    });
  }
};


const deleteTask = async (req, res) => {
  try {
    // Delete only a task belonging to the logged-in user
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    return res.status(200).json({
      message: "Task deleted successfully",
      taskId: task._id
    });

  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid task ID"
      });
    }

    console.error("Delete task error:", error.message);

    return res.status(500).json({
      message: "Server error while deleting task"
    });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask
};



