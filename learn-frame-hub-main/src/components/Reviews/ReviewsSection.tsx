import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useReviews } from '@/contexts/ReviewsContext';
import { Star, ThumbsUp, Flag, MessageSquare, Plus } from 'lucide-react';

interface ReviewsSectionProps {
  courseId: string;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ courseId }) => {
  const { 
    getReviewsForCourse, 
    getCourseRating, 
    addReview, 
    markHelpful, 
    reportReview 
  } = useReviews();
  
  const [showAddReview, setShowAddReview] = useState(false);
  const [newReviewTitle, setNewReviewTitle] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  
  const reviews = getReviewsForCourse(courseId);
  const { average, count } = getCourseRating(courseId);

  const handleSubmitReview = () => {
    if (newReviewTitle.trim() && newReviewComment.trim()) {
      addReview(courseId, newReviewRating, newReviewTitle.trim(), newReviewComment.trim());
      setNewReviewTitle('');
      setNewReviewComment('');
      setNewReviewRating(5);
      setShowAddReview(false);
    }
  };

  const renderStars = (rating: number, interactive = false, onRatingChange?: (rating: number) => void) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => interactive && onRatingChange?.(star)}
            disabled={!interactive}
            className={`${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'} transition-transform touch-manipulation`}
          >
            <Star
              className={`h-4 w-4 ${
                star <= rating
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-muted-foreground'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  return (
    <Card className="touch-manipulation">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center">
            <MessageSquare className="h-5 w-5 mr-2" />
            Reviews & Ratings
          </div>
          <Button
            size="sm"
            onClick={() => setShowAddReview(true)}
            disabled={showAddReview}
            className="touch-manipulation min-h-[36px]"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Review
          </Button>
        </CardTitle>
        
        {count > 0 && (
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              {renderStars(Math.round(average))}
              <span className="font-semibold">{average}</span>
              <span className="text-muted-foreground">({count} reviews)</span>
            </div>
          </div>
        )}
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Add Review Form */}
        {showAddReview && (
          <div className="space-y-4 p-4 border rounded-lg bg-muted/20">
            <h4 className="font-semibold">Write a Review</h4>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Rating</label>
              <div className="flex items-center space-x-2">
                {renderStars(newReviewRating, true, setNewReviewRating)}
                <span className="text-sm text-muted-foreground">({newReviewRating} stars)</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Review Title</label>
              <Input
                placeholder="Summarize your experience..."
                value={newReviewTitle}
                onChange={(e) => setNewReviewTitle(e.target.value)}
                className="touch-manipulation"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Your Review</label>
              <Textarea
                placeholder="Share your thoughts about this course..."
                value={newReviewComment}
                onChange={(e) => setNewReviewComment(e.target.value)}
                className="min-h-[100px] touch-manipulation"
              />
            </div>
            
            <div className="flex space-x-2">
              <Button
                onClick={handleSubmitReview}
                disabled={!newReviewTitle.trim() || !newReviewComment.trim()}
                className="touch-manipulation min-h-[44px]"
              >
                Submit Review
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setShowAddReview(false);
                  setNewReviewTitle('');
                  setNewReviewComment('');
                  setNewReviewRating(5);
                }}
                className="touch-manipulation min-h-[44px]"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Reviews List */}
        {reviews.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>No reviews yet</p>
            <p className="text-sm">Be the first to share your experience!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="space-y-3 pb-6 border-b last:border-b-0">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={review.userAvatar} alt={review.userName} />
                      <AvatarFallback>
                        {review.userName?.split(' ').map(n => n?.[0]).filter(Boolean).join('') || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-sm">{review.userName}</div>
                      <div className="flex items-center space-x-2">
                        {renderStars(review.rating)}
                        <span className="text-xs text-muted-foreground">
                          {review.createdAt.toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-sm mb-2">{review.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {review.comment}
                  </p>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => markHelpful(review.id)}
                    className="text-xs touch-manipulation min-h-[36px]"
                  >
                    <ThumbsUp className="h-3 w-3 mr-1" />
                    Helpful ({review.helpful})
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => reportReview(review.id)}
                    className="text-xs text-muted-foreground hover:text-destructive touch-manipulation min-h-[36px]"
                  >
                    <Flag className="h-3 w-3 mr-1" />
                    Report
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};