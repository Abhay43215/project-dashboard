import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../../hooks/useAuth'

interface Project {
  id: string
  name: string
  description?: string
  progress: number
  deadline: string
  members: string[]
  status: 'active' | 'review' | 'completed'
  tasks: number
  completed: number
  priority: 'low' | 'medium' | 'high'
  createdBy: string
  createdAt: string
}

interface ProjectCardsProps {
  onAddProject?: () => void
}

export default function ProjectCards({ onAddProject }: ProjectCardsProps){
  const { user } = useAuth()
  const [projects, setProjects] = useState<Project[]>([])
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  // Load projects from localStorage on mount
  useEffect(() => {
    if (user) {
      const savedProjects = localStorage.getItem(`projects_${user.uid}`)
      if (savedProjects) {
        setProjects(JSON.parse(savedProjects))
      }
    }
  }, [user])

  // Save projects to localStorage whenever they change
  useEffect(() => {
    if (user && projects.length > 0) {
      localStorage.setItem(`projects_${user.uid}`, JSON.stringify(projects))
    }
  }, [projects, user])

  const deleteProject = (projectId: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      setProjects(projects.filter(p => p.id !== projectId))
    }
  }

  return (
    <div>
      {/* Header with Stats */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Your Projects</h2>
          <p className="text-sm text-slate-400 mt-1">
            {projects.length} {projects.length === 1 ? 'project' : 'projects'} • 
            {projects.filter(p => p.status === 'active').length} active
          </p>
        </div>
        {projects.length > 0 && (
          <div className="flex gap-2">
            <div className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 text-sm font-medium">
              ✅ {projects.filter(p => p.status === 'completed').length} completed
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-400 text-sm font-medium">
              ⏳ {projects.filter(p => p.status === 'review').length} in review
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Add Project Card */}
        {onAddProject && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -8, scale: 1.02 }}
          onClick={onAddProject}
          className="glass-card p-5 rounded-xl cursor-pointer relative overflow-hidden group min-h-[200px] flex items-center justify-center border-2 border-dashed border-purple-500/30 hover:border-purple-500/60 transition-all"
        >
          <div className="text-center">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 90 }}
              className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500/20 to-cyan-400/20 flex items-center justify-center text-4xl"
            >
              +
            </motion.div>
            <h3 className="text-lg font-semibold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Add New Project
            </h3>
            <p className="text-sm text-slate-400 mt-2">Click to create a new project</p>
          </div>
        </motion.div>
      )}

      {projects.length === 0 && !onAddProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="col-span-full text-center py-12 glass-card rounded-2xl"
        >
          <div className="text-6xl mb-4">📊</div>
          <h3 className="text-xl font-semibold mb-2">No projects yet</h3>
          <p className="text-slate-400">Create your first project to get started!</p>
        </motion.div>
      )}

      {projects.map((p, index) => (
        <motion.div 
          key={p.id} 
          layout 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ y: -8, scale: 1.02 }}
          onHoverStart={() => setHoveredId(p.id)}
          onHoverEnd={() => setHoveredId(null)}
          onClick={() => setSelectedId(selectedId === p.id ? null : p.id)}
          className="glass-card p-5 rounded-xl cursor-pointer relative overflow-hidden group"
        >
          {/* Animated background gradient */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10"
            animate={{
              opacity: hoveredId === p.id ? 1 : 0,
              scale: hoveredId === p.id ? 1 : 0.8
            }}
            transition={{ duration: 0.3 }}
          />

          {/* Status badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1 + 0.2 }}
            className="absolute top-3 right-3"
          >
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              p.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
            }`}>
              {p.status}
            </span>
          </motion.div>

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-xs text-slate-400 mb-1">Project</div>
                <motion.div 
                  className="text-lg font-semibold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent"
                  whileHover={{ scale: 1.05 }}
                >
                  {p.name}
                </motion.div>
              </div>
            </div>

            {/* Progress section */}
            <div className="mt-4">
              <div className="flex justify-between text-xs text-slate-400 mb-2">
                <span>Progress</span>
                <motion.span
                  key={p.progress}
                  initial={{ scale: 1.5, color: '#10b981' }}
                  animate={{ scale: 1, color: '#94a3b8' }}
                  transition={{ duration: 0.3 }}
                  className="font-medium"
                >
                  {p.progress}%
                </motion.span>
              </div>
              <div className="h-2 bg-white/6 rounded-full overflow-hidden relative">
                <motion.div 
                  initial={{ width: 0 }} 
                  animate={{ width: `${p.progress}%` }} 
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-2 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 relative"
                >
                  <motion.div
                    className="absolute inset-0 bg-white/30"
                    animate={{
                      x: ['-100%', '100%']
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />
                </motion.div>
              </div>
            </div>

            {/* Stats */}
            <AnimatePresence>
              {selectedId === p.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 pt-4 border-t border-white/10"
                >
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400">📋 Tasks:</span>
                      <span className="font-medium">{p.completed}/{p.tasks}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400">📅 Due:</span>
                      <span className="font-medium text-xs">{p.deadline}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Members */}
            <div className="mt-4 flex items-center justify-between">
              <div className="flex -space-x-2">
                {p.members.map((m, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: index * 0.1 + i * 0.1 }}
                    whileHover={{ scale: 1.2, zIndex: 10 }}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-emerald-400 flex items-center justify-center text-xs border-2 border-slate-900 font-semibold cursor-pointer"
                  >
                    {m}
                  </motion.div>
                ))}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs border-2 border-slate-900 hover:bg-white/20 transition-colors"
                >
                  +
                </motion.button>
              </div>
              
              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 px-3 py-1 rounded-lg bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-xs font-medium hover:from-purple-500/30 hover:to-cyan-500/30 transition-all"
                >
                  View
                </motion.button>
                <motion.button
                  onClick={(e) => {
                    e.stopPropagation()
                    deleteProject(p.id)
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-3 py-1 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 text-xs font-medium transition-all"
                >
                  🗑️
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
      </div>
    </div>
  )
}
