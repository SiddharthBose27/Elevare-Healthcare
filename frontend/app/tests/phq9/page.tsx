'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

const PHQ9TestPage: React.FC = () => {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const questions = [
    "Little interest or pleasure in doing things",
    "Feeling down, depressed, or hopeless",
    "Trouble falling or staying asleep, or sleeping too much",
    "Feeling tired or having little energy",
    "Poor appetite or overeating",
    "Feeling bad about yourself - or that you are a failure or have let yourself or your family down",
    "Trouble concentrating on things, such as reading the newspaper or watching television",
    "Moving or speaking so slowly that other people could have noticed, or the opposite - being so fidgety or restless that you have been moving around a lot more than usual",
    "Thoughts that you would be better off dead, or of hurting yourself"
  ];

  const options = [
    "Not at all",
    "Several days",
    "More than half the days",
    "Nearly every day"
  ];

  const handleAnswer = (answer: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answer;
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const calculateScore = () => {
    return answers.reduce((sum, answer) => sum + answer, 0);
  };

  const getSeverityLevel = (score: number) => {
    if (score <= 4) return { level: "Minimal", color: "green", description: "Minimal depression" };
    if (score <= 9) return { level: "Mild", color: "yellow", description: "Mild depression" };
    if (score <= 14) return { level: "Moderate", color: "orange", description: "Moderate depression" };
    if (score <= 19) return { level: "Moderately Severe", color: "red", description: "Moderately severe depression" };
    return { level: "Severe", color: "red", description: "Severe depression" };
  };

  const goBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    } else {
      router.push('/user-home');
    }
  };

  const closeTest = () => {
    router.push('/user-home');
  };

  if (showResults) {
    const score = calculateScore();
    const severity = getSeverityLevel(score);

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
              <button
                onClick={closeTest}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Close Test
              </button>
            </div>
          </div>
        </header>

        {/* Results */}
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              PHQ-9 <span className="text-teal-600">Assessment Results</span>
            </h1>
            <p className="text-xl text-gray-600">
              Your depression screening results
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl p-8 shadow-xl mb-8"
          >
            <div className="text-center">
              <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full bg-${severity.color}-100 mb-6`}>
                <span className={`text-${severity.color}-600 text-4xl font-bold`}>{score}</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {severity.level} Depression
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                {severity.description}
              </p>
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">What this means:</h3>
                <p className="text-gray-600 leading-relaxed">
                  {score <= 4 && "Your responses suggest minimal depression symptoms. Continue maintaining your current wellness practices."}
                  {score > 4 && score <= 9 && "Your responses suggest mild depression symptoms. Consider speaking with a counselor or healthcare provider."}
                  {score > 9 && score <= 14 && "Your responses suggest moderate depression symptoms. We recommend speaking with a mental health professional."}
                  {score > 14 && score <= 19 && "Your responses suggest moderately severe depression symptoms. Please consider reaching out to a mental health professional soon."}
                  {score > 19 && "Your responses suggest severe depression symptoms. Please consider reaching out to a mental health professional immediately."}
                </p>
              </div>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => router.push('/user-home')}
                  className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Back to Home
                </button>
                <button
                  onClick={() => {
                    if (score <= 9) {
                      // Low risk - redirect to AI chatbot
                      alert('AI Chat feature coming soon!');
                    } else {
                      // High risk - redirect to mentor booking
                      router.push('/user-home');
                      // Scroll to mentor booking section or show mentor booking modal
                      setTimeout(() => {
                        const mentorSection = document.querySelector('[data-section="mentor-booking"]');
                        if (mentorSection) {
                          mentorSection.scrollIntoView({ behavior: 'smooth' });
                        }
                      }, 100);
                    }
                  }}
                  className={`${score <= 9 ? 'bg-blue-500 hover:bg-blue-600' : 'bg-purple-500 hover:bg-purple-600'} text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl`}
                >
                  {score <= 9 ? 'Talk to AI Assistant' : 'Book with Mentor'}
                </button>
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    );
  }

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
            <button
              onClick={closeTest}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Close Test
            </button>
          </div>
        </div>
      </header>

      {/* Test Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            PHQ-9 <span className="text-teal-600">Depression Screening</span>
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            Patient Health Questionnaire-9
          </p>
          <div className="bg-teal-50 rounded-lg p-4 inline-block">
            <p className="text-teal-700 font-semibold">
              Question {currentQuestion + 1} of {questions.length}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl p-8 shadow-xl mb-8"
        >
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Over the last 2 weeks, how often have you been bothered by:
            </h2>
            <h3 className="text-xl text-gray-700 mb-8">
              {questions[currentQuestion]}
            </h3>
          </div>

          <div className="space-y-4">
            {options.map((option, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
                onClick={() => handleAnswer(index)}
                className="w-full bg-gradient-to-r from-blue-50 to-teal-50 hover:from-blue-100 hover:to-teal-100 border border-blue-200 hover:border-teal-300 text-gray-800 px-6 py-4 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-lg text-left"
              >
                <span className="text-blue-600 font-bold mr-3">{index}.</span>
                {option}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Progress Bar */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600 font-semibold">Progress</span>
            <span className="text-teal-600 font-bold">
              {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <motion.div
              className="bg-gradient-to-r from-teal-500 to-accent-500 h-3 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <button
            onClick={goBack}
            className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            {currentQuestion === 0 ? 'Back to Home' : 'Previous'}
          </button>
          <div className="text-gray-500 font-semibold py-3">
            Question {currentQuestion + 1} of {questions.length}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PHQ9TestPage;
