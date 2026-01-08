'use client';

import React from 'react';
import { useAuth } from '@/lib/auth-context';

const DebugAuthPage: React.FC = () => {
  const { user, isLoading, error } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Authentication Debug</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
          <div>
            <h2 className="text-xl font-semibold mb-2">Current State:</h2>
            <p><strong>Loading:</strong> {isLoading ? 'Yes' : 'No'}</p>
            <p><strong>Error:</strong> {error || 'None'}</p>
            <p><strong>User:</strong> {user ? JSON.stringify(user, null, 2) : 'Not logged in'}</p>
          </div>
          
          <div>
            <h2 className="text-xl font-semibold mb-2">Available Routes:</h2>
            <div className="space-y-2">
              <a href="/auth/user" className="block text-blue-600 hover:underline">User Login</a>
              <a href="/auth/mentor" className="block text-blue-600 hover:underline">Mentor Login</a>
              <a href="/auth/admin" className="block text-blue-600 hover:underline">Admin Login</a>
              <a href="/user-home" className="block text-blue-600 hover:underline">User Dashboard</a>
              <a href="/mentor-dashboard" className="block text-blue-600 hover:underline">Mentor Dashboard</a>
              <a href="/admin-dashboard" className="block text-blue-600 hover:underline">Admin Dashboard</a>
            </div>
          </div>
          
          <div>
            <h2 className="text-xl font-semibold mb-2">Test Actions:</h2>
            <button 
              onClick={() => {
                console.log('Current auth state:', { user, isLoading, error });
                console.log('User role:', user?.userType);
                console.log('User metadata:', user);
              }}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Log Auth State to Console
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DebugAuthPage;
