import React, { createContext, useContext, useState } from 'react';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface Quiz {
  id: string;
  courseId: string;
  lessonId: string;
  title: string;
  questions: QuizQuestion[];
  passingScore: number;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  courseId: string;
  lessonId: string;
  answers: number[];
  score: number;
  passed: boolean;
  completedAt: Date;
}

interface QuizContextType {
  quizzes: Quiz[];
  attempts: QuizAttempt[];
  submitQuizAttempt: (quizId: string, answers: number[]) => QuizAttempt;
  getQuizForLesson: (courseId: string, lessonId: string) => Quiz | null;
  getAttemptHistory: (quizId: string) => QuizAttempt[];
  getBestScore: (quizId: string) => number;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
};

export const QuizProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [quizzes] = useState<Quiz[]>([
    {
      id: 'react-basics-1-quiz',
      courseId: 'react-basics',
      lessonId: '1',
      title: 'Introduction to React Quiz',
      passingScore: 70,
      questions: [
        {
          id: '1',
          question: 'What is React?',
          options: [
            'A JavaScript library for building user interfaces',
            'A database management system',
            'A CSS framework',
            'A web server'
          ],
          correctAnswer: 0,
          explanation: 'React is a JavaScript library developed by Facebook for building user interfaces, particularly web applications.'
        },
        {
          id: '2',
          question: 'What does JSX stand for?',
          options: [
            'JavaScript XML',
            'Java Syntax Extension',
            'JSON XML',
            'JavaScript Extension'
          ],
          correctAnswer: 0,
          explanation: 'JSX stands for JavaScript XML. It allows you to write HTML-like syntax in JavaScript.'
        },
        {
          id: '3',
          question: 'Which method is used to render a React component?',
          options: [
            'render()',
            'display()',
            'show()',
            'ReactDOM.render()'
          ],
          correctAnswer: 3,
          explanation: 'ReactDOM.render() is used to render React components to the DOM.'
        }
      ]
    },
    {
      id: 'react-basics-2-quiz',
      courseId: 'react-basics',
      lessonId: '2',
      title: 'Components and JSX Quiz',
      passingScore: 70,
      questions: [
        {
          id: '1',
          question: 'What are React components?',
          options: [
            'Reusable pieces of UI',
            'CSS classes',
            'HTML elements',
            'JavaScript functions only'
          ],
          correctAnswer: 0,
          explanation: 'React components are reusable pieces of UI that can be composed together to build complex interfaces.'
        },
        {
          id: '2',
          question: 'How do you pass data to a component?',
          options: [
            'Through props',
            'Through state',
            'Through methods',
            'Through classes'
          ],
          correctAnswer: 0,
          explanation: 'Props (properties) are used to pass data from parent components to child components.'
        }
      ]
    }
  ]);

  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);

  const submitQuizAttempt = (quizId: string, answers: number[]): QuizAttempt => {
    const quiz = quizzes.find(q => q.id === quizId);
    if (!quiz) throw new Error('Quiz not found');

    let correctAnswers = 0;
    quiz.questions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        correctAnswers++;
      }
    });

    const score = Math.round((correctAnswers / quiz.questions.length) * 100);
    const passed = score >= quiz.passingScore;

    const attempt: QuizAttempt = {
      id: Date.now().toString(),
      quizId,
      courseId: quiz.courseId,
      lessonId: quiz.lessonId,
      answers,
      score,
      passed,
      completedAt: new Date()
    };

    setAttempts(prev => [...prev, attempt]);
    return attempt;
  };

  const getQuizForLesson = (courseId: string, lessonId: string): Quiz | null => {
    return quizzes.find(quiz => quiz.courseId === courseId && quiz.lessonId === lessonId) || null;
  };

  const getAttemptHistory = (quizId: string): QuizAttempt[] => {
    return attempts.filter(attempt => attempt.quizId === quizId)
                  .sort((a, b) => b.completedAt.getTime() - a.completedAt.getTime());
  };

  const getBestScore = (quizId: string): number => {
    const quizAttempts = getAttemptHistory(quizId);
    return quizAttempts.length > 0 ? Math.max(...quizAttempts.map(a => a.score)) : 0;
  };

  return (
    <QuizContext.Provider value={{
      quizzes,
      attempts,
      submitQuizAttempt,
      getQuizForLesson,
      getAttemptHistory,
      getBestScore
    }}>
      {children}
    </QuizContext.Provider>
  );
};