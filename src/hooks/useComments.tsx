import { useEffect, useState } from 'react'
import { db } from '../firebase'
import { collection, onSnapshot, addDoc, serverTimestamp, query, orderBy } from 'firebase/firestore'

export function useComments(projectId = 'default'){
  const [comments, setComments] = useState<any[]>([])
  useEffect(()=>{
    const q = query(collection(db, 'projects', projectId, 'comments'), orderBy('createdAt','asc'))
    const unsub = onSnapshot(q, (snap: any) => setComments(snap.docs.map((d: any) => ({ id: d.id, ...d.data() }))))
    return unsub
  },[projectId])

  async function postComment(text:string, user:any){
    await addDoc(collection(db, 'projects', projectId, 'comments'), { text, user, createdAt: serverTimestamp() })
  }

  // expose for prototype convenience (avoid circular import in this demo)
  ;(window as any).postComment = postComment
  return { comments, postComment }
}
