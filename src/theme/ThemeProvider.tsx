import React, { createContext, useContext, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ThemeContext = createContext({
  dark: true,
  toggle: () => {}
})

export function useTheme(){
  return useContext(ThemeContext)
}

export const ThemeProvider: React.FC<{children:React.ReactNode}> = ({children}) =>{
  const [dark, setDark] = useState(() => {
    // Load theme preference from localStorage
    const saved = localStorage.getItem('theme')
    return saved ? saved === 'dark' : true
  })
  
  useEffect(()=>{
    document.documentElement.classList.toggle('dark', dark)
    // Save theme preference
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  },[dark])
  return (
    <ThemeContext.Provider value={{dark, toggle:() => setDark(d => !d)}}>
      <AnimatePresence mode="wait">
        <motion.div
          key={dark? 'dark' : 'light'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="min-h-screen"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </ThemeContext.Provider>
  )
}
