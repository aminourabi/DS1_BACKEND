const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");
const {
    createProject,
    getProjects,
    getProjectById,
    updateProject,
    deleteProject
} = require("../controllers/projectController");

// Create project → manager only
router.post("/", authMiddleware, roleMiddleware("manager"), createProject);

// Get all projects → manager sees all, user sees own
router.get("/", authMiddleware, getProjects);

// Get single project
router.get("/:id", authMiddleware, getProjectById);

// Update project → manager only
router.put("/:id", authMiddleware, roleMiddleware("manager"), updateProject);

// Delete project → manager only
router.delete("/:id", authMiddleware, roleMiddleware("manager"), deleteProject);

module.exports = router;
