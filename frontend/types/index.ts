// Mental Health Problem Types
export interface MentalHealthProblem {
  icon: string;
  title: string;
  statistic: string;
  subtitle: string;
  description: string;
  additionalInfo: string;
  symptoms: string[];
  color: 'green' | 'purple' | 'pink' | 'blue' | 'indigo' | 'orange' | 'teal' | 'red';
  buttonColor: string;
}

// Service Types
export interface Service {
  icon: string;
  title: string;
  description: string;
  features: string[];
  color: string;
}

// Testimonial Types
export interface Testimonial {
  name: string;
  role: string;
  content: string;
  avatar: string;
}

// FAQ Types
export interface FAQ {
  question: string;
  answer: string;
}

// Contact Form Types
export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

// Navigation Types
export interface NavItem {
  name: string;
  href: string;
}

// Animation Variants
export interface AnimationVariants {
  hidden: {
    opacity: number;
    y?: number;
    x?: number;
    scale?: number;
  };
  visible: {
    opacity: number;
    y?: number;
    x?: number;
    scale?: number;
  };
}
