import { Link } from '@tanstack/react-router';
import Header from '@/components/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              About QuizSnack
            </h1>
            <p className="text-xl text-gray-600">
              Quick, bite-sized learning for curious minds
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <span className="text-2xl">🎯</span>
                  <span>Our Mission</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  QuizSnack makes learning fun and accessible with quick 3-question quizzes that fit perfectly into your busy schedule. Whether you're waiting for coffee or taking a study break, there's always time for a QuizSnack!
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <span className="text-2xl">📚</span>
                  <span>Educational Focus</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  All our quizzes are designed for educational purposes only. We cover a wide range of topics from science and geography to history and technology, helping you expand your knowledge one question at a time.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <span className="text-2xl">⚡</span>
                  <span>Key Features</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-600">
                  <li>• 3-question quizzes for quick learning</li>
                  <li>• Instant feedback with explanations</li>
                  <li>• Multiple difficulty levels</li>
                  <li>• 6 different categories</li>
                  <li>• Random question selection</li>
                  <li>• Score tracking and review</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <span className="text-2xl">🌟</span>
                  <span>Why QuizSnack?</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Perfect for students, professionals, and lifelong learners who want to test their knowledge in a fun, low-pressure environment. No lengthy commitments - just quick, engaging quizzes that make learning enjoyable!
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-purple-50 border-purple-200">
            <CardHeader>
              <CardTitle className="text-center text-purple-800">Disclaimer</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center text-purple-700">
                QuizSnack is intended for educational and entertainment purposes only. 
                While we strive for accuracy, information may not always be current or complete. 
                Please use this as a learning supplement and verify important information from reliable sources.
              </p>
            </CardContent>
          </Card>

          <div className="text-center">
            <Link to="/">
              <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-200 shadow-lg hover:shadow-xl">
                Start Quizzing Now
              </button>
            </Link>
          </div>
        </div>
      </main>

      <div className="p-4 text-center">
        <a
          href="https://applaa.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        >
          Made with Applaa
        </a>
      </div>
    </div>
  );
}