'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

const PeerSupportPage: React.FC = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('discussions');
  const [selectedCategory, setSelectedCategory] = useState('All Topics');
  const [showCreatePost, setShowCreatePost] = useState(false);

  const categories = [
    'All Topics',
    'Academic Stress',
    'Relationships',
    'Anxiety & Depression',
    'Sleep Issues',
    'Career Guidance',
    'Family Problems',
    'Social Anxiety',
    'Study Tips',
    'General Support'
  ];

  const discussions = [
    {
      id: 1,
      title: "Feeling overwhelmed with final exams - anyone else?",
      content: "I have 5 exams next week and I'm feeling really stressed. Any tips for managing exam anxiety?",
      author: "Anonymous Student",
      category: "Academic Stress",
      timestamp: "2 hours ago",
      likes: 24,
      comments: 8,
      isLiked: false,
      tags: ["exams", "stress", "study"]
    },
    {
      id: 2,
      title: "How to deal with social anxiety in group projects",
      content: "I always feel nervous speaking up in group projects. Any advice from others who've overcome this?",
      author: "Anonymous Peer",
      category: "Social Anxiety",
      timestamp: "4 hours ago",
      likes: 18,
      comments: 12,
      isLiked: true,
      tags: ["social-anxiety", "group-work", "confidence"]
    },
    {
      id: 3,
      title: "Sleep schedule completely messed up",
      content: "Been pulling all-nighters and now I can't sleep properly. Any suggestions for resetting sleep cycle?",
      author: "Anonymous User",
      category: "Sleep Issues",
      timestamp: "6 hours ago",
      likes: 15,
      comments: 6,
      isLiked: false,
      tags: ["sleep", "schedule", "health"]
    },
    {
      id: 4,
      title: "Career confusion - need guidance",
      content: "I'm in my final year but still unsure about my career path. How did you decide what to pursue?",
      author: "Anonymous Graduate",
      category: "Career Guidance",
      timestamp: "1 day ago",
      likes: 32,
      comments: 15,
      isLiked: false,
      tags: ["career", "guidance", "future"]
    },
    {
      id: 5,
      title: "Family pressure affecting mental health",
      content: "My family has high expectations and it's causing me a lot of stress. Anyone else dealing with this?",
      author: "Anonymous Student",
      category: "Family Problems",
      timestamp: "1 day ago",
      likes: 28,
      comments: 11,
      isLiked: true,
      tags: ["family", "pressure", "expectations"]
    }
  ];

  const liveChatMessages = [
    {
      id: 1,
      username: "SupportPeer_01",
      message: "Hey everyone! How's everyone doing today?",
      timestamp: "2 min ago",
      isOnline: true
    },
    {
      id: 2,
      username: "AnonymousHelper",
      message: "Feeling a bit stressed about upcoming deadlines",
      timestamp: "1 min ago",
      isOnline: true
    },
    {
      id: 3,
      username: "StudyBuddy_99",
      message: "Same here! We got this though 💪",
      timestamp: "30 sec ago",
      isOnline: true
    }
  ];

  const quickActions = [
    {
      icon: "💬",
      title: "Start Discussion",
      description: "Share your thoughts or ask questions",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: "🤝",
      title: "Offer Support",
      description: "Help others with your experience",
      color: "from-green-500 to-green-600"
    },
    {
      icon: "📚",
      title: "Study Groups",
      description: "Find study partners",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: "🎯",
      title: "Goal Setting",
      description: "Set and track personal goals",
      color: "from-orange-500 to-orange-600"
    }
  ];

  const handleLike = (id: number) => {
    // This would update the database in the future
    console.log(`Liked post ${id}`);
  };

  const handleComment = (id: number) => {
    // This would open a comment modal in the future
    console.log(`Comment on post ${id}`);
  };

  return (
    <div className="min-h-screen bg-[#f0fdfa]">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200/50 sticky top-0 z-50">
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
            
            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="/user-home" className="text-gray-600 hover:text-teal-600 transition-colors">Home</a>
              <a href="/resources" className="text-gray-600 hover:text-teal-600 transition-colors">Resources</a>
              <a href="/peer-support" className="text-teal-600 font-semibold">Community</a>
              <a href="/tests/phq9" className="text-gray-600 hover:text-teal-600 transition-colors">Tests</a>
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
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Peer Support <span className="text-teal-600">Community</span>
          </h1>
          <p className="text-xl text-gray-600 mb-6 max-w-3xl mx-auto">
            Connect with fellow students, share experiences, and support each other in a safe, anonymous environment.
          </p>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto mb-8">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-2xl font-bold text-teal-600">1,247</div>
              <div className="text-sm text-gray-600">Active Members</div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-2xl font-bold text-blue-600">89</div>
              <div className="text-sm text-gray-600">Discussions Today</div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-2xl font-bold text-green-600">342</div>
              <div className="text-sm text-gray-600">Support Given</div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-2xl font-bold text-purple-600">24/7</div>
              <div className="text-sm text-gray-600">Available</div>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-4 gap-4 mb-8"
        >
          {quickActions.map((action, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105"
            >
              <div className="text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${action.color} mb-4`}>
                  <span className="text-white text-2xl">{action.icon}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{action.title}</h3>
                <p className="text-gray-600 text-sm">{action.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Left Sidebar - Categories */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-xl p-6 shadow-lg sticky top-24"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Topics
              </h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === category
                        ? 'bg-teal-100 text-teal-700 font-semibold'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Main Content - Discussions */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl p-6 shadow-lg mb-6"
            >
              <div className="flex space-x-4 mb-6">
                <button
                  onClick={() => setActiveTab('discussions')}
                  className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                    activeTab === 'discussions'
                      ? 'bg-teal-500 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Discussions
                </button>
                <button
                  onClick={() => setActiveTab('live-chat')}
                  className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                    activeTab === 'live-chat'
                      ? 'bg-teal-500 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Live Chat
                </button>
              </div>

              {/* Create Post Button */}
              <button
                onClick={() => setShowCreatePost(!showCreatePost)}
                className="w-full bg-gradient-to-r from-teal-500 to-accent-500 hover:from-teal-600 hover:to-accent-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl mb-6"
              >
                + Start New Discussion
              </button>

              {/* Create Post Form */}
              {showCreatePost && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-gray-50 rounded-lg p-6 mb-6"
                >
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Create New Discussion</h4>
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Discussion title..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                    <textarea
                      placeholder="Share your thoughts or ask a question..."
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                    <div className="flex justify-end space-x-3">
                      <button
                        onClick={() => setShowCreatePost(false)}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                      >
                        Cancel
                      </button>
                      <button className="px-6 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition-colors">
                        Post Discussion
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Discussions List */}
              {activeTab === 'discussions' && (
                <div className="space-y-4">
                  {discussions
                    .filter(discussion => selectedCategory === 'All Topics' || discussion.category === selectedCategory)
                    .map((discussion, index) => (
                    <motion.div
                      key={discussion.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 * index }}
                      className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">{discussion.title}</h3>
                          <p className="text-gray-600 mb-3">{discussion.content}</p>
                          
                          {/* Tags */}
                          <div className="flex flex-wrap gap-2 mb-3">
                            {discussion.tags.map((tag, tagIndex) => (
                              <span
                                key={tagIndex}
                                className="px-2 py-1 bg-teal-100 text-teal-700 text-xs rounded-full"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full ml-4">
                          {discussion.category}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>{discussion.author}</span>
                          <span>•</span>
                          <span>{discussion.timestamp}</span>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <button
                            onClick={() => handleLike(discussion.id)}
                            className={`flex items-center space-x-1 px-3 py-1 rounded-lg transition-colors ${
                              discussion.isLiked
                                ? 'bg-red-100 text-red-600'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                          >
                            <span>❤️</span>
                            <span>{discussion.likes}</span>
                          </button>
                          
                          <button
                            onClick={() => handleComment(discussion.id)}
                            className="flex items-center space-x-1 px-3 py-1 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
                          >
                            <span>💬</span>
                            <span>{discussion.comments}</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Live Chat */}
              {activeTab === 'live-chat' && (
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-gray-900">Live Chat</h4>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">12 online</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                    {liveChatMessages.map((message) => (
                      <div key={message.id} className="flex items-start space-x-3">
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-accent-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-semibold">
                              {message.username.charAt(0)}
                            </span>
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-semibold text-gray-900">{message.username}</span>
                            <span className="text-xs text-gray-500">{message.timestamp}</span>
                            {message.isOnline && (
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            )}
                          </div>
                          <p className="text-gray-700">{message.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex space-x-3">
                    <input
                      type="text"
                      placeholder="Type your message..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                    <button className="px-6 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition-colors">
                      Send
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Right Sidebar - Online Users & Quick Links */}
          <div className="lg:col-span-1 space-y-6">
            {/* Online Users */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-white rounded-xl p-6 shadow-lg"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Online Now <span className="text-green-600">(12)</span>
              </h3>
              <div className="space-y-3">
                {['SupportPeer_01', 'AnonymousHelper', 'StudyBuddy_99', 'MentalHealth_24', 'StudentLife_88'].map((user, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-accent-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-semibold">{user.charAt(0)}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-semibold text-gray-900">{user}</span>
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      </div>
                      <span className="text-xs text-gray-500">Active now</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-xl p-6 shadow-lg"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Links</h3>
              <div className="space-y-3">
                <button 
                  onClick={() => router.push('/tests/phq9')}
                  className="w-full text-left p-3 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-blue-600 text-lg">📊</span>
                    <div>
                      <div className="font-semibold text-gray-900">Mental Health Tests</div>
                      <div className="text-sm text-gray-600">Check your wellness</div>
                    </div>
                  </div>
                </button>
                
                <button 
                  onClick={() => router.push('/resources')}
                  className="w-full text-left p-3 rounded-lg bg-green-50 hover:bg-green-100 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-green-600 text-lg">📚</span>
                    <div>
                      <div className="font-semibold text-gray-900">Resources</div>
                      <div className="text-sm text-gray-600">Articles & guides</div>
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

            {/* Community Guidelines */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="bg-gradient-to-br from-teal-500 to-accent-500 rounded-xl p-6 text-white"
            >
              <h3 className="text-lg font-bold mb-4">Community Guidelines</h3>
              <ul className="space-y-2 text-sm">
                <li>• Be respectful and supportive</li>
                <li>• Maintain anonymity</li>
                <li>• No personal information sharing</li>
                <li>• Report inappropriate content</li>
                <li>• Seek professional help when needed</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PeerSupportPage;
