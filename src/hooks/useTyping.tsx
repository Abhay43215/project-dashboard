import { useEffect, useState } from 'react'
import { db } from '../firebase'
import { doc, setDoc, onSnapshot } from 'firebase/firestore'

export function useTyping(projectId = 'default'){
  const [typingUsers, setTypingUsers] = useState<any[]>([])

  useEffect(()=>{
    const docRef = doc(db, 'typing', projectId)
    const unsub = onSnapshot(docRef, (snap: any) => {
      setTypingUsers(snap.exists() ? (snap.data() as any).users || [] : [])
    })
    return unsub
  },[projectId])

  async function setTyping(userId:string, typing:boolean){
    const docRef = doc(db, 'typing', projectId)
    await setDoc(docRef, { users: typing ? [userId] : [] }, { merge: true })
  }

  return { typingUsers, setTyping }
}
