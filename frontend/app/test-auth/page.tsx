'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { LoginForm } from '@/components/auth/LoginForm';
import { SignupForm } from '@/components/auth/SignupForm';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';

const TestAuthPage: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [selectedRole, setSelectedRole] = useState<'user' | 'mentor' | 'admin'>('user');

  if (user) {
    return (
      <div className="min-h-screen bg-gray-100 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h1 className="text-3xl font-bold text-center mb-8">Authentication Test</h1>
            
            <div className="text-center mb-8">
              <h2 className="text-xl font-semibold mb-4">Welcome, {user.firstName}!</h2>
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                <p><strong>Status:</strong> Successfully authenticated</p>
                <p><strong>Role:</strong> {user.userType}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>User ID:</strong> {user.id}</p>
              </div>
              
              <button
                onClick={logout}
                className="bg-red-600 text-white px-6 py-2 rounded-md hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-4">Test Protected Routes:</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <ProtectedRoute allowedRoles={['user']}>
                  <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded">
                    <p className="font-semibold">User Route</p>
                    <p className="text-sm">Only users can see this</p>
                  </div>
                </ProtectedRoute>
                
                <ProtectedRoute allowedRoles={['mentor']}>
                  <div className="bg-purple-100 border border-purple-400 text-purple-700 px-4 py-3 rounded">
                    <p className="font-semibold">Mentor Route</p>
                    <p className="text-sm">Only mentors can see this</p>
                  </div>
                </ProtectedRoute>
                
                <ProtectedRoute allowedRoles={['admin']}>
                  <div className="bg-orange-100 border border-orange-400 text-orange-700 px-4 py-3 rounded">
                    <p className="font-semibold">Admin Route</p>
                    <p className="text-sm">Only admins can see this</p>
                  </div>
                </ProtectedRoute>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-center mb-8">Authentication Test</h1>
          
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Setup Instructions:</h2>
            <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-4">
              <p className="font-semibold">⚠️ Before testing, you need to:</p>
              <ol className="list-decimal list-inside mt-2 space-y-1">
                <li>Create a Supabase project at <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">supabase.com</a></li>
                <li>Run the SQL script from <code className="bg-gray-200 px-1 rounded">backend/supabase_setup.sql</code></li>
                <li>Create a <code className="bg-gray-200 px-1 rounded">.env.local</code> file with your Supabase credentials</li>
                <li>Restart the development server</li>
              </ol>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Role Selection:</h2>
            <div className="flex space-x-4 mb-4">
              {(['user', 'mentor', 'admin'] as const).map((role) => (
                <button
                  key={role}
                  onClick={() => setSelectedRole(role)}
                  className={`px-4 py-2 rounded-md transition-colors ${
                    selectedRole === role
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {role === 'user' ? 'Student' : role === 'mentor' ? 'Mentor' : 'Admin'}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Authentication Forms:</h2>
            <div className="flex space-x-4 mb-6">
              <button
                onClick={() => setActiveTab('login')}
                className={`px-4 py-2 rounded-md transition-colors ${
                  activeTab === 'login'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setActiveTab('signup')}
                className={`px-4 py-2 rounded-md transition-colors ${
                  activeTab === 'signup'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Signup
              </button>
            </div>

            {activeTab === 'login' ? (
              <LoginForm userType={selectedRole} />
            ) : (
              <SignupForm userType={selectedRole} />
            )}
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4">Test Data:</h2>
            <div className="bg-gray-100 p-4 rounded-md">
              <p className="text-sm text-gray-600 mb-2">You can use these test credentials (after setting up Supabase):</p>
              <div className="space-y-2 text-sm">
                <div><strong>Student:</strong> student@test.com / password123</div>
                <div><strong>Mentor:</strong> mentor@test.com / password123</div>
                <div><strong>Admin:</strong> admin@test.com / password123</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestAuthPage;
