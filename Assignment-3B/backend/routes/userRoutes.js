// ============================================================
// routes/userRoutes.js — All user-related API routes
// ============================================================

const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

// ─── Public Routes ────────────────────────────────────────────
router.post("/register", registerUser);     // Register new user
router.post("/login", loginUser);           // Login and get token

// ─── Protected Routes (require valid JWT) ────────────────────
router.get("/users", protect, getAllUsers);          // Get all users
router.get("/user/:id", protect, getUserById);       // Get user by ID
router.put("/user/:id", protect, updateUser);        // Update user
router.delete("/user/:id", protect, deleteUser);     // Delete user

module.exports = router;
