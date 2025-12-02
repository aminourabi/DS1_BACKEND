const User = require("../models/User");

// Get all users → manager only
exports.getUsers = async (req, res) => {
    try {
        if (req.user.role !== "manager") {
            return res.status(403).json({ message: "Accès interdit" });
        }

        const users = await User.find().select("-password"); // ما نرجعوش password
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get single user → manager sees all, user sees self
exports.getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password");
        if (!user) return res.status(404).json({ message: "Utilisateur introuvable" });

        // Access control
        if (req.user.role !== "manager" && user._id.toString() !== req.user.id) {
            return res.status(403).json({ message: "Accès interdit" });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update user → only manager or self
exports.updateUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: "Utilisateur introuvable" });

        // Access control
        if (req.user.role !== "manager" && user._id.toString() !== req.user.id) {
            return res.status(403).json({ message: "Accès interdit" });
        }

        const { nom, login, role } = req.body;
        user.nom = nom || user.nom;
        user.login = login || user.login;
        if (req.user.role === "manager") user.role = role || user.role; // manager peut changer role

        await user.save();
        res.json({ message: "Utilisateur mis à jour", user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete user → manager only
exports.deleteUser = async (req, res) => {
    try {
        if (req.user.role !== "manager") {
            return res.status(403).json({ message: "Accès interdit" });
        }

        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: "Utilisateur introuvable" });

        await user.remove();
        res.json({ message: "Utilisateur supprimé" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
