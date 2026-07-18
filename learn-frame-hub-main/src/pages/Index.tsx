import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Layout from '@/components/Layout/Layout';
import CourseCard from '@/components/Course/CourseCard';
import AIAssistant from '@/components/AIAssistant/AIAssistant';
import { coursesData, userProgress } from '@/data/coursesData';
import { useProgress } from '@/contexts/ProgressContext';
import { BookOpen, Users, Award, TrendingUp, ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const Index = () => {
  const featuredCourses = coursesData.slice(0, 3);
  const { totalCoursesEnrolled, totalCoursesCompleted, totalLearningTime } = useProgress();
  
  return (
    <Layout>
      <AIAssistant />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-hero-gradient text-primary-foreground">
        <div className="container mx-auto px-4 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Learn Without
                <span className="text-accent block">Limits</span>
              </h1>
              <p className="text-lg lg:text-xl text-primary-foreground/90 max-w-lg">
                Access thousands of courses, learn new skills, and advance your career with our comprehensive learning platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-accent hover:bg-accent-light text-accent-foreground touch-manipulation min-h-[48px]" asChild>
                  <Link to="/courses">
                    Explore Courses
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary touch-manipulation min-h-[48px]" asChild>
                  <Link to="/login">
                    <Play className="mr-2 h-5 w-5" />
                    Get Started
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <Card className="transform rotate-3 hover:rotate-0 transition-transform duration-300 touch-manipulation">
                  <CardHeader>
                    <CardTitle className="text-lg">React Mastery</CardTitle>
                    <CardDescription>Build modern web apps</CardDescription>
                  </CardHeader>
                </Card>
                <Card className="transform -rotate-3 hover:rotate-0 transition-transform duration-300 mt-8 touch-manipulation">
                  <CardHeader>
                    <CardTitle className="text-lg">Python Pro</CardTitle>
                    <CardDescription>Data science & AI</CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      

      {/* Dashboard Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Featured Courses */}
            <div className="lg:col-span-2">
              <div className="mb-8">
                <h2 className="text-3xl lg:text-4xl font-bold mb-4">Featured Courses</h2>
                <p className="text-lg text-muted-foreground">
                  Discover our most popular courses designed to help you succeed in your career
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {featuredCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    id={course.id}
                    title={course.title}
                    description={course.description}
                    thumbnail={course.thumbnail}
                    duration={course.duration}
                    students={course.students}
                    rating={course.rating}
                    category={course.category}
                    level={course.level}
                    progress={userProgress[course.id as keyof typeof userProgress]}
                  />
                ))}
              </div>
              
              <div className="text-center">
                <Button size="lg" variant="outline" className="touch-manipulation min-h-[48px]" asChild>
                  <Link to="/courses">
                    View All Courses
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
            
            {/* Stats Sidebar */}
            <div>
              <Card className="touch-manipulation">
                <CardHeader>
                  <CardTitle>Learning Stats</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <BookOpen className="h-4 w-4 mr-2 text-primary" />
                        <span className="text-sm">Courses Enrolled</span>
                      </div>
                      <span className="font-semibold">{totalCoursesEnrolled}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Award className="h-4 w-4 mr-2 text-success" />
                        <span className="text-sm">Completed</span>
                      </div>
                      <span className="font-semibold">{totalCoursesCompleted}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <TrendingUp className="h-4 w-4 mr-2 text-accent" />
                        <span className="text-sm">Learning Hours</span>
                      </div>
                      <span className="font-semibold">{totalLearningTime.toFixed(1)}h</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-lg mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Join thousands of learners who are already advancing their careers with our expert-led courses.
          </p>
          <Button size="lg" className="bg-accent hover:bg-accent-light text-accent-foreground touch-manipulation min-h-[48px]" asChild>
            <Link to="/courses">Get Started Today</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
