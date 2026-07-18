import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth API
export const authAPI = {
  register: (userData: { email: string; password: string; name: string }) =>
    api.post('/auth/register', userData),
  
  login: (credentials: { email: string; password: string }) =>
    api.post('/auth/login', credentials),
};

// Courses API
export const coursesAPI = {
  getAll: () => api.get('/courses'),
  getById: (id: string) => {
    if (!id || typeof id !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(id)) {
      throw new Error('Invalid course ID');
    }
    return api.get(`/courses/${encodeURIComponent(id)}`);
  },
  create: (courseData: any) => api.post('/courses', courseData),
};

// Progress API
export const progressAPI = {
  getUserProgress: (userId: string) => {
    if (!userId || typeof userId !== 'string') {
      throw new Error('Invalid userId');
    }
    return api.get(`/progress/${encodeURIComponent(userId)}`);
  },
  updateProgress: (progressData: {
    userId: string;
    courseId: string;
    lessonId: string;
    progress: number;
    watchTime: number;
    totalTime: number;
  }) => api.post('/progress', progressData),
  
  markComplete: (progressId: string) => {
    if (!progressId || typeof progressId !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(progressId)) {
      throw new Error('Invalid progress ID');
    }
    return api.put(`/progress/${encodeURIComponent(progressId)}/complete`);
  },
};

// Notes API
export const notesAPI = {
  getCourseNotes: (userId: string, courseId: string) => {
    // Validate inputs to prevent injection
    if (!userId || !courseId || typeof userId !== 'string' || typeof courseId !== 'string') {
      throw new Error('Invalid userId or courseId');
    }
    return api.get(`/notes/${encodeURIComponent(userId)}/${encodeURIComponent(courseId)}`);
  },
  
  create: (noteData: {
    userId: string;
    courseId: string;
    lessonId: string;
    content: string;
    timestamp: number;
  }) => api.post('/notes', noteData),
  
  update: (noteId: string, content: string) => {
    if (!noteId || typeof noteId !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(noteId)) {
      throw new Error('Invalid note ID');
    }
    return api.put(`/notes/${encodeURIComponent(noteId)}`, { content });
  },
  
  delete: (noteId: string) => {
    if (!noteId || typeof noteId !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(noteId)) {
      throw new Error('Invalid note ID');
    }
    return api.delete(`/notes/${encodeURIComponent(noteId)}`);
  },
};

// Reviews API
export const reviewsAPI = {
  getCourseReviews: (courseId: string) => {
    if (!courseId || typeof courseId !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(courseId)) {
      throw new Error('Invalid course ID');
    }
    return api.get(`/reviews/${encodeURIComponent(courseId)}`);
  },
  create: (reviewData: {
    userId: string;
    courseId: string;
    rating: number;
    comment: string;
  }) => api.post('/reviews', reviewData),
};

export default api;