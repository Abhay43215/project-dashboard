// Task Routes
const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const Activity = require('../models/Activity');

// Get all tasks
router.get('/', async (req, res) => {
  try {
    const { projectId, status, assignedTo } = req.query;
    const query = {};
    
    if (projectId) query.projectId = projectId;
    if (status) query.status = status;
    if (assignedTo) query['assignedTo.userId'] = assignedTo;
    
    const tasks = await Task.find(query).sort({ order: 1, createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single task
router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate('projectId');
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create task
router.post('/', async (req, res) => {
  try {
    const task = new Task(req.body);
    await task.save();
    
    // Log activity
    await Activity.create({
      type: 'task_created',
      projectId: task.projectId,
      taskId: task._id,
      user: {
        userId: req.body.createdBy,
        name: req.body.createdByName || 'User',
        email: req.body.createdByEmail
      },
      description: `Created task "${task.title}"`
    });
    
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update task
router.put('/:id', async (req, res) => {
  try {
    const oldTask = await Task.findById(req.params.id);
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedBy: req.body.userId },
      { new: true, runValidators: true }
    );
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    
    // Log activity based on what changed
    let activityType = 'task_updated';
    let description = `Updated task "${task.title}"`;
    
    if (oldTask && oldTask.status !== task.status) {
      activityType = 'status_changed';
      description = `Changed task "${task.title}" status from ${oldTask.status} to ${task.status}`;
    }
    
    await Activity.create({
      type: activityType,
      projectId: task.projectId,
      taskId: task._id,
      user: {
        userId: req.body.userId,
        name: req.body.userName || 'User',
        email: req.body.userEmail
      },
      description,
      metadata: { oldStatus: oldTask?.status, newStatus: task.status }
    });
    
    res.json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Bulk update tasks (for drag and drop)
router.patch('/bulk-update', async (req, res) => {
  try {
    const { tasks } = req.body;
    const updatePromises = tasks.map(({ id, ...updates }) =>
      Task.findByIdAndUpdate(id, updates, { new: true })
    );
    
    const updatedTasks = await Promise.all(updatePromises);
    res.json(updatedTasks);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete task
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
