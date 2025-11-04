// Activity Routes
const express = require('express');
const router = express.Router();
const Activity = require('../models/Activity');

// Get activities
router.get('/', async (req, res) => {
  try {
    const { projectId, taskId, userId, limit = 50 } = req.query;
    const query = {};
    
    if (projectId) query.projectId = projectId;
    if (taskId) query.taskId = taskId;
    if (userId) query['user.userId'] = userId;
    
    const activities = await Activity.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .populate('projectId', 'title')
      .populate('taskId', 'title');
      
    res.json(activities);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get activity stats
router.get('/stats', async (req, res) => {
  try {
    const { projectId, userId, startDate, endDate } = req.query;
    const query = {};
    
    if (projectId) query.projectId = projectId;
    if (userId) query['user.userId'] = userId;
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }
    
    const stats = await Activity.aggregate([
      { $match: query },
      { $group: {
        _id: '$type',
        count: { $sum: 1 }
      }},
      { $sort: { count: -1 }}
    ]);
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
