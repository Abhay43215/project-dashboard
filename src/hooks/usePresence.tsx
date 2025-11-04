import { useEffect, useState } from 'react'
import { db } from '../firebase'
import { collection, onSnapshot } from 'firebase/firestore'

export function usePresence(){
  const [online, setOnline] = useState<Array<any>>([])
  useEffect(()=>{
    const q = collection(db, 'presence')
    const unsub = onSnapshot(q, (snap: any) => {
      setOnline(snap.docs.map((d: any) => d.data()))
    })
    return unsub
  },[])
  return { online }
}
