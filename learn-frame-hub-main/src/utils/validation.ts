// Validation utilities for the application
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
  return password.length >= 6;
};

export const validateCourseData = (course: any): boolean => {
  return !!(course.title && course.description && course.category);
};

export const sanitizeInput = (input: string): string => {
  return input.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
};

export const isValidYouTubeUrl = (url: string): boolean => {
  return /^https:\/\/(www\.)?youtube\.com\/embed\/[a-zA-Z0-9_-]+$/.test(url);
};

export const validateNoteContent = (content: string): boolean => {
  return content.trim().length > 0 && content.length <= 1000;
};

export const validateTimestamp = (timestamp: number): boolean => {
  return timestamp >= 0 && timestamp <= 86400; // Max 24 hours in seconds
};