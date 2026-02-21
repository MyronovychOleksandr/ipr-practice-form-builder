import { signInWithEmailAndPassword, onAuthStateChanged, signOut, User } from 'firebase/auth'
import { auth } from '@ipr-practice/firebase'

export const authRepository = {
  async login(email: string, password: string): Promise<User> {
    const res = await signInWithEmailAndPassword(auth, email, password)
    return res.user
  },

  async logout(): Promise<void> {
    await signOut(auth)
  },

  async getToken(user: User | null): Promise<string | null> {
    if (!user) return null
    return await user.getIdToken()
  },

  onAuthStateChanged(callback: (user: User | null) => void) {
    return onAuthStateChanged(auth, callback)
  },
}
