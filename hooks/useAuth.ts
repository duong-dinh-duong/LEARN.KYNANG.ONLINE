
'use client'

import { useState, useEffect } from 'react'
import { User } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      setLoading(false)
    }

    getUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setUser(session?.user ?? null)
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const login = async (email: string, password: string) => {
    setLoading(true)
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      
      if (error) {
        setLoading(false)
        return { success: false, error: error.message }
      }
      
      setLoading(false)
      return { success: true, user: data.user }
    } catch (error) {
      setLoading(false)
      return { success: false, error: 'Đã xảy ra lỗi khi đăng nhập' }
    }
  }

  const register = async (email: string, password: string, full_name: string) => {
    setLoading(true)
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name,
          }
        }
      })
      
      if (error) {
        setLoading(false)
        return { success: false, error: error.message }
      }
      
      setLoading(false)
      return { success: true, user: data.user }
    } catch (error) {
      setLoading(false)
      return { success: false, error: 'Đã xảy ra lỗi khi đăng ký' }
    }
  }

  const logout = async () => {
    setLoading(true)
    try {
      const { error } = await supabase.auth.signOut()
      
      if (error) {
        setLoading(false)
        return { success: false, error: error.message }
      }
      
      setLoading(false)
      return { success: true }
    } catch (error) {
      setLoading(false)
      return { success: false, error: 'Đã xảy ra lỗi khi đăng xuất' }
    }
  }

  return {
    user,
    loading,
    login,
    register,
    logout
  }
}
