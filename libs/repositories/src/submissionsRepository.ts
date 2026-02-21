import { collection, addDoc, query, where, getDocs, orderBy, limit, serverTimestamp, doc, getDoc } from 'firebase/firestore'
import { db } from '@ipr-practice/firebase'

const SUBMISSIONS_COLLECTION = 'submission'
const FORMS_COLLECTION = 'forms'

export const submissionsRepository = {
  async submitForm(formId: string, values: Record<string, any>) {
    await addDoc(collection(db, SUBMISSIONS_COLLECTION), {
      formId,
      answers: values,
      createdAt: serverTimestamp(),
    })
  },

  async getFormMeta(formId: string) {
    const submissionsRef = collection(db, SUBMISSIONS_COLLECTION)

    const countSnap = await getDocs(query(submissionsRef, where('formId', '==', formId)))
    const lastSnap = await getDocs(
      query(submissionsRef, where('formId', '==', formId), orderBy('createdAt', 'desc'), limit(1))
    )

    return {
      submissionsCount: countSnap.size,
      lastSubmittedAt: lastSnap.docs[0]?.data()?.createdAt ?? null,
    }
  },

  async getFormSubmissions(formId: string) {
    const submissionsRef = collection(db, SUBMISSIONS_COLLECTION)
    const q = query(submissionsRef, where('formId', '==', formId), orderBy('createdAt', 'desc'))
    const snap = await getDocs(q)
    return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  },

  async getFormQuestions(formId: string) {
    const formSnap = await getDoc(doc(db, FORMS_COLLECTION, formId))
    if (!formSnap.exists()) return []
    const data = formSnap.data()
    return data.questions || []
  },
}
