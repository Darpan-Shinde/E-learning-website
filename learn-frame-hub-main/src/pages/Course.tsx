import { useParams } from 'react-router-dom';
import Layout from '@/components/Layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { coursesData } from '@/data/coursesData';
import { useProgress } from '@/contexts/ProgressContext';
import { Clock, Users, Star, BookOpen, CheckCircle, Play } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { getVideoDuration } from '@/utils/videoDuration';
import { useVideoProgress } from '@/hooks/useVideoProgress';

const Course = () => {
  const { id } = useParams<{ id: string }>();
  const course = coursesData.find(c => c.id === id);
  const [currentVideoUrl, setCurrentVideoUrl] = useState('');
  const [currentLessonId, setCurrentLessonId] = useState('');
  const [isWatching, setIsWatching] = useState(false);
  const [actualDurations, setActualDurations] = useState<{[key: string]: string}>({});
  const [videoProgress, setVideoProgress] = useState<{[key: string]: number}>({});
  const [courseTotalDuration, setCourseTotalDuration] = useState<string>('');
  const videoRef = useRef<HTMLVideoElement>(null);
  const { 
    getCurrentCourseProgress, 
    updateLessonProgress, 
    updateVideoProgress,
    markLessonComplete,
    getLessonProgress 
  } = useProgress();

  const { startTracking, stopTracking, resumeVideo, loadProgress } = useVideoProgress({
    videoRef,
    lessonId: currentLessonId,
    courseId: course?.id || '',
    onProgressUpdate: (currentTime, duration) => {
      if (currentLessonId) {
        const progress = (currentTime / duration) * 100;
        setVideoProgress(prev => ({ ...prev, [currentLessonId]: progress }));
        updateVideoProgress(currentLessonId, course?.id || '', currentTime, duration);
        
        // Auto-complete at 90%
        if (progress >= 90) {
          const lessonProgressData = getLessonProgress(currentLessonId);
          if (!lessonProgressData?.completed) {
            markLessonComplete(currentLessonId, course?.id || '');
          }
        }
      }
    }
  });

  // Get actual video durations and calculate total course duration
  useEffect(() => {
    if (course?.lessons) {
      let totalSeconds = 0;
      let completedDurations = 0;
      
      course.lessons.forEach(async (lesson) => {
        if (!lesson.youtubeUrl.includes('youtube.com') && !lesson.youtubeUrl.includes('youtu.be')) {
          try {
            const duration = await getVideoDuration(lesson.youtubeUrl);
            setActualDurations(prev => {
              const newDurations = { ...prev, [lesson.id]: duration };
              
              // Calculate total duration when we have all durations
              completedDurations++;
              const durationInSeconds = parseDurationToSeconds(duration);
              totalSeconds += durationInSeconds;
              
              if (completedDurations === course.lessons.length) {
                const totalDurationString = formatSecondsToTime(totalSeconds);
                setCourseTotalDuration(totalDurationString);
              }
              
              return newDurations;
            });
          } catch (error) {
            console.log('Could not get duration for:', lesson.title);
            // Use fallback duration for calculation
            completedDurations++;
            const fallbackSeconds = parseDurationToSeconds(lesson.duration);
            totalSeconds += fallbackSeconds;
            
            if (completedDurations === course.lessons.length) {
              const totalDurationString = formatSecondsToTime(totalSeconds);
              setCourseTotalDuration(totalDurationString);
            }
          }
        } else {
          // For YouTube videos, use the provided duration
          completedDurations++;
          const durationInSeconds = parseDurationToSeconds(lesson.duration);
          totalSeconds += durationInSeconds;
          
          if (completedDurations === course.lessons.length) {
            const totalDurationString = formatSecondsToTime(totalSeconds);
            setCourseTotalDuration(totalDurationString);
          }
        }
      });
    }
  }, [course]);

  // Helper function to parse duration string to seconds
  const parseDurationToSeconds = (duration: string): number => {
    const parts = duration.toLowerCase().replace(/[^0-9.:]/g, '').split(':');
    if (parts.length === 1) {
      // Format like "15 min" or "2.5 hours"
      const num = parseFloat(parts[0]);
      if (duration.includes('hour')) {
        return num * 3600;
      } else if (duration.includes('min')) {
        return num * 60;
      } else {
        return num;
      }
    } else if (parts.length === 2) {
      // Format like "15:30" (mm:ss)
      return parseInt(parts[0]) * 60 + parseInt(parts[1]);
    } else if (parts.length === 3) {
      // Format like "1:15:30" (hh:mm:ss)
      return parseInt(parts[0]) * 3600 + parseInt(parts[1]) * 60 + parseInt(parts[2]);
    }
    return 0;
  };

  // Helper function to format seconds to readable time
  const formatSecondsToTime = (totalSeconds: number): string => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = Math.floor(totalSeconds % 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else if (minutes > 0) {
      return `${minutes}m ${seconds}s`;
    } else {
      return `${seconds}s`;
    }
  };

  if (!course) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Course Not Found</h1>
            <p className="text-muted-foreground">The course you're looking for doesn't exist.</p>
          </div>
        </div>
      </Layout>
    );
  }

  const courseProgressData = getCurrentCourseProgress(course.id);
  const courseProgress = courseProgressData?.progress || 0;
  const videoToShow = currentVideoUrl || course.youtubeUrl;

  const handleVideoStart = () => {
    setIsWatching(true);
    startTracking();
  };

  const handleVideoPause = () => {
    setIsWatching(false);
    stopTracking();
  };

  const handleVideoLoadedMetadata = () => {
    resumeVideo();
  };

  const handleVideoTimeUpdate = () => {
    if (videoRef.current && currentLessonId) {
      const currentTime = videoRef.current.currentTime;
      const duration = videoRef.current.duration;
      
      if (duration && currentTime > 0) {
        const progress = (currentTime / duration) * 100;
        setVideoProgress(prev => ({ ...prev, [currentLessonId]: progress }));
      }
    }
  };

  const handleLessonComplete = (lessonId: string) => {
    markLessonComplete(lessonId, course?.id || '');
  };
  
  const handleVideoProgress = (lessonId: string) => {
    const watchTime = Math.floor(Math.random() * 900);
    const totalTime = 900;
    updateLessonProgress(lessonId, course?.id || '', watchTime, totalTime);
  };

  const handleLessonClick = (lesson: any) => {
    stopTracking();
    setCurrentVideoUrl(lesson.youtubeUrl);
    setCurrentLessonId(lesson.id);
    setIsWatching(false);
  };

  // Load saved progress for display
  useEffect(() => {
    if (course?.lessons) {
      const progressMap: {[key: string]: number} = {};
      course.lessons.forEach(lesson => {
        const progressKey = `video_progress_${lesson.id}`;
        const saved = localStorage.getItem(progressKey);
        if (saved) {
          try {
            const data = JSON.parse(saved);
            if (data.duration > 0) {
              progressMap[lesson.id] = (data.currentTime / data.duration) * 100;
            }
          } catch {}
        }
      });
      setVideoProgress(progressMap);
    }
  }, [course?.lessons]);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Player */}
            <Card>
              <CardContent className="p-0">
                <div className="aspect-video relative">
                  {videoToShow.includes('youtube.com') || videoToShow.includes('youtu.be') ? (
                    <iframe
                      src={videoToShow}
                      title={course.title}
                      className="w-full h-full rounded-t-lg"
                      allowFullScreen
                      onLoad={handleVideoStart}
                    />
                  ) : (
                    <video
                      ref={videoRef}
                      src={videoToShow}
                      title={course.title}
                      className="w-full h-full rounded-t-lg"
                      controls
                      onPlay={handleVideoStart}
                      onPause={handleVideoPause}

                      onLoadedMetadata={handleVideoLoadedMetadata}
                      onTimeUpdate={handleVideoTimeUpdate}
                    />
                  )}
                </div>
                <div className="p-6">
                  <h1 className="text-2xl lg:text-3xl font-bold mb-4">{course.title}</h1>
                  <p className="text-muted-foreground mb-6">{course.description}</p>
                  
                  {/* Course Stats */}
                  <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      {courseTotalDuration || course.duration}
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-2" />
                      {course.students.toLocaleString()} students
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 mr-2 fill-yellow-400 text-yellow-400" />
                      {course.rating}
                    </div>
                    <Badge variant={course.level === 'Beginner' ? 'default' : course.level === 'Intermediate' ? 'secondary' : 'destructive'}>
                      {course.level}
                    </Badge>
                    <Badge variant="outline">{course.category}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Course Description */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-2" />
                  About This Course
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  This comprehensive course covers all the essential topics you need to master {course.title}. 
                  Whether you're a complete beginner or looking to advance your skills, this course provides 
                  practical knowledge and hands-on experience that you can apply immediately.
                </p>
                <div className="mt-6">
                  <h4 className="font-semibold mb-3">What you'll learn:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-success mt-0.5 mr-2 flex-shrink-0" />
                      <span className="text-sm">Core concepts and fundamentals</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-success mt-0.5 mr-2 flex-shrink-0" />
                      <span className="text-sm">Practical hands-on projects</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-success mt-0.5 mr-2 flex-shrink-0" />
                      <span className="text-sm">Industry best practices</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-success mt-0.5 mr-2 flex-shrink-0" />
                      <span className="text-sm">Real-world applications</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress Card */}
            <Card className="border-accent/20">
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  Your Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Course Progress</span>
                      <span>{courseProgress}%</span>
                    </div>
                    <Progress 
                      value={courseProgress} 
                      className="h-3" 
                    />
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {courseProgress > 0 ? 'Keep up the great work!' : 'Start your learning journey'}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Lessons */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Course Content</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-1">
                  {course.lessons.map((lesson, index) => {
                    const lessonProgressData = getLessonProgress(lesson.id);
                    const isCurrentlyWatching = currentVideoUrl === lesson.youtubeUrl && isWatching;
                    const lessonVideoProgress = videoProgress[lesson.id] || 0;
                    
                    // Get saved timestamp for display
                    const getSavedTime = () => {
                      const progressKey = `video_progress_${lesson.id}`;
                      const saved = localStorage.getItem(progressKey);
                      if (saved) {
                        try {
                          const data = JSON.parse(saved);
                          return data.currentTime || 0;
                        } catch {}
                      }
                      return 0;
                    };
                    
                    const savedTime = getSavedTime();
                    
                    return (
                      <div
                        key={lesson.id}
                        className={`flex flex-col p-4 hover:bg-muted/50 cursor-pointer border-b last:border-b-0 transition-colors ${
                          isCurrentlyWatching ? 'bg-accent/10 border-accent/20' : ''
                        }`}
                        onClick={() => handleLessonClick(lesson)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="flex-shrink-0">
                              {lessonProgressData?.completed ? (
                                <CheckCircle className="h-5 w-5 text-success" />
                              ) : isCurrentlyWatching ? (
                                <div className="w-5 h-5 rounded-full border-2 border-accent flex items-center justify-center text-xs animate-pulse">
                                  <Play className="h-3 w-3 text-accent" />
                                </div>
                              ) : (
                                <div className="w-5 h-5 rounded-full border-2 border-muted-foreground flex items-center justify-center text-xs">
                                  {index + 1}
                                </div>
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-sm">
                                {lesson.title}
                              </div>
                              <div className="text-xs text-muted-foreground flex items-center space-x-2">
                                <span>{actualDurations[lesson.id] || lesson.duration}</span>
                                {savedTime > 0 && (
                                  <span className="text-accent">
                                    • {Math.floor(savedTime / 60)}:{String(Math.floor(savedTime % 60)).padStart(2, '0')}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button 
                              size="sm" 
                              variant={lessonProgressData?.completed ? "default" : "ghost"}
                              onClick={(e) => {
                                e.stopPropagation();
                                if (!lessonProgressData?.completed) {
                                  handleLessonComplete(lesson.id);
                                }
                              }}
                            >
                              {lessonProgressData?.completed ? 
                                <CheckCircle className="h-4 w-4" /> : 
                                <Play className="h-4 w-4" />
                              }
                            </Button>
                          </div>
                        </div>
                        
                        {/* Video Progress Bar */}
                        {lessonVideoProgress > 0 && !lessonProgressData?.completed && (
                          <div className="mt-2 px-8">
                            <Progress value={lessonVideoProgress} className="h-1" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button className="w-full" size="lg">
                {courseProgress > 0 ? 'Continue Learning' : 'Start Course'}
              </Button>
              <Button variant="outline" className="w-full">
                Add to Favorites
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Course;