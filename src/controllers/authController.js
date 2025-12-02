const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER
exports.register = async (req, res) => {
    try {
        const { nom, login, password, role } = req.body;

        // Vérifier si login existe déjà
        const userExists = await User.findOne({ login });
        if (userExists) {
            return res.status(400).json({ message: "Login déjà utilisé" });
        }

        // Crypter mot de passe
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            nom,
            login,
            password: hashedPassword,
            role
        });

        res.status(201).json({ message: "Utilisateur créé", user: newUser });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// LOGIN
exports.login = async (req, res) => {
    try {
        const { login, password } = req.body;

        const user = await User.findOne({ login });
        if (!user) {
            return res.status(400).json({ message: "Utilisateur introuvable" });
        }

        // Comparer mot de passe
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Mot de passe incorrect" });
        }

        // Générer JWT
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            message: "Connexion réussie",
            token,
            user
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
