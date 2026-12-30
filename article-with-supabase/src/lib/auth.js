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

export const SignUp = signUp
export const SignIn = signIn
export const SignOut = signOut