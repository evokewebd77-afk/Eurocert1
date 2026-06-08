import { useState, useEffect } from 'react'
import { db } from '@/lib/firebaseClient'
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore'

const COLLECTION = 'contacts'

export function useContacts() {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const q = query(collection(db, COLLECTION), orderBy('createdAt', 'desc'))
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        setContacts(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })))
        setLoading(false)
      },
      () => {
        setContacts([])
        setLoading(false)
      }
    )
    return () => unsub()
  }, [])

  return { contacts, loading }
}

export async function addContact(payload) {
  try {
    await addDoc(collection(db, COLLECTION), {
      ...payload,
      read: false,
      createdAt: serverTimestamp(),
    })
  } catch (err) {
    if (process.env.NODE_ENV === 'development') {
      console.warn('[addContact] skipped or failed (localhost ok):', err?.message || err)
      return
    }
    throw err
  }
}

export async function markAsRead(id) {
  await updateDoc(doc(db, COLLECTION, id), { read: true, readAt: serverTimestamp() })
}

export async function deleteContact(id) {
  await deleteDoc(doc(db, COLLECTION, id))
}
