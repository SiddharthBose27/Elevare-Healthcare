'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

const UserHomePage: React.FC = () => {
  const router = useRouter();
  const { user, logout } = useAuth();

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
            
            {/* Center Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-teal-600 font-medium transition-colors">Home</a>
              <a href="#features" className="text-gray-700 hover:text-teal-600 font-medium transition-colors">Features</a>
              <a href="#about" className="text-gray-700 hover:text-teal-600 font-medium transition-colors">About Us</a>
              <a href="#tests" className="text-gray-700 hover:text-teal-600 font-medium transition-colors">Tests</a>
              <a href="#resources" className="text-gray-700 hover:text-teal-600 font-medium transition-colors">Resources</a>
            </nav>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-teal-600 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
              <span className="text-gray-700 hidden sm:block">Welcome, {user?.firstName || 'User'}!</span>
              <button
                onClick={logout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to Your <span className="text-teal-600">Mental Health</span> Journey
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access AI support, connect with mentors, and join a supportive community of students.
          </p>
        </motion.div>

        {/* Test Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Take a <span className="text-teal-600">Mental Health Assessment</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer border-l-6 border-blue-500 hover:scale-105 flex flex-col"
            >
              <div className="text-center flex-grow">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 mb-6">
                  <img 
                    src="https://cdn-icons-png.flaticon.com/512/1998/1998664.png" 
                    alt="Depression Assessment" 
                    className="w-12 h-12"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
                      if (nextElement) {
                        nextElement.style.display = 'block';
                      }
                    }}
                  />
                  <span className="text-blue-600 font-bold text-2xl hidden">😔</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">PHQ-9</h3>
                <h4 className="text-lg font-semibold text-blue-600 mb-4">Depression Screening</h4>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Patient Health Questionnaire-9 is a validated screening tool that helps identify depression symptoms over the past 2 weeks.
                </p>
                <div className="bg-blue-50 rounded-lg p-4 mb-6">
                  <div className="flex items-center justify-between text-sm text-blue-700 mb-2">
                    <span>⏱️ Duration:</span>
                    <span className="font-semibold">5-10 minutes</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-blue-700 mb-2">
                    <span>📊 Questions:</span>
                    <span className="font-semibold">9 questions</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-blue-700">
                    <span>🎯 Purpose:</span>
                    <span className="font-semibold">Depression severity</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => router.push('/tests/phq9')}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl mt-auto"
              >
                Start Depression Test
              </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer border-l-6 border-purple-500 hover:scale-105 flex flex-col"
            >
              <div className="text-center flex-grow">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-100 to-purple-200 mb-6">
                  <img 
                    src="https://cdn-icons-png.flaticon.com/512/1998/1998665.png" 
                    alt="Anxiety Assessment" 
                    className="w-12 h-12"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
                      if (nextElement) {
                        nextElement.style.display = 'block';
                      }
                    }}
                  />
                  <span className="text-purple-600 font-bold text-2xl hidden">😰</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">GAD-7</h3>
                <h4 className="text-lg font-semibold text-purple-600 mb-4">Anxiety Screening</h4>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Generalized Anxiety Disorder-7 scale is a reliable tool for screening anxiety disorders and measuring anxiety severity.
                </p>
                <div className="bg-purple-50 rounded-lg p-4 mb-6">
                  <div className="flex items-center justify-between text-sm text-purple-700 mb-2">
                    <span>⏱️ Duration:</span>
                    <span className="font-semibold">3-5 minutes</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-purple-700 mb-2">
                    <span>📊 Questions:</span>
                    <span className="font-semibold">7 questions</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-purple-700">
                    <span>🎯 Purpose:</span>
                    <span className="font-semibold">Anxiety severity</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => router.push('/tests/gad7')}
                className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl mt-auto"
              >
                Start Anxiety Test
              </button>
          </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer border-l-6 border-green-500 hover:scale-105 flex flex-col"
            >
              <div className="text-center flex-grow">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-green-100 to-green-200 mb-6">
                  <img 
                    src="https://cdn-icons-png.flaticon.com/512/1998/1998666.png" 
                    alt="General Health Assessment" 
                    className="w-12 h-12"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
                      if (nextElement) {
                        nextElement.style.display = 'block';
                      }
                    }}
                  />
                  <span className="text-green-600 font-bold text-2xl hidden">💚</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">GHQ</h3>
                <h4 className="text-lg font-semibold text-green-600 mb-4">General Health</h4>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  General Health Questionnaire is a comprehensive screening tool for detecting psychological distress and mental health issues.
                </p>
                <div className="bg-green-50 rounded-lg p-4 mb-6">
                  <div className="flex items-center justify-between text-sm text-green-700 mb-2">
                    <span>⏱️ Duration:</span>
                    <span className="font-semibold">10-15 minutes</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-green-700 mb-2">
                    <span>📊 Questions:</span>
                    <span className="font-semibold">12-28 questions</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-green-700">
                    <span>🎯 Purpose:</span>
                    <span className="font-semibold">Overall wellness</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => router.push('/tests/ghq')}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl mt-auto"
              >
                Start Health Test
              </button>
            </motion.div>
          </div>
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Our <span className="text-teal-600">Comprehensive Features</span>
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer flex flex-col"
            >
              <div className="text-center flex-grow">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 mb-4">
                  <span className="text-blue-600 text-2xl">🤖</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">AI-guided First-Aid Support</h3>
                <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                  Interactive chat box that offers coping strategies and refers students to professionals when needed.
                </p>
                <div className="bg-blue-50 rounded-lg p-3 mb-4">
                  <div className="flex items-center justify-between text-xs text-blue-700 mb-1">
                    <span>🕐 Available:</span>
                    <span className="font-semibold">24/7</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-blue-700">
                    <span>🎯 Purpose:</span>
                    <span className="font-semibold">Immediate support</span>
                  </div>
                </div>
              </div>
              <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg text-sm mt-auto">
                Start AI Chat
              </button>
          </motion.div>

            <motion.div
              data-section="mentor-booking"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer flex flex-col"
            >
              <div className="text-center flex-grow">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-purple-100 to-purple-200 mb-4">
                  <span className="text-purple-600 text-2xl">📅</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Confidential Booking System</h3>
                <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                  For appointment with on-campus counsellor or mental health helpline.
                </p>
                <div className="bg-purple-50 rounded-lg p-3 mb-4">
                  <div className="flex items-center justify-between text-xs text-purple-700 mb-1">
                    <span>🔒 Privacy:</span>
                    <span className="font-semibold">100% Confidential</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-purple-700">
                    <span>👨‍⚕️ Type:</span>
                    <span className="font-semibold">Professional</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => router.push('/booking')}
                className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg text-sm mt-auto"
              >
                Book Session
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer flex flex-col"
            >
              <div className="text-center flex-grow">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-green-100 to-green-200 mb-4">
                  <span className="text-green-600 text-2xl">📚</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Psychoeducational Resource Hub</h3>
                <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                  Videos, relaxation audio, mental wellness guides in regional languages.
                </p>
                <div className="bg-green-50 rounded-lg p-3 mb-4">
                  <div className="flex items-center justify-between text-xs text-green-700 mb-1">
                    <span>🌐 Languages:</span>
                    <span className="font-semibold">Hindi, Urdu, English</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-green-700">
                    <span>📹 Content:</span>
                    <span className="font-semibold">Videos & Audio</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => router.push('/resources')}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg text-sm mt-auto"
              >
                Explore Resources
              </button>
          </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer flex flex-col"
            >
              <div className="text-center flex-grow">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 mb-4">
                  <span className="text-orange-600 text-2xl">👥</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Peer Support Platform</h3>
                <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                  Moderated peer-to-peer support forum with trained student volunteers.
                </p>
                <div className="bg-orange-50 rounded-lg p-3 mb-4">
                  <div className="flex items-center justify-between text-xs text-orange-700 mb-1">
                    <span>👥 Community:</span>
                    <span className="font-semibold">Student Volunteers</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-orange-700">
                    <span>🛡️ Safety:</span>
                    <span className="font-semibold">Moderated</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => router.push('/peer-support')}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg text-sm mt-auto"
              >
                Join Community
              </button>
            </motion.div>

            </div>
          </motion.div>

        {/* Emergency Call Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                  <svg className="h-6 w-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Emergency Support Available</h3>
                  <p className="text-gray-600 text-sm">24/7 crisis helpline for immediate assistance</p>
                </div>
              </div>
              <button
                onClick={() => {
                  // Emergency contact functionality
                  window.open('tel:1800-599-0019', '_self');
                }}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center space-x-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>Call Now</span>
              </button>
            </div>
        </div>
          </motion.div>

        {/* Why Choose Us Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Why Choose <span className="text-teal-600">Elevare</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Trusted & Secure</h3>
                  <p className="text-gray-600 text-sm">Your privacy and data security are our top priorities with industry-leading encryption and confidentiality protocols.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Expert Guidance</h3>
                  <p className="text-gray-600 text-sm">Access to qualified mental health professionals and AI-powered support systems designed specifically for students.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-red-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Student-Focused</h3>
                  <p className="text-gray-600 text-sm">Tailored solutions addressing the unique challenges faced by college students in Jammu & Kashmir.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Community Support</h3>
                  <p className="text-gray-600 text-sm">Connect with peer mentors and fellow students who understand your journey and can provide meaningful support.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Proven Results</h3>
                  <p className="text-gray-600 text-sm">Evidence-based interventions with measurable outcomes and continuous improvement based on student feedback.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Innovation First</h3>
                  <p className="text-gray-600 text-sm">Cutting-edge technology and innovative approaches to mental health support, always evolving with your needs.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

      </main>

      {/* Floating AI Chat Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <button
          onClick={() => {
            // TODO: Implement AI chat functionality
            alert('AI Chat feature coming soon!');
          }}
          className="group relative bg-gradient-to-r from-teal-500 to-accent-600 hover:from-teal-600 hover:to-accent-700 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110"
        >
          {/* AI Icon */}
          <div className="flex items-center justify-center w-8 h-8">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
            </svg>
          </div>
          
          {/* Tooltip */}
          <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-gray-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            Talk to AI Assistant
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
          </div>
          
          {/* Pulse Animation */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-500 to-accent-600 animate-ping opacity-20"></div>
        </button>
      </motion.div>

      {/* Footer */}
      <footer className="bg-gray-900/95 py-14 text-white backdrop-blur-sm mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-teal-600 to-accent-600 shadow-lg">
                  <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                </div>
                <span className="font-poppins text-2xl font-bold">Elevare</span>
              </div>
              <p className="mb-6 text-gray-300">
                Elevating mental wellness for students across Jammu & Kashmir.
              </p>
              <div className="flex gap-4">
                <a
                  aria-label="Twitter"
                  className="text-gray-400 transition-colors hover:text-white"
                  href="#"
                >
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.6c-.9.4-1.8.7-2.8.8 1-.6 1.8-1.6 2.2-2.7-1 .6-2.1 1-3.2 1.2C19.2 3 18 2.4 16.6 2.4c-2.7 0-4.8 2.2-4.8 4.8 0 .4 0 .7.1 1C7.8 8 4.1 6 1.7 3.1c-.4.6-.6 1.4-.6 2.2 0 1.5.8 2.9 2 3.7-.7 0-1.3-.2-1.9-.5v.1c0 2.1 1.5 3.9 3.5 4.3-.4.1-.9.2-1.4.2-.3 0-.6 0-.8-.1.6 1.8 2.3 3.1 4.4 3.2-1.6 1.2-3.7 1.9-5.9 1.9h-.7C2.1 19.8 4.6 20.6 7.2 20.6c8.7 0 13.5-7.2 13.5-13.5v-.6c1-.7 1.8-1.6 2.3-2.6z" />
                  </svg>
                </a>
                <a
                  aria-label="Facebook"
                  className="text-gray-400 transition-colors hover:text-white"
                  href="#"
                >
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 12.07C22 6.48 17.52 2 11.93 2 6.35 2 1.87 6.48 1.87 12.07c0 4.99 3.66 9.13 8.44 9.93v-7.02h-2.54v-2.91h2.54V9.41c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.24.19 2.24.19v2.46h-1.26c-1.24 0-1.61.77-1.61 1.56v1.87h2.74l-.44 2.91h-2.3V22c4.78-.8 8.44-4.94 8.44-9.93z" />
                  </svg>
                </a>
                <a
                  aria-label="Instagram"
                  className="text-gray-400 transition-colors hover:text-white"
                  href="#"
                >
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323c-.875.807-2.026 1.297-3.323 1.297zm7.718-1.297c-.875.807-2.026 1.297-3.323 1.297s-2.448-.49-3.323-1.297c-.807-.875-1.297-2.026-1.297-3.323s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323z"/>
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold">Services</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a className="transition-colors hover:text-white" href="#features">AI Support</a></li>
                <li><a className="transition-colors hover:text-white" href="#features">Counseling</a></li>
                <li><a className="transition-colors hover:text-white" href="#features">Resources</a></li>
                <li><a className="transition-colors hover:text-white" href="#features">Peer Support</a></li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold">Resources</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a className="transition-colors hover:text-white" href="#tests">Mental Health Tests</a></li>
                <li><a className="transition-colors hover:text-white" href="#resources">Wellness Guides</a></li>
                <li><a className="transition-colors hover:text-white" href="#resources">Audio Content</a></li>
                <li><a className="transition-colors hover:text-white" href="#resources">Videos</a></li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold">Support</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a className="transition-colors hover:text-white" href="#about">About Us</a></li>
                <li><a className="transition-colors hover:text-white" href="#">Privacy Policy</a></li>
                <li><a className="transition-colors hover:text-white" href="#">Terms of Service</a></li>
                <li><a className="transition-colors hover:text-white" href="#">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-300">
            © 2025 Elevare — SIH ID: 25092. Empowering mental wellness across Jammu & Kashmir.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UserHomePage;
