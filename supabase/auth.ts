import { supabase } from '../lib/supabase'

export async function login(email: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    
    if (error) {
      return { success: false, error: error.message }
    }
    
    return { success: true, user: data.user }
  } catch (error) {
    return { success: false, error: 'Đã xảy ra lỗi khi đăng nhập' }
  }
}

export async function register(email: string, password: string, full_name: string) {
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
      return { success: false, error: error.message }
    }
    
    return { success: true, user: data.user }
  } catch (error) {
    return { success: false, error: 'Đã xảy ra lỗi khi đăng ký' }
  }
}

export async function logout() {
  try {
    const { error } = await supabase.auth.signOut()
    
    if (error) {
      return { success: false, error: error.message }
    }
    
    return { success: true }
  } catch (error) {
    return { success: false, error: 'Đã xảy ra lỗi khi đăng xuất' }
  }
}

export async function getCurrentUser() {
  try {
    const { data: { user }, error } = await supabase.auth.getUser()
    
    if (error) {
      return { success: false, error: error.message, user: null }
    }
    
    return { success: true, user }
  } catch (error) {
    return { success: false, error: 'Đã xảy ra lỗi khi lấy thông tin người dùng', user: null }
  }
}
