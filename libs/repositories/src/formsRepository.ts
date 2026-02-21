import {
  collection,
  query,
  where,
  getDocs,
  getDoc,
  setDoc,
  doc,
  serverTimestamp,
  deleteDoc
} from 'firebase/firestore'

import { db } from '@ipr-practice/firebase'
import { useAuth } from '@ipr-practice/stores'

const FORMS_COLLECTION = 'forms'

function requireUid() {
  const authStore = useAuth()
  const uid = authStore.user?.uid
  if (!uid) throw new Error('Not authenticated')
  return uid
}

export const formsRepository = {
  async getMyForms() {
    const uid = requireUid()

    const q = query(
      collection(db, FORMS_COLLECTION),
      where('ownerId', '==', uid)
    )

    const snap = await getDocs(q)
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
  },

  async getForm(formId: string) {
    const ref = doc(db, FORMS_COLLECTION, formId)
    const snap = await getDoc(ref)

    if (!snap.exists()) return null
    return { id: snap.id, ...snap.data() }
  },

  async saveForm(form: any) {
    const uid = requireUid()

    await setDoc(doc(db, FORMS_COLLECTION, form.id), {
      ...form,
      ownerId: uid,
      updatedAt: serverTimestamp(),
    })
  },

  async deleteForm(formId: string) {
    await deleteDoc(doc(db, FORMS_COLLECTION, formId))
  },
}
