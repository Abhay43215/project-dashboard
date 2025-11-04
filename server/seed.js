// Seed script to populate MongoDB with sample data
require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');
const Task = require('./models/Task');
const Comment = require('./models/Comment');
const Activity = require('./models/Activity');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/project-management';

// Sample data
const sampleProjects = [
  {
    title: 'Website Redesign',
    description: 'Complete overhaul of company website with modern design',
    status: 'active',
    progress: 65,
    priority: 'high',
    startDate: new Date('2024-10-01'),
    dueDate: new Date('2024-12-31'),
    team: [
      { userId: 'user1', name: 'John Doe', email: 'john@example.com', role: 'Lead Designer', avatar: 'https://i.pravatar.cc/150?img=1' },
      { userId: 'user2', name: 'Jane Smith', email: 'jane@example.com', role: 'Developer', avatar: 'https://i.pravatar.cc/150?img=2' }
    ],
    tags: ['design', 'frontend', 'priority'],
    createdBy: 'user1'
  },
  {
    title: 'Mobile App Development',
    description: 'Native iOS and Android app for customer engagement',
    status: 'active',
    progress: 40,
    priority: 'urgent',
    startDate: new Date('2024-09-15'),
    dueDate: new Date('2025-01-15'),
    team: [
      { userId: 'user3', name: 'Mike Johnson', email: 'mike@example.com', role: 'Mobile Developer', avatar: 'https://i.pravatar.cc/150?img=3' },
      { userId: 'user4', name: 'Sarah Wilson', email: 'sarah@example.com', role: 'UI Designer', avatar: 'https://i.pravatar.cc/150?img=4' }
    ],
    tags: ['mobile', 'ios', 'android'],
    createdBy: 'user3'
  },
  {
    title: 'Marketing Campaign Q4',
    description: 'Holiday season marketing campaign across all channels',
    status: 'active',
    progress: 80,
    priority: 'medium',
    startDate: new Date('2024-10-15'),
    dueDate: new Date('2024-11-30'),
    team: [
      { userId: 'user5', name: 'Emily Brown', email: 'emily@example.com', role: 'Marketing Manager', avatar: 'https://i.pravatar.cc/150?img=5' }
    ],
    tags: ['marketing', 'campaign', 'q4'],
    createdBy: 'user5'
  }
];

const sampleTasks = (projectIds) => [
  // Website Redesign tasks
  {
    title: 'Create wireframes',
    description: 'Design wireframes for all main pages',
    projectId: projectIds[0],
    status: 'done',
    priority: 'high',
    assignedTo: [{ userId: 'user1', name: 'John Doe', email: 'john@example.com', avatar: 'https://i.pravatar.cc/150?img=1' }],
    dueDate: new Date('2024-10-15'),
    tags: ['design', 'wireframes'],
    order: 1,
    createdBy: 'user1'
  },
  {
    title: 'Implement responsive navigation',
    description: 'Build mobile-friendly navigation menu',
    projectId: projectIds[0],
    status: 'in-progress',
    priority: 'high',
    assignedTo: [{ userId: 'user2', name: 'Jane Smith', email: 'jane@example.com', avatar: 'https://i.pravatar.cc/150?img=2' }],
    dueDate: new Date('2024-11-10'),
    tags: ['frontend', 'responsive'],
    order: 2,
    createdBy: 'user1'
  },
  {
    title: 'Optimize images',
    description: 'Compress and optimize all website images',
    projectId: projectIds[0],
    status: 'todo',
    priority: 'medium',
    assignedTo: [{ userId: 'user2', name: 'Jane Smith', email: 'jane@example.com', avatar: 'https://i.pravatar.cc/150?img=2' }],
    dueDate: new Date('2024-11-20'),
    tags: ['optimization', 'performance'],
    order: 3,
    createdBy: 'user1'
  },
  // Mobile App tasks
  {
    title: 'Setup React Native project',
    description: 'Initialize React Native project with navigation',
    projectId: projectIds[1],
    status: 'done',
    priority: 'urgent',
    assignedTo: [{ userId: 'user3', name: 'Mike Johnson', email: 'mike@example.com', avatar: 'https://i.pravatar.cc/150?img=3' }],
    dueDate: new Date('2024-10-01'),
    tags: ['setup', 'react-native'],
    order: 1,
    createdBy: 'user3'
  },
  {
    title: 'Design app screens',
    description: 'Create high-fidelity designs for all app screens',
    projectId: projectIds[1],
    status: 'review',
    priority: 'high',
    assignedTo: [{ userId: 'user4', name: 'Sarah Wilson', email: 'sarah@example.com', avatar: 'https://i.pravatar.cc/150?img=4' }],
    dueDate: new Date('2024-11-05'),
    tags: ['design', 'ui'],
    order: 2,
    createdBy: 'user3'
  },
  {
    title: 'Implement authentication',
    description: 'Add user login and registration functionality',
    projectId: projectIds[1],
    status: 'in-progress',
    priority: 'urgent',
    assignedTo: [{ userId: 'user3', name: 'Mike Johnson', email: 'mike@example.com', avatar: 'https://i.pravatar.cc/150?img=3' }],
    dueDate: new Date('2024-11-15'),
    tags: ['auth', 'security'],
    order: 3,
    createdBy: 'user3'
  },
  // Marketing Campaign tasks
  {
    title: 'Create social media content',
    description: 'Design posts for Instagram, Facebook, and Twitter',
    projectId: projectIds[2],
    status: 'done',
    priority: 'medium',
    assignedTo: [{ userId: 'user5', name: 'Emily Brown', email: 'emily@example.com', avatar: 'https://i.pravatar.cc/150?img=5' }],
    dueDate: new Date('2024-10-25'),
    tags: ['social-media', 'content'],
    order: 1,
    createdBy: 'user5'
  },
  {
    title: 'Launch email campaign',
    description: 'Send promotional emails to subscriber list',
    projectId: projectIds[2],
    status: 'in-progress',
    priority: 'high',
    assignedTo: [{ userId: 'user5', name: 'Emily Brown', email: 'emily@example.com', avatar: 'https://i.pravatar.cc/150?img=5' }],
    dueDate: new Date('2024-11-15'),
    tags: ['email', 'campaign'],
    order: 2,
    createdBy: 'user5'
  }
];

const sampleComments = (taskIds) => [
  {
    taskId: taskIds[1],
    content: 'Great progress on the navigation! The mobile menu looks smooth.',
    author: {
      userId: 'user1',
      name: 'John Doe',
      email: 'john@example.com',
      avatar: 'https://i.pravatar.cc/150?img=1'
    }
  },
  {
    taskId: taskIds[1],
    content: 'Thanks! I added some animations to make it feel more polished.',
    author: {
      userId: 'user2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      avatar: 'https://i.pravatar.cc/150?img=2'
    }
  },
  {
    taskId: taskIds[4],
    content: 'The color scheme looks amazing! Very modern and clean.',
    author: {
      userId: 'user3',
      name: 'Mike Johnson',
      email: 'mike@example.com',
      avatar: 'https://i.pravatar.cc/150?img=3'
    }
  }
];

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seed...');
    
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await Project.deleteMany({});
    await Task.deleteMany({});
    await Comment.deleteMany({});
    await Activity.deleteMany({});
    console.log('✅ Existing data cleared');

    // Insert projects
    console.log('📁 Creating projects...');
    const projects = await Project.insertMany(sampleProjects);
    console.log(`✅ Created ${projects.length} projects`);

    // Insert tasks
    console.log('📝 Creating tasks...');
    const projectIds = projects.map(p => p._id);
    const tasks = await Task.insertMany(sampleTasks(projectIds));
    console.log(`✅ Created ${tasks.length} tasks`);

    // Insert comments
    console.log('💬 Creating comments...');
    const taskIds = tasks.map(t => t._id);
    const comments = await Comment.insertMany(sampleComments(taskIds));
    console.log(`✅ Created ${comments.length} comments`);

    // Create activities
    console.log('📊 Creating activities...');
    const activities = [];
    
    // Project creation activities
    for (const project of projects) {
      activities.push({
        type: 'project_created',
        projectId: project._id,
        user: {
          userId: project.createdBy,
          name: project.team[0]?.name || 'User',
          email: project.team[0]?.email
        },
        description: `Created project "${project.title}"`
      });
    }

    // Task creation activities
    for (const task of tasks) {
      activities.push({
        type: 'task_created',
        projectId: task.projectId,
        taskId: task._id,
        user: {
          userId: task.createdBy,
          name: task.assignedTo[0]?.name || 'User',
          email: task.assignedTo[0]?.email
        },
        description: `Created task "${task.title}"`
      });
    }

    await Activity.insertMany(activities);
    console.log(`✅ Created ${activities.length} activities`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - Projects: ${projects.length}`);
    console.log(`   - Tasks: ${tasks.length}`);
    console.log(`   - Comments: ${comments.length}`);
    console.log(`   - Activities: ${activities.length}`);
    console.log('\n🚀 You can now start the server and see the data!');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('\n👋 Database connection closed');
  }
}

// Run the seed function
seedDatabase();
