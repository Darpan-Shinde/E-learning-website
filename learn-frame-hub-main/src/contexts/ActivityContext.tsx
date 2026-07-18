import React, { createContext, useContext, useState } from 'react';

export interface Activity {
  id: string;
  type: 'video_watched' | 'lesson_completed' | 'course_started' | 'quiz_completed' | 'note_added';
  title: string;
  description: string;
  courseId: string;
  courseName: string;
  timestamp: Date;
  metadata?: {
    lessonId?: string;
    lessonName?: string;
    progress?: number;
    score?: number;
  };
}

interface ActivityContextType {
  activities: Activity[];
  addActivity: (activity: Omit<Activity, 'id' | 'timestamp'>) => void;
  getRecentActivities: (limit?: number) => Activity[];
}

const ActivityContext = createContext<ActivityContextType | undefined>(undefined);

export const useActivity = () => {
  const context = useContext(ActivityContext);
  if (!context) {
    throw new Error('useActivity must be used within an ActivityProvider');
  }
  return context;
};

export const ActivityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activities, setActivities] = useState<Activity[]>([
    {
      id: '1',
      type: 'video_watched',
      title: 'Watched Introduction to React',
      description: 'Completed 15 minutes of video content',
      courseId: 'react-basics',
      courseName: 'React.js Fundamentals',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      metadata: { lessonId: '1', lessonName: 'Introduction to React', progress: 100 }
    },
    {
      id: '2',
      type: 'lesson_completed',
      title: 'Completed Components and JSX',
      description: 'Successfully finished lesson and quiz',
      courseId: 'react-basics',
      courseName: 'React.js Fundamentals',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      metadata: { lessonId: '2', lessonName: 'Components and JSX', score: 95 }
    },
    {
      id: '3',
      type: 'course_started',
      title: 'Started Python for Data Science',
      description: 'Enrolled in new course',
      courseId: 'python-data-science',
      courseName: 'Python for Data Science',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000)
    }
  ]);

  const addActivity = (activityData: Omit<Activity, 'id' | 'timestamp'>) => {
    const newActivity: Activity = {
      ...activityData,
      id: Date.now().toString(),
      timestamp: new Date()
    };
    
    setActivities(prev => [newActivity, ...prev].slice(0, 50)); // Keep only last 50 activities
  };

  const getRecentActivities = (limit = 10) => {
    return activities.slice(0, limit);
  };

  return (
    <ActivityContext.Provider value={{ activities, addActivity, getRecentActivities }}>
      {children}
    </ActivityContext.Provider>
  );
};