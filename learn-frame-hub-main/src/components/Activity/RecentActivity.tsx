import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useActivity } from '@/contexts/ActivityContext';
import { Clock, Play, CheckCircle, BookOpen, FileText, Award } from 'lucide-react';

const ACTIVITY_CONFIG = {
  video_watched: { icon: Play, color: 'bg-blue-500' },
  lesson_completed: { icon: CheckCircle, color: 'bg-green-500' },
  course_started: { icon: BookOpen, color: 'bg-purple-500' },
  quiz_completed: { icon: Award, color: 'bg-yellow-500' },
  note_added: { icon: FileText, color: 'bg-orange-500' },
} as const;

const getActivityIcon = (type: string) => {
  const IconComponent = ACTIVITY_CONFIG[type as keyof typeof ACTIVITY_CONFIG]?.icon || Clock;
  return <IconComponent className="h-4 w-4" />;
};

const getActivityColor = (type: string) => {
  return ACTIVITY_CONFIG[type as keyof typeof ACTIVITY_CONFIG]?.color || 'bg-gray-500';
};

const formatTimeAgo = (date: Date) => {
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
  
  if (diffInMinutes < 1) return 'Just now';
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays}d ago`;
};

interface RecentActivityProps {
  limit?: number;
  showHeader?: boolean;
}

export const RecentActivity: React.FC<RecentActivityProps> = ({ 
  limit = 5, 
  showHeader = true 
}) => {
  const { getRecentActivities } = useActivity();
  const activities = getRecentActivities(limit);

  if (activities.length === 0) {
    return (
      <Card className="touch-manipulation">
        <CardHeader>
          <CardTitle className="text-lg">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-4">
            No recent activity. Start learning to see your progress here!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="touch-manipulation">
      {showHeader && (
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <Clock className="h-5 w-5 mr-2" />
            Recent Activity
          </CardTitle>
        </CardHeader>
      )}
      <CardContent className="space-y-4">
        {activities.map((activity) => (
          <div 
            key={activity.id} 
            className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors touch-manipulation min-h-[60px]"
          >
            <div className={`p-2 rounded-full text-white ${getActivityColor(activity.type)}`}>
              {getActivityIcon(activity.type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-sm truncate">{activity.title}</h4>
                <span className="text-xs text-muted-foreground ml-2 flex-shrink-0">
                  {formatTimeAgo(activity.timestamp)}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">{activity.description}</p>
              <div className="flex items-center mt-2 space-x-2">
                <Badge variant="outline" className="text-xs">
                  {activity.courseName}
                </Badge>
                {activity.metadata?.score && (
                  <Badge variant="secondary" className="text-xs">
                    Score: {activity.metadata.score}%
                  </Badge>
                )}
                {activity.metadata?.progress && (
                  <Badge variant="secondary" className="text-xs">
                    {activity.metadata.progress}% complete
                  </Badge>
                )}
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};