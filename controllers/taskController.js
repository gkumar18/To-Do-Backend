const Task = require('../models/Task');

exports.createTask = async (req, res) => {
  const { taskName, description, expectedTime } = req.body;
  const task = new Task({
    user: req.user._id,
    taskName,
    description,
    expectedTime
  });
  await task.save();
  res.status(201).json(task);
};

exports.getTasks = async (req, res) => {
  const tasks = await Task.find({ user: req.user._id });
  res.json(tasks);
};

exports.updateTask = async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
  if (!task) return res.status(404).json({ msg: "Task not found" });

  const { taskName, description, expectedTime } = req.body;
  task.taskName = taskName || task.taskName;
  task.description = description || task.description;
  task.expectedTime = expectedTime || task.expectedTime;

  const updated = await task.save();
  res.json(updated);
};

exports.deleteTask = async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!task) return res.status(404).json({ msg: "Task not found" });
  res.json({ msg: "Task deleted" });
};

exports.markTaskComplete = async (req, res) => {
  const { actualTime } = req.body;
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
  if (!task) return res.status(404).json({ msg: "Task not found" });

  task.status = 'completed';
  task.actualTime = actualTime;

  const updated = await task.save();
  res.json(updated);
};
