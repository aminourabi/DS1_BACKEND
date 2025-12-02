// heni njib mongoose bach nitasil bi base mte3 MongoDB
const mongoose = require("mongoose");
// heni na3mel schema l user bach n7adid chnewa fiha el table
const userSchema = new mongoose.Schema({
    nom: { type: String, required: true },//nom mte3 el user lazim yken mawjoud makanich ya3mil erreur
    login: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // crypté
    role: { type: String, enum: ["user", "manager"], default: "user" },
    dateCreation: { type: Date, default: Date.now }
});

module.exports = mongoose.model("User", userSchema);
