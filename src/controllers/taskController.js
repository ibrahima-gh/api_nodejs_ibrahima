const taskModel = require("../models/taskModel");

const listTasks = (req, res) => {
  const tasks = taskModel.findAll();
  res.json(tasks);
};

const addTask = (req, res) => {
  try {
    const { title } = req.body;
    const task = taskModel.create({ title });
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const removeTask = (req, res) => {
  const { id } = req.params;
  const deleted = taskModel.remove(id);

  if (!deleted) {
    return res.status(404).json({ message: "Tâche introuvable" });
  }

  return res.status(204).send();
};

module.exports = {
  listTasks,
  addTask,
  removeTask
};

