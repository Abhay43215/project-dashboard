import React, { useState } from 'react'
import Dashboard from './features/Dashboard'
import { ThemeProvider } from './theme/ThemeProvider'

export default function App(){
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  )
}
