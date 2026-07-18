import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useQuiz } from '@/contexts/QuizContext';
import { useActivity } from '@/contexts/ActivityContext';
import { Award, CheckCircle, XCircle, RotateCcw, ArrowRight } from 'lucide-react';

interface QuizComponentProps {
  courseId: string;
  lessonId: string;
  onComplete?: (passed: boolean, score: number) => void;
}

export const QuizComponent: React.FC<QuizComponentProps> = ({ 
  courseId, 
  lessonId, 
  onComplete 
}) => {
  const { getQuizForLesson, submitQuizAttempt, getBestScore } = useQuiz();
  const { addActivity } = useActivity();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [quizResult, setQuizResult] = useState<any>(null);

  const quiz = getQuizForLesson(courseId, lessonId);
  const bestScore = getBestScore(quiz?.id || '');

  if (!quiz) {
    return null;
  }

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleSubmitQuiz();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmitQuiz = () => {
    const result = submitQuizAttempt(quiz.id, selectedAnswers);
    setQuizResult(result);
    setShowResults(true);

    // Add activity
    addActivity({
      type: 'quiz_completed',
      title: `Completed ${quiz.title}`,
      description: `Scored ${result.score}% - ${result.passed ? 'Passed' : 'Failed'}`,
      courseId,
      courseName: quiz.title,
      metadata: {
        lessonId,
        score: result.score
      }
    });

    onComplete?.(result.passed, result.score);
  };

  const handleRetake = () => {
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setShowResults(false);
    setQuizResult(null);
  };

  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100;
  const currentQ = quiz.questions[currentQuestion];

  if (showResults && quizResult) {
    return (
      <Card className="touch-manipulation">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <Award className="h-5 w-5 mr-2" />
              Quiz Results
            </div>
            <Badge variant={quizResult.passed ? "default" : "destructive"}>
              {quizResult.passed ? "Passed" : "Failed"}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-4xl font-bold mb-2">{quizResult.score}%</div>
            <p className="text-muted-foreground">
              {quizResult.score >= quiz.passingScore 
                ? "Congratulations! You passed the quiz." 
                : `You need ${quiz.passingScore}% to pass. Keep learning!`}
            </p>
            {bestScore > 0 && bestScore !== quizResult.score && (
              <p className="text-sm text-muted-foreground mt-2">
                Best score: {bestScore}%
              </p>
            )}
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Review Answers:</h4>
            {quiz.questions.map((question, index) => {
              const userAnswer = selectedAnswers[index];
              const isCorrect = userAnswer === question.correctAnswer;
              
              return (
                <div key={question.id} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <h5 className="font-medium text-sm">Q{index + 1}: {question.question}</h5>
                    {isCorrect ? (
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                    )}
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className={`p-2 rounded ${isCorrect ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300' : 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-300'}`}>
                      Your answer: {question.options[userAnswer] || 'Not answered'}
                    </div>
                    
                    {!isCorrect && (
                      <div className="p-2 rounded bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300">
                        Correct answer: {question.options[question.correctAnswer]}
                      </div>
                    )}
                    
                    {question.explanation && (
                      <div className="p-2 rounded bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300">
                        <strong>Explanation:</strong> {question.explanation}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex space-x-3">
            <Button 
              onClick={handleRetake} 
              variant="outline"
              className="touch-manipulation min-h-[44px]"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Retake Quiz
            </Button>
            {quizResult.passed && (
              <Button 
                onClick={() => onComplete?.(true, quizResult.score)}
                className="touch-manipulation min-h-[44px]"
              >
                Continue Learning
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="touch-manipulation">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center">
            <Award className="h-5 w-5 mr-2" />
            {quiz.title}
          </div>
          <Badge variant="outline">
            {currentQuestion + 1} of {quiz.questions.length}
          </Badge>
        </CardTitle>
        <Progress value={progress} className="mt-2" />
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-4">
            {currentQ.question}
          </h3>
          
          <div className="space-y-3">
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full p-4 text-left border rounded-lg transition-colors touch-manipulation min-h-[60px] ${
                  selectedAnswers[currentQuestion] === index
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:bg-muted/50'
                }`}
              >
                <div className="flex items-center">
                  <div className={`w-4 h-4 rounded-full border-2 mr-3 flex-shrink-0 ${
                    selectedAnswers[currentQuestion] === index
                      ? 'border-primary bg-primary'
                      : 'border-muted-foreground'
                  }`}>
                    {selectedAnswers[currentQuestion] === index && (
                      <div className="w-full h-full rounded-full bg-white scale-50" />
                    )}
                  </div>
                  <span className="text-sm">{option}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="touch-manipulation min-h-[44px]"
          >
            Previous
          </Button>
          
          <Button
            onClick={handleNext}
            disabled={selectedAnswers[currentQuestion] === undefined}
            className="touch-manipulation min-h-[44px]"
          >
            {currentQuestion === quiz.questions.length - 1 ? 'Submit Quiz' : 'Next'}
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};