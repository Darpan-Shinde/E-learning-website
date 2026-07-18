import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { ProgressProvider, useProgress } from '@/contexts/ProgressContext';
import { AuthProvider } from '@/contexts/AuthContext';

// Mock the API
vi.mock('@/services/api', () => ({
  progressAPI: {
    getUserProgress: vi.fn().mockResolvedValue({ data: [] }),
    updateProgress: vi.fn().mockResolvedValue({}),
  },
}));

// Test component
const TestComponent = () => {
  const { 
    courseProgress, 
    updateLessonProgress, 
    markLessonComplete,
    totalCoursesEnrolled,
    totalCoursesCompleted 
  } = useProgress();
  
  return (
    <div>
      <div data-testid="enrolled">{totalCoursesEnrolled}</div>
      <div data-testid="completed">{totalCoursesCompleted}</div>
      <button 
        onClick={() => updateLessonProgress('lesson1', 'course1', 450, 900)}
        data-testid="update-progress"
      >
        Update Progress
      </button>
      <button 
        onClick={() => markLessonComplete('lesson1', 'course1')}
        data-testid="complete-lesson"
      >
        Complete Lesson
      </button>
      <div data-testid="course-progress">
        {JSON.stringify(courseProgress)}
      </div>
    </div>
  );
};

const renderWithProviders = (component: React.ReactNode) => {
  return render(
    <AuthProvider>
      <ProgressProvider>
        {component}
      </ProgressProvider>
    </AuthProvider>
  );
};

describe('ProgressContext', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    localStorage.setItem('userId', 'test-user');
  });

  it('should provide initial progress state', () => {
    renderWithProviders(<TestComponent />);

    expect(screen.getByTestId('enrolled')).toHaveTextContent('0');
    expect(screen.getByTestId('completed')).toHaveTextContent('0');
  });

  it('should update lesson progress correctly', async () => {
    renderWithProviders(<TestComponent />);

    const updateButton = screen.getByTestId('update-progress');
    
    await act(async () => {
      updateButton.click();
    });

    // Check if course progress was updated
    const progressData = JSON.parse(screen.getByTestId('course-progress').textContent || '{}');
    expect(progressData['course1']).toBeDefined();
  });

  it('should mark lesson as complete', async () => {
    renderWithProviders(<TestComponent />);

    const completeButton = screen.getByTestId('complete-lesson');
    
    await act(async () => {
      completeButton.click();
    });

    // Check if course progress reflects completion
    const progressData = JSON.parse(screen.getByTestId('course-progress').textContent || '{}');
    expect(progressData['course1']?.completedLessons).toBeGreaterThan(0);
  });

  it('should calculate progress percentage correctly', async () => {
    renderWithProviders(<TestComponent />);

    // Update progress to 50% (450 out of 900 seconds)
    const updateButton = screen.getByTestId('update-progress');
    
    await act(async () => {
      updateButton.click();
    });

    const progressData = JSON.parse(screen.getByTestId('course-progress').textContent || '{}');
    expect(progressData['course1']?.progress).toBeGreaterThan(0);
  });
});