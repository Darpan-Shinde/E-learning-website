// Utility to get actual video duration
export const getVideoDuration = (videoUrl: string): Promise<string> => {
  return new Promise((resolve) => {
    const video = document.createElement('video');
    video.preload = 'metadata';
    
    video.onloadedmetadata = () => {
      const duration = video.duration;
      const minutes = Math.floor(duration / 60);
      const seconds = Math.floor(duration % 60);
      
      if (minutes > 0) {
        resolve(`${minutes}:${seconds.toString().padStart(2, '0')} min`);
      } else {
        resolve(`${seconds} sec`);
      }
    };
    
    video.onerror = () => {
      resolve('Unknown');
    };
    
    video.src = videoUrl;
  });
};

// Update course data with actual video durations
export const updateCourseWithRealDurations = async (course: any) => {
  const updatedLessons = await Promise.all(
    course.lessons.map(async (lesson: any) => {
      const actualDuration = await getVideoDuration(lesson.youtubeUrl);
      return { ...lesson, duration: actualDuration };
    })
  );
  
  return { ...course, lessons: updatedLessons };
};