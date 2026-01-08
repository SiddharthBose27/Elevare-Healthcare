'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

const MentorBookingPage: React.FC = () => {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMentor, setSelectedMentor] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [bookingStep, setBookingStep] = useState(1); // 1: Select Mentor, 2: Select Date/Time, 3: Confirm Booking
  const [showAIRecommendations, setShowAIRecommendations] = useState(false);

  // Sample mentor data
  const mentorCategories = [
    { id: 'all', name: 'All Mentors', icon: '👥' },
    { id: 'depression', name: 'Depression & Anxiety', icon: '😔' },
    { id: 'academic', name: 'Academic Stress', icon: '📚' },
    { id: 'relationships', name: 'Relationships', icon: '💕' },
    { id: 'crisis', name: 'Crisis Support', icon: '🚨' },
    { id: 'general', name: 'General Wellness', icon: '🌱' }
  ];

  const mentors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialization: 'Depression & Anxiety',
      category: 'depression',
      experience: '8 years',
      rating: 4.9,
      sessionsCompleted: 1200,
      price: '$80/hour',
      availability: 'Mon-Fri, 9AM-6PM',
      languages: ['English', 'Spanish'],
      image: 'SJ',
      bio: 'Specialized in cognitive behavioral therapy for depression and anxiety disorders. PhD in Clinical Psychology.',
      aiRecommended: true,
      testRecommended: true,
      nextAvailable: '2024-01-15'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialization: 'Academic Stress',
      category: 'academic',
      experience: '6 years',
      rating: 4.8,
      sessionsCompleted: 850,
      price: '$75/hour',
      availability: 'Mon-Sat, 10AM-8PM',
      languages: ['English', 'Mandarin'],
      image: 'MC',
      bio: 'Expert in student mental health and academic pressure management. Licensed therapist with university experience.',
      aiRecommended: false,
      testRecommended: true,
      nextAvailable: '2024-01-14'
    },
    {
      id: 3,
      name: 'Dr. Emily Rodriguez',
      specialization: 'Crisis Support',
      category: 'crisis',
      experience: '10 years',
      rating: 4.9,
      sessionsCompleted: 1500,
      price: '$90/hour',
      availability: '24/7 Emergency',
      languages: ['English', 'Spanish'],
      image: 'ER',
      bio: 'Crisis intervention specialist with extensive experience in emergency mental health support.',
      aiRecommended: true,
      testRecommended: false,
      nextAvailable: '2024-01-13'
    },
    {
      id: 4,
      name: 'Dr. James Wilson',
      specialization: 'Relationships',
      category: 'relationships',
      experience: '7 years',
      rating: 4.7,
      sessionsCompleted: 950,
      price: '$85/hour',
      availability: 'Tue-Sat, 2PM-10PM',
      languages: ['English'],
      image: 'JW',
      bio: 'Relationship counselor specializing in couples therapy and interpersonal communication.',
      aiRecommended: false,
      testRecommended: false,
      nextAvailable: '2024-01-16'
    },
    {
      id: 5,
      name: 'Dr. Lisa Park',
      specialization: 'General Wellness',
      category: 'general',
      experience: '5 years',
      rating: 4.6,
      sessionsCompleted: 680,
      price: '$70/hour',
      availability: 'Mon-Fri, 9AM-5PM',
      languages: ['English', 'Korean'],
      image: 'LP',
      bio: 'Holistic wellness coach focusing on mindfulness, stress management, and life balance.',
      aiRecommended: true,
      testRecommended: true,
      nextAvailable: '2024-01-17'
    },
    {
      id: 6,
      name: 'Dr. David Thompson',
      specialization: 'Depression & Anxiety',
      category: 'depression',
      experience: '12 years',
      rating: 4.8,
      sessionsCompleted: 1800,
      price: '$95/hour',
      availability: 'Mon-Thu, 8AM-4PM',
      languages: ['English'],
      image: 'DT',
      bio: 'Senior clinical psychologist with expertise in treatment-resistant depression and complex anxiety disorders.',
      aiRecommended: false,
      testRecommended: true,
      nextAvailable: '2024-01-18'
    }
  ];

  // AI Recommendations based on test results
  const aiRecommendations = [
    {
      mentor: mentors[0], // Dr. Sarah Johnson
      reason: 'Based on your PHQ-9 test results, Dr. Sarah specializes in depression treatment',
      confidence: 95
    },
    {
      mentor: mentors[2], // Dr. Emily Rodriguez
      reason: 'Your GAD-7 scores suggest you may benefit from crisis support resources',
      confidence: 88
    },
    {
      mentor: mentors[4], // Dr. Lisa Park
      reason: 'Our AI detected stress patterns that align with Dr. Lisa\'s wellness approach',
      confidence: 82
    }
  ];

  // Available time slots
  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
    '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'
  ];

  // Get available dates (next 14 days)
  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push({
        date: date.toISOString().split('T')[0],
        display: date.toLocaleDateString('en-US', { 
          weekday: 'short', 
          month: 'short', 
          day: 'numeric' 
        })
      });
    }
    return dates;
  };

  const filteredMentors = selectedCategory === 'all' 
    ? mentors 
    : mentors.filter(mentor => mentor.category === selectedCategory);

  const handleMentorSelect = (mentor: any) => {
    setSelectedMentor(mentor);
    setBookingStep(2);
  };

  const handleBookingConfirm = () => {
    setBookingStep(3);
  };

  const handleBackToMentors = () => {
    setBookingStep(1);
    setSelectedMentor(null);
    setSelectedDate('');
    setSelectedTimeSlot('');
  };

  const handleBackToSchedule = () => {
    setBookingStep(2);
    setSelectedDate('');
    setSelectedTimeSlot('');
  };

  return (
    <div className="min-h-screen bg-[#f0fdfa]">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/user-home')}
                className="flex items-center space-x-2 text-gray-600 hover:text-teal-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <span className="text-sm font-medium">Back to Dashboard</span>
              </button>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-teal-600 to-accent-600 shadow-sm">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <span className="text-2xl font-bold font-poppins bg-gradient-to-r from-teal-600 to-accent-600 bg-clip-text text-transparent">
                Elevare
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowAIRecommendations(!showAIRecommendations)}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-teal-500 to-accent-500 text-white rounded-lg hover:from-teal-600 hover:to-accent-600 transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <span className="text-sm font-medium">AI Recommendations</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Book a Mentor Session
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connect with experienced mental health professionals who can help you on your wellness journey
          </p>
        </motion.div>

        {/* AI Recommendations Panel */}
        <AnimatePresence>
          {showAIRecommendations && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200"
            >
              <div className="flex items-center space-x-2 mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <h3 className="text-lg font-bold text-gray-900">AI-Powered Recommendations</h3>
                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                  Based on your test results
                </span>
              </div>
              
              <div className="grid md:grid-cols-3 gap-4">
                {aiRecommendations.map((rec, index) => (
                  <motion.div
                    key={rec.mentor.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="bg-white rounded-lg p-4 shadow-sm border border-blue-200 hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => handleMentorSelect(rec.mentor)}
                  >
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-teal-500 to-accent-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-semibold">{rec.mentor.image}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{rec.mentor.name}</h4>
                        <p className="text-sm text-gray-600">{rec.mentor.specialization}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{rec.reason}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-blue-600 font-medium">
                        {rec.confidence}% match
                      </span>
                      <button className="text-teal-600 hover:text-teal-800 text-sm font-medium">
                        Select →
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Booking Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-8">
            <div className={`flex items-center space-x-2 ${bookingStep >= 1 ? 'text-teal-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                bookingStep >= 1 ? 'bg-teal-600 text-white' : 'bg-gray-200 text-gray-400'
              }`}>
                1
              </div>
              <span className="font-medium">Select Mentor</span>
            </div>
            <div className={`w-16 h-0.5 ${bookingStep >= 2 ? 'bg-teal-600' : 'bg-gray-200'}`}></div>
            <div className={`flex items-center space-x-2 ${bookingStep >= 2 ? 'text-teal-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                bookingStep >= 2 ? 'bg-teal-600 text-white' : 'bg-gray-200 text-gray-400'
              }`}>
                2
              </div>
              <span className="font-medium">Schedule</span>
            </div>
            <div className={`w-16 h-0.5 ${bookingStep >= 3 ? 'bg-teal-600' : 'bg-gray-200'}`}></div>
            <div className={`flex items-center space-x-2 ${bookingStep >= 3 ? 'text-teal-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                bookingStep >= 3 ? 'bg-teal-600 text-white' : 'bg-gray-200 text-gray-400'
              }`}>
                3
              </div>
              <span className="font-medium">Confirm</span>
            </div>
          </div>
        </div>

        {/* Step 1: Select Mentor */}
        {bookingStep === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Category Filter */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter by Specialization</h3>
              <div className="flex flex-wrap gap-3">
                {mentorCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                      selectedCategory === category.id
                        ? 'bg-teal-500 text-white shadow-md'
                        : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                    }`}
                  >
                    <span className="text-lg">{category.icon}</span>
                    <span className="font-medium">{category.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mentors Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMentors.map((mentor, index) => (
                <motion.div
                  key={mentor.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
                  onClick={() => handleMentorSelect(mentor)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-accent-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-lg font-semibold">{mentor.image}</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 group-hover:text-teal-600 transition-colors">
                          {mentor.name}
                        </h3>
                        <p className="text-sm text-gray-600">{mentor.specialization}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end space-y-1">
                      <div className="flex items-center space-x-1">
                        <span className="text-yellow-500">⭐</span>
                        <span className="text-sm font-semibold text-gray-900">{mentor.rating}</span>
                      </div>
                      <span className="text-xs text-gray-500">{mentor.sessionsCompleted} sessions</span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{mentor.bio}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Experience:</span>
                      <span className="font-medium text-gray-900">{mentor.experience}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Price:</span>
                      <span className="font-medium text-gray-900">{mentor.price}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Availability:</span>
                      <span className="font-medium text-gray-900">{mentor.availability}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Languages:</span>
                      <span className="font-medium text-gray-900">{mentor.languages.join(', ')}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      {mentor.aiRecommended && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                          AI Recommended
                        </span>
                      )}
                      {mentor.testRecommended && (
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                          Test Recommended
                        </span>
                      )}
                    </div>
                    <button className="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors text-sm font-medium">
                      Select Mentor
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 2: Select Date/Time */}
        {bookingStep === 2 && selectedMentor && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white rounded-xl p-6 shadow-lg mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-accent-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-lg font-semibold">{selectedMentor.image}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{selectedMentor.name}</h3>
                    <p className="text-sm text-gray-600">{selectedMentor.specialization}</p>
                  </div>
                </div>
                <button
                  onClick={handleBackToMentors}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <p className="text-gray-600">{selectedMentor.bio}</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Date Selection */}
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Select Date</h3>
                <div className="grid grid-cols-2 gap-3">
                  {getAvailableDates().map((dateObj, index) => (
                    <button
                      key={dateObj.date}
                      onClick={() => setSelectedDate(dateObj.date)}
                      className={`p-3 rounded-lg border text-center transition-all duration-200 ${
                        selectedDate === dateObj.date
                          ? 'border-teal-500 bg-teal-50 text-teal-700'
                          : 'border-gray-200 hover:border-teal-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="text-sm font-medium">{dateObj.display}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Selection */}
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Select Time</h3>
                <div className="grid grid-cols-3 gap-3">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTimeSlot(time)}
                      disabled={!selectedDate}
                      className={`p-3 rounded-lg border text-center transition-all duration-200 ${
                        selectedTimeSlot === time
                          ? 'border-teal-500 bg-teal-50 text-teal-700'
                          : selectedDate
                          ? 'border-gray-200 hover:border-teal-300 hover:bg-gray-50'
                          : 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {selectedDate && selectedTimeSlot && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-8 text-center"
              >
                <button
                  onClick={handleBookingConfirm}
                  className="px-8 py-3 bg-gradient-to-r from-teal-500 to-accent-500 text-white rounded-lg hover:from-teal-600 hover:to-accent-600 transition-all duration-200 font-semibold text-lg"
                >
                  Continue to Confirmation
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Step 3: Confirm Booking */}
        {bookingStep === 3 && selectedMentor && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Confirm Your Booking</h2>
                <p className="text-gray-600">Please review your appointment details before confirming</p>
              </div>

              <div className="space-y-6">
                {/* Mentor Details */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Mentor Details</h3>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-accent-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-lg font-semibold">{selectedMentor.image}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{selectedMentor.name}</h4>
                      <p className="text-sm text-gray-600">{selectedMentor.specialization}</p>
                      <p className="text-sm text-gray-500">{selectedMentor.price}</p>
                    </div>
                  </div>
                </div>

                {/* Appointment Details */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Appointment Details</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-medium text-gray-900">
                        {new Date(selectedDate).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Time:</span>
                      <span className="font-medium text-gray-900">{selectedTimeSlot}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium text-gray-900">60 minutes</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Cost:</span>
                      <span className="font-medium text-gray-900">{selectedMentor.price}</span>
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Contact Information</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Email:</span>
                      <span className="font-medium text-gray-900">your.email@example.com</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Phone:</span>
                      <span className="font-medium text-gray-900">+1 (555) 123-4567</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4 mt-8">
                <button
                  onClick={handleBackToSchedule}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Back to Schedule
                </button>
                <button
                  onClick={() => {
                    // Here you would typically send the booking to your backend
                    alert('Booking confirmed! You will receive a confirmation email shortly.');
                    router.push('/user-home');
                  }}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-teal-500 to-accent-500 text-white rounded-lg hover:from-teal-600 hover:to-accent-600 transition-all duration-200 font-semibold"
                >
                  Confirm Booking
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default MentorBookingPage;
