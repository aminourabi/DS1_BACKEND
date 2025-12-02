const Project = require("../models/Project");

// Create Project (manager only)
exports.createProject = async (req, res) => {
    try {
        const { nom, description, statut } = req.body;

        const newProject = await Project.create({
            nom,
            description,
            statut,
            proprietaire: req.user.id
        });

        res.status(201).json({ message: "Project créé", project: newProject });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all projects (manager sees all, user sees only own)
exports.getProjects = async (req, res) => {
    try {
        let projects;
        if (req.user.role === "manager") {
            projects = await Project.find().populate("proprietaire", "nom login role");
        } else {
            projects = await Project.find({ proprietaire: req.user.id });
        }

        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get single project by ID
exports.getProjectById = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id).populate("proprietaire", "nom login role");
        if (!project) return res.status(404).json({ message: "Project introuvable" });

        // check access
        if (req.user.role !== "manager" && project.proprietaire._id.toString() !== req.user.id) {
            return res.status(403).json({ message: "Accès interdit" });
        }

        res.json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Project (manager only)
exports.updateProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) return res.status(404).json({ message: "Project introuvable" });

        // uniquement manager
        if (req.user.role !== "manager") {
            return res.status(403).json({ message: "Accès interdit" });
        }

        const { nom, description, statut } = req.body;
        project.nom = nom || project.nom;
        project.description = description || project.description;
        project.statut = statut || project.statut;

        await project.save();
        res.json({ message: "Project mis à jour", project });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Project (manager only)
exports.deleteProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) return res.status(404).json({ message: "Project introuvable" });

        if (req.user.role !== "manager") {
            return res.status(403).json({ message: "Accès interdit" });
        }

        await project.remove();
        res.json({ message: "Project supprimé" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
