import { useEffect, useRef } from 'react';

interface VideoProgressOptions {
  videoRef: React.RefObject<HTMLVideoElement>;
  lessonId: string;
  courseId: string;
  onProgressUpdate: (currentTime: number, duration: number) => void;
}

export const useVideoProgress = ({ videoRef, lessonId, courseId, onProgressUpdate }: VideoProgressOptions) => {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Save progress to localStorage
  const saveProgress = (currentTime: number, duration: number) => {
    const progressKey = `video_progress_${lessonId}`;
    const progressData = {
      currentTime,
      duration,
      timestamp: Date.now(),
      courseId,
      lessonId
    };
    localStorage.setItem(progressKey, JSON.stringify(progressData));
    onProgressUpdate(currentTime, duration);
  };

  // Load progress from localStorage
  const loadProgress = (): number => {
    const progressKey = `video_progress_${lessonId}`;
    const saved = localStorage.getItem(progressKey);
    if (saved) {
      try {
        const data = JSON.parse(saved);
        return data.currentTime || 0;
      } catch {
        return 0;
      }
    }
    return 0;
  };

  // Start tracking progress
  const startTracking = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    
    intervalRef.current = setInterval(() => {
      if (videoRef.current && !videoRef.current.paused) {
        const currentTime = videoRef.current.currentTime;
        const duration = videoRef.current.duration;
        if (duration && currentTime > 0) {
          saveProgress(currentTime, duration);
        }
      }
    }, 2000);
  };

  // Stop tracking progress
  const stopTracking = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    
    // Save final position
    if (videoRef.current) {
      const currentTime = videoRef.current.currentTime;
      const duration = videoRef.current.duration;
      if (duration && currentTime > 0) {
        saveProgress(currentTime, duration);
      }
    }
  };

  // Resume video from saved position
  const resumeVideo = () => {
    if (videoRef.current && lessonId) {
      const savedTime = loadProgress();
      if (savedTime > 5) { // Only resume if more than 5 seconds
        videoRef.current.currentTime = savedTime;
      }
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    startTracking,
    stopTracking,
    resumeVideo,
    loadProgress
  };
};