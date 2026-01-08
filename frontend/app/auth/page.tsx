'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const AuthPage: React.FC = () => {
  const userTypes = [
    {
      type: 'user',
      title: 'Continue as User',
      description: 'Access mental health resources, AI support, and peer community',
      icon: '👤',
      color: 'from-primary-500 to-primary-600',
      hoverColor: 'hover:from-primary-600 hover:to-primary-700',
      bgColor: 'bg-blue-50',
      borderColor: 'border-primary-200',
      textColor: 'text-primary-700',
      link: '/auth/user'
    },
    {
      type: 'mentor',
      title: 'Continue as Mentor',
      description: 'Support students, manage sessions, and access mentor resources',
      icon: '🎓',
      color: 'from-accent-500 to-accent-600',
      hoverColor: 'hover:from-accent-600 hover:to-accent-700',
      bgColor: 'bg-purple-50',
      borderColor: 'border-accent-200',
      textColor: 'text-accent-700',
      link: '/auth/mentor'
    },
    {
      type: 'admin',
      title: 'Continue as Admin',
      description: 'Manage platform, view analytics, and oversee operations',
      icon: '⚙️',
      color: 'from-teal-500 to-teal-600',
      hoverColor: 'hover:from-teal-600 hover:to-teal-700',
      bgColor: 'bg-teal-50',
      borderColor: 'border-teal-200',
      textColor: 'text-teal-700',
      link: '/auth/admin'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-teal-50">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")'
        }}
      />
      {/* Teal Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 via-teal-400/15 to-teal-600/25" />
      
      {/* Back to Home Button */}
      <div className="absolute top-4 right-4 z-20">
        <Link href="/">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white/90 backdrop-blur-sm hover:bg-white text-gray-700 hover:text-gray-900 px-4 py-2 rounded-lg shadow-md transition-all duration-300 flex items-center gap-2 border border-gray-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </motion.button>
        </Link>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="max-w-6xl w-full">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <Link href="/" className="inline-block mb-6">
              <div className="flex items-center justify-center space-x-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-primary-600 to-accent-600 shadow-lg">
                  <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                </div>
                <span className="text-3xl font-bold font-poppins bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                  Elevare
                </span>
              </div>
            </Link>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Welcome to <span className="text-accent-600">Elevare</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose your role to access the mental health support platform designed for Jammu & Kashmir students
            </p>
          </motion.div>

          {/* User Type Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {userTypes.map((userType, index) => (
              <motion.div
                key={userType.type}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group"
              >
                <Link href={userType.link}>
                  <div className={`relative overflow-hidden rounded-2xl ${userType.bgColor} ${userType.borderColor} border-2 p-8 transition-all duration-300 group-hover:shadow-xl group-hover:scale-105 cursor-pointer`}>
                    {/* Icon */}
                    <div className="text-center mb-6">
                      <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r ${userType.color} shadow-lg mb-4`}>
                        <span className="text-3xl">{userType.icon}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="text-center">
                      <h3 className={`text-2xl font-bold ${userType.textColor} mb-3`}>
                        {userType.title}
                      </h3>
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {userType.description}
                      </p>
                      
                      {/* Button */}
                      <div className={`inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r ${userType.color} ${userType.hoverColor} text-white font-semibold transition-all duration-300 group-hover:shadow-lg`}>
                        <span>Get Started</span>
                        <svg className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>

                    {/* Hover Effect */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${userType.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Why Choose Elevare Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-24 bg-[#f0fdfa] rounded-3xl p-8 shadow-lg border border-gray-100"
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4 font-poppins">
                Why Choose <span className="text-accent-600">Elevare</span>?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Join thousands of students across Jammu & Kashmir who trust Elevare for their mental wellness journey.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Feature 1 */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-8 rounded-2xl bg-white/80 backdrop-blur-sm border border-primary-200 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 shadow-lg mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">AI-Powered Support</h3>
                <p className="text-gray-600 leading-relaxed">24/7 intelligent assistance tailored to your mental health needs</p>
              </motion.div>

              {/* Feature 2 */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-8 rounded-2xl bg-white/80 backdrop-blur-sm border border-accent-200 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-accent-500 to-accent-600 shadow-lg mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Confidential & Secure</h3>
                <p className="text-gray-600 leading-relaxed">Your privacy and data security are our top priority</p>
              </motion.div>

              {/* Feature 3 */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-8 rounded-2xl bg-white/80 backdrop-blur-sm border border-teal-200 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-teal-500 to-teal-600 shadow-lg mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Peer Community</h3>
                <p className="text-gray-600 leading-relaxed">Connect with fellow students and experienced mentors</p>
              </motion.div>

              {/* Feature 4 */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-8 rounded-2xl bg-white/80 backdrop-blur-sm border border-success-200 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-success-500 to-success-600 shadow-lg mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Always Available</h3>
                <p className="text-gray-600 leading-relaxed">Support whenever you need it, day or night</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="mt-16 text-center"
          >
            <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Trusted by Students Across Jammu & Kashmir</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex flex-col items-center">
                  <div className="text-4xl font-bold text-primary-600 mb-2">10K+</div>
                  <div className="text-gray-600 font-medium">Students Helped</div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="text-4xl font-bold text-accent-600 mb-2">500+</div>
                  <div className="text-gray-600 font-medium">Expert Mentors</div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="text-4xl font-bold text-teal-600 mb-2">24/7</div>
                  <div className="text-gray-600 font-medium">Support Available</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Security Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="mt-12 text-center"
          >
            <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-md border border-gray-200">
              <svg className="w-6 h-6 text-success-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="text-gray-700 font-medium">SSL Encrypted & HIPAA Compliant</span>
            </div>
          </motion.div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="text-center mt-12"
          >
            <p className="text-gray-500">
              Need help? <Link href="/contact" className="text-accent-600 hover:text-accent-700 font-medium">Contact Support</Link>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
