import supabase from './supabase.js'

export async function SignUp(email, password, username = '') {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { username },
    },
  })

  if (error) {
    console.error('SignUp error:', error.message)
    return { data: null, error }
  }

  console.log('SignUp success:', data)
  return { data, error: null }
}

export async function SignIn(email, password) {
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
