// Importer mongoose
const mongoose = require("mongoose");

// Créer un schéma User
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
});

// Exporter le modèle User
module.exports = mongoose.model("User", userSchema);
