import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Question } from '@/data/quizData';

interface QuizResultsProps {
  questions: Question[];
  userAnswers: number[];
  onRestart: () => void;
  onNewQuiz: () => void;
}

export default function QuizResults({ questions, userAnswers, onRestart, onNewQuiz }: QuizResultsProps) {
  const correctAnswers = userAnswers.reduce((count, answer, index) => {
    return answer === questions[index].correctAnswer ? count + 1 : count;
  }, 0);

  const percentage = Math.round((correctAnswers / questions.length) * 100);

  const getScoreMessage = () => {
    if (percentage === 100) return "Perfect! 🎉";
    if (percentage >= 80) return "Excellent! 🌟";
    if (percentage >= 60) return "Good job! 👍";
    if (percentage >= 40) return "Not bad! 📚";
    return "Keep practicing! 💪";
  };

  const getScoreColor = () => {
    if (percentage >= 80) return "text-green-600";
    if (percentage >= 60) return "text-blue-600";
    if (percentage >= 40) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Quiz Complete!</CardTitle>
        <div className="space-y-2">
          <p className={`text-4xl font-bold ${getScoreColor()}`}>
            {correctAnswers}/{questions.length}
          </p>
          <p className="text-xl text-gray-600">
            {percentage}% Score
          </p>
          <p className="text-lg font-medium">
            {getScoreMessage()}
          </p>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <h3 className="font-semibold text-lg">Review Your Answers:</h3>
          {questions.map((question, index) => {
            const isCorrect = userAnswers[index] === question.correctAnswer;
            return (
              <div key={question.id} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex-1">
                  <p className="font-medium text-sm">Question {index + 1}</p>
                  <p className="text-gray-600 text-sm">{question.question}</p>
                </div>
                <Badge variant={isCorrect ? "default" : "destructive"}>
                  {isCorrect ? "Correct" : "Incorrect"}
                </Badge>
              </div>
            );
          })}
        </div>

        <div className="flex space-x-3">
          <Button onClick={onRestart} variant="outline" className="flex-1">
            Retry Same Quiz
          </Button>
          <Button onClick={onNewQuiz} className="flex-1">
            New Quiz
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}