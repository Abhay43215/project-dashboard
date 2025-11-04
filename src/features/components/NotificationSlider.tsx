import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Notification {
  id: string
  text: string
  time: string
  type: 'mention' | 'status' | 'comment' | 'deadline' | 'task' | 'team'
  read: boolean
  icon: string
}

const sampleNotifications: Notification[] = [
  {id:'n1', text:'@you mentioned in "Design login flow"', time:'2m', type: 'mention', read: false, icon: '💬'},
  {id:'n2', text:'Status changed: Build API endpoints -> In Progress', time:'1h', type: 'status', read: false, icon: '🔄'},
  {id:'n3', text:'New comment on Apollo UI project', time:'3h', type: 'comment', read: true, icon: '💭'},
  {id:'n4', text:'Task deadline approaching: Neon API', time:'5h', type: 'deadline', read: true, icon: '⏰'},
  {id:'n5', text:'John added you to Marketing Campaign', time:'1d', type: 'team', read: true, icon: '👥'},
]

export default function NotificationSlider() {
  const [isOpen, setIsOpen] = useState(false)
  const [notifications, setNotifications] = useState<Notification[]>(sampleNotifications)

  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id))
  }

  return (
    <>
      {/* Notification Bell Icon */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative p-2 rounded-xl glass-card hover:bg-white/10 transition-colors"
      >
        <span className="text-2xl">🔔</span>
        {unreadCount > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold text-white"
          >
            {unreadCount}
          </motion.div>
        )}
      </motion.button>

      {/* Slide-through Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            />

            {/* Notification Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full md:w-96 glass-card shadow-2xl z-50 flex flex-col"
            >
              {/* Header */}
              <div className="p-6 border-b border-white/10 bg-gradient-to-r from-purple-500/10 to-cyan-500/10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center text-xl">
                      🔔
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">Notifications</h2>
                      {unreadCount > 0 && (
                        <p className="text-sm text-purple-400">{unreadCount} unread</p>
                      )}
                    </div>
                  </div>
                  <motion.button
                    onClick={() => setIsOpen(false)}
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                  >
                    ✕
                  </motion.button>
                </div>

                {/* Actions */}
                {unreadCount > 0 && (
                  <motion.button
                    onClick={markAllAsRead}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-4 py-2 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 text-sm font-medium transition-colors"
                  >
                    Mark all as read
                  </motion.button>
                )}
              </div>

              {/* Notifications List */}
              <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-2">
                <AnimatePresence mode="popLayout">
                  {notifications.length > 0 ? (
                    notifications.map((notif, index) => (
                      <motion.div
                        key={notif.id}
                        layout
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50, height: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className={`p-4 rounded-xl cursor-pointer transition-all group ${
                          notif.read 
                            ? 'bg-white/5 hover:bg-white/10' 
                            : 'bg-gradient-to-r from-purple-500/20 to-cyan-500/20 hover:from-purple-500/30 hover:to-cyan-500/30 border border-purple-500/30'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {/* Icon */}
                          <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ delay: index * 0.05 + 0.1 }}
                            className="text-2xl flex-shrink-0"
                          >
                            {notif.icon}
                          </motion.div>

                          {/* Content */}
                          <div className="flex-1 min-w-0" onClick={() => markAsRead(notif.id)}>
                            <p className="text-sm text-slate-200 mb-1">{notif.text}</p>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-slate-400">{notif.time}</span>
                              {!notif.read && (
                                <motion.span
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  className="w-2 h-2 rounded-full bg-purple-400"
                                />
                              )}
                            </div>
                          </div>

                          {/* Delete Button */}
                          <motion.button
                            onClick={(e) => {
                              e.stopPropagation()
                              deleteNotification(notif.id)
                            }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-lg bg-red-500/20 hover:bg-red-500/30 flex items-center justify-center text-red-400 flex-shrink-0"
                          >
                            🗑️
                          </motion.button>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-12"
                    >
                      <div className="text-6xl mb-4">🎉</div>
                      <h3 className="text-lg font-semibold mb-2">All caught up!</h3>
                      <p className="text-sm text-slate-400">No new notifications</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-white/10 bg-white/5">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-cyan-400 text-white font-medium"
                >
                  View All Notifications
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
