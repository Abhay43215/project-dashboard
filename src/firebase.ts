import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, updateProfile } from 'firebase/auth'
import { getFirestore, doc, setDoc, serverTimestamp } from 'firebase/firestore'

// Read Vite env variables (add these to .env) and guard initialization
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const allSet = Object.values(firebaseConfig).every(v => typeof v === 'string' && v.length > 0)
export const firebaseEnabled = allSet

let app: ReturnType<typeof initializeApp> | null = null
let _auth: ReturnType<typeof getAuth> | null = null
let _db: ReturnType<typeof getFirestore> | null = null
// GoogleAuthProvider is a class/value — use InstanceType to refer to its instance type
let _googleProvider: InstanceType<typeof GoogleAuthProvider> | null = null

if (firebaseEnabled) {
  app = initializeApp(firebaseConfig)
  _auth = getAuth(app)
  _db = getFirestore(app)
  _googleProvider = new GoogleAuthProvider()
} else {
  if (typeof window !== 'undefined') {
    console.warn('[Firebase] Env not configured. Auth and DB features are disabled.')
  }
}

export const auth = _auth as NonNullable<typeof _auth>
export const db = _db as NonNullable<typeof _db>
// Assert non-null when exporting the runtime provider (will throw if accessed when disabled)
export const googleProvider = _googleProvider as InstanceType<typeof GoogleAuthProvider>

export async function signInWithGoogle(){
  if (!firebaseEnabled || !_auth || !_googleProvider) {
    console.warn('[Firebase] signInWithGoogle called but Firebase is disabled.')
    return Promise.reject(new Error('Authentication is not configured'))
  }
  return signInWithPopup(_auth, _googleProvider)
}

export async function signOutUser(){
  if (!firebaseEnabled || !_auth) {
    console.warn('[Firebase] signOutUser called but Firebase is disabled.')
    return Promise.resolve()
  }
  return signOut(_auth)
}

// Presence helper: writes a document in `presence/{uid}` with online status. Firestore doesn't support onDisconnect; we approximate with unload.
export async function setUserPresence(user: any | null){
  if (!firebaseEnabled || !_db) return
  if(!user) return
  const ref = doc(_db, 'presence', user.uid)
  await setDoc(ref, {
    uid: user.uid,
    displayName: user.displayName || null,
    photoURL: user.photoURL || null,
    online: true,
    lastSeen: serverTimestamp()
  }, { merge: true })
  const markOffline = async () => {
    try{ await setDoc(ref, { online: false, lastSeen: serverTimestamp() }, { merge: true }) }catch(e){ }
  }
  window.addEventListener('beforeunload', markOffline)
}

// Subscribe to auth changes
export function onAuthChanged(cb: (user: any | null) => void){
  if (!firebaseEnabled || !_auth) {
    // call back once with null and provide a no-op unsubscribe
    try { cb(null) } catch {}
    return () => {}
  }
  return onAuthStateChanged(_auth, cb)
}

// Update user profile
export async function updateUserProfile(displayName: string, photoURL?: string) {
  if (!firebaseEnabled || !_auth) throw new Error('Authentication is not configured')
  const user = _auth.currentUser
  if (!user) throw new Error('No user logged in')
  await updateProfile(user, { displayName, ...(photoURL && { photoURL }) })
  await setUserPresence(user)
  return user
}
