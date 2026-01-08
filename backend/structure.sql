-- Elevare Mental Health Platform - Database Setup
-- This script sets up the complete database structure for the three-tier user system

-- 1. Create profiles table (main user table linked to auth.users)
CREATE TABLE IF NOT EXISTS profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'mentor', 'admin')),
    avatar_url TEXT,
    phone TEXT,
    date_of_birth DATE,
    gender TEXT CHECK (gender IN ('male', 'female', 'other', 'prefer_not_to_say')),
    university TEXT,
    course TEXT,
    year_of_study INTEGER CHECK (year_of_study >= 1 AND year_of_study <= 5),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Create mentors table (mentor-specific data)
CREATE TABLE IF NOT EXISTS mentors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE UNIQUE NOT NULL,
    specialization TEXT[] NOT NULL, -- Array of specializations like ['anxiety', 'depression', 'stress']
    experience_years INTEGER NOT NULL DEFAULT 0,
    qualifications TEXT[] NOT NULL, -- Array of qualifications
    bio TEXT,
    hourly_rate DECIMAL(10,2),
    availability_schedule JSONB, -- Store availability as JSON
    rating DECIMAL(3,2) DEFAULT 0.0 CHECK (rating >= 0.0 AND rating <= 5.0),
    total_sessions INTEGER DEFAULT 0,
    is_verified BOOLEAN DEFAULT FALSE,
    verification_documents JSONB, -- Store verification documents metadata
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Create admins table (admin-specific data)
CREATE TABLE IF NOT EXISTS admins (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE UNIQUE NOT NULL,
    admin_level TEXT NOT NULL DEFAULT 'standard' CHECK (admin_level IN ('standard', 'super', 'system')),
    permissions JSONB DEFAULT '{}', -- Store permissions as JSON
    last_login TIMESTAMP WITH TIME ZONE,
    login_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Create user_data table (user-specific data)
CREATE TABLE IF NOT EXISTS user_data (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE UNIQUE NOT NULL,
    mental_health_status TEXT CHECK (mental_health_status IN ('excellent', 'good', 'fair', 'poor')),
    preferred_mentor_gender TEXT CHECK (preferred_mentor_gender IN ('male', 'female', 'any')),
    emergency_contact_name TEXT,
    emergency_contact_phone TEXT,
    emergency_contact_relation TEXT,
    medical_conditions TEXT[],
    medications TEXT[],
    therapy_history JSONB, -- Store therapy history as JSON
    goals TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Create sessions table (for booking sessions between users and mentors)
CREATE TABLE IF NOT EXISTS sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    mentor_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    session_type TEXT NOT NULL CHECK (session_type IN ('individual', 'group', 'emergency')),
    status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'ongoing', 'completed', 'cancelled', 'no_show')),
    scheduled_at TIMESTAMP WITH TIME ZONE NOT NULL,
    duration_minutes INTEGER NOT NULL DEFAULT 60,
    meeting_link TEXT,
    notes TEXT,
    feedback_rating INTEGER CHECK (feedback_rating >= 1 AND feedback_rating <= 5),
    feedback_text TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Create assessments table (for storing mental health assessments)
CREATE TABLE IF NOT EXISTS assessments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    assessment_type TEXT NOT NULL CHECK (assessment_type IN ('PHQ9', 'GAD7', 'GHQ', 'custom')),
    score INTEGER NOT NULL,
    max_score INTEGER NOT NULL,
    interpretation TEXT,
    recommendations TEXT[],
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. Create function to handle new user registration
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO profiles (id, email, full_name, role)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
        COALESCE(NEW.raw_user_meta_data->>'role', 'user')
    );
    
    -- Insert into role-specific table based on role
    IF COALESCE(NEW.raw_user_meta_data->>'role', 'user') = 'mentor' THEN
        INSERT INTO mentors (profile_id, specialization, qualifications)
        VALUES (
            NEW.id,
            COALESCE(string_to_array(NEW.raw_user_meta_data->>'specialization', ','), ARRAY['general']),
            COALESCE(string_to_array(NEW.raw_user_meta_data->>'qualifications', ','), ARRAY[''])
        );
    ELSIF COALESCE(NEW.raw_user_meta_data->>'role', 'user') = 'admin' THEN
        INSERT INTO admins (profile_id, admin_level)
        VALUES (
            NEW.id,
            COALESCE(NEW.raw_user_meta_data->>'admin_level', 'standard')
        );
    ELSE
        -- Default to user_data for 'user' role
        INSERT INTO user_data (profile_id)
        VALUES (NEW.id);
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 8. Create trigger to automatically handle new user registration
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- 9. Enable Row Level Security (RLS) on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE mentors ENABLE ROW LEVEL SECURITY;
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;

-- 10. Create RLS policies for profiles table
CREATE POLICY "Users can view their own profile" ON profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles" ON profiles
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM admins 
            WHERE admins.profile_id = auth.uid()
        )
    );

-- 11. Create RLS policies for mentors table
CREATE POLICY "Mentors can view their own data" ON mentors
    FOR SELECT USING (auth.uid() = profile_id);

CREATE POLICY "Mentors can update their own data" ON mentors
    FOR UPDATE USING (auth.uid() = profile_id);

CREATE POLICY "Users can view mentor profiles" ON mentors
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage all mentors" ON mentors
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM admins 
            WHERE admins.profile_id = auth.uid()
        )
    );

-- 12. Create RLS policies for admins table
CREATE POLICY "Admins can view their own data" ON admins
    FOR SELECT USING (auth.uid() = profile_id);

CREATE POLICY "Super admins can view all admin data" ON admins
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM admins 
            WHERE admins.profile_id = auth.uid() 
            AND admins.admin_level IN ('super', 'system')
        )
    );

-- 13. Create RLS policies for user_data table
CREATE POLICY "Users can view their own data" ON user_data
    FOR SELECT USING (auth.uid() = profile_id);

CREATE POLICY "Users can update their own data" ON user_data
    FOR UPDATE USING (auth.uid() = profile_id);

CREATE POLICY "Admins can view all user data" ON user_data
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM admins 
            WHERE admins.profile_id = auth.uid()
        )
    );

-- 14. Create RLS policies for sessions table
CREATE POLICY "Users can view their own sessions" ON sessions
    FOR SELECT USING (auth.uid() = user_id OR auth.uid() = mentor_id);

CREATE POLICY "Users can create sessions" ON sessions
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Mentors can update sessions they're involved in" ON sessions
    FOR UPDATE USING (auth.uid() = mentor_id);

CREATE POLICY "Admins can manage all sessions" ON sessions
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM admins 
            WHERE admins.profile_id = auth.uid()
        )
    );

-- 15. Create RLS policies for assessments table
CREATE POLICY "Users can view their own assessments" ON assessments
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own assessments" ON assessments
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all assessments" ON assessments
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM admins 
            WHERE admins.profile_id = auth.uid()
        )
    );

-- 16. Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_profiles_role ON profiles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);
CREATE INDEX IF NOT EXISTS idx_mentors_profile_id ON mentors(profile_id);
CREATE INDEX IF NOT EXISTS idx_admins_profile_id ON admins(profile_id);
CREATE INDEX IF NOT EXISTS idx_user_data_profile_id ON user_data(profile_id);
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_mentor_id ON sessions(mentor_id);
CREATE INDEX IF NOT EXISTS idx_sessions_status ON sessions(status);
CREATE INDEX IF NOT EXISTS idx_assessments_user_id ON assessments(user_id);
CREATE INDEX IF NOT EXISTS idx_assessments_type ON assessments(assessment_type);

-- 17. Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 18. Create triggers to automatically update updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_mentors_updated_at BEFORE UPDATE ON mentors
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_admins_updated_at BEFORE UPDATE ON admins
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_data_updated_at BEFORE UPDATE ON user_data
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_sessions_updated_at BEFORE UPDATE ON sessions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 19. Insert sample data (optional - remove in production)
-- Sample admin user (you'll need to create this user through Supabase Auth first)
-- INSERT INTO profiles (id, email, full_name, role) VALUES 
-- ('00000000-0000-0000-0000-000000000000', 'admin@elevare.com', 'System Admin', 'admin');

-- INSERT INTO admins (profile_id, admin_level) VALUES 
-- ('00000000-0000-0000-0000-000000000000', 'system');

-- 20. Create view for easy user role checking
CREATE OR REPLACE VIEW user_roles AS
SELECT 
    p.id,
    p.email,
    p.full_name,
    p.role,
    CASE 
        WHEN p.role = 'mentor' THEN m.id
        WHEN p.role = 'admin' THEN a.id
        WHEN p.role = 'user' THEN ud.id
        ELSE NULL
    END as role_specific_id
FROM profiles p
LEFT JOIN mentors m ON p.id = m.profile_id
LEFT JOIN admins a ON p.id = a.profile_id
LEFT JOIN user_data ud ON p.id = ud.profile_id;

-- Grant access to the view
GRANT SELECT ON user_roles TO authenticated;

-- Success message
SELECT 'Elevare database setup completed successfully!' as message;
