const express = require("express");
const cors = require("cors");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Bienvenue sur l'API Todolist" });
});

app.use("/tasks", taskRoutes);

app.use((err, req, res, next) => {
  // eslint-disable-next-line no-console
  console.error(err);

  if (err.name === "ValidationError") {
    return res.status(400).json({ message: err.message });
  }

  return res.status(err.statusCode || 500).json({
    message: err.message || "Erreur interne du serveur"
  });
});

module.exports = app;

