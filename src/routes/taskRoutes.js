const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");
const {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
} = require("../controllers/taskController");

// Create Task → manager only
router.post("/", authMiddleware, roleMiddleware("manager"), createTask);

// Get all tasks → manager sees all, user sees own
router.get("/", authMiddleware, getTasks);

// Get single task
router.get("/:id", authMiddleware, getTaskById);

// Update Task → manager only
router.put("/:id", authMiddleware, roleMiddleware("manager"), updateTask);

// Delete Task → manager only
router.delete("/:id", authMiddleware, roleMiddleware("manager"), deleteTask);

module.exports = router;
