import React, { useEffect } from 'react'
import { motion } from 'framer-motion'

interface ToastNotificationProps {
  message: string
  type: 'success' | 'error' | 'info'
  onClose: () => void
}

export default function ToastNotification({ message, type, onClose }: ToastNotificationProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  const config = {
    success: {
      icon: '✅',
      gradient: 'from-emerald-500 to-green-400',
      bg: 'bg-emerald-500/20',
      border: 'border-emerald-500/50',
    },
    error: {
      icon: '❌',
      gradient: 'from-red-500 to-pink-400',
      bg: 'bg-red-500/20',
      border: 'border-red-500/50',
    },
    info: {
      icon: 'ℹ️',
      gradient: 'from-blue-500 to-cyan-400',
      bg: 'bg-blue-500/20',
      border: 'border-blue-500/50',
    },
  }

  const { icon, gradient, bg, border } = config[type]

  return (
    <motion.div
      initial={{ opacity: 0, y: -50, x: '-50%' }}
      animate={{ opacity: 1, y: 0, x: '-50%' }}
      exit={{ opacity: 0, y: -50, x: '-50%' }}
      transition={{ type: "spring", duration: 0.5 }}
      className="fixed top-6 left-1/2 z-[100] max-w-md w-full px-4"
    >
      <div className={`glass-card rounded-2xl p-4 shadow-2xl border ${border} ${bg} backdrop-blur-xl`}>
        <div className="flex items-center gap-4">
          {/* Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.1, type: "spring" }}
            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-2xl shadow-lg flex-shrink-0`}
          >
            {icon}
          </motion.div>

          {/* Message */}
          <div className="flex-1 min-w-0">
            <p className="text-white font-medium">{message}</p>
          </div>

          {/* Close Button */}
          <motion.button
            onClick={onClose}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 hover:text-white transition-colors flex-shrink-0"
          >
            ✕
          </motion.button>
        </div>

        {/* Progress Bar */}
        <motion.div
          initial={{ scaleX: 1 }}
          animate={{ scaleX: 0 }}
          transition={{ duration: 3, ease: "linear" }}
          className={`h-1 bg-gradient-to-r ${gradient} rounded-full mt-3 origin-left`}
        />
      </div>
    </motion.div>
  )
}
