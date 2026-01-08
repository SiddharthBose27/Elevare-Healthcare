'use client';

import React, { createContext, useContext } from 'react';
import { User, LoginCredentials, SignupData, UserType, AuthContextType } from '@/types/auth';
import { useAuth as useSupabaseAuth, AuthUser, SignupData as SupabaseSignupData } from '@/hooks/useAuth';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const supabaseAuth = useSupabaseAuth();

  // Convert Supabase user to our User type
  const convertSupabaseUser = (authUser: AuthUser | null): User | null => {
    if (!authUser || !authUser.email) return null;

    return {
      id: authUser.id,
      username: authUser.email.split('@')[0],
      email: authUser.email,
      userType: authUser.role || 'user',
      firstName: authUser.profile?.full_name?.split(' ')[0] || '',
      lastName: authUser.profile?.full_name?.split(' ').slice(1).join(' ') || '',
      createdAt: new Date(authUser.created_at),
      lastLogin: new Date()
    };
  };

  const login = async (credentials: LoginCredentials, userType: UserType) => {
    try {
      const result = await supabaseAuth.handleRoleLogin({
        email: credentials.email,
        password: credentials.password
      });

      if (result.success) {
        // Use the redirect path from the auth hook, or fallback to userType-based redirect
        const redirectPath = result.redirectPath || 
          (userType === 'user' ? '/user-home' : 
           userType === 'mentor' ? '/mentor-dashboard' : 
           '/admin-dashboard');
        
        console.log('Login successful, redirecting to:', redirectPath, 'for userType:', userType);
        console.log('Result from auth hook:', result);
        
        // Use router.push instead of window.location.href for better Next.js integration
        if (typeof window !== 'undefined') {
          // Add a small delay to ensure the login state is properly set
          setTimeout(() => {
            window.location.href = redirectPath;
          }, 100);
        }
      } else {
        throw new Error(result.error || 'Login failed');
      }
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Login failed');
    }
  };

  const signup = async (data: SignupData) => {
    try {
      const supabaseSignupData: SupabaseSignupData = {
        email: data.email,
        password: data.password,
        fullName: `${data.firstName} ${data.lastName}`,
        role: data.userType
      };

      const result = await supabaseAuth.handleRoleSignup(supabaseSignupData);

      if (result.success) {
        // Redirect based on user type
        const redirectPath = data.userType === 'user' ? '/user-home' : 
                            data.userType === 'mentor' ? '/mentor-dashboard' : 
                            '/admin-dashboard';
        window.location.href = redirectPath;
      } else {
        throw new Error(result.error || 'Signup failed');
      }
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Signup failed');
    }
  };

  const logout = async () => {
    try {
      await supabaseAuth.handleLogout();
    } catch (err) {
      console.error('Logout error:', err);
      // Force redirect even if logout fails
      window.location.href = '/auth';
    }
  };

  const value: AuthContextType = {
    user: convertSupabaseUser(supabaseAuth.user),
    login,
    signup,
    logout,
    isLoading: supabaseAuth.loading,
    error: supabaseAuth.error
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
