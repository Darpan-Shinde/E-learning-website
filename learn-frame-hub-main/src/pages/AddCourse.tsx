import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { coursesAPI } from '@/services/api';
import { Plus, Trash2, Save, Eye, Shield } from 'lucide-react';
import { Course, Lesson } from '@/data/coursesData';

const AddCourse = () => {
  const { isAdmin, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (!isAdmin) {
      toast({ title: 'Access Denied', description: 'Admin access required', variant: 'destructive' });
      navigate('/');
      return;
    }
  }, [isAuthenticated, isAdmin, navigate, toast]);
  
  if (!isAuthenticated || !isAdmin) {
    return null;
  }
  const [courseData, setCourseData] = useState<Partial<Course>>({
    id: '',
    title: '',
    description: '',
    thumbnail: '',
    youtubeUrl: '',
    duration: '',
    students: 0,
    rating: 4.5,
    category: '',
    level: 'Beginner',
    lessons: []
  });

  const [newLesson, setNewLesson] = useState<Partial<Lesson>>({
    id: '',
    title: '',
    duration: '',
    youtubeUrl: ''
  });

  const handleCourseChange = (field: string, value: any) => {
    setCourseData(prev => ({ ...prev, [field]: value }));
  };

  const handleLessonChange = (field: string, value: string) => {
    setNewLesson(prev => ({ ...prev, [field]: value }));
  };

  const addLesson = () => {
    if (!newLesson.title || !newLesson.youtubeUrl) {
      toast({
        title: "Missing lesson data",
        description: "Please fill in lesson title and YouTube URL",
        variant: "destructive"
      });
      return;
    }

    const lesson: Lesson = {
      id: (courseData.lessons?.length || 0 + 1).toString(),
      title: newLesson.title || '',
      duration: newLesson.duration || '15 min',
      youtubeUrl: newLesson.youtubeUrl || ''
    };

    setCourseData(prev => ({
      ...prev,
      lessons: [...(prev.lessons || []), lesson]
    }));

    setNewLesson({ id: '', title: '', duration: '', youtubeUrl: '' });
    
    toast({
      title: "Lesson added!",
      description: "Lesson has been added to the course"
    });
  };

  const removeLesson = (index: number) => {
    setCourseData(prev => ({
      ...prev,
      lessons: prev.lessons?.filter((_, i) => i !== index) || []
    }));
  };

  const saveCourse = async () => {
    if (!courseData.title || !courseData.youtubeUrl || !courseData.category) {
      toast({
        title: "Missing required fields",
        description: "Please fill in title, main video URL, and category",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    
    try {
      const id = courseData.id || courseData.title?.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      
      const newCourse: Course = {
        id: id || '',
        title: courseData.title || '',
        description: courseData.description || '',
        thumbnail: courseData.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop',
        youtubeUrl: courseData.youtubeUrl || '',
        duration: courseData.duration || '2 hours',
        students: courseData.students || 0,
        rating: courseData.rating || 4.5,
        category: courseData.category || '',
        level: courseData.level || 'Beginner',
        lessons: courseData.lessons || []
      };

      await coursesAPI.create(newCourse);
      
      toast({
        title: "Course created successfully!",
        description: `${newCourse.title} has been added to the platform`,
      });

      // Reset form
      setCourseData({
        id: '', title: '', description: '', thumbnail: '', youtubeUrl: '',
        duration: '', students: 0, rating: 4.5, category: '', level: 'Beginner', lessons: []
      });
      
      navigate('/courses');
    } catch (error) {
      toast({
        title: "Failed to create course",
        description: "Please try again later",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const extractVideoId = (url: string) => {
    const match = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    return match ? match[1] : '';
  };

  const formatYouTubeUrl = (url: string) => {
    const videoId = extractVideoId(url);
    return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="h-8 w-8 text-yellow-500" />
              <h1 className="text-3xl font-bold">Admin: Add New Course</h1>
            </div>
            <p className="text-muted-foreground">
              Create a new course with YouTube videos and lessons
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Course Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Basic Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Course Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Course Title *</Label>
                      <Input
                        id="title"
                        value={courseData.title}
                        onChange={(e) => handleCourseChange('title', e.target.value)}
                        placeholder="e.g., Advanced React Development"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">Category *</Label>
                      <Select value={courseData.category} onValueChange={(value) => handleCourseChange('category', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Web Development">Web Development</SelectItem>
                          <SelectItem value="Data Science">Data Science</SelectItem>
                          <SelectItem value="Programming">Programming</SelectItem>
                          <SelectItem value="Design">Design</SelectItem>
                          <SelectItem value="Mobile Development">Mobile Development</SelectItem>
                          <SelectItem value="DevOps">DevOps</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={courseData.description}
                      onChange={(e) => handleCourseChange('description', e.target.value)}
                      placeholder="Describe what students will learn in this course..."
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="level">Level</Label>
                      <Select value={courseData.level} onValueChange={(value) => handleCourseChange('level', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Beginner">Beginner</SelectItem>
                          <SelectItem value="Intermediate">Intermediate</SelectItem>
                          <SelectItem value="Advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="duration">Duration</Label>
                      <Input
                        id="duration"
                        value={courseData.duration}
                        onChange={(e) => handleCourseChange('duration', e.target.value)}
                        placeholder="e.g., 3.5 hours"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="rating">Rating</Label>
                      <Input
                        id="rating"
                        type="number"
                        min="1"
                        max="5"
                        step="0.1"
                        value={courseData.rating}
                        onChange={(e) => handleCourseChange('rating', parseFloat(e.target.value))}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Media */}
              <Card>
                <CardHeader>
                  <CardTitle>Media & URLs</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="youtubeUrl">Main Course Video URL *</Label>
                    <Input
                      id="youtubeUrl"
                      value={courseData.youtubeUrl}
                      onChange={(e) => handleCourseChange('youtubeUrl', formatYouTubeUrl(e.target.value))}
                      placeholder="https://youtube.com/watch?v=..."
                    />
                    <p className="text-xs text-muted-foreground">
                      Paste any YouTube URL - it will be automatically converted to embed format
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="thumbnail">Thumbnail URL (optional)</Label>
                    <Input
                      id="thumbnail"
                      value={courseData.thumbnail}
                      onChange={(e) => handleCourseChange('thumbnail', e.target.value)}
                      placeholder="https://images.unsplash.com/..."
                    />
                    <p className="text-xs text-muted-foreground">
                      Leave empty to use a default thumbnail
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Lessons */}
              <Card>
                <CardHeader>
                  <CardTitle>Course Lessons</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Add New Lesson */}
                  <div className="border rounded-lg p-4 bg-muted/30">
                    <h4 className="font-medium mb-3">Add New Lesson</h4>
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <Input
                        placeholder="Lesson title"
                        value={newLesson.title}
                        onChange={(e) => handleLessonChange('title', e.target.value)}
                      />
                      <Input
                        placeholder="Duration (e.g., 15 min)"
                        value={newLesson.duration}
                        onChange={(e) => handleLessonChange('duration', e.target.value)}
                      />
                    </div>
                    <div className="flex gap-3">
                      <Input
                        placeholder="YouTube URL"
                        className="flex-1"
                        value={newLesson.youtubeUrl}
                        onChange={(e) => handleLessonChange('youtubeUrl', formatYouTubeUrl(e.target.value))}
                      />
                      <Button onClick={addLesson} size="sm">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Lessons List */}
                  <div className="space-y-2">
                    {courseData.lessons?.map((lesson, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium text-sm">{lesson.title}</div>
                          <div className="text-xs text-muted-foreground">{lesson.duration}</div>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => removeLesson(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    {courseData.lessons?.length === 0 && (
                      <p className="text-sm text-muted-foreground text-center py-4">
                        No lessons added yet
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Preview & Actions */}
            <div className="space-y-6">
              {/* Preview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Eye className="h-4 w-4 mr-2" />
                    Preview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                    {courseData.youtubeUrl ? (
                      <iframe
                        src={courseData.youtubeUrl}
                        title="Preview"
                        className="w-full h-full rounded-lg"
                        allowFullScreen
                      />
                    ) : (
                      <div className="text-muted-foreground text-sm">Video preview</div>
                    )}
                  </div>
                  
                  <div>
                    <h3 className="font-semibold">{courseData.title || 'Course Title'}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {courseData.description || 'Course description'}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <Badge variant="secondary">{courseData.category || 'Category'}</Badge>
                    <Badge variant="outline">{courseData.level}</Badge>
                  </div>

                  <div className="text-sm text-muted-foreground">
                    {courseData.lessons?.length || 0} lessons • {courseData.duration || '0 hours'}
                  </div>
                </CardContent>
              </Card>

              {/* Actions */}
              <Card>
                <CardContent className="p-4 space-y-3">
                  <Button onClick={saveCourse} className="w-full" size="lg" disabled={loading}>
                    <Save className="h-4 w-4 mr-2" />
                    {loading ? 'Creating Course...' : 'Save Course'}
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    Course data will be logged to console for now. In a real app, this would save to your database.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AddCourse;