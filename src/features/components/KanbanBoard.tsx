import React, { useState } from 'react'
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd'
import { motion, AnimatePresence } from 'framer-motion'
import CommentThread from './CommentThread'
import { useTheme } from '../../theme/ThemeProvider'

interface Task {
  id: string
  title: string
  assignee: string
  dueDate?: string
  priority?: 'low' | 'medium' | 'high'
}

interface KanbanColumns {
  todo: Task[]
  inprogress: Task[]
  done: Task[]
}

const initial: KanbanColumns = {
  todo: [],
  inprogress: [],
  done: []
}

export default function KanbanBoard(){
  const [cols, setCols] = useState<KanbanColumns>(initial)
  const [expandedTask, setExpandedTask] = useState<string | null>(null)
  const [showAddTask, setShowAddTask] = useState<string | null>(null)
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const { dark } = useTheme()

  const addTask = (column: keyof KanbanColumns) => {
    if (!newTaskTitle.trim()) return
    const newTask: Task = {
      id: `task-${Date.now()}`,
      title: newTaskTitle,
      assignee: 'You',
      priority: 'medium'
    }
    setCols({
      ...cols,
      [column]: [...cols[column], newTask]
    })
    setNewTaskTitle('')
    setShowAddTask(null)
  }

  function onDragEnd(res: DropResult){
    if(!res.destination) return
    const { source, destination } = res
    if(source.droppableId === destination.droppableId && source.index === destination.index) return

    const sourceCol = Array.from(cols[source.droppableId as keyof KanbanColumns])
    const [moved] = sourceCol.splice(source.index,1)
    const destCol = Array.from(cols[destination.droppableId as keyof KanbanColumns])
    destCol.splice(destination.index,0,moved)
    setCols({ ...cols, [source.droppableId]: sourceCol, [destination.droppableId]: destCol })
  }

  const columnConfig = {
    todo: { label: 'To Do', color: 'from-slate-500 to-slate-600', icon: '📋' },
    inprogress: { label: 'In Progress', color: 'from-blue-500 to-cyan-400', icon: '⚡' },
    done: { label: 'Done', color: 'from-emerald-500 to-green-400', icon: '✅' }
  }

  return (
    <div className="glass-card p-6 rounded-2xl" role="region" aria-label="Kanban board">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center text-xl">
            📊
          </div>
          <div>
            <h2 className="text-xl font-bold">Kanban Board</h2>
            <p className="text-sm text-slate-400">Drag and drop to organize tasks</p>
          </div>
        </div>
      </div>
      
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(cols).map(([key, items]) => {
            const config = columnConfig[key as keyof KanbanColumns]
            return (
              <Droppable droppableId={key} key={key}>
                {(provided: any, snapshot: any) => (
                  <div 
                    ref={provided.innerRef} 
                    {...provided.droppableProps} 
                    className={`p-4 rounded-xl min-h-[400px] transition-all ${
                      snapshot.isDraggingOver 
                        ? 'bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border-2 border-purple-500/50' 
                        : dark ? 'bg-white/5' : 'bg-slate-100'
                    }`}
                    role="region" 
                    aria-label={`${config.label} column`}
                  >
                    {/* Column Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{config.icon}</span>
                        <div>
                          <h3 className="font-semibold">{config.label}</h3>
                          <span className="text-xs text-slate-400">{items.length} tasks</span>
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setShowAddTask(key)}
                        className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-500/20 hover:from-purple-500/30 hover:to-cyan-500/30 flex items-center justify-center text-xl"
                      >
                        +
                      </motion.button>
                    </div>

                    {/* Add Task Form */}
                    <AnimatePresence>
                      {showAddTask === key && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mb-3"
                        >
                          <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                            <input
                              type="text"
                              value={newTaskTitle}
                              onChange={(e) => setNewTaskTitle(e.target.value)}
                              onKeyPress={(e) => e.key === 'Enter' && addTask(key as keyof KanbanColumns)}
                              placeholder="Task title..."
                              autoFocus
                              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-purple-500/50 outline-none text-sm"
                            />
                            <div className="flex gap-2 mt-2">
                              <button
                                onClick={() => addTask(key as keyof KanbanColumns)}
                                className="flex-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-500 to-cyan-400 text-white text-sm font-medium"
                              >
                                Add
                              </button>
                              <button
                                onClick={() => {
                                  setShowAddTask(null)
                                  setNewTaskTitle('')
                                }}
                                className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-sm"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Tasks */}
                    <div className="space-y-2">
                      {items.map((task: Task, idx: number) => (
                        <Draggable draggableId={task.id} index={idx} key={task.id}>
                          {(prov: any, dragSnapshot: any) => (
                            <motion.div 
                              layout 
                              ref={prov.innerRef} 
                              {...prov.draggableProps} 
                              {...prov.dragHandleProps}
                              className={`p-3 rounded-lg cursor-grab active:cursor-grabbing transition-all ${
                                dragSnapshot.isDragging 
                                  ? 'shadow-2xl shadow-purple-500/50 scale-105' 
                                  : dark ? 'bg-white/5 hover:bg-white/10' : 'bg-white hover:shadow-md'
                              }`}
                              role="article" 
                              tabIndex={0} 
                              aria-label={`Task ${task.title}`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex-1 min-w-0">
                                  <div className="font-medium text-sm mb-1">{task.title}</div>
                                  <div className="flex items-center gap-2 text-xs text-slate-400">
                                    <span>👤 {task.assignee}</span>
                                    {task.priority && (
                                      <span className={`px-2 py-0.5 rounded-full ${
                                        task.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                                        task.priority === 'medium' ? 'bg-amber-500/20 text-amber-400' :
                                        'bg-emerald-500/20 text-emerald-400'
                                      }`}>
                                        {task.priority}
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => setExpandedTask(expandedTask === task.id ? null : task.id)}
                                  className="text-slate-400 hover:text-white"
                                >
                                  {expandedTask === task.id ? '💬' : '💭'}
                                </motion.button>
                              </div>

                              {/* Collapsible Comments */}
                              <AnimatePresence>
                                {expandedTask === task.id && (
                                  <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="mt-3 pt-3 border-t border-white/10"
                                  >
                                    <CommentThread taskId={task.id} compact />
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </motion.div>
                          )}
                        </Draggable>
                      ))}
                    </div>
                    {provided.placeholder}
                    
                    {/* Empty State */}
                    {items.length === 0 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-8 text-slate-400 text-sm"
                      >
                        <div className="text-4xl mb-2">{config.icon}</div>
                        <div>No tasks yet</div>
                        <div className="text-xs mt-1">Click + to add a task</div>
                      </motion.div>
                    )}
                  </div>
                )}
              </Droppable>
            )
          })}
        </div>
      </DragDropContext>
    </div>
  )
}
