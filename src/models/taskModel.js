const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Le titre de la tâche est requis"],
      trim: true
    }
  },
  {
    timestamps: {
      createdAt: "createdAt",
      updatedAt: false
    }
  }
);

const Task = mongoose.model("Task", taskSchema);

module.exports = Task;

