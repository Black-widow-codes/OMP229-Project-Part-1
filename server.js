const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const taskRoutes = require("./routes/taskRoutes");

require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);

// API health check
app.get("/api/health", (req, res) => {
  res.json({
    message: "Welcome to MyTask API",
    status: "Server is running"
  });
});

// Serve React frontend in production
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "client", "dist")));

  app.get(/^(?!\/api(?:\/|$)).*/, (req, res) => {
    res.sendFile(path.join(__dirname, "client", "dist", "index.html"));
  });
} else {
  app.get("/", (req, res) => {
    res.json({
      message: "Welcome to MyTask API",
      status: "Server is running"
    });
  });
}

const PORT = process.env.PORT || 5000;

// Connect to MongoDB before starting the server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`MyTask server running on port ${PORT}`);
  });
};

startServer();