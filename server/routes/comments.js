// Comment Routes
const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');
const Activity = require('../models/Activity');

// Get comments for a task
router.get('/', async (req, res) => {
  try {
    const { taskId, projectId } = req.query;
    const query = {};
    
    if (taskId) query.taskId = taskId;
    if (projectId) query.projectId = projectId;
    
    const comments = await Comment.find(query).sort({ createdAt: 1 });
    res.json(comments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create comment
router.post('/', async (req, res) => {
  try {
    const comment = new Comment(req.body);
    await comment.save();
    
    // Log activity
    await Activity.create({
      type: 'comment_added',
      projectId: comment.projectId,
      taskId: comment.taskId,
      user: comment.author,
      description: `Added a comment: "${comment.content.substring(0, 50)}${comment.content.length > 50 ? '...' : ''}"`
    });
    
    res.status(201).json(comment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update comment
router.put('/:id', async (req, res) => {
  try {
    const comment = await Comment.findByIdAndUpdate(
      req.params.id,
      { 
        content: req.body.content,
        isEdited: true,
        editedAt: new Date()
      },
      { new: true, runValidators: true }
    );
    
    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }
    
    res.json(comment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete comment
router.delete('/:id', async (req, res) => {
  try {
    const comment = await Comment.findByIdAndDelete(req.params.id);
    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }
    res.json({ message: 'Comment deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
