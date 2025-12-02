const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");
const {
    getUsers,
    getUserById,
    updateUser,
    deleteUser
} = require("../controllers/userController");

// Get all users → manager only
router.get("/", authMiddleware, roleMiddleware("manager"), getUsers);

// Get single user
router.get("/:id", authMiddleware, getUserById);

// Update user
router.put("/:id", authMiddleware, updateUser);

// Delete user → manager only
router.delete("/:id", authMiddleware, roleMiddleware("manager"), deleteUser);

module.exports = router;
