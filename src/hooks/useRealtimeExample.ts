import { useEffect, useState } from 'react'
// Placeholder: shows how to subscribe to Firestore for live updates
// Replace with actual Firestore imports and queries when you add config

export function useRealtimePlaceholder(){
  const [onlineUsers, setOnlineUsers] = useState<string[]>([])
  useEffect(()=>{
    // Example: subscribe to a presence collection and update state
    // const unsub = onSnapshot(collection(db, 'presence'), snap => setOnlineUsers(snap.docs.map(d=>d.id)))
    // return unsub
    const t = setTimeout(()=> setOnlineUsers(['A','B']), 800)
    return ()=> clearTimeout(t)
  },[])
  return { onlineUsers }
}
