import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key'

if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
  console.warn('⚠️ Supabase environment variables not found. Please create .env.local file with your Supabase credentials.')
  console.warn('📖 See setup-supabase.md for detailed instructions.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Database types for TypeScript support
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string
          role: 'user' | 'mentor' | 'admin'
          avatar_url: string | null
          phone: string | null
          date_of_birth: string | null
          gender: 'male' | 'female' | 'other' | 'prefer_not_to_say' | null
          university: string | null
          course: string | null
          year_of_study: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name: string
          role?: 'user' | 'mentor' | 'admin'
          avatar_url?: string | null
          phone?: string | null
          date_of_birth?: string | null
          gender?: 'male' | 'female' | 'other' | 'prefer_not_to_say' | null
          university?: string | null
          course?: string | null
          year_of_study?: number | null
        }
        Update: {
          id?: string
          email?: string
          full_name?: string
          role?: 'user' | 'mentor' | 'admin'
          avatar_url?: string | null
          phone?: string | null
          date_of_birth?: string | null
          gender?: 'male' | 'female' | 'other' | 'prefer_not_to_say' | null
          university?: string | null
          course?: string | null
          year_of_study?: number | null
        }
      }
      mentors: {
        Row: {
          id: string
          profile_id: string
          specialization: string[]
          experience_years: number
          qualifications: string[]
          bio: string | null
          hourly_rate: number | null
          availability_schedule: any | null
          rating: number
          total_sessions: number
          is_verified: boolean
          verification_documents: any | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          profile_id: string
          specialization: string[]
          experience_years?: number
          qualifications: string[]
          bio?: string | null
          hourly_rate?: number | null
          availability_schedule?: any | null
          rating?: number
          total_sessions?: number
          is_verified?: boolean
          verification_documents?: any | null
        }
        Update: {
          id?: string
          profile_id?: string
          specialization?: string[]
          experience_years?: number
          qualifications?: string[]
          bio?: string | null
          hourly_rate?: number | null
          availability_schedule?: any | null
          rating?: number
          total_sessions?: number
          is_verified?: boolean
          verification_documents?: any | null
        }
      }
      admins: {
        Row: {
          id: string
          profile_id: string
          admin_level: 'standard' | 'super' | 'system'
          permissions: any
          last_login: string | null
          login_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          profile_id: string
          admin_level?: 'standard' | 'super' | 'system'
          permissions?: any
          last_login?: string | null
          login_count?: number
        }
        Update: {
          id?: string
          profile_id?: string
          admin_level?: 'standard' | 'super' | 'system'
          permissions?: any
          last_login?: string | null
          login_count?: number
        }
      }
      user_data: {
        Row: {
          id: string
          profile_id: string
          mental_health_status: 'excellent' | 'good' | 'fair' | 'poor' | null
          preferred_mentor_gender: 'male' | 'female' | 'any' | null
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          emergency_contact_relation: string | null
          medical_conditions: string[] | null
          medications: string[] | null
          therapy_history: any | null
          goals: string[] | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          profile_id: string
          mental_health_status?: 'excellent' | 'good' | 'fair' | 'poor' | null
          preferred_mentor_gender?: 'male' | 'female' | 'any' | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relation?: string | null
          medical_conditions?: string[] | null
          medications?: string[] | null
          therapy_history?: any | null
          goals?: string[] | null
        }
        Update: {
          id?: string
          profile_id?: string
          mental_health_status?: 'excellent' | 'good' | 'fair' | 'poor' | null
          preferred_mentor_gender?: 'male' | 'female' | 'any' | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relation?: string | null
          medical_conditions?: string[] | null
          medications?: string[] | null
          therapy_history?: any | null
          goals?: string[] | null
        }
      }
    }
    Views: {
      user_roles: {
        Row: {
          id: string
          email: string
          full_name: string
          role: 'user' | 'mentor' | 'admin'
          role_specific_id: string | null
        }
      }
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row']
export type Enums<T extends keyof Database['public']['Enums']> = Database['public']['Enums'][T]
