# Elevare Mental Health Platform - Setup Instructions

## Complete Database + Frontend Implementation

This implementation provides a complete three-tier user system with Supabase backend and Next.js frontend.

## 🗄️ Database Setup (Supabase)

### Step 1: Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Note down your project URL and anonymous key

### Step 2: Run Database Setup Script
1. Open your Supabase project dashboard
2. Go to the SQL Editor
3. Copy and paste the entire contents of `backend/supabase_setup.sql`
4. Run the script to create all tables, functions, triggers, and policies

### Step 3: Configure Authentication
1. In Supabase dashboard, go to Authentication > Settings
2. Enable email confirmations (recommended for production)
3. Configure your site URL (e.g., `http://localhost:3000` for development)

## 🚀 Frontend Setup (Next.js)

### Step 1: Install Dependencies
The Supabase client is already installed. If you need to reinstall:
```bash
cd frontend
npm install @supabase/supabase-js
```

### Step 2: Environment Variables
Create a `.env.local` file in the `frontend/` directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

**Example:**
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Step 3: Start Development Server
```bash
cd frontend
npm run dev
```

## 📁 File Structure

### Backend Files
- `backend/supabase_setup.sql` - Complete database setup script

### Frontend Files
- `frontend/lib/supabaseClient.ts` - Supabase client configuration with TypeScript types
- `frontend/hooks/useAuth.ts` - Authentication hook with role-based functions
- `frontend/lib/auth-context.tsx` - Updated auth context using Supabase

## 🔐 Authentication Features

### Role-Based Signup
```typescript
const signupData = {
  email: 'user@example.com',
  password: 'password123',
  fullName: 'John Doe',
  role: 'user' | 'mentor' | 'admin',
  // Optional role-specific data
  specialization: ['anxiety', 'depression'], // for mentors
  qualifications: ['PhD Psychology'], // for mentors
  adminLevel: 'standard' // for admins
}
```

### Role-Based Login
```typescript
const loginData = {
  email: 'user@example.com',
  password: 'password123'
}
// Automatically redirects based on user role:
// - 'user' -> '/user-home'
// - 'mentor' -> '/mentor-dashboard'  
// - 'admin' -> '/admin-dashboard'
```

### Authentication Hook Usage
```typescript
import { useAuth } from '@/hooks/useAuth'

const { 
  user, 
  loading, 
  error, 
  handleRoleSignup, 
  handleRoleLogin, 
  handleLogout,
  hasRole,
  isAdmin,
  isMentor,
  isUser 
} = useAuth()
```

## 🗃️ Database Schema

### Core Tables
- **profiles** - Main user table linked to auth.users
- **mentors** - Mentor-specific data (specializations, experience, etc.)
- **admins** - Admin-specific data (permissions, admin level, etc.)
- **user_data** - User-specific data (mental health status, preferences, etc.)

### Additional Tables
- **sessions** - Booking sessions between users and mentors
- **assessments** - Mental health assessments (PHQ9, GAD7, GHQ)

### Security Features
- Row Level Security (RLS) enabled on all tables
- Role-based access policies
- Automatic profile creation on user signup
- Secure role-specific data handling

## 🚦 Getting Started

1. **Set up Supabase project** and run the SQL script
2. **Configure environment variables** in frontend/.env.local
3. **Start the development server** with `npm run dev`
4. **Test authentication** by creating accounts for each role type

## 🔧 Customization

### Adding New User Fields
1. Update the `profiles` table in the SQL script
2. Update TypeScript types in `supabaseClient.ts`
3. Update the auth hook if needed

### Adding New Roles
1. Update the CHECK constraint in the `profiles` table
2. Create new role-specific tables
3. Update the `handle_new_user()` function
4. Update TypeScript types and auth logic

## 🐛 Troubleshooting

### Common Issues
1. **Permission denied errors** - Make sure RLS policies are correctly set up
2. **Environment variables not loading** - Check `.env.local` file location and syntax
3. **Authentication not working** - Verify Supabase URL and keys are correct
4. **Role not being set** - Check that metadata is being passed correctly in signup

### Debug Tips
- Check Supabase logs in the dashboard
- Use browser dev tools to inspect network requests
- Verify database policies in Supabase dashboard
- Test authentication flows step by step

## 📚 Next Steps

1. **Implement UI components** for login/signup forms
2. **Add form validation** and error handling
3. **Create protected routes** based on user roles
4. **Implement session management** and booking features
5. **Add mental health assessment** functionality
6. **Set up email templates** for authentication flows

This implementation provides a solid foundation for your Elevare mental health platform with proper authentication, role management, and database structure.
