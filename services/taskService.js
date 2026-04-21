const Task = require('../models/Task');

const getAllTasks = async ({ page = 1, limit = 10, status, priority }) => {
  const filter = {};
  if (status) filter.status = status;
  if (priority) filter.priority = priority;

  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    Task.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Task.countDocuments(filter),
  ]);

  return { data, total, page: Number(page), limit: Number(limit) };
};

const getTaskById = async (id) => Task.findById(id);

const createTask = async (body) => Task.create(body);

const updateTask = async (id, body) => Task.findByIdAndUpdate(id, body, { new: true, runValidators: true });

const deleteTask = async (id) => Task.findByIdAndDelete(id);

module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask };
