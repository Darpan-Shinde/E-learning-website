import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { progressAPI } from '@/services/api';

interface LessonProgress {
  lessonId: string;
  courseId: string;
  watchTime: number;
  totalTime: number;
  completed: boolean;
  currentTime?: number;
  lastWatched?: Date;
}

interface CourseProgress {
  courseId: string;
  progress: number;
  completedLessons: number;
  totalLessons: number;
  lastAccessed: Date;
}

interface ProgressContextType {
  courseProgress: Record<string, CourseProgress>;
  lessonProgress: Record<string, LessonProgress>;
  updateLessonProgress: (lessonId: string, courseId: string, watchTime: number, totalTime: number) => void;
  updateVideoProgress: (lessonId: string, courseId: string, currentTime: number, duration: number) => void;
  markLessonComplete: (lessonId: string, courseId: string) => void;
  getCurrentCourseProgress: (courseId: string) => CourseProgress | null;
  getLessonProgress: (lessonId: string) => LessonProgress | null;
  totalCoursesEnrolled: number;
  totalCoursesCompleted: number;
  totalLearningTime: number;
  currentStreak: number;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};

interface ProgressProviderProps {
  children: React.ReactNode;
}

export const ProgressProvider: React.FC<ProgressProviderProps> = ({ children }) => {
  const { toast } = useToast();
  const [courseProgress, setCourseProgress] = useState<Record<string, CourseProgress>>({});
  const [lessonProgress, setLessonProgress] = useState<Record<string, LessonProgress>>({});
  const [currentStreak, setCurrentStreak] = useState(7);
  const [totalLearningTime, setTotalLearningTime] = useState(23.5);
  const userId = localStorage.getItem('userId') || 'demo-user';

  // Load progress from backend
  useEffect(() => {
    const loadProgress = async () => {
      try {
        const response = await progressAPI.getUserProgress(userId);
        const progressData = response.data;
        
        const courseProgressMap: Record<string, CourseProgress> = {};
        const lessonProgressMap: Record<string, LessonProgress> = {};
        
        progressData.forEach((item: any) => {
          if (item.lessonId) {
            lessonProgressMap[item.lessonId] = {
              lessonId: item.lessonId,
              courseId: item.courseId,
              watchTime: item.watchTime || 0,
              totalTime: item.totalTime || 900,
              completed: item.completed || false,
              currentTime: item.currentTime || 0,
              lastWatched: item.lastWatched ? new Date(item.lastWatched) : undefined
            };
          }
          
          if (!courseProgressMap[item.courseId]) {
            courseProgressMap[item.courseId] = {
              courseId: item.courseId,
              progress: item.progress || 0,
              completedLessons: 0,
              totalLessons: 2,
              lastAccessed: new Date(item.updatedAt || Date.now())
            };
          }
        });
        
        setCourseProgress(courseProgressMap);
        setLessonProgress(lessonProgressMap);
      } catch (error) {
        console.log('Using demo data - backend not connected');
        // Fallback to demo data
        setCourseProgress({
          'react-basics': { courseId: 'react-basics', progress: 65, completedLessons: 1, totalLessons: 2, lastAccessed: new Date() },
          'cybersecurity': { courseId: 'cybersecurity', progress: 0, completedLessons: 0, totalLessons: 1, lastAccessed: new Date() }
        });
      }
    };
    
    loadProgress();
  }, [userId]);

  const updateVideoProgress = async (lessonId: string, courseId: string, currentTime: number, duration: number) => {
    const progressPercentage = Math.min((currentTime / duration) * 100, 100);
    
    try {
      await progressAPI.updateProgress({
        userId,
        courseId,
        lessonId,
        progress: progressPercentage,
        watchTime: currentTime,
        totalTime: duration,
        currentTime,
        lastWatched: new Date().toISOString()
      });
    } catch (error) {
      console.log('Video progress not saved - backend not connected');
    }
    
    setLessonProgress(prev => ({
      ...prev,
      [lessonId]: {
        ...prev[lessonId],
        lessonId,
        courseId,
        watchTime: currentTime,
        totalTime: duration,
        currentTime,
        lastWatched: new Date(),
        completed: progressPercentage >= 90
      }
    }));

    // Update course progress
    setCourseProgress(prev => {
      const course = prev[courseId] || { 
        courseId, 
        progress: 0, 
        completedLessons: 0, 
        totalLessons: 2, 
        lastAccessed: new Date() 
      };
      
      const allCourseLessons = Object.values(lessonProgress).filter(lesson => lesson.courseId === courseId);
      const completedLessonsCount = allCourseLessons.filter(lesson => lesson.completed).length;
      const totalLessonsCount = Math.max(course.totalLessons, allCourseLessons.length + 1);
      
      const isThisLessonCompleted = progressPercentage >= 90;
      const adjustedCompletedCount = isThisLessonCompleted ? 
        Math.max(completedLessonsCount, course.completedLessons + 1) : 
        completedLessonsCount;
      
      const newProgress = Math.round((adjustedCompletedCount / totalLessonsCount) * 100);

      return {
        ...prev,
        [courseId]: {
          ...course,
          progress: Math.min(newProgress, 100),
          completedLessons: adjustedCompletedCount,
          totalLessons: totalLessonsCount,
          lastAccessed: new Date()
        }
      };
    });
  };

  const updateLessonProgress = async (lessonId: string, courseId: string, watchTime: number, totalTime: number) => {
    const progressPercentage = Math.min((watchTime / totalTime) * 100, 100);
    
    try {
      await progressAPI.updateProgress({
        userId,
        courseId,
        lessonId,
        progress: progressPercentage,
        watchTime,
        totalTime
      });
    } catch (error) {
      console.log('Progress not saved - backend not connected');
    }
    
    setLessonProgress(prev => ({
      ...prev,
      [lessonId]: {
        lessonId,
        courseId,
        watchTime,
        totalTime,
        completed: progressPercentage >= 90
      }
    }));

    // Update course progress based on lesson completion
    setCourseProgress(prev => {
      const course = prev[courseId] || { 
        courseId, 
        progress: 0, 
        completedLessons: 0, 
        totalLessons: 2, 
        lastAccessed: new Date() 
      };
      
      // Calculate overall course progress based on all lessons
      const allCourseLessons = Object.values(lessonProgress).filter(lesson => lesson.courseId === courseId);
      const completedLessonsCount = allCourseLessons.filter(lesson => lesson.completed).length;
      const totalLessonsCount = Math.max(course.totalLessons, allCourseLessons.length + 1);
      
      // If this lesson is now completed, add to completed count
      const isThisLessonCompleted = progressPercentage >= 90;
      const adjustedCompletedCount = isThisLessonCompleted ? 
        Math.max(completedLessonsCount, course.completedLessons + 1) : 
        completedLessonsCount;
      
      const newProgress = Math.round((adjustedCompletedCount / totalLessonsCount) * 100);

      return {
        ...prev,
        [courseId]: {
          ...course,
          progress: Math.min(newProgress, 100),
          completedLessons: adjustedCompletedCount,
          totalLessons: totalLessonsCount,
          lastAccessed: new Date()
        }
      };
    });

    setTotalLearningTime(prev => prev + (watchTime / 3600)); // Convert seconds to hours
  };

  const markLessonComplete = async (lessonId: string, courseId: string) => {
    try {
      await progressAPI.updateProgress({
        userId,
        courseId,
        lessonId,
        progress: 100,
        watchTime: 900,
        totalTime: 900
      });
    } catch (error) {
      console.log('Progress not saved - backend not connected');
    }
    
    setLessonProgress(prev => ({
      ...prev,
      [lessonId]: {
        ...prev[lessonId],
        lessonId,
        courseId,
        watchTime: 900,
        totalTime: 900,
        completed: true
      }
    }));

    setCourseProgress(prev => {
      const course = prev[courseId] || { 
        courseId, 
        progress: 0, 
        completedLessons: 0, 
        totalLessons: 2, 
        lastAccessed: new Date() 
      };
      
      const newCompletedLessons = Math.min(course.completedLessons + 1, course.totalLessons);
      const newProgress = Math.round((newCompletedLessons / course.totalLessons) * 100);

      if (newProgress === 100) {
        toast({ title: "🎉 Course Completed!", description: "Congratulations! You've completed this course." });
      } else {
        toast({ title: "✅ Lesson Completed!", description: `Great job! You've completed another lesson.` });
      }

      return {
        ...prev,
        [courseId]: {
          ...course,
          completedLessons: newCompletedLessons,
          progress: newProgress,
          lastAccessed: new Date()
        }
      };
    });

    setTotalLearningTime(prev => prev + 0.5);
    setCurrentStreak(prev => prev + Math.random() > 0.7 ? 1 : 0);
  };

  const getCurrentCourseProgress = (courseId: string): CourseProgress | null => {
    return courseProgress[courseId] || null;
  };

  const getLessonProgress = (lessonId: string): LessonProgress | null => {
    return lessonProgress[lessonId] || null;
  };

  const totalCoursesEnrolled = Object.keys(courseProgress).length;
  const totalCoursesCompleted = Object.values(courseProgress).filter(course => course.progress === 100).length;

  // Removed unnecessary interval that was causing performance issues

  const value: ProgressContextType = {
    courseProgress,
    lessonProgress,
    updateLessonProgress,
    updateVideoProgress,
    markLessonComplete,
    getCurrentCourseProgress,
    getLessonProgress,
    totalCoursesEnrolled,
    totalCoursesCompleted,
    totalLearningTime,
    currentStreak
  };

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
};