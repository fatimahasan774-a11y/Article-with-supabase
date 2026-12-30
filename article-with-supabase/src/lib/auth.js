import supabase from './supabase.js'

export async function signUp(email, password, username = '') {
  const displayName = username.trim() || email.split('@')[0]

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { username: displayName },
      emailRedirectTo: `${window.location.origin}/signin`,
    },
  })

  if (error) {
    console.error('SignUp error:', error.message)
    return { data: null, error }
  }

  return { data, error: null }
}

export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    console.error('SignIn error:', error.message)
    return { data: null, error }
  }

  return { data, error: null }
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  return { error }
}

export async function getUserProfile(userId) {
  if (!userId) return null

  const { data, error } = await supabase
    .from('users')
    .select('id, username, avatar_url, updated_at')
    .eq('id', userId)
    .single()

  if (error) {
    console.error('getUserProfile error:', error.message)
    return null
  }

  return data
}

export function onAuthChange(callback) {
  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session?.user ?? null)
  })

  return () => {
    subscription.unsubscribe()
  }
}

export const SignUp = signUp
export const SignIn = signIn
export const SignOut = signOut