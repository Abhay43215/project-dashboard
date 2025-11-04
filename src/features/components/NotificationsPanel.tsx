import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const items = [
  {id:'n1', text:'@you mentioned in "Design login flow"', time:'2m', type: 'mention', read: false, icon: '💬'},
  {id:'n2', text:'Status changed: Build API endpoints -> In Progress', time:'1h', type: 'status', read: false, icon: '🔄'},
  {id:'n3', text:'New comment on Apollo UI project', time:'3h', type: 'comment', read: true, icon: '💭'},
  {id:'n4', text:'Task deadline approaching: Neon API', time:'5h', type: 'deadline', read: true, icon: '⏰'},
]

export default function NotificationsPanel(){
  const [notifications, setNotifications] = useState(items)
  const [filter, setFilter] = useState<'all' | 'unread'>('all')
  const [isExpanded, setIsExpanded] = useState(true)

  const unreadCount = notifications.filter(n => !n.read).length
  const filteredNotifications = filter === 'unread' 
    ? notifications.filter(n => !n.read)
    : notifications

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  return (
    <motion.div 
      layout 
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: "spring", duration: 0.6 }}
      className="glass-card rounded-2xl overflow-hidden shadow-xl"
    >
      <div className="flex items-center justify-between p-4 border-b border-white/10 bg-gradient-to-r from-purple-500/10 to-cyan-500/10">
        <div className="flex items-center gap-3">
          <motion.button
            onClick={() => setIsExpanded(!isExpanded)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-xl"
          >
            🔔
          </motion.button>
          <div>
            <h3 className="font-semibold text-lg">Notifications</h3>
            {unreadCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-xs text-purple-400"
              >
                {unreadCount} new
              </motion.span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter(filter === 'all' ? 'unread' : 'all')}
            className="text-xs text-slate-400 hover:text-slate-300"
          >
            {filter === 'all' ? 'Unread' : 'All'}
          </motion.button>
          {unreadCount > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={markAllAsRead}
              className="text-xs text-purple-400 hover:text-purple-300"
            >
              Clear
            </motion.button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="p-4 space-y-2 max-h-[500px] overflow-y-auto custom-scrollbar"
          >
            <AnimatePresence mode="popLayout">
              {filteredNotifications.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20, height: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ x: 4, scale: 1.02 }}
              onClick={() => markAsRead(item.id)}
              className={`p-3 rounded-lg cursor-pointer transition-all ${
                item.read 
                  ? 'bg-white/2 opacity-60' 
                  : 'bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/20'
              }`}
            >
              <div className="flex items-start gap-3">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: index * 0.05 + 0.1 }}
                  className="text-xl"
                >
                  {item.icon}
                </motion.div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm">{item.text}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-slate-400">{item.time}</span>
                    {!item.read && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-2 h-2 rounded-full bg-purple-400"
                      />
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {isExpanded && filteredNotifications.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-8 text-slate-400 text-sm p-4"
        >
          <div className="text-4xl mb-2">🎉</div>
          <div>All caught up!</div>
        </motion.div>
      )}
    </motion.div>
  )
}
