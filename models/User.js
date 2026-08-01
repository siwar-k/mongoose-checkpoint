// Importation de mongoose
const mongoose = require("mongoose");

// Création du schéma utilisateur
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  age: {
    type: Number,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  }
});

// Exportation du modèle User
module.exports = mongoose.model("User", userSchema);