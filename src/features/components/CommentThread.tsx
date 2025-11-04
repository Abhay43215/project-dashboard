import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../../hooks/useAuth'
import { useComments } from '../../hooks/useComments'
import { useTyping } from '../../hooks/useTyping'

function parseMentions(text: string) {
  return text.split(/(@\w+)/g).map((part, i) =>
    part.startsWith('@') ? (
      <span key={i} className="text-emerald-300 font-semibold">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  )
}

interface CommentThreadProps {
  taskId?: string
  compact?: boolean
}

export default function CommentThread({ taskId = 'default', compact = false }: CommentThreadProps) {
  const { user } = useAuth()
  const { comments } = useComments(taskId)
  const { typingUsers, setTyping } = useTyping(taskId)
  const [text, setText] = useState('')
  const [isExpanded, setIsExpanded] = useState(!compact)

  async function submit() {
    if (!text.trim()) return
    // In a real app, this would call an API
    // For now, we'll just clear the input
    setText('')
    setTyping(taskId, false)
  }

  if (compact) {
    return (
      <div className="space-y-2">
        {/* Compact Header */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-400">Comments ({comments.length})</span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs text-purple-400 hover:text-purple-300"
          >
            {isExpanded ? 'Hide' : 'Show'}
          </motion.button>
        </div>

        {/* Expandable Content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Comments List */}
              <div className="space-y-1.5 max-h-32 overflow-y-auto custom-scrollbar mb-2">
                {comments.length > 0 ? (
                  comments.map((c: any) => (
                    <motion.div 
                      key={c.id} 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      <div className="text-xs font-semibold text-purple-400">
                        {c.user?.displayName || c.user || 'Unknown'}
                      </div>
                      <div className="text-xs text-slate-300 mt-0.5">{parseMentions(c.text)}</div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-xs text-slate-500 text-center py-2">No comments yet</div>
                )}
              </div>

              {/* Input */}
              <div className="flex gap-1.5">
                <input
                  value={text}
                  onChange={(e) => {
                    setText(e.target.value)
                    setTyping(taskId, Boolean(e.target.value))
                  }}
                  onKeyPress={(e) => e.key === 'Enter' && submit()}
                  className="flex-1 px-2 py-1.5 rounded-lg bg-white/5 border border-white/10 focus:border-purple-500/50 outline-none text-xs placeholder-slate-500"
                  placeholder="Add comment..."
                />
                <motion.button 
                  onClick={submit}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-500 to-cyan-400 text-white text-xs font-medium"
                >
                  💬
                </motion.button>
              </div>
              {typingUsers.length > 0 && (
                <div className="text-xs text-slate-400 mt-1">{typingUsers.join(', ')} typing…</div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  // Full size version
  return (
    <div className="glass-card p-4 rounded-xl">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold">Comments</h3>
        <span className="text-xs text-slate-400">{comments.length} comments</span>
      </div>
      
      <div className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar mb-3">
        {comments.length > 0 ? (
          comments.map((c: any) => (
            <motion.div 
              key={c.id} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ x: 4 }} 
              className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center text-xs font-semibold">
                  {(c.user?.displayName || c.user || 'U')[0]}
                </div>
                <div className="text-sm font-semibold">{c.user?.displayName || c.user || 'Unknown'}</div>
                <span className="text-xs text-slate-500">2m ago</span>
              </div>
              <div className="text-sm text-slate-300 ml-8">{parseMentions(c.text)}</div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-6 text-slate-400 text-sm">
            <div className="text-3xl mb-2">💬</div>
            <div>No comments yet</div>
            <div className="text-xs mt-1">Be the first to comment!</div>
          </div>
        )}
      </div>
      
      <div className="flex gap-2">
        <input
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            setTyping(taskId, Boolean(e.target.value))
          }}
          onKeyPress={(e) => e.key === 'Enter' && submit()}
          className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-purple-500/50 outline-none text-sm placeholder-slate-500"
          placeholder="Write a comment... Use @username to mention"
        />
        <motion.button 
          onClick={submit}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-cyan-400 text-white font-medium"
        >
          Send
        </motion.button>
      </div>
      {typingUsers.length > 0 && (
        <div className="text-xs text-slate-400 mt-2">{typingUsers.join(', ')} typing…</div>
      )}
    </div>
  )
}
