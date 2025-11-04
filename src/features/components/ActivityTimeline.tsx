import React from 'react'
import { motion } from 'framer-motion'

const events = [
  {id:'e1', text:'Task Created: Design login flow', time:'Today, 09:21', user: 'Alice', icon: '✨', color: 'from-blue-500 to-cyan-400'},
  {id:'e2', text:'Comment Added by Bob', time:'Today, 10:02', user: 'Bob', icon: '💬', color: 'from-purple-500 to-pink-400'},
  {id:'e3', text:'Status Updated: In Progress', time:'Today, 11:30', user: 'Charlie', icon: '🔄', color: 'from-emerald-500 to-teal-400'},
  {id:'e4', text:'File Uploaded: design-v2.fig', time:'Today, 14:15', user: 'Diana', icon: '📎', color: 'from-amber-500 to-orange-400'},
  {id:'e5', text:'Task Completed: API Integration', time:'Yesterday, 16:45', user: 'Eve', icon: '✅', color: 'from-green-500 to-emerald-400'},
]

export default function ActivityTimeline(){
  return (
    <motion.div 
      layout 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass-card p-4 rounded-xl"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium">Activity Timeline</h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-xs text-slate-400 hover:text-slate-300"
        >
          View All
        </motion.button>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500/50 via-cyan-500/50 to-transparent" />

        <div className="space-y-4">
          {events.map((ev, index) => (
            <motion.div
              key={ev.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ x: 4 }}
              className="relative pl-12 group"
            >
              {/* Timeline dot */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.2 }}
                className="absolute left-0 top-1"
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${ev.color} flex items-center justify-center text-lg shadow-lg`}
                >
                  {ev.icon}
                </motion.div>
                
                {/* Pulse effect */}
                {index === 0 && (
                  <motion.div
                    className={`absolute inset-0 rounded-full bg-gradient-to-br ${ev.color}`}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                )}
              </motion.div>

              {/* Content */}
              <motion.div
                className="p-3 rounded-lg bg-white/3 hover:bg-white/5 transition-colors cursor-pointer"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-slate-200">{ev.text}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-slate-400">{ev.user}</span>
                      <span className="text-xs text-slate-500">•</span>
                      <span className="text-xs text-slate-400">{ev.time}</span>
                    </div>
                  </div>
                  
                  {/* Hover action */}
                  <motion.button
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="opacity-0 group-hover:opacity-100 text-xs text-purple-400 hover:text-purple-300 transition-opacity"
                  >
                    View
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Load more */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: events.length * 0.1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full mt-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm text-slate-400 hover:text-slate-300 transition-all"
        >
          Load More Activity
        </motion.button>
      </div>
    </motion.div>
  )
}
