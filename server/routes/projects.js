// Project Routes
const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const Activity = require('../models/Activity');

// Get all projects
router.get('/', async (req, res) => {
  try {
    const { userId, status } = req.query;
    const query = {};
    
    if (userId) query.createdBy = userId;
    if (status) query.status = status;
    
    const projects = await Project.find(query).sort({ updatedAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single project
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create project
router.post('/', async (req, res) => {
  try {
    const project = new Project(req.body);
    await project.save();
    
    // Log activity
    await Activity.create({
      type: 'project_created',
      projectId: project._id,
      user: {
        userId: req.body.createdBy,
        name: req.body.createdByName || 'User',
        email: req.body.createdByEmail
      },
      description: `Created project "${project.title}"`
    });
    
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update project
router.put('/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedBy: req.body.userId },
      { new: true, runValidators: true }
    );
    
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    
    // Log activity
    await Activity.create({
      type: 'project_updated',
      projectId: project._id,
      user: {
        userId: req.body.userId,
        name: req.body.userName || 'User',
        email: req.body.userEmail
      },
      description: `Updated project "${project.title}"`
    });
    
    res.json(project);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete project
router.delete('/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
