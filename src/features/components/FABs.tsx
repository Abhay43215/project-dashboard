import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface FABsProps {
  onAddProject?: () => void
}

export default function FABs({ onAddProject }: FABsProps){
  const [isOpen, setIsOpen] = useState(false)
  const [showTooltip, setShowTooltip] = useState<string | null>(null)

  const actions = [
    { id: 'task', icon: '📝', label: 'New Task', color: 'from-blue-500 to-cyan-400', action: () => console.log('New Task') },
    { id: 'project', icon: '📁', label: 'New Project', color: 'from-purple-500 to-pink-400', action: onAddProject || (() => console.log('New Project')) },
    { id: 'team', icon: '👥', label: 'Add Member', color: 'from-emerald-500 to-teal-400', action: () => console.log('Add Member') },
    { id: 'settings', icon: '⚙️', label: 'Settings', color: 'from-slate-500 to-slate-400', action: () => console.log('Settings') },
  ]

  return (
    <div className="fixed right-6 bottom-6 flex flex-col-reverse gap-3 z-50">
      {/* Action buttons */}
      <AnimatePresence>
        {isOpen && actions.map((action, index) => (
          <motion.div
            key={action.id}
            initial={{ scale: 0, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0, y: 20, opacity: 0 }}
            transition={{ delay: index * 0.05 }}
            className="relative"
            onMouseEnter={() => setShowTooltip(action.id)}
            onMouseLeave={() => setShowTooltip(null)}
          >
            <motion.button
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className={`w-12 h-12 rounded-full bg-gradient-to-br ${action.color} text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow`}
              onClick={() => {
                action.action()
                setIsOpen(false)
              }}
            >
              <span className="text-xl">{action.icon}</span>
            </motion.button>

            {/* Tooltip */}
            <AnimatePresence>
              {showTooltip === action.id && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap"
                >
                  <div className="bg-slate-800 text-white px-3 py-2 rounded-lg text-sm font-medium shadow-xl">
                    {action.label}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full">
                      <div className="border-8 border-transparent border-l-slate-800"></div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Main FAB button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-cyan-400 text-white flex items-center justify-center shadow-2xl relative overflow-hidden group"
      >
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-3xl font-light"
        >
          +
        </motion.div>
        
        {/* Ripple effect */}
        <motion.div
          className="absolute inset-0 bg-white/20 rounded-full"
          initial={{ scale: 0, opacity: 1 }}
          whileHover={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.6 }}
        />

        {/* Rotating border */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'conic-gradient(from 0deg, transparent, rgba(255,255,255,0.3), transparent)',
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
      </motion.button>

      {/* Scroll to top button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white/20 transition-colors"
      >
        <span className="text-xl">↑</span>
      </motion.button>
    </div>
  )
}
