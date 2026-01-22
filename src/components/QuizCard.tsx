import { Category } from '@/data/quizData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface QuizCardProps {
  category: Category;
  onStartQuiz: (categoryId: string) => void;
}

export default function QuizCard({ category, onStartQuiz }: QuizCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center text-2xl`}>
            {category.icon}
          </div>
          <div>
            <CardTitle className="text-lg">{category.name}</CardTitle>
            <CardDescription>{category.description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Button 
          onClick={() => onStartQuiz(category.id)}
          className="w-full"
          variant="default"
        >
          Start Quiz
        </Button>
      </CardContent>
    </Card>
  );
}