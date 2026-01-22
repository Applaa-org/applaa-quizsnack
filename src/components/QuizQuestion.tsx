import { Question } from '@/data/quizData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface QuizQuestionProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  showResult: boolean;
  onAnswerSelect: (answerIndex: number) => void;
  disabled: boolean;
}

export default function QuizQuestion({ 
  question, 
  questionNumber, 
  totalQuestions, 
  selectedAnswer, 
  showResult, 
  onAnswerSelect,
  disabled 
}: QuizQuestionProps) {
  const getButtonVariant = (index: number) => {
    if (!showResult) {
      return selectedAnswer === index ? "default" : "outline";
    }
    
    if (index === question.correctAnswer) {
      return "default";
    }
    
    if (selectedAnswer === index && index !== question.correctAnswer) {
      return "destructive";
    }
    
    return "outline";
  };

  const getButtonClass = (index: number) => {
    if (!showResult) return "";
    
    if (index === question.correctAnswer) {
      return "bg-green-500 hover:bg-green-600 text-white border-green-500";
    }
    
    if (selectedAnswer === index && index !== question.correctAnswer) {
      return "bg-red-500 hover:bg-red-600 text-white border-red-500";
    }
    
    return "";
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl">
            Question {questionNumber} of {totalQuestions}
          </CardTitle>
          <Badge variant={question.difficulty === 'easy' ? 'secondary' : question.difficulty === 'medium' ? 'default' : 'destructive'}>
            {question.difficulty}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <h3 className="text-lg font-medium text-gray-900">
          {question.question}
        </h3>
        
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <Button
              key={index}
              variant={getButtonVariant(index)}
              className={`w-full text-left justify-start h-auto p-4 ${getButtonClass(index)}`}
              onClick={() => onAnswerSelect(index)}
              disabled={disabled}
            >
              <span className="flex items-center space-x-3">
                <span className="font-medium">
                  {String.fromCharCode(65 + index)}.
                </span>
                <span>{option}</span>
              </span>
            </Button>
          ))}
        </div>

        {showResult && (
          <div className={`p-4 rounded-lg ${selectedAnswer === question.correctAnswer ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            <p className={`font-medium mb-2 ${selectedAnswer === question.correctAnswer ? 'text-green-800' : 'text-red-800'}`}>
              {selectedAnswer === question.correctAnswer ? '✓ Correct!' : '✗ Incorrect'}
            </p>
            <p className="text-gray-700">
              <strong>Explanation:</strong> {question.explanation}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}