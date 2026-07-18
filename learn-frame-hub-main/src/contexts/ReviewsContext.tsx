import React, { createContext, useContext, useState } from 'react';

export interface Review {
  id: string;
  courseId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: Date;
  helpful: number;
  reported: boolean;
}

interface ReviewsContextType {
  reviews: Review[];
  addReview: (courseId: string, rating: number, title: string, comment: string) => void;
  getReviewsForCourse: (courseId: string) => Review[];
  getCourseRating: (courseId: string) => { average: number; count: number };
  markHelpful: (reviewId: string) => void;
  reportReview: (reviewId: string) => void;
}

const ReviewsContext = createContext<ReviewsContextType | undefined>(undefined);

export const useReviews = () => {
  const context = useContext(ReviewsContext);
  if (!context) {
    throw new Error('useReviews must be used within a ReviewsProvider');
  }
  return context;
};

export const ReviewsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: '1',
      courseId: 'react-basics',
      userId: 'user1',
      userName: 'Sarah Johnson',
      userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
      rating: 5,
      title: 'Excellent introduction to React!',
      comment: 'This course provided a solid foundation in React. The explanations were clear and the examples were practical. Highly recommend for beginners!',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      helpful: 12,
      reported: false
    },
    {
      id: '2',
      courseId: 'react-basics',
      userId: 'user2',
      userName: 'Mike Chen',
      userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      rating: 4,
      title: 'Good course, could use more examples',
      comment: 'The content is solid but I would have liked to see more real-world examples. Overall a good learning experience.',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      helpful: 8,
      reported: false
    },
    {
      id: '3',
      courseId: 'python-data-science',
      userId: 'user3',
      userName: 'Emily Rodriguez',
      userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
      rating: 5,
      title: 'Perfect for data science beginners',
      comment: 'Amazing course! The instructor explains complex concepts in a very understandable way. The hands-on projects were particularly helpful.',
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      helpful: 15,
      reported: false
    },
    {
      id: '4',
      courseId: 'javascript-advanced',
      userId: 'user4',
      userName: 'David Kim',
      userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
      rating: 4,
      title: 'Deep dive into JS concepts',
      comment: 'Great for intermediate developers looking to level up. Some topics were challenging but worth the effort.',
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      helpful: 6,
      reported: false
    }
  ]);

  const addReview = (courseId: string, rating: number, title: string, comment: string) => {
    const newReview: Review = {
      id: Date.now().toString(),
      courseId,
      userId: 'current-user',
      userName: 'You',
      rating,
      title,
      comment,
      createdAt: new Date(),
      helpful: 0,
      reported: false
    };
    
    setReviews(prev => [newReview, ...prev]);
  };

  const getReviewsForCourse = (courseId: string): Review[] => {
    return reviews.filter(review => review.courseId === courseId && !review.reported)
                  .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  };

  const getCourseRating = (courseId: string): { average: number; count: number } => {
    const courseReviews = getReviewsForCourse(courseId);
    if (courseReviews.length === 0) return { average: 0, count: 0 };
    
    const totalRating = courseReviews.reduce((sum, review) => sum + review.rating, 0);
    const average = totalRating / courseReviews.length;
    
    return { average: Math.round(average * 10) / 10, count: courseReviews.length };
  };

  const markHelpful = (reviewId: string) => {
    setReviews(prev => prev.map(review => 
      review.id === reviewId 
        ? { ...review, helpful: review.helpful + 1 }
        : review
    ));
  };

  const reportReview = (reviewId: string) => {
    setReviews(prev => prev.map(review => 
      review.id === reviewId 
        ? { ...review, reported: true }
        : review
    ));
  };

  return (
    <ReviewsContext.Provider value={{
      reviews,
      addReview,
      getReviewsForCourse,
      getCourseRating,
      markHelpful,
      reportReview
    }}>
      {children}
    </ReviewsContext.Provider>
  );
};