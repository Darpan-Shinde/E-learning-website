// Unit tests for critical validation functions
import { describe, it, expect } from 'vitest';

// Validation utilities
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

// Tests
describe('Validation Utils', () => {
  describe('validateEmail', () => {
    it('should validate correct email formats', () => {
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('user.name@domain.co.uk')).toBe(true);
    });

    it('should reject invalid email formats', () => {
      expect(validateEmail('invalid-email')).toBe(false);
      expect(validateEmail('test@')).toBe(false);
      expect(validateEmail('@domain.com')).toBe(false);
    });
  });

  describe('validatePassword', () => {
    it('should accept passwords with 6+ characters', () => {
      expect(validatePassword('123456')).toBe(true);
      expect(validatePassword('password123')).toBe(true);
    });

    it('should reject passwords with less than 6 characters', () => {
      expect(validatePassword('12345')).toBe(false);
      expect(validatePassword('')).toBe(false);
    });
  });

  describe('validateCourseData', () => {
    it('should validate complete course data', () => {
      const validCourse = {
        title: 'Test Course',
        description: 'Test Description',
        category: 'Programming'
      };
      expect(validateCourseData(validCourse)).toBe(true);
    });

    it('should reject incomplete course data', () => {
      expect(validateCourseData({})).toBe(false);
      expect(validateCourseData({ title: 'Test' })).toBe(false);
    });
  });

  describe('sanitizeInput', () => {
    it('should remove script tags', () => {
      const maliciousInput = '<script>alert("xss")</script>Hello';
      expect(sanitizeInput(maliciousInput)).toBe('Hello');
    });

    it('should preserve safe content', () => {
      const safeInput = 'Hello <b>World</b>';
      expect(sanitizeInput(safeInput)).toBe('Hello <b>World</b>');
    });
  });

  describe('isValidYouTubeUrl', () => {
    it('should validate YouTube embed URLs', () => {
      expect(isValidYouTubeUrl('https://www.youtube.com/embed/dQw4w9WgXcQ')).toBe(true);
      expect(isValidYouTubeUrl('https://youtube.com/embed/abc123')).toBe(true);
    });

    it('should reject invalid URLs', () => {
      expect(isValidYouTubeUrl('https://malicious.com/embed/video')).toBe(false);
      expect(isValidYouTubeUrl('javascript:alert("xss")')).toBe(false);
    });
  });
});