// Utility functions for the Elevare application

/**
 * Smooth scroll to a specific element by ID
 */
export const scrollToElement = (elementId: string): void => {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

/**
 * Format phone number for display
 */
export const formatPhoneNumber = (phone: string): string => {
  return phone.replace(/(\d{4})(\d{3})(\d{4})/, '$1-$2-$3');
};

/**
 * Validate email format
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Generate random ID for components
 */
export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

/**
 * Debounce function for performance optimization
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Check if element is in viewport
 */
export const isInViewport = (element: Element): boolean => {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
};

/**
 * Format date for display
 */
export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
};

/**
 * Get color classes based on theme
 */
export const getColorClasses = (color: string) => {
  const colorMap: Record<string, string> = {
    green: 'text-green-600',
    purple: 'text-purple-600',
    pink: 'text-pink-600',
    blue: 'text-blue-600',
    indigo: 'text-indigo-600',
    orange: 'text-orange-600',
    teal: 'text-teal-600',
    red: 'text-red-600'
  };
  return colorMap[color] || 'text-gray-600';
};

/**
 * Get gradient classes based on theme
 */
export const getGradientClasses = (color: string) => {
  const gradientMap: Record<string, string> = {
    green: 'bg-gradient-to-br from-green-400 to-green-600',
    purple: 'bg-gradient-to-br from-purple-400 to-purple-600',
    pink: 'bg-gradient-to-br from-pink-400 to-pink-600',
    blue: 'bg-gradient-to-br from-blue-400 to-blue-600',
    indigo: 'bg-gradient-to-br from-indigo-400 to-indigo-600',
    orange: 'bg-gradient-to-br from-orange-400 to-orange-600',
    teal: 'bg-gradient-to-br from-teal-400 to-teal-600',
    red: 'bg-gradient-to-br from-red-400 to-red-600'
  };
  return gradientMap[color] || 'bg-gradient-to-br from-gray-400 to-gray-600';
};
