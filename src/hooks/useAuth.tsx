import { useEffect, useState } from 'react'
import { onAuthChanged, signInWithGoogle, signOutUser, setUserPresence } from '../firebase'

export function useAuth(){
  const [user, setUser] = useState<any | null>(null)
  useEffect(()=>{
    const unsub = onAuthChanged(u => {
      setUser(u)
      // update presence document when user signs in
      try{ setUserPresence(u) }catch(e){ }
    })
    return unsub
  },[])
  return { user, signInWithGoogle, signOutUser }
}
