
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    updateUserProfile,
    deleteUserProfile
  } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
// Register a new user
router.post("/register", registerUser);
// Login an existing user
router.post("/login", loginUser);
// Get the currently logged-in user's profile
router.get("/profile", protect, (req, res) => {
  res.status(200).json({
    message: "Protected profile accessed successfully",
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email
    }
  });
});

// Update the logged-in user's profile
router.put("/profile", protect, updateUserProfile);

// Delete the logged-in user's account
router.delete("/profile", protect, deleteUserProfile);

module.exports = router;
