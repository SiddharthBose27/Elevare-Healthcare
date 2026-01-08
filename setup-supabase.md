# Supabase Setup Guide for Elevare

## Quick Setup Steps

### 1. Create Supabase Project
1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project" or "New Project"
3. Choose your organization
4. Enter project details:
   - **Name**: `elevare-mental-health`
   - **Database Password**: Choose a strong password (save this!)
   - **Region**: Choose closest to your users
5. Click "Create new project"
6. Wait for the project to be created (2-3 minutes)

### 2. Get Your Credentials
1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy the following values:
   - **Project URL** (looks like: `https://your-project-id.supabase.co`)
   - **anon public** key (starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)

### 3. Set Up Database
1. In your Supabase dashboard, go to **SQL Editor**
2. Click "New query"
3. Copy the entire contents of `backend/supabase_setup.sql`
4. Paste it into the SQL editor
5. Click "Run" to execute the script
6. You should see "Elevare database setup completed successfully!" message

### 4. Configure Environment Variables
1. In your `frontend/` directory, create a file called `.env.local`
2. Add the following content (replace with your actual values):

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_actual_anon_key_here
```

### 5. Test Authentication
1. Restart your development server:
   ```bash
   cd frontend
   npm run dev
   ```
2. Go to `http://localhost:3000/test-auth`
3. Try creating accounts for each role (user, mentor, admin)
4. Test the login functionality

## Database Schema Overview

The setup script creates these main tables:

- **profiles** - Main user table with role information
- **mentors** - Mentor-specific data (specializations, experience, etc.)
- **admins** - Admin-specific data (permissions, admin level)
- **user_data** - User-specific data (mental health status, preferences)
- **sessions** - Booking sessions between users and mentors
- **assessments** - Mental health assessments (PHQ9, GAD7, GHQ)

## Security Features

- **Row Level Security (RLS)** enabled on all tables
- **Role-based access policies** for data protection
- **Automatic profile creation** when users sign up
- **Secure authentication** with Supabase Auth

## Troubleshooting

### Common Issues:

1. **"Missing Supabase environment variables"**
   - Make sure `.env.local` exists in the `frontend/` directory
   - Check that the variable names are exactly as shown above
   - Restart your development server after creating the file

2. **"Permission denied" errors**
   - Make sure you ran the complete SQL script
   - Check that RLS policies were created correctly
   - Verify your Supabase project is active

3. **Authentication not working**
   - Check that your Supabase URL and key are correct
   - Make sure email confirmations are disabled for testing (in Supabase Auth settings)
   - Check browser console for error messages

### Getting Help:

- Check the Supabase logs in your dashboard
- Use browser dev tools to inspect network requests
- Verify database policies in Supabase dashboard
- Test authentication flows step by step

## Next Steps

Once authentication is working:

1. **Create UI components** for your login/signup forms
2. **Add form validation** and error handling
3. **Implement protected routes** based on user roles
4. **Add session booking** functionality
5. **Create mental health assessments**
6. **Set up email templates** for authentication flows

Your Elevare platform is now ready for development! 🚀
