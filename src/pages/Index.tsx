import { useState } from 'react';
import { categories, getRandomQuestions, type Question } from '@/data/quizData';
import Header from '@/components/Header';
import QuizCard from '@/components/QuizCard';
import QuizQuestion from '@/components/QuizQuestion';
import QuizResults from '@/components/QuizResults';
import { MadeWithApplaa } from '@/components/made-with-applaa';

type QuizState = 'home' | 'quiz' | 'results';

export default function Index() {
  const [quizState, setQuizState] = useState<QuizState>('home');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const startQuiz = (categoryId?: string) => {
    const quizQuestions = getRandomQuestions(categoryId, 3);
    setQuestions(quizQuestions);
    setCurrentQuestionIndex(0);
    setUserAnswers(new Array(quizQuestions.length).fill(null));
    setShowResult(false);
    setSelectedCategory(categoryId || null);
    setQuizState('quiz');
  };

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setUserAnswers(newAnswers);
    setShowResult(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setShowResult(false);
    } else {
      setQuizState('results');
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers(new Array(questions.length).fill(null));
    setShowResult(false);
    setQuizState('quiz');
  };

  const handleNewQuiz = () => {
    setQuizState('home');
    setSelectedCategory(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {quizState === 'home' && (
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Welcome to QuizSnack
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Quick, fun quizzes to test your knowledge! Choose a category or try a random mix.
              </p>
              <div className="flex justify-center">
                <button
                  onClick={() => startQuiz()}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  🎲 Random Quiz
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((category) => (
                <QuizCard
                  key={category.id}
                  category={category}
                  onStartQuiz={() => startQuiz(category.id)}
                />
              ))}
            </div>
          </div>
        )}

        {quizState === 'quiz' && (
          <div className="space-y-6">
            <QuizQuestion
              question={questions[currentQuestionIndex]}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={questions.length}
              selectedAnswer={userAnswers[currentQuestionIndex]}
              showResult={showResult}
              onAnswerSelect={handleAnswerSelect}
              disabled={showResult}
            />

            {showResult && (
              <div className="flex justify-center">
                <button
                  onClick={handleNext}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'See Results'}
                </button>
              </div>
            )}
          </div>
        )}

        {quizState === 'results' && (
          <QuizResults
            questions={questions}
            userAnswers={userAnswers as number[]}
            onRestart={handleRestart}
            onNewQuiz={handleNewQuiz}
          />
        )}
      </main>

      <MadeWithApplaa />
    </div>
  );
}