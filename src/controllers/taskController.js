const taskModel = require("../models/taskModel");

const listTasks = async (req, res, next) => {
  try {
    const tasks = await taskModel.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

const addTask = async (req, res, next) => {
  try {
    const { title } = req.body;
    const task = await taskModel.create({ title });
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

const removeTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedTask = await taskModel.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({ message: "Tâche introuvable" });
    }

    return res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listTasks,
  addTask,
  removeTask
};

