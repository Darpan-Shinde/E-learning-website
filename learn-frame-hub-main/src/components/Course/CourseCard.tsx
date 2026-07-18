import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Clock, Users, Star, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useProgress } from '@/contexts/ProgressContext';

interface CourseCardProps {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: string;
  students: number;
  rating: number;
  category: string;
  progress?: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
}

const getLevelVariant = (level: string) => {
  if (level === 'Beginner') return 'default';
  if (level === 'Intermediate') return 'secondary';
  return 'destructive';
};

const CourseCard = ({ 
  id, 
  title, 
  description, 
  thumbnail, 
  duration, 
  students, 
  rating, 
  category, 
  progress, 
  level 
}: CourseCardProps) => {
  const { getCurrentCourseProgress } = useProgress();
  const courseProgress = getCurrentCourseProgress(id);
  const actualProgress = courseProgress?.progress || progress || 0;
  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 touch-manipulation">
      <CardHeader className="p-0">
        <div className="relative overflow-hidden">
          <img 
            src={thumbnail} 
            alt={title}
            className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <Button size="sm" className="bg-primary/90 hover:bg-primary touch-manipulation min-h-[40px]">
              <Play className="h-4 w-4 mr-2" />
              Preview
            </Button>
          </div>
          <Badge className="absolute top-2 left-2" variant="secondary">
            {category}
          </Badge>
          <Badge 
            className="absolute top-2 right-2" 
            variant={getLevelVariant(level)}
          >
            {level}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {description}
        </p>
        
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              {duration}
            </div>
            <div className="flex items-center">
              <Users className="h-4 w-4 mr-1" />
              {students.toLocaleString()}
            </div>
            <div className="flex items-center">
              <Star className="h-4 w-4 mr-1 fill-yellow-400 text-yellow-400" />
              {rating}
            </div>
          </div>
        </div>

        {actualProgress > 0 && (
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span>Progress</span>
              <span>{actualProgress}%</span>
            </div>
            <Progress value={actualProgress} className="h-2" />
          </div>
        )}
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <Button 
          asChild 
          className="w-full touch-manipulation min-h-[48px]" 
          variant={actualProgress > 0 ? "secondary" : "default"}
        >
          <Link to={`/course/${id}`}>
            {actualProgress > 0 ? 'Continue Learning' : 'Start Course'}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default CourseCard;