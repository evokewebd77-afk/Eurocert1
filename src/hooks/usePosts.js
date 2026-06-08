import { useState, useEffect } from 'react'
import { db } from '@/lib/firebaseClient'
import {
  collection,
  onSnapshot,
  query,
  orderBy,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore'

const COLLECTION = 'posts'

export function usePosts() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const q = query(collection(db, COLLECTION), orderBy('date', 'desc'))
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        setPosts(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })))
        setLoading(false)
      },
      () => {
        setPosts([])
        setLoading(false)
      }
    )
    return () => unsub()
  }, [])

  return { posts, loading }
}

export async function addPost(data) {
  const { title, tag, date, href, image, excerpt, body, gallery } = data
  await addDoc(collection(db, COLLECTION), {
    title: title || '',
    tag: tag || '',
    date: date || '',
    href: href || '',
    image: image || '',
    excerpt: excerpt || '',
    body: body || '',
    gallery: Array.isArray(gallery) ? gallery : [],
    createdAt: serverTimestamp(),
  })
}

export async function updatePost(id, data) {
  const { title, tag, date, href, image, excerpt, body, gallery } = data
  await updateDoc(doc(db, COLLECTION, id), {
    title: title || '',
    tag: tag || '',
    date: date || '',
    href: href || '',
    image: image || '',
    excerpt: excerpt || '',
    body: body || '',
    gallery: Array.isArray(gallery) ? gallery : [],
    updatedAt: serverTimestamp(),
  })
}

export async function deletePost(id) {
  await deleteDoc(doc(db, COLLECTION, id))
}
