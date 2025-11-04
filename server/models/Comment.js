// Comment Model
const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  taskId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Task',
    required: true
  },
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project'
  },
  content: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    userId: {
      type: String,
      required: true
    },
    name: String,
    email: String,
    avatar: String
  },
  mentions: [{
    userId: String,
    name: String
  }],
  attachments: [{
    name: String,
    url: String,
    type: String
  }],
  isEdited: {
    type: Boolean,
    default: false
  },
  editedAt: Date
}, {
  timestamps: true
});

// Index for faster queries
commentSchema.index({ taskId: 1, createdAt: -1 });
commentSchema.index({ projectId: 1 });
commentSchema.index({ 'author.userId': 1 });

module.exports = mongoose.model('Comment', commentSchema);
