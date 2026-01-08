'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

const MentorDashboardPage: React.FC = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedTimeRange, setSelectedTimeRange] = useState('week');

  // Sample mentor data
  const mentorData = {
    name: "Dr. Sarah Johnson",
    role: "Mental Health Mentor",
    avatar: "SJ",
    totalStudents: 47,
    activeSessions: 12,
    completedSessions: 156,
    rating: 4.8
  };

  // Session requests
  const sessionRequests = [
    {
      id: 1,
      studentName: "Anonymous Student",
      studentId: "STU001",
      sessionType: "Individual Counseling",
      requestedTime: "2024-12-20T14:00:00",
      duration: "45 minutes",
      reason: "Anxiety management techniques",
      urgency: "Medium",
      testScores: {
        phq9: 12,
        gad7: 8,
        ghq: 18
      }
    },
    {
      id: 2,
      studentName: "Anonymous Peer",
      studentId: "STU002",
      sessionType: "Group Session",
      requestedTime: "2024-12-21T10:00:00",
      duration: "60 minutes",
      reason: "Study stress and time management",
      urgency: "High",
      testScores: {
        phq9: 15,
        gad7: 12,
        ghq: 22
      }
    },
    {
      id: 3,
      studentName: "Anonymous User",
      studentId: "STU003",
      sessionType: "Crisis Support",
      requestedTime: "2024-12-19T16:30:00",
      duration: "30 minutes",
      reason: "Immediate support needed",
      urgency: "Critical",
      testScores: {
        phq9: 22,
        gad7: 18,
        ghq: 28
      }
    }
  ];

  // Accepted sessions
  const acceptedSessions = [
    {
      id: 1,
      studentName: "Anonymous Student",
      sessionType: "Individual Counseling",
      scheduledTime: "2024-12-20T14:00:00",
      duration: "45 minutes",
      status: "Upcoming",
      testScores: {
        phq9: 8,
        gad7: 6,
        ghq: 15
      }
    },
    {
      id: 2,
      studentName: "Anonymous Peer",
      sessionType: "Group Session",
      scheduledTime: "2024-12-21T10:00:00",
      duration: "60 minutes",
      status: "Upcoming",
      testScores: {
        phq9: 11,
        gad7: 9,
        ghq: 19
      }
    }
  ];

  // Student analytics data
  const studentAnalytics = {
    totalStudents: 47,
    activeStudents: 32,
    newStudents: 8,
    completedAssessments: 156,
    averageImprovement: 23
  };

  // Test score trends (sample data)
  const testTrends = [
    { month: 'Jan', phq9: 12, gad7: 10, ghq: 18 },
    { month: 'Feb', phq9: 11, gad7: 9, ghq: 17 },
    { month: 'Mar', phq9: 10, gad7: 8, ghq: 16 },
    { month: 'Apr', phq9: 9, gad7: 7, ghq: 15 },
    { month: 'May', phq9: 8, gad7: 6, ghq: 14 },
    { month: 'Jun', phq9: 7, gad7: 5, ghq: 13 }
  ];

  const handleAcceptSession = (sessionId: number) => {
    console.log(`Accepted session ${sessionId}`);
  };

  const handleRejectSession = (sessionId: number) => {
    console.log(`Rejected session ${sessionId}`);
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'Critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'High': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-green-100 text-green-800 border-green-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Upcoming': return 'bg-blue-100 text-blue-800';
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Cancelled': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-[#f0fdfa]">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-teal-600 to-accent-600 shadow-sm">
                <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </div>
              <span className="text-2xl font-bold font-poppins bg-gradient-to-r from-teal-600 to-accent-600 bg-clip-text text-transparent">
                Elevare
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-teal-600 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </button>
              <button className="p-2 text-gray-600 hover:text-teal-600 transition-colors relative">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4.5 19.5h9a2 2 0 002-2v-9a2 2 0 00-2-2h-9a2 2 0 00-2 2v9a2 2 0 002 2z" />
                </svg>
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-accent-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">{mentorData.avatar}</span>
                </div>
                <div className="hidden md:block">
                  <div className="text-sm font-semibold text-gray-900">{mentorData.name}</div>
                  <div className="text-xs text-gray-500">{mentorData.role}</div>
                </div>
              </div>
              <button
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    localStorage.removeItem('authToken');
                    window.location.href = '/auth';
                  }
                }}
                className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                title="Logout"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span className="hidden sm:block text-sm font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl p-6 shadow-lg sticky top-24"
            >
              {/* Mentor Profile */}
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-r from-teal-500 to-accent-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">{mentorData.avatar}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{mentorData.name}</h3>
                <p className="text-teal-600 font-semibold">{mentorData.role}</p>
                <div className="flex items-center justify-center mt-2">
                  <span className="text-yellow-500">⭐</span>
                  <span className="text-sm text-gray-600 ml-1">{mentorData.rating}/5.0</span>
                </div>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">My Activities</div>
                
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'dashboard'
                      ? 'bg-teal-100 text-teal-700 font-semibold'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h4a2 2 0 012 2v2H8V5z" />
                    </svg>
                    <span>Dashboard</span>
                  </div>
                </button>

                <button
                  onClick={() => setActiveTab('sessions')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'sessions'
                      ? 'bg-teal-100 text-teal-700 font-semibold'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>Sessions</span>
                    <span className="ml-auto bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full">
                      {sessionRequests.length}
                    </span>
                  </div>
                </button>

                <button
                  onClick={() => setActiveTab('students')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'students'
                      ? 'bg-teal-100 text-teal-700 font-semibold'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                    </svg>
                    <span>Students</span>
                  </div>
                </button>

                <button
                  onClick={() => setActiveTab('analytics')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'analytics'
                      ? 'bg-teal-100 text-teal-700 font-semibold'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    <span>Analytics</span>
                  </div>
                </button>
              </nav>

              {/* Quick Stats */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Quick Stats</div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total Students</span>
                    <span className="font-semibold text-teal-600">{mentorData.totalStudents}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Active Sessions</span>
                    <span className="font-semibold text-blue-600">{mentorData.activeSessions}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Completed</span>
                    <span className="font-semibold text-green-600">{mentorData.completedSessions}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {/* Welcome Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gradient-to-r from-teal-500 to-accent-500 rounded-xl p-8 text-white mb-8"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold mb-2">
                    Welcome Back, <span className="text-white">{mentorData.name.split(' ')[0]}</span>
                  </h1>
                  <p className="text-teal-100 text-lg">
                    Manage all your mentoring activities from a single dashboard. Review session requests, track student progress, and access analytics.
                  </p>
                </div>
                <div className="hidden lg:block">
                  <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Dashboard Content */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                {/* Overview Cards */}
                <div className="grid md:grid-cols-4 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="bg-white rounded-xl p-6 shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Total Students</p>
                        <p className="text-2xl font-bold text-gray-900">{studentAnalytics.totalStudents}</p>
                      </div>
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                        </svg>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="bg-white rounded-xl p-6 shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Active Sessions</p>
                        <p className="text-2xl font-bold text-gray-900">{studentAnalytics.activeStudents}</p>
                      </div>
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="bg-white rounded-xl p-6 shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">New Students</p>
                        <p className="text-2xl font-bold text-gray-900">{studentAnalytics.newStudents}</p>
                      </div>
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                        </svg>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="bg-white rounded-xl p-6 shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Avg. Improvement</p>
                        <p className="text-2xl font-bold text-gray-900">{studentAnalytics.averageImprovement}%</p>
                      </div>
                      <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                        <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Recent Activity */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  className="bg-white rounded-xl p-6 shadow-lg"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h3>
                  <div className="space-y-4">
                    {acceptedSessions.map((session, index) => (
                      <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-gradient-to-r from-teal-500 to-accent-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-semibold">
                              {session.studentName.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{session.studentName}</p>
                            <p className="text-sm text-gray-600">{session.sessionType}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-gray-900">
                            {new Date(session.scheduledTime).toLocaleDateString()}
                          </p>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(session.status)}`}>
                            {session.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            )}

            {/* Sessions Tab */}
            {activeTab === 'sessions' && (
              <div className="space-y-8">
                {/* Session Requests */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="bg-white rounded-xl p-6 shadow-lg"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Session Requests</h3>
                  <div className="space-y-4">
                    {sessionRequests.map((request, index) => (
                      <div key={request.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-accent-500 rounded-full flex items-center justify-center">
                              <span className="text-white font-semibold">
                                {request.studentName.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">{request.studentName}</h4>
                              <p className="text-sm text-gray-600">ID: {request.studentId}</p>
                              <p className="text-sm text-gray-600">{request.sessionType}</p>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getUrgencyColor(request.urgency)}`}>
                            {request.urgency}
                          </span>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-gray-600">Requested Time</p>
                            <p className="font-semibold text-gray-900">
                              {new Date(request.requestedTime).toLocaleString()}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Duration</p>
                            <p className="font-semibold text-gray-900">{request.duration}</p>
                          </div>
                        </div>

                        <div className="mb-4">
                          <p className="text-sm text-gray-600">Reason</p>
                          <p className="text-gray-900">{request.reason}</p>
                        </div>

                        {/* Test Scores */}
                        <div className="mb-4">
                          <p className="text-sm text-gray-600 mb-2">Recent Test Scores</p>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="text-center p-3 bg-blue-50 rounded-lg">
                              <p className="text-xs text-blue-600">PHQ-9</p>
                              <p className="font-bold text-blue-800">{request.testScores.phq9}</p>
                            </div>
                            <div className="text-center p-3 bg-purple-50 rounded-lg">
                              <p className="text-xs text-purple-600">GAD-7</p>
                              <p className="font-bold text-purple-800">{request.testScores.gad7}</p>
                            </div>
                            <div className="text-center p-3 bg-green-50 rounded-lg">
                              <p className="text-xs text-green-600">GHQ</p>
                              <p className="font-bold text-green-800">{request.testScores.ghq}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-3">
                          <button
                            onClick={() => handleAcceptSession(request.id)}
                            className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                          >
                            Accept Session
                          </button>
                          <button
                            onClick={() => handleRejectSession(request.id)}
                            className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                          >
                            Reject Session
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Accepted Sessions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="bg-white rounded-xl p-6 shadow-lg"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Accepted Sessions</h3>
                  <div className="space-y-4">
                    {acceptedSessions.map((session, index) => (
                      <div key={session.id} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-accent-500 rounded-full flex items-center justify-center">
                              <span className="text-white font-semibold">
                                {session.studentName.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">{session.studentName}</h4>
                              <p className="text-sm text-gray-600">{session.sessionType}</p>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(session.status)}`}>
                            {session.status}
                          </span>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-gray-600">Scheduled Time</p>
                            <p className="font-semibold text-gray-900">
                              {new Date(session.scheduledTime).toLocaleString()}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Duration</p>
                            <p className="font-semibold text-gray-900">{session.duration}</p>
                          </div>
                        </div>

                        <div className="flex space-x-3">
                          <button className="flex-1 bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors">
                            Join Session
                          </button>
                          <button className="flex-1 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors">
                            Reschedule
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
              <div className="space-y-8">
                {/* Key Performance Indicators */}
                <div className="grid md:grid-cols-4 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="bg-white rounded-xl p-6 shadow-lg"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-sm text-gray-600">Total Students</p>
                        <p className="text-3xl font-bold text-gray-900">2,847</p>
                        <p className="text-sm text-gray-500">Active students</p>
                      </div>
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center">
                        <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                        </svg>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-8 bg-purple-500 rounded-sm"></div>
                        <div className="w-2 h-6 bg-purple-400 rounded-sm"></div>
                        <div className="w-2 h-10 bg-purple-600 rounded-sm"></div>
                        <div className="w-2 h-4 bg-purple-300 rounded-sm"></div>
                        <div className="w-2 h-7 bg-purple-500 rounded-sm"></div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="bg-white rounded-xl p-6 shadow-lg"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-sm text-gray-600">Sessions Completed</p>
                        <p className="text-3xl font-bold text-gray-900">1,234</p>
                        <p className="text-sm text-gray-500">This month</p>
                      </div>
                      <div className="w-16 h-16 bg-gradient-to-br from-teal-100 to-teal-200 rounded-lg flex items-center justify-center">
                        <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-6 bg-teal-500 rounded-sm"></div>
                        <div className="w-2 h-8 bg-teal-400 rounded-sm"></div>
                        <div className="w-2 h-5 bg-teal-600 rounded-sm"></div>
                        <div className="w-2 h-9 bg-teal-300 rounded-sm"></div>
                        <div className="w-2 h-7 bg-teal-500 rounded-sm"></div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="bg-white rounded-xl p-6 shadow-lg"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-sm text-gray-600">Success Rate</p>
                        <p className="text-3xl font-bold text-gray-900">89%</p>
                        <p className="text-sm text-gray-500">Avg. improvement</p>
                      </div>
                      <div className="w-16 h-16 bg-gradient-to-br from-pink-100 to-pink-200 rounded-lg flex items-center justify-center">
                        <svg className="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-7 bg-pink-500 rounded-sm"></div>
                        <div className="w-2 h-5 bg-pink-400 rounded-sm"></div>
                        <div className="w-2 h-8 bg-pink-600 rounded-sm"></div>
                        <div className="w-2 h-6 bg-pink-300 rounded-sm"></div>
                        <div className="w-2 h-9 bg-pink-500 rounded-sm"></div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="bg-white rounded-xl p-6 shadow-lg"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-sm text-gray-600">Student Distribution</p>
                        <div className="flex items-center space-x-4">
                          <div className="relative w-16 h-16">
                            <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                              <path
                                className="text-purple-200"
                                stroke="currentColor"
                                strokeWidth="3"
                                fill="transparent"
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              />
                              <path
                                className="text-purple-600"
                                stroke="currentColor"
                                strokeWidth="3"
                                fill="transparent"
                                strokeDasharray="60, 100"
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-sm font-bold text-gray-900">60%</span>
                            </div>
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                              <span className="text-xs text-gray-600">Active</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
                              <span className="text-xs text-gray-600">New</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                              <span className="text-xs text-gray-600">Completed</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Student Activity Overview */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="bg-white rounded-xl p-6 shadow-lg"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Student Activity Overview</h3>
                    <select
                      value={selectedTimeRange}
                      onChange={(e) => setSelectedTimeRange(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="week">This Week</option>
                      <option value="month">This Month</option>
                      <option value="quarter">This Quarter</option>
                      <option value="year">This Year</option>
                    </select>
                  </div>

                  {/* Activity Metrics */}
                  <div className="grid md:grid-cols-4 gap-6 mb-8">
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-2 mb-2">
                        <span className="text-2xl font-bold text-gray-900">2.1K</span>
                        <div className="flex items-center text-red-500">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                          </svg>
                          <span className="text-sm font-semibold">2.5%</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">Active Students</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-2 mb-2">
                        <span className="text-2xl font-bold text-gray-900">156</span>
                        <div className="flex items-center text-green-500">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                          </svg>
                          <span className="text-sm font-semibold">15%</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">Sessions Completed</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-2 mb-2">
                        <span className="text-2xl font-bold text-gray-900">89%</span>
                        <div className="flex items-center text-red-500">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                          </svg>
                          <span className="text-sm font-semibold">6.5%</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">Success Rate</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-2 mb-2">
                        <span className="text-2xl font-bold text-gray-900">4.2K</span>
                        <div className="flex items-center text-red-500">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                          </svg>
                          <span className="text-sm font-semibold">1.8%</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">Total Sessions</p>
                    </div>
                  </div>

                  {/* Activity Chart */}
                  <div className="h-80 bg-gradient-to-t from-purple-50 to-white rounded-lg p-4">
                    <div className="h-full flex items-end justify-between space-x-2">
                      {testTrends.map((trend, index) => (
                        <div key={index} className="flex-1 flex flex-col items-center">
                          <div className="w-full flex flex-col items-center space-y-1 mb-2">
                            <div
                              className="w-full bg-gradient-to-t from-purple-600 to-purple-400 rounded-t-lg transition-all duration-500 hover:from-purple-700 hover:to-purple-500"
                              style={{ height: `${(trend.phq9 / 25) * 200}px` }}
                            ></div>
                            <div
                              className="w-full bg-gradient-to-t from-teal-600 to-teal-400 rounded-lg transition-all duration-500 hover:from-teal-700 hover:to-teal-500"
                              style={{ height: `${(trend.gad7 / 25) * 200}px` }}
                            ></div>
                            <div
                              className="w-full bg-gradient-to-t from-pink-600 to-pink-400 rounded-b-lg transition-all duration-500 hover:from-pink-700 hover:to-pink-500"
                              style={{ height: `${(trend.ghq / 30) * 200}px` }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-600 font-medium">{trend.month}</span>
                        </div>
                      ))}
                    </div>
                    
                    {/* Y-axis labels */}
                    <div className="absolute left-4 top-4 space-y-8 text-xs text-gray-500">
                      <div>250</div>
                      <div>212</div>
                      <div>173</div>
                      <div>135</div>
                      <div>97</div>
                      <div>58</div>
                    </div>
                  </div>
                  
                  <div className="flex justify-center space-x-8 mt-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-gradient-to-r from-purple-600 to-purple-400 rounded"></div>
                      <span className="text-sm text-gray-600 font-medium">PHQ-9 Scores</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-gradient-to-r from-teal-600 to-teal-400 rounded"></div>
                      <span className="text-sm text-gray-600 font-medium">GAD-7 Scores</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-gradient-to-r from-pink-600 to-pink-400 rounded"></div>
                      <span className="text-sm text-gray-600 font-medium">GHQ Scores</span>
                    </div>
                  </div>
                </motion.div>

                {/* Detailed Analytics */}
                <div className="grid md:grid-cols-2 gap-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="bg-white rounded-xl p-6 shadow-lg"
                  >
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Improvement Distribution</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="text-sm font-medium text-gray-700">Significant Improvement (20%+)</span>
                        </div>
                        <span className="text-lg font-bold text-green-600">15 students</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                          <span className="text-sm font-medium text-gray-700">Moderate Improvement (10-20%)</span>
                        </div>
                        <span className="text-lg font-bold text-blue-600">18 students</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <span className="text-sm font-medium text-gray-700">Minimal Improvement (&lt;10%)</span>
                        </div>
                        <span className="text-lg font-bold text-yellow-600">8 students</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                          <span className="text-sm font-medium text-gray-700">No Change</span>
                        </div>
                        <span className="text-lg font-bold text-gray-600">6 students</span>
                      </div>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                    className="bg-white rounded-xl p-6 shadow-lg"
                  >
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Session Types</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-teal-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
                          <span className="text-sm font-medium text-gray-700">Individual Counseling</span>
                        </div>
                        <span className="text-lg font-bold text-teal-600">24 sessions</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                          <span className="text-sm font-medium text-gray-700">Group Sessions</span>
                        </div>
                        <span className="text-lg font-bold text-purple-600">12 sessions</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <span className="text-sm font-medium text-gray-700">Crisis Support</span>
                        </div>
                        <span className="text-lg font-bold text-red-600">6 sessions</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                          <span className="text-sm font-medium text-gray-700">Follow-up Sessions</span>
                        </div>
                        <span className="text-lg font-bold text-blue-600">18 sessions</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default MentorDashboardPage;
