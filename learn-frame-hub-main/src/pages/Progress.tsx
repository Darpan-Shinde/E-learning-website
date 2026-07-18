import { useEffect, useState } from 'react';
import Layout from '@/components/Layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { coursesData } from '@/data/coursesData';
import { useProgress } from '@/contexts/ProgressContext';
import { TrendingUp, Award, Clock, BookOpen, Target, Calendar, Activity } from 'lucide-react';

const ProgressPage = () => {
  const { 
    courseProgress, 
    totalCoursesEnrolled, 
    totalCoursesCompleted, 
    totalLearningTime,
    currentStreak 
  } = useProgress();
  
  const [realtimeStats, setRealtimeStats] = useState({
    sessionsToday: 3,
    minutesToday: 45,
    lastActivity: 'Just now'
  });

  // Simulate real-time activity updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealtimeStats(prev => ({
        ...prev,
        minutesToday: prev.minutesToday + (Math.random() > 0.7 ? 1 : 0),
        lastActivity: Math.random() > 0.5 ? 'Just now' : '2 minutes ago'
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const enrolledCourses = coursesData.filter(course => 
    courseProgress[course.id] !== undefined
  );

  const averageProgress = Object.values(courseProgress).reduce((acc, course) => acc + course.progress, 0) / Object.keys(courseProgress).length || 0;

  const stats = [
    {
      icon: BookOpen,
      title: 'Enrolled Courses',
      value: totalCoursesEnrolled,
      subtitle: 'Active learning paths',
      isLive: false
    },
    {
      icon: Target,
      title: 'Average Progress',
      value: `${Math.round(averageProgress)}%`,
      subtitle: 'Overall completion',
      isLive: true
    },
    {
      icon: Award,
      title: 'Completed',
      value: totalCoursesCompleted,
      subtitle: 'Courses finished',
      isLive: false
    },
    {
      icon: TrendingUp,
      title: 'Learning Streak',
      value: `${currentStreak} days`,
      subtitle: 'Keep it up!',
      isLive: true
    }
  ];

  const liveStats = [
    {
      icon: Activity,
      title: 'Today\'s Learning',
      value: `${realtimeStats.minutesToday} min`,
      subtitle: realtimeStats.lastActivity,
      color: 'text-accent'
    },
    {
      icon: Clock,
      title: 'Total Time',
      value: `${totalLearningTime.toFixed(1)}h`,
      subtitle: 'All time learning',
      color: 'text-primary'
    },
    {
      icon: Target,
      title: 'Sessions Today', 
      value: realtimeStats.sessionsToday,
      subtitle: 'Learning sessions',
      color: 'text-success'
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold mb-4">Learning Progress</h1>
          <p className="text-lg text-muted-foreground">
            Track your learning journey and see how far you've come
          </p>
        </div>



        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="touch-manipulation">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm font-medium mb-1">{stat.title}</div>
                <div className="text-xs text-muted-foreground">{stat.subtitle}</div>
              </CardContent>
            </Card>
          ))}
        </div>



        {/* Course Progress */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Active Courses */}
          <Card className="touch-manipulation">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BookOpen className="h-5 w-5 mr-2" />
                Course Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {enrolledCourses.map((course) => {
                const progress = courseProgress[course.id]?.progress || 0;
                const isRecentlyUpdated = courseProgress[course.id]?.lastAccessed && 
                  new Date().getTime() - courseProgress[course.id].lastAccessed.getTime() < 60000;
                
                return (
                  <div key={course.id} className="space-y-3 p-3 rounded-lg hover:bg-muted/50 transition-colors touch-manipulation">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-medium truncate">{course.title}</h3>
                        </div>
                        <p className="text-sm text-muted-foreground">{course.category}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge 
                          variant={progress === 100 ? "default" : progress > 50 ? "secondary" : "outline"}
                          className="ml-2"
                        >
                          {progress === 100 ? 'Completed' : progress > 50 ? 'In Progress' : 'Started'}
                        </Badge>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Progress</span>
                        <span>{progress}%</span>
                      </div>
                      <Progress 
                        value={progress} 
                        className="h-2" 
                      />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Learning Activity */}
          <Card className="touch-manipulation">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  date: 'Today',
                  activity: 'Completed lesson "Advanced JavaScript Concepts"',
                  course: 'JavaScript Advanced',
                  icon: Award
                },
                {
                  date: 'Yesterday',
                  activity: 'Started "Python for Data Science" course',
                  course: 'Data Science',
                  icon: BookOpen
                },
                {
                  date: '3 days ago',
                  activity: 'Earned certificate for React.js Fundamentals',
                  course: 'Web Development',
                  icon: Award
                },
                {
                  date: '1 week ago',
                  activity: 'Completed 5 hours of learning',
                  course: 'Multiple courses',
                  icon: Clock
                }
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <item.icon className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{item.activity}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted-foreground">{item.course}</p>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Achievements */}
        <Card className="mt-8 touch-manipulation">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Award className="h-5 w-5 mr-2" />
              Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: 'First Course', description: 'Complete your first course', earned: true },
                { title: 'Fast Learner', description: 'Complete 3 courses in a month', earned: true },
                { title: 'Consistent', description: '7-day learning streak', earned: true },
                { title: 'Expert', description: 'Complete 10 courses', earned: false }
              ].map((achievement, index) => (
                <div 
                  key={index} 
                  className={`p-4 rounded-lg border text-center touch-manipulation min-h-[120px] flex flex-col justify-center ${
                    achievement.earned 
                      ? 'bg-success/10 border-success text-success' 
                      : 'bg-muted/30 border-muted text-muted-foreground'
                  }`}
                >
                  <Award className={`h-8 w-8 mx-auto mb-2 ${achievement.earned ? 'text-success' : 'text-muted-foreground'}`} />
                  <div className="font-medium text-sm">{achievement.title}</div>
                  <div className="text-xs mt-1">{achievement.description}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default ProgressPage;