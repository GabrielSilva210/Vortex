import {
  collection,
  doc,
  getDocs,
  limit,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore'
import { db } from '../lib/firebase'

const usersRef = collection(db, 'users')

export async function ensureUserProfile(user) {
  const ref = doc(usersRef, user.uid)

  await runTransaction(db, async (tx) => {
    if ((await tx.get(ref)).exists()) return

    tx.set(ref, {
      uid: user.uid,
      name: user.displayName || user.email.split('@')[0],
      email: user.email,
      emailLower: user.email.toLowerCase(),
      createdAt: serverTimestamp(),
    })
  })
}

export function saveProfile(user, name) {
  return setDoc(
    doc(usersRef, user.uid),
    { uid: user.uid, name, email: user.email, emailLower: user.email.toLowerCase() },
    { merge: true },
  )
}

export function subscribeProfile(uid, onData, onError) {
  return onSnapshot(doc(usersRef, uid), (snapshot) => onData(snapshot.data() ?? null), onError)
}

export async function findUserByEmail(email) {
  const snapshot = await getDocs(
    query(usersRef, where('emailLower', '==', email.trim().toLowerCase()), limit(1)),
  )
  return snapshot.empty ? null : snapshot.docs[0].data()
}

export function subscribeUsers(ids, onData) {
  if (ids.length === 0) {
    onData([])
    return () => {}
  }

  const groups = []
  for (let i = 0; i < ids.length; i += 10) groups.push(ids.slice(i, i + 10))

  const results = groups.map(() => [])
  const unsubscribers = groups.map((group, index) =>
    onSnapshot(
      query(usersRef, where('uid', 'in', group)),
      (snapshot) => {
        results[index] = snapshot.docs.map((d) => d.data())
        onData(results.flat())
      },
      console.error,
    ),
  )

  return () => unsubscribers.forEach((unsubscribe) => unsubscribe())
}
