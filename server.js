// Importer les modules
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Charger les variables d'environnement
dotenv.config({ path: "./config/.env" });

// Initialiser l'application Express
const app = express();
app.use(express.json()); // Middleware pour lire le JSON

// Connexion à MongoDB Atlas (sans options obsolètes)
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connexion à MongoDB Atlas réussie !"))
  .catch((err) => console.error("❌ Erreur de connexion :", err));

// Importer le modèle User
const User = require("./modeles/User"); // Assure-toi que c'est bien "modèles" et pas "models"

// -------------------- ROUTES CRUD --------------------

// GET - Récupérer tous les utilisateurs
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - Ajouter un utilisateur
app.post("/users", async (req, res) => {
  try {
    const { name, email } = req.body;
    const newUser = new User({ name, email });
    await newUser.save();
    res.status(201).json(newUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT - Modifier un utilisateur par ID
app.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updatedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE - Supprimer un utilisateur par ID
app.delete("/users/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Utilisateur supprimé" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// -------------------- Lancer le serveur --------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Serveur lancé sur le port ${PORT}`));
