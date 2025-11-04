import React, { useState } from 'react'
import ProjectCards from './components/ProjectCards'
import KanbanBoard from './components/KanbanBoard'
import NotificationSlider from './components/NotificationSlider'
import ActivityTimeline from './components/ActivityTimeline'
import UserPanel from './components/UserPanel'
import FABs from './components/FABs'
import AIAssistant from './components/AIAssistant'
import LoginScreen from './components/LoginScreen'
import AddProjectModal from './components/AddProjectModal'
import ToastNotification from './components/ToastNotification'
import { useTheme } from '../theme/ThemeProvider'
import { useAuth } from '../hooks/useAuth'
import { motion, AnimatePresence } from 'framer-motion'

export default function Dashboard(){
  const { dark, toggle } = useTheme()
  const { user } = useAuth()
  const [showAddProject, setShowAddProject] = useState(false)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error' | 'info'} | null>(null)

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  // Show login screen if user is not authenticated
  if (!user) {
    return <LoginScreen />
  }

  return (
    <>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen p-4 md:p-6 lg:p-10"
      >
        {/* Header */}
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center text-2xl shadow-lg shadow-purple-500/50">
              📊
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                My Projects
              </h1>
              <p className="text-sm text-slate-400 mt-1">Welcome back, {user.displayName?.split(' ')[0] || 'User'}! 👋</p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-3"
          >
            {/* Add Project Button */}
            <motion.button
              onClick={() => setShowAddProject(true)}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-400 text-white font-medium shadow-lg shadow-purple-500/50 flex items-center gap-2"
            >
              <span className="text-xl">+</span>
              <span className="hidden md:inline">New Project</span>
            </motion.button>

            {/* Notification Bell */}
            <NotificationSlider />

            {/* Theme Toggle */}
            <motion.button 
              onClick={toggle} 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative px-4 py-2 rounded-xl glass-card overflow-hidden group"
            >
              <motion.div
                initial={false}
                animate={{ 
                  rotate: dark ? 0 : 180,
                  scale: dark ? 1 : 0.8
                }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-2"
              >
                <span className="text-xl">{dark ? '🌙' : '☀️'}</span>
                <span className="font-medium hidden md:inline">{dark ? 'Dark' : 'Light'}</span>
              </motion.div>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
              />
            </motion.button>
            
            <UserPanel />
          </motion.div>
        </header>

        {/* Main Content */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="col-span-1 lg:col-span-2 space-y-6">
            <ProjectCards onAddProject={() => setShowAddProject(true)} />
            <KanbanBoard />
          </div>
          <aside className="space-y-6">
            <ActivityTimeline />
            <AIAssistant />
          </aside>
        </motion.div>

        <FABs onAddProject={() => setShowAddProject(true)} />
      </motion.div>

      {/* Add Project Modal */}
      <AddProjectModal 
        isOpen={showAddProject} 
        onClose={() => setShowAddProject(false)}
        onSuccess={(projectName) => {
          setShowAddProject(false)
          showToast(`Project "${projectName}" created successfully! 🎉`, 'success')
        }}
      />

      {/* Toast Notifications */}
      <AnimatePresence>
        {toast && (
          <ToastNotification 
            message={toast.message} 
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
