'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

const ResourcesPage: React.FC = () => {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState('All Categories');

  const categories = [
    'All Categories',
    'Articles',
    'Videos',
    'Research Papers',
    'Self-Help',
    'Meditation',
    'Crisis Support',
    'Academic Stress',
    'Relationships',
    'Sleep & Wellness'
  ];

  const featuredResources = [
    {
      id: 1,
      title: "Understanding Depression: A Comprehensive Guide for Students",
      category: "Articles",
      date: "December 2024",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
      description: "A detailed guide covering depression symptoms, causes, and coping strategies specifically tailored for college students.",
      type: "article",
      readTime: "8 min read",
      author: "Dr. Sarah Johnson"
    },
    {
      id: 2,
      title: "Mindfulness Meditation for Anxiety Relief",
      category: "Videos",
      date: "December 2024",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop",
      description: "A 20-minute guided meditation session designed to help reduce anxiety and promote relaxation.",
      type: "video",
      duration: "20 min",
      instructor: "Dr. Michael Chen"
    },
    {
      id: 3,
      title: "Building Resilience Through Peer Support",
      category: "Research Papers",
      date: "November 2024",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
      description: "Research findings on how peer support groups can enhance mental health outcomes in university settings.",
      type: "research",
      readTime: "15 min read",
      author: "Prof. Emily Rodriguez"
    },
    {
      id: 4,
      title: "Stress Management Techniques for Exam Period",
      category: "Self-Help",
      date: "November 2024",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=400&fit=crop",
      description: "Practical strategies to manage academic stress and maintain mental wellness during challenging periods.",
      type: "self-help",
      readTime: "6 min read",
      author: "Dr. James Wilson"
    },
    {
      id: 5,
      title: "Crisis Intervention: When to Seek Immediate Help",
      category: "Crisis Support",
      date: "December 2024",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=400&fit=crop",
      description: "Essential information about recognizing crisis situations and accessing immediate mental health support.",
      type: "article",
      readTime: "5 min read",
      author: "Crisis Support Team"
    },
    {
      id: 6,
      title: "Sleep Hygiene for Better Mental Health",
      category: "Sleep & Wellness",
      date: "December 2024",
      image: "https://images.unsplash.com/photo-1541781774459-1adebb85f557?w=600&h=400&fit=crop",
      description: "Evidence-based strategies to improve sleep quality and its impact on mental wellness.",
      type: "article",
      readTime: "7 min read",
      author: "Dr. Lisa Park"
    },
    {
      id: 7,
      title: "Healthy Relationships in College",
      category: "Relationships",
      date: "November 2024",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop",
      description: "Guidance on building and maintaining healthy relationships while managing academic pressures.",
      type: "article",
      readTime: "9 min read",
      author: "Dr. Maria Santos"
    },
    {
      id: 8,
      title: "Breathing Techniques for Panic Attacks",
      category: "Videos",
      date: "November 2024",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      description: "Step-by-step breathing exercises to help manage panic attacks and anxiety episodes.",
      type: "video",
      duration: "12 min",
      instructor: "Dr. Robert Kim"
    }
  ];

  const latestResources = [
    {
      id: 9,
      title: "The Science of Sleep and Mental Health",
      category: "Sleep & Wellness",
      date: "December 2024",
      image: "https://images.unsplash.com/photo-1541781774459-1adebb85f557?w=300&h=200&fit=crop",
      type: "article",
      readTime: "6 min read"
    },
    {
      id: 10,
      title: "Digital Wellness in the Age of Social Media",
      category: "Research Papers",
      date: "December 2024",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=200&fit=crop",
      type: "research",
      readTime: "12 min read"
    },
    {
      id: 11,
      title: "Coping with Academic Pressure",
      category: "Academic Stress",
      date: "November 2024",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop",
      type: "article",
      readTime: "8 min read"
    },
    {
      id: 12,
      title: "Progressive Muscle Relaxation",
      category: "Meditation",
      date: "November 2024",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop",
      type: "video",
      duration: "15 min"
    },
    {
      id: 13,
      title: "Time Management for Mental Wellness",
      category: "Self-Help",
      date: "October 2024",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=300&h=200&fit=crop",
      type: "article",
      readTime: "7 min read"
    },
    {
      id: 14,
      title: "Recognizing Burnout in Students",
      category: "Academic Stress",
      date: "October 2024",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=300&h=200&fit=crop",
      type: "article",
      readTime: "5 min read"
    },
    {
      id: 15,
      title: "Emergency Mental Health Resources",
      category: "Crisis Support",
      date: "October 2024",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=200&fit=crop",
      type: "article",
      readTime: "4 min read"
    },
    {
      id: 16,
      title: "Building Self-Esteem in College",
      category: "Self-Help",
      date: "September 2024",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=300&h=200&fit=crop",
      type: "article",
      readTime: "9 min read"
    }
  ];

  const filteredResources = activeCategory === 'All Categories' 
    ? featuredResources 
    : featuredResources.filter(resource => resource.category === activeCategory);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'article': return '📄';
      case 'video': return '🎥';
      case 'research': return '📊';
      case 'self-help': return '💡';
      default: return '📚';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'article': return 'from-blue-500 to-blue-600';
      case 'video': return 'from-red-500 to-red-600';
      case 'research': return 'from-purple-500 to-purple-600';
      case 'self-help': return 'from-green-500 to-green-600';
      default: return 'from-teal-500 to-teal-600';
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
            <nav className="hidden md:flex space-x-8">
              <a href="/user-home" className="text-gray-600 hover:text-teal-600 transition-colors">Home</a>
              <a href="/resources" className="text-teal-600 font-semibold">Resources</a>
              <a href="/tests/phq9" className="text-gray-600 hover:text-teal-600 transition-colors">Tests</a>
              <a href="/user-home" className="text-gray-600 hover:text-teal-600 transition-colors">About</a>
            </nav>
            <button
              onClick={() => router.push('/user-home')}
              className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="flex-1">
              <h1 className="text-5xl font-bold text-gray-900 mb-4">
                Elevare <span className="text-teal-600">Resources</span>
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                Comprehensive mental health resources including articles, videos, research papers, and self-help guides.
              </p>
            </div>
            <div className="lg:ml-8">
              <button className="bg-gradient-to-r from-teal-500 to-accent-500 hover:from-teal-600 hover:to-accent-600 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl">
                Latest Updates
              </button>
            </div>
          </div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-teal-500 to-accent-500 text-white shadow-lg'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-teal-300 hover:text-teal-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Featured Resources Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Featured <span className="text-teal-600">Resources</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredResources.slice(0, 3).map((resource, index) => (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden hover:scale-105"
              >
                <div className="relative">
                  <img
                    src={resource.image}
                    alt={resource.title}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      e.currentTarget.src = `data:image/svg+xml,${encodeURIComponent(`
                        <svg width="400" height="200" xmlns="http://www.w3.org/2000/svg">
                          <rect width="400" height="200" fill="#f0fdfa"/>
                          <text x="200" y="100" text-anchor="middle" dy=".3em" font-family="Arial" font-size="24" fill="#14b8a6">${getTypeIcon(resource.type)}</text>
                        </svg>
                      `)}`;
                    }}
                  />
                  <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${getTypeColor(resource.type)}`}>
                    {getTypeIcon(resource.type)} {resource.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                    {resource.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {resource.description}
                  </p>
                  
                  {/* Author/Instructor and Read Time/Duration */}
                  <div className="mb-4 space-y-2">
                    <div className="flex items-center text-xs text-gray-500">
                      <span className="font-medium">
                        {resource.author || resource.instructor}
                      </span>
                    </div>
                    <div className="flex items-center text-xs text-gray-500">
                      <span className="mr-4">
                        {resource.readTime || resource.duration}
                      </span>
                      <span>{resource.date}</span>
                    </div>
                  </div>
                  
                  <button className={`w-full px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r ${getTypeColor(resource.type)} hover:opacity-90 transition-opacity`}>
                    {resource.type === 'video' ? 'Watch Now' : 'Read More'}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - All Resources */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {filteredResources.map((resource, index) => (
                <motion.div
                  key={resource.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden hover:scale-105"
                >
                  <div className="relative">
                    <img
                      src={resource.image}
                      alt={resource.title}
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        e.currentTarget.src = `data:image/svg+xml,${encodeURIComponent(`
                          <svg width="400" height="200" xmlns="http://www.w3.org/2000/svg">
                            <rect width="400" height="200" fill="#f0fdfa"/>
                            <text x="200" y="100" text-anchor="middle" dy=".3em" font-family="Arial" font-size="24" fill="#14b8a6">${getTypeIcon(resource.type)}</text>
                          </svg>
                        `)}`;
                      }}
                    />
                    <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${getTypeColor(resource.type)}`}>
                      {getTypeIcon(resource.type)} {resource.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                      {resource.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {resource.description}
                    </p>
                    
                    {/* Author/Instructor and Read Time/Duration */}
                    <div className="mb-4 space-y-2">
                      <div className="flex items-center text-xs text-gray-500">
                        <span className="font-medium">
                          {resource.author || resource.instructor}
                        </span>
                      </div>
                      <div className="flex items-center text-xs text-gray-500">
                        <span className="mr-4">
                          {resource.readTime || resource.duration}
                        </span>
                        <span>{resource.date}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${getTypeColor(resource.type)}`}>
                          {getTypeIcon(resource.type)} {resource.category}
                        </span>
                      </div>
                      <button className={`px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r ${getTypeColor(resource.type)} hover:opacity-90 transition-opacity`}>
                        {resource.type === 'video' ? 'Watch' : 'Read More'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Statistics Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gradient-to-br from-teal-500 to-accent-500 rounded-2xl p-6 text-white"
            >
              <h3 className="text-xl font-bold mb-4">Resource Statistics</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm opacity-90">Total Resources</span>
                  <span className="font-bold text-lg">24</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm opacity-90">Articles</span>
                  <span className="font-bold text-lg">12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm opacity-90">Videos</span>
                  <span className="font-bold text-lg">6</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm opacity-90">Research Papers</span>
                  <span className="font-bold text-lg">4</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm opacity-90">Self-Help Guides</span>
                  <span className="font-bold text-lg">2</span>
                </div>
              </div>
            </motion.div>

            {/* Latest Resources */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Latest <span className="text-teal-600">Resources</span>
              </h2>
              <div className="space-y-4">
                {latestResources.map((resource, index) => (
                  <motion.div
                    key={resource.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 * index }}
                    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <img
                      src={resource.image}
                      alt={resource.title}
                      className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                      onError={(e) => {
                        e.currentTarget.src = `data:image/svg+xml,${encodeURIComponent(`
                          <svg width="64" height="64" xmlns="http://www.w3.org/2000/svg">
                            <rect width="64" height="64" fill="#f0fdfa"/>
                            <text x="32" y="32" text-anchor="middle" dy=".3em" font-family="Arial" font-size="20" fill="#14b8a6">${getTypeIcon(resource.type)}</text>
                          </svg>
                        `)}`;
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 mb-1">
                        {resource.title}
                      </h3>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-gray-500">{resource.readTime || resource.duration}</span>
                          <span className="text-xs text-gray-500">•</span>
                          <span className="text-xs text-gray-500">{resource.date}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`text-xs px-2 py-1 rounded-full text-white bg-gradient-to-r ${getTypeColor(resource.type)}`}>
                            {resource.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-gray-200">
                <button className="w-full text-teal-600 hover:text-teal-700 font-semibold transition-colors">
                  View All Resources →
                </button>
              </div>
            </motion.div>

            {/* Quick Access */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Quick <span className="text-teal-600">Access</span>
              </h3>
              <div className="space-y-3">
                <button 
                  onClick={() => router.push('/tests/phq9')}
                  className="w-full text-left p-3 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-blue-600 text-lg">📊</span>
                    <div>
                      <div className="font-semibold text-gray-900">Mental Health Tests</div>
                      <div className="text-sm text-gray-600">PHQ-9, GAD-7, GHQ</div>
                    </div>
                  </div>
                </button>
                
                <button 
                  onClick={() => router.push('/user-home')}
                  className="w-full text-left p-3 rounded-lg bg-purple-50 hover:bg-purple-100 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-purple-600 text-lg">👨‍⚕️</span>
                    <div>
                      <div className="font-semibold text-gray-900">Book with Mentor</div>
                      <div className="text-sm text-gray-600">Professional support</div>
                    </div>
                  </div>
                </button>
                
                <button 
                  onClick={() => alert('AI Chat feature coming soon!')}
                  className="w-full text-left p-3 rounded-lg bg-green-50 hover:bg-green-100 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-green-600 text-lg">🤖</span>
                    <div>
                      <div className="font-semibold text-gray-900">AI Assistant</div>
                      <div className="text-sm text-gray-600">24/7 support</div>
                    </div>
                  </div>
                </button>
                
                <button 
                  onClick={() => window.open('tel:1800-599-0019', '_self')}
                  className="w-full text-left p-3 rounded-lg bg-red-50 hover:bg-red-100 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-red-600 text-lg">🚨</span>
                    <div>
                      <div className="font-semibold text-gray-900">Emergency Support</div>
                      <div className="text-sm text-gray-600">1800-599-0019</div>
                    </div>
                  </div>
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12"
        >
          <div className="bg-gradient-to-r from-teal-600 to-accent-600 rounded-2xl p-8 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">
              Transform Your Mental Health Journey
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Access expert resources, connect with mentors, and join a supportive community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => router.push('/user-home')}
                className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Get Started Today
              </button>
              <button
                onClick={() => router.push('/tests/phq9')}
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-teal-600 px-8 py-3 rounded-xl font-semibold transition-all duration-300"
              >
                Take Assessment
              </button>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default ResourcesPage;
