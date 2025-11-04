import React, { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { usePresence } from '../../hooks/usePresence'
import { motion, AnimatePresence } from 'framer-motion'
import ProfileEditModal from './ProfileEditModal'

export default function UserPanel(){
  const { user, signInWithGoogle, signOutUser } = useAuth()
  const { online } = usePresence()
  const [showMenu, setShowMenu] = useState(false)
  const [showProfileEdit, setShowProfileEdit] = useState(false)

  return (
    <div className="relative">
      <motion.div 
        className="flex items-center gap-3 cursor-pointer"
        onClick={() => setShowMenu(!showMenu)}
        whileHover={{ scale: 1.02 }}
      >
        {/* Avatar with status indicator */}
        <motion.div 
          className="relative"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center text-sm font-semibold relative overflow-hidden">
            {user?.photoURL ? (
              <img src={user.photoURL} alt={user.displayName} className="w-full h-full object-cover" />
            ) : (
              <span>{user?.displayName?.[0] || 'G'}</span>
            )}
          </div>
          
          {/* Online status indicator */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-slate-900"
          >
            <motion.div
              className="absolute inset-0 bg-emerald-400 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [1, 0, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        </motion.div>

        {/* User info */}
        <div className="text-sm hidden md:block">
          <div className="font-medium">{user?.displayName || 'Guest User'}</div>
          <div className="text-xs text-slate-400 flex items-center gap-1">
            {user ? (
              <>
                <span className="text-emerald-400">●</span>
                <span>Online</span>
              </>
            ) : (
              <span>Not signed in</span>
            )}
            {online.length > 0 && (
              <>
                <span>•</span>
                <span>{online.length} online</span>
              </>
            )}
          </div>
        </div>

        {/* Dropdown arrow */}
        <motion.div
          animate={{ rotate: showMenu ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-slate-400"
        >
          ▼
        </motion.div>
      </motion.div>

      {/* Dropdown menu */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 top-full mt-2 w-64 glass-card rounded-xl overflow-hidden shadow-2xl z-50"
          >
            {user ? (
              <>
                {/* User info section */}
                <div className="p-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center text-lg font-semibold">
                      {user?.photoURL ? (
                        <img src={user.photoURL} alt={user.displayName} className="w-full h-full object-cover rounded-full" />
                      ) : (
                        <span>{user?.displayName?.[0] || 'G'}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate">{user.displayName}</div>
                      <div className="text-xs text-slate-400 truncate">{user.email}</div>
                    </div>
                  </div>
                </div>

                {/* Menu items */}
                <div className="p-2">
                  <motion.button
                    onClick={() => {
                      setShowProfileEdit(true)
                      setShowMenu(false)
                    }}
                    whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.05)' }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-3"
                  >
                    <span className="text-lg">👤</span>
                    <span>Edit Profile</span>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.05)' }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-3"
                  >
                    <span className="text-lg">⚙️</span>
                    <span>Settings</span>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.05)' }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-3"
                  >
                    <span className="text-lg">🔔</span>
                    <span>Notifications</span>
                  </motion.button>
                </div>

                {/* Sign out button */}
                <div className="p-2 border-t border-white/10">
                  <motion.button
                    onClick={() => {
                      signOutUser()
                      setShowMenu(false)
                    }}
                    whileHover={{ x: 4, backgroundColor: 'rgba(239,68,68,0.1)' }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-3 text-red-400"
                  >
                    <span className="text-lg">🚪</span>
                    <span>Sign Out</span>
                  </motion.button>
                </div>
              </>
            ) : (
              <div className="p-4">
                <motion.button
                  onClick={() => {
                    signInWithGoogle()
                    setShowMenu(false)
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-cyan-400 text-white font-medium flex items-center justify-center gap-2"
                >
                  <span className="text-lg">🔐</span>
                  <span>Sign in with Google</span>
                </motion.button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowMenu(false)}
            className="fixed inset-0 z-40"
          />
        )}
      </AnimatePresence>

      {/* Profile Edit Modal */}
      <ProfileEditModal
        isOpen={showProfileEdit}
        onClose={() => setShowProfileEdit(false)}
        onSuccess={(message) => {
          setShowProfileEdit(false)
          // Trigger a re-render by forcing auth state update
          window.location.reload()
        }}
      />
    </div>
  )
}
