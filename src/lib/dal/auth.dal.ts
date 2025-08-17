import 'server-only'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { headers } from 'next/headers'

export async function verifyRequest() {
  const headersList = await headers()
  const authorization = headersList.get('authorization')
  
  // Mobile token auth
  if (authorization?.startsWith('Bearer ')) {
    const token = authorization.split(' ')[1]
    const supabase = await createServerSupabaseClient()
    const { data: { user }, error } = await supabase.auth.getUser(token)
    
    if (error || !user) throw new Error('Unauthorized')
    return user
  }
  
  // Web session auth
  const supabase = await createServerSupabaseClient()
  const { data: { user }, error } = await supabase.auth.getUser()
  
  if (error || !user) throw new Error('Unauthorized')
  return user
}