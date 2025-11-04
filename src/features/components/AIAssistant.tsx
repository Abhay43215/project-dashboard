import React, { useState } from 'react'
import { motion } from 'framer-motion'

export default function AIAssistant(){
  const [query, setQuery] = useState('')
  const [messages, setMessages] = useState<Array<{id:string, role:string, text:string}>>([])
  const [loading, setLoading] = useState(false)

  async function ask(){
    if(!query.trim()) return
    const id = String(Date.now())
    setMessages(m => [...m, {id, role:'user', text: query}])
    setQuery('')
    setLoading(true)
    try{
      const res = await fetch('/api/perplexity', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({prompt: query}) })
      const data = await res.json()
      setMessages(m => [...m, {id: id+':r', role:'assistant', text: data.answer || JSON.stringify(data)}])
    }catch(e:any){
      setMessages(m => [...m, {id: id+':err', role:'assistant', text: 'Error: '+e.message}])
    }finally{ setLoading(false) }
  }

  return (
    <motion.div layout className="glass-card p-3 rounded-xl">
      <div className="flex items-center justify-between">
        <h4 className="font-medium">AI Assistant</h4>
        <div className="text-xs text-slate-400">Powered via proxy</div>
      </div>
      <div className="mt-2 space-y-2 max-h-44 overflow-auto">
        {messages.map(m => (
          <div key={m.id} className={`p-2 rounded-md ${m.role==='user' ? 'bg-white/4' : 'bg-white/2'}`}>
            <div className="text-xs text-slate-300 font-semibold">{m.role}</div>
            <div className="text-sm">{m.text}</div>
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2">
        <input value={query} onChange={(e)=>setQuery(e.target.value)} className="flex-1 p-2 rounded-md bg-white/4" placeholder="Ask AI: summarize task, suggest assignees..." />
        <button onClick={ask} disabled={loading} className="px-3 py-2 rounded-md bg-gradient-to-br from-indigo-500 to-cyan-400">{loading? '...' : 'Ask'}</button>
      </div>
    </motion.div>
  )
}
