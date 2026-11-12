
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const taskRoutes = require("./routes/taskRoutes");

require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
// User API routes
app.use("/api/users", userRoutes);
// Task API routes
app.use("/api/tasks", taskRoutes);

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to MyTask API",
    status: "Server is running"
  });
});

const PORT = process.env.PORT || 5000;

// Connect to MongoDB before starting the server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`MyTask server running on port ${PORT}`);
  });
};

startServer();
