import { createContext, useContext, useEffect, useState } from 'react'
import { getUserProfile, onAuthChange } from '../lib/auth'

const AuthContext = createContext(null)

export function AuthContextProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const cleanUp = onAuthChange(async (authUser) => {
      setUser(authUser)

      if (!authUser) {
        setProfile(null)
        setIsLoading(false)
        return
      }

      try {
        const data = await getUserProfile(authUser.id)
        setProfile(data)
      } catch (err) {
        console.error(err)
        setProfile(null)
      } finally {
        setIsLoading(false)
      }
    })

    return () => cleanUp()
  }, [])

  const value = { user,
     profile,
      isLoading, 
      setIsLoading }

  return <AuthContext.Provider value={value}>
    {children}
  </AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}