import { useState, useEffect } from 'react'
import { User, Session, AuthError } from '@supabase/supabase-js'
import { supabase, Tables } from '../lib/supabaseClient'
import { useRouter } from 'next/navigation'

export interface AuthUser extends User {
  role?: 'user' | 'mentor' | 'admin'
  profile?: Tables<'profiles'>
}

export interface AuthState {
  user: AuthUser | null
  session: Session | null
  loading: boolean
  error: string | null
}

export interface SignupData {
  email: string
  password: string
  fullName: string
  role: 'user' | 'mentor' | 'admin'
  // Optional fields for role-specific data
  specialization?: string[]
  qualifications?: string[]
  experienceYears?: number
  adminLevel?: 'standard' | 'super' | 'system'
}

export interface LoginData {
  email: string
  password: string
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    session: null,
    loading: true,
    error: null
  })
  const router = useRouter()

  // Initialize auth state
  useEffect(() => {
    // Get initial session
    const getInitialSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession()
        
        if (error) {
          console.error('Error getting session:', error)
          setAuthState(prev => ({ ...prev, loading: false, error: error.message }))
          return
        }

        if (session?.user) {
          await fetchUserProfile(session.user)
        } else {
          setAuthState(prev => ({ ...prev, loading: false }))
        }
      } catch (error) {
        console.error('Error in getInitialSession:', error)
        setAuthState(prev => ({ 
          ...prev, 
          loading: false, 
          error: error instanceof Error ? error.message : 'Unknown error' 
        }))
      }
    }

    getInitialSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth state changed:', event, session?.user?.id)
        
        if (session?.user) {
          await fetchUserProfile(session.user)
        } else {
          setAuthState({
            user: null,
            session: null,
            loading: false,
            error: null
          })
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  // Fetch user profile with role information
  const fetchUserProfile = async (user: User) => {
    try {
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (error) {
        console.error('Error fetching profile:', error)
        // If profile doesn't exist, create a basic one
        if (error.code === 'PGRST116') {
          const { data: newProfile, error: insertError } = await supabase
            .from('profiles')
            .insert({
              id: user.id,
              email: user.email || '',
              full_name: user.user_metadata?.full_name || user.email?.split('@')[0] || 'User',
              role: user.user_metadata?.role || 'user'
            })
            .select()
            .single()

          if (insertError) {
            console.error('Error creating profile:', insertError)
            setAuthState(prev => ({ 
              ...prev, 
              loading: false, 
              error: 'Failed to create user profile' 
            }))
            return
          }

          const authUser: AuthUser = {
            ...user,
            role: newProfile.role,
            profile: newProfile
          }

          setAuthState({
            user: authUser,
            session: await supabase.auth.getSession().then(({ data }) => data.session),
            loading: false,
            error: null
          })
          return
        }

        setAuthState(prev => ({ 
          ...prev, 
          loading: false, 
          error: error.message 
        }))
        return
      }

      const authUser: AuthUser = {
        ...user,
        role: profile.role,
        profile: profile
      }

      setAuthState({
        user: authUser,
        session: await supabase.auth.getSession().then(({ data }) => data.session),
        loading: false,
        error: null
      })
    } catch (error) {
      console.error('Error in fetchUserProfile:', error)
      setAuthState(prev => ({ 
        ...prev, 
        loading: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      }))
    }
  }

  // Handle role-based signup
  const handleRoleSignup = async (signupData: SignupData): Promise<{ success: boolean; error?: string }> => {
    try {
      setAuthState(prev => ({ ...prev, loading: true, error: null }))

      // Prepare metadata for role-specific data
      const metadata: any = {
        full_name: signupData.fullName,
        role: signupData.role
      }

      // Add role-specific metadata
      if (signupData.role === 'mentor') {
        metadata.specialization = signupData.specialization?.join(',') || 'general'
        metadata.qualifications = signupData.qualifications?.join(',') || ''
        metadata.experience_years = signupData.experienceYears || 0
      } else if (signupData.role === 'admin') {
        metadata.admin_level = signupData.adminLevel || 'standard'
      }

      const { data, error } = await supabase.auth.signUp({
        email: signupData.email,
        password: signupData.password,
        options: {
          data: metadata
        }
      })

      if (error) {
        setAuthState(prev => ({ ...prev, loading: false, error: error.message }))
        return { success: false, error: error.message }
      }

      if (data.user && !data.user.email_confirmed_at) {
        setAuthState(prev => ({ ...prev, loading: false }))
        return { 
          success: true, 
          error: 'Please check your email to confirm your account before signing in.' 
        }
      }

      return { success: true }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      setAuthState(prev => ({ ...prev, loading: false, error: errorMessage }))
      return { success: false, error: errorMessage }
    }
  }

  // Handle role-based login
  const handleRoleLogin = async (loginData: LoginData): Promise<{ success: boolean; redirectPath?: string; error?: string }> => {
    try {
      setAuthState(prev => ({ ...prev, loading: true, error: null }))

      // Add timeout to prevent infinite loading
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Login timeout')), 10000)
      )

      const loginPromise = supabase.auth.signInWithPassword({
        email: loginData.email,
        password: loginData.password
      })

      const { data, error } = await Promise.race([loginPromise, timeoutPromise]) as any

      if (error) {
        setAuthState(prev => ({ ...prev, loading: false, error: error.message }))
        return { success: false, error: error.message }
      }

      if (data.user) {
        console.log('User data:', data.user)
        console.log('User metadata:', data.user.user_metadata)
        
        // Get role from user metadata first (from signup)
        let userRole = data.user.user_metadata?.role || 'user'
        console.log('Initial role from metadata:', userRole)
        
        // Try to fetch role from profiles table as backup
        try {
          const profilePromise = supabase
            .from('profiles')
            .select('role')
            .eq('id', data.user.id)
            .single()

          const { data: profile, error: profileError } = await Promise.race([
            profilePromise,
            new Promise((_, reject) => 
              setTimeout(() => reject(new Error('Profile fetch timeout')), 3000)
            )
          ]) as any

          if (!profileError && profile?.role) {
            userRole = profile.role
            console.log('Role from database:', userRole)
          } else {
            console.log('Profile fetch error or no role, using metadata role:', userRole, profileError)
          }
        } catch (profileError) {
          console.log('Profile fetch failed, using metadata role:', userRole, profileError)
        }

        // Determine redirect path based on role
        let redirectPath: string
        switch (userRole) {
          case 'user':
            redirectPath = '/user-home'
            break
          case 'mentor':
            redirectPath = '/mentor-dashboard'
            break
          case 'admin':
            redirectPath = '/admin-dashboard'
            break
          default:
            console.log('Unknown role, defaulting to user:', userRole)
            redirectPath = '/user-home'
        }

        console.log('Final decision - Redirecting to:', redirectPath, 'for role:', userRole)
        setAuthState(prev => ({ ...prev, loading: false }))
        
        // Ensure the user state is properly set before returning
        const authUser: AuthUser = {
          ...data.user,
          role: userRole,
          profile: { role: userRole } as any
        }
        
        setAuthState({
          user: authUser,
          session: data.session,
          loading: false,
          error: null
        })
        
        return { success: true, redirectPath }
      }

      return { success: false, error: 'Login failed' }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      setAuthState(prev => ({ ...prev, loading: false, error: errorMessage }))
      return { success: false, error: errorMessage }
    }
  }

  // Handle logout
  const handleLogout = async (): Promise<{ success: boolean; error?: string }> => {
    try {
      setAuthState(prev => ({ ...prev, loading: true, error: null }))

      const { error } = await supabase.auth.signOut()

      if (error) {
        setAuthState(prev => ({ ...prev, loading: false, error: error.message }))
        return { success: false, error: error.message }
      }

      setAuthState({
        user: null,
        session: null,
        loading: false,
        error: null
      })

      router.push('/')
      return { success: true }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      setAuthState(prev => ({ ...prev, loading: false, error: errorMessage }))
      return { success: false, error: errorMessage }
    }
  }

  // Update user profile
  const updateProfile = async (updates: Partial<Tables<'profiles'>>): Promise<{ success: boolean; error?: string }> => {
    try {
      if (!authState.user) {
        return { success: false, error: 'No user logged in' }
      }

      const { error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', authState.user.id)

      if (error) {
        return { success: false, error: error.message }
      }

      // Refresh user profile
      await fetchUserProfile(authState.user)
      return { success: true }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      return { success: false, error: errorMessage }
    }
  }

  // Check if user has specific role
  const hasRole = (role: 'user' | 'mentor' | 'admin'): boolean => {
    return authState.user?.role === role
  }

  // Check if user is admin
  const isAdmin = (): boolean => {
    return hasRole('admin')
  }

  // Check if user is mentor
  const isMentor = (): boolean => {
    return hasRole('mentor')
  }

  // Check if user is regular user
  const isUser = (): boolean => {
    return hasRole('user')
  }

  return {
    ...authState,
    handleRoleSignup,
    handleRoleLogin,
    handleLogout,
    updateProfile,
    hasRole,
    isAdmin,
    isMentor,
    isUser,
    refreshProfile: () => authState.user && fetchUserProfile(authState.user)
  }
}

// Helper function to get redirect path for role
export const getRedirectPathForRole = (role: 'user' | 'mentor' | 'admin'): string => {
  switch (role) {
    case 'user':
      return '/user-home'
    case 'mentor':
      return '/mentor-dashboard'
    case 'admin':
      return '/admin-dashboard'
    default:
      return '/user-home'
  }
}

// Helper function to validate role
export const isValidRole = (role: string): role is 'user' | 'mentor' | 'admin' => {
  return ['user', 'mentor', 'admin'].includes(role)
}
