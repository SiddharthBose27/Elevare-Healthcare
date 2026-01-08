// Mental Health Problems Data
export const MENTAL_HEALTH_PROBLEMS = [
  {
    icon: '👥',
    title: 'Social Anxiety',
    statistic: '15 Million',
    subtitle: 'affected globally',
    description: 'Fear of social situations and being judged',
    additionalInfo: 'Often begins in teenage years',
    symptoms: ['Avoiding social events', 'Fear of speaking', 'Physical symptoms', 'Isolation'],
    color: 'green' as const,
    buttonColor: 'bg-green-500 hover:bg-green-600'
  },
  {
    icon: '⚡',
    title: 'PTSD',
    statistic: '70% Risk',
    subtitle: 'affected globally',
    description: 'Response to traumatic experiences or events',
    additionalInfo: 'High in conflict-affected regions like J&K',
    symptoms: ['Flashbacks', 'Nightmares', 'Hypervigilance', 'Avoidance'],
    color: 'purple' as const,
    buttonColor: 'bg-purple-500 hover:bg-purple-600'
  },
  {
    icon: '🍽️',
    title: 'Eating Disorders',
    statistic: '14 Million',
    subtitle: 'affected globally',
    description: 'Unhealthy relationships with food and body image',
    additionalInfo: '3 million are children & adolescents',
    symptoms: ['Food restriction', 'Body image issues', 'Mood changes', 'Social withdrawal'],
    color: 'pink' as const,
    buttonColor: 'bg-pink-500 hover:bg-pink-600'
  },
  {
    icon: '😰',
    title: 'General Anxiety',
    statistic: '284 Million',
    subtitle: 'affected globally',
    description: 'Excessive worry and fear that interferes with daily life',
    additionalInfo: 'Most common mental health disorder',
    symptoms: ['Restlessness', 'Difficulty concentrating', 'Sleep problems', 'Physical tension'],
    color: 'blue' as const,
    buttonColor: 'bg-blue-500 hover:bg-blue-600'
  },
  {
    icon: '😔',
    title: 'Depression',
    statistic: '280 Million',
    subtitle: 'affected globally',
    description: 'Persistent sadness and loss of interest in activities',
    additionalInfo: 'Leading cause of disability worldwide',
    symptoms: ['Low mood', 'Fatigue', 'Changes in appetite', 'Feelings of worthlessness'],
    color: 'indigo' as const,
    buttonColor: 'bg-indigo-500 hover:bg-indigo-600'
  },
  {
    icon: '🧠',
    title: 'ADHD',
    statistic: '366 Million',
    subtitle: 'affected globally',
    description: 'Difficulty with attention, hyperactivity, and impulsivity',
    additionalInfo: 'Often diagnosed in childhood',
    symptoms: ['Inattention', 'Hyperactivity', 'Impulsivity', 'Academic struggles'],
    color: 'orange' as const,
    buttonColor: 'bg-orange-500 hover:bg-orange-600'
  },
  {
    icon: '😴',
    title: 'Sleep Disorders',
    statistic: '50-70 Million',
    subtitle: 'affected globally',
    description: 'Problems with sleep quality, timing, or duration',
    additionalInfo: 'Affects academic performance significantly',
    symptoms: ['Insomnia', 'Sleep apnea', 'Restless sleep', 'Daytime fatigue'],
    color: 'teal' as const,
    buttonColor: 'bg-teal-500 hover:bg-teal-600'
  },
  {
    icon: '💔',
    title: 'Relationship Issues',
    statistic: '60%',
    subtitle: 'of students affected',
    description: 'Challenges in romantic, family, or peer relationships',
    additionalInfo: 'Common during college transition',
    symptoms: ['Communication problems', 'Trust issues', 'Conflict', 'Emotional distance'],
    color: 'red' as const,
    buttonColor: 'bg-red-500 hover:bg-red-600'
  }
];

// Services Data
export const SERVICES = [
  {
    icon: '🤖',
    title: 'AI-Guided First-Aid Support',
    description: 'Get immediate, personalized mental health guidance through our intelligent chat system.',
    features: ['24/7 Available', 'Confidential', 'Evidence-based', 'Multi-language'],
    color: 'from-blue-500 to-purple-600'
  },
  {
    icon: '📅',
    title: 'Confidential Booking System',
    description: 'Schedule appointments with qualified counselors and mental health professionals.',
    features: ['Secure Booking', 'Flexible Timing', 'Professional Care', 'Follow-up Support'],
    color: 'from-green-500 to-teal-600'
  },
  {
    icon: '📚',
    title: 'Psychoeducational Resource Hub',
    description: 'Access comprehensive mental health resources, guides, and educational content.',
    features: ['Regional Languages', 'Video Content', 'Audio Guides', 'Wellness Tips'],
    color: 'from-purple-500 to-pink-600'
  },
  {
    icon: '👥',
    title: 'Peer Support Platform',
    description: 'Connect with fellow students in a safe, moderated environment for mutual support.',
    features: ['Safe Environment', 'Peer Mentors', 'Community Support', 'Anonymous Options'],
    color: 'from-orange-500 to-red-600'
  }
];

// Testimonials Data
export const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    role: 'Computer Science Student',
    content: "Elevare's AI chat helped me through my anxiety during exams. The coping strategies actually worked!",
    avatar: '👩‍💻'
  },
  {
    name: 'Ahmad Khan',
    role: 'Engineering Student',
    content: "The peer support platform made me realize I'm not alone. Found amazing friends who understand my struggles.",
    avatar: '👨‍🔬'
  },
  {
    name: 'Sneha Gupta',
    role: 'Psychology Student',
    content: "As a psychology student, I'm impressed by Elevare's evidence-based approach. It's making real difference.",
    avatar: '👩‍🎓'
  }
];

// FAQ Data
export const FAQS = [
  {
    question: 'Is my information confidential?',
    answer: 'Absolutely. We use end-to-end encryption and follow strict privacy protocols. Your data is never shared without explicit consent.'
  },
  {
    question: 'How does the AI chat work?',
    answer: 'Our AI is trained on evidence-based mental health practices and provides immediate coping strategies, crisis intervention, and professional referrals when needed.'
  },
  {
    question: 'Are the counselors qualified?',
    answer: 'Yes, all our counselors are licensed mental health professionals with experience working with college students.'
  },
  {
    question: 'Is this service free?',
    answer: 'Yes, Elevare is completely free for all college students in Jammu & Kashmir as part of our mental health initiative.'
  },
  {
    question: 'What languages are supported?',
    answer: 'We support Hindi, Urdu, and English to ensure accessibility for all students in the region.'
  },
  {
    question: 'How quickly can I get help?',
    answer: 'AI chat is available 24/7 for immediate support. Counselor appointments are typically available within 24-48 hours.'
  }
];

// Navigation Items
export const NAV_ITEMS = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'How It Works', href: '#how-it-works' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' }
];

// Contact Information
export const CONTACT_INFO = {
  email: 'support@elevare.in',
  phone: '+91-1800-599-0019',
  address: 'Jammu & Kashmir, India',
  emergency: '1800-599-0019'
};
