class TaskModel {
  constructor() {
    this.tasks = [];
    this.sequence = 1;
  }

  findAll() {
    return this.tasks;
  }

  create({ title }) {
    const trimmedTitle = String(title ?? "").trim();
    if (!trimmedTitle) {
      throw new Error("Le titre de la tâche est requis");
    }

    const task = {
      id: this.sequence++,
      title: trimmedTitle,
      createdAt: new Date().toISOString()
    };

    this.tasks.push(task);
    return task;
  }

  remove(id) {
    const taskId = Number(id);
    const index = this.tasks.findIndex((task) => task.id === taskId);

    if (index === -1) {
      return false;
    }

    this.tasks.splice(index, 1);
    return true;
  }
}

module.exports = new TaskModel();

