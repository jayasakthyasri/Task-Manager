const express = require('express');
const router = express.Router();
const Task = require('./models/Task');

// Create a new task
router.post('/tasks', async (req, res) => {
  try {
      const { title, description, status } = req.body;
      const task = new Task({ title, description, status });
      await task.save();
      res.status(201).json(task);
  }
 catch (err) {
      res.status(400).json({ error: err.message });
  }
});

// Get all tasks or filter by status
router.get('/tasks', async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const tasks = await Task.find(filter);
    res.json(tasks);
  } 
  
  catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update a task (mark as completed or edit content)
router.put('/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const task = await Task.findByIdAndUpdate(id, updates, { new: true });
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } 
  
  catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete a task
router.delete('/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findByIdAndDelete(id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
