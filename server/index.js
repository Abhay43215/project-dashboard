// Project Management Dashboard Backend Server
// Integrates MongoDB for data persistence and Perplexity AI proxy

require('dotenv').config()
const express = require('express')
const fetch = require('node-fetch')
const bodyParser = require('body-parser')
const cors = require('cors')
const connectDB = require('./db')

// Import routes
const projectRoutes = require('./routes/projects')
const taskRoutes = require('./routes/tasks')
const commentRoutes = require('./routes/comments')
const activityRoutes = require('./routes/activities')

const app = express()
const port = process.env.PORT || 5174

// Connect to MongoDB
connectDB()

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}))
app.use(bodyParser.json())

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Server is running',
    mongodb: 'connected',
    timestamp: new Date().toISOString()
  })
})

// API Routes
app.use('/api/projects', projectRoutes)
app.use('/api/tasks', taskRoutes)
app.use('/api/comments', commentRoutes)
app.use('/api/activities', activityRoutes)

// Perplexity AI proxy endpoint
app.post('/api/perplexity', async (req, res) => {
  const apiKey = process.env.PERPLEXITY_API_KEY
  const apiUrl = process.env.PERPLEXITY_API_URL
  if(!apiKey || !apiUrl) return res.status(500).json({ error: 'Server not configured. Set PERPLEXITY_API_KEY and PERPLEXITY_API_URL.' })
  const { prompt } = req.body || {}
  if(!prompt) return res.status(400).json({ error: 'Missing prompt' })
  try{
    const r = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({ prompt })
    })
    const data = await r.json()
    res.json({ answer: data.answer || data })
  }catch(e){
    res.status(500).json({ error: String(e) })
  }
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

app.listen(port, ()=> {
  console.log('🚀 Server listening on port', port)
  console.log('📡 API endpoints available at http://localhost:' + port + '/api')
})
