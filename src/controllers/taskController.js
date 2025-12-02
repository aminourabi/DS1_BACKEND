const Task = require("../models/Task");

// Create Task → manager only
exports.createTask = async (req, res) => {
    try {
        const { titre, description, statut, deadline, projet, utilisateurAssigne } = req.body;

        const newTask = await Task.create({
            titre,
            description,
            statut,
            deadline,
            projet,
            utilisateurAssigne
        });

        res.status(201).json({ message: "Task créée", task: newTask });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all tasks → manager sees all, user sees own
exports.getTasks = async (req, res) => {
    try {
        let tasks;
        if (req.user.role === "manager") {
            tasks = await Task.find()
                .populate("projet", "nom")
                .populate("utilisateurAssigne", "nom login");
        } else {
            tasks = await Task.find({ utilisateurAssigne: req.user.id })
                .populate("projet", "nom")
                .populate("utilisateurAssigne", "nom login");
        }

        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get single task by ID
exports.getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id)
            .populate("projet", "nom")
            .populate("utilisateurAssigne", "nom login");

        if (!task) return res.status(404).json({ message: "Task introuvable" });

        // access control
        if (req.user.role !== "manager" && task.utilisateurAssigne?._id.toString() !== req.user.id) {
            return res.status(403).json({ message: "Accès interdit" });
        }

        res.json(task);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Task → manager only
exports.updateTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ message: "Task introuvable" });

        if (req.user.role !== "manager") {
            return res.status(403).json({ message: "Accès interdit" });
        }

        const { titre, description, statut, deadline, utilisateurAssigne } = req.body;

        task.titre = titre || task.titre;
        task.description = description || task.description;
        task.statut = statut || task.statut;
        task.deadline = deadline || task.deadline;
        task.utilisateurAssigne = utilisateurAssigne || task.utilisateurAssigne;

        await task.save();
        res.json({ message: "Task mise à jour", task });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Task → manager only
exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ message: "Task introuvable" });

        if (req.user.role !== "manager") {
            return res.status(403).json({ message: "Accès interdit" });
        }

        await task.remove();
        res.json({ message: "Task supprimée" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
