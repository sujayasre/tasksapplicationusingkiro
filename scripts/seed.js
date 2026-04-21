require('dotenv').config();
const mongoose = require('mongoose');
const Task = require('../models/Task');

const tasks = [
  { title: 'Set up project repository', description: 'Initialize Git repo and add README', status: 'completed', priority: 'high' },
  { title: 'Design database schema', description: 'Create MongoDB schemas for tasks', status: 'completed', priority: 'high' },
  { title: 'Build REST API endpoints', description: 'Implement CRUD operations for tasks', status: 'in-progress', priority: 'high' },
  { title: 'Add input validation', description: 'Validate request bodies with Joi or Zod', status: 'pending', priority: 'medium' },
  { title: 'Write unit tests', description: 'Add tests for service layer functions', status: 'pending', priority: 'low' },
];

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  await Task.deleteMany({});
  await Task.insertMany(tasks);
  console.log('Database seeded with 5 tasks');
  process.exit(0);
};

seed();
