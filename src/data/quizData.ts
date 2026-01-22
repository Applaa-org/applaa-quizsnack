export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Category {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: string;
}

export const categories: Category[] = [
  {
    id: 'science',
    name: 'Science',
    description: 'Test your knowledge of the natural world',
    color: 'bg-blue-500',
    icon: '🔬'
  },
  {
    id: 'geography',
    name: 'Geography',
    description: 'Explore countries, capitals, and landmarks',
    color: 'bg-green-500',
    icon: '🌍'
  },
  {
    id: 'history',
    name: 'History',
    description: 'Journey through important historical events',
    color: 'bg-amber-500',
    icon: '📚'
  },
  {
    id: 'technology',
    name: 'Technology',
    description: 'Modern tech and digital knowledge',
    color: 'bg-purple-500',
    icon: '💻'
  },
  {
    id: 'literature',
    name: 'Literature',
    description: 'Books, authors, and literary works',
    color: 'bg-pink-500',
    icon: '📖'
  },
  {
    id: 'sports',
    name: 'Sports',
    description: 'Athletics, games, and sporting events',
    color: 'bg-orange-500',
    icon: '⚽'
  }
];

export const questions: Question[] = [
  // Science Questions
  {
    id: 1,
    question: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    correctAnswer: 2,
    explanation: "Au comes from the Latin word 'aurum' meaning gold.",
    category: 'science',
    difficulty: 'easy'
  },
  {
    id: 2,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1,
    explanation: "Mars appears red due to iron oxide on its surface.",
    category: 'science',
    difficulty: 'easy'
  },
  {
    id: 3,
    question: "What is the speed of light in vacuum?",
    options: ["299,792 km/s", "150,000 km/s", "500,000 km/s", "1,000,000 km/s"],
    correctAnswer: 0,
    explanation: "Light travels at approximately 299,792 kilometers per second in vacuum.",
    category: 'science',
    difficulty: 'medium'
  },
  {
    id: 4,
    question: "What is the largest organ in the human body?",
    options: ["Heart", "Brain", "Liver", "Skin"],
    correctAnswer: 3,
    explanation: "The skin is the body's largest organ, covering about 20 square feet in adults.",
    category: 'science',
    difficulty: 'easy'
  },
  {
    id: 5,
    question: "How many bones are in the adult human body?",
    options: ["186", "206", "226", "246"],
    correctAnswer: 1,
    explanation: "Adults typically have 206 bones, though babies are born with about 270 that fuse together.",
    category: 'science',
    difficulty: 'medium'
  },
  {
    id: 6,
    question: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"],
    correctAnswer: 2,
    explanation: "Mitochondria generate most of the cell's supply of ATP, used as a source of chemical energy.",
    category: 'science',
    difficulty: 'easy'
  },

  // Geography Questions
  {
    id: 7,
    question: "What is the capital of Japan?",
    options: ["Seoul", "Beijing", "Tokyo", "Bangkok"],
    correctAnswer: 2,
    explanation: "Tokyo has been Japan's capital since 1869, formerly known as Edo.",
    category: 'geography',
    difficulty: 'easy'
  },
  {
    id: 8,
    question: "Which is the longest river in the world?",
    options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
    correctAnswer: 1,
    explanation: "The Nile River is approximately 6,650 km (4,132 miles) long.",
    category: 'geography',
    difficulty: 'medium'
  },
  {
    id: 9,
    question: "How many continents are there?",
    options: ["5", "6", "7", "8"],
    correctAnswer: 2,
    explanation: "There are seven continents: Asia, Africa, North America, South America, Antarctica, Europe, and Australia.",
    category: 'geography',
    difficulty: 'easy'
  },
  {
    id: 10,
    question: "What is the smallest country in the world?",
    options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
    correctAnswer: 1,
    explanation: "Vatican City is only 0.44 square kilometers, making it the world's smallest sovereign state.",
    category: 'geography',
    difficulty: 'medium'
  },
  {
    id: 11,
    question: "Which desert is the largest in the world?",
    options: ["Sahara", "Arabian", "Gobi", "Antarctica"],
    correctAnswer: 3,
    explanation: "Antarctica is the world's largest desert, covering 14 million square kilometers.",
    category: 'geography',
    difficulty: 'hard'
  },
  {
    id: 12,
    question: "What is the deepest ocean trench?",
    options: ["Java Trench", "Mariana Trench", "Puerto Rico Trench", "Tonga Trench"],
    correctAnswer: 1,
    explanation: "The Mariana Trench reaches a depth of about 11,000 meters (36,000 feet).",
    category: 'geography',
    difficulty: 'medium'
  },

  // History Questions
  {
    id: 13,
    question: "In which year did World War II end?",
    options: ["1943", "1944", "1945", "1946"],
    correctAnswer: 2,
    explanation: "World War II ended in 1945 with the surrender of Japan in September.",
    category: 'history',
    difficulty: 'easy'
  },
  {
    id: 14,
    question: "Who was the first President of the United States?",
    options: ["Thomas Jefferson", "George Washington", "John Adams", "Benjamin Franklin"],
    correctAnswer: 1,
    explanation: "George Washington served as the first U.S. President from 1789 to 1797.",
    category: 'history',
    difficulty: 'easy'
  },
  {
    id: 15,
    question: "Which ancient wonder of the world still stands today?",
    options: ["Colossus of Rhodes", "Hanging Gardens", "Great Pyramid of Giza", "Lighthouse of Alexandria"],
    correctAnswer: 2,
    explanation: "The Great Pyramid of Giza, built around 2560 BCE, is the only ancient wonder still intact.",
    category: 'history',
    difficulty: 'medium'
  },
  {
    id: 16,
    question: "When did the Renaissance period begin?",
    options: ["12th century", "14th century", "16th century", "18th century"],
    correctAnswer: 1,
    explanation: "The Renaissance began in Italy in the 14th century, spreading throughout Europe.",
    category: 'history',
    difficulty: 'medium'
  },
  {
    id: 17,
    question: "Who invented the printing press?",
    options: ["Leonardo da Vinci", "Johannes Gutenberg", "Benjamin Franklin", "Thomas Edison"],
    correctAnswer: 1,
    explanation: "Johannes Gutenberg invented the printing press around 1440, revolutionizing communication.",
    category: 'history',
    difficulty: 'easy'
  },
  {
    id: 18,
    question: "Which empire was known as 'the empire on which the sun never sets'?",
    options: ["Roman Empire", "Ottoman Empire", "British Empire", "Mongol Empire"],
    correctAnswer: 2,
    explanation: "The British Empire spanned globally, with territories in every time zone.",
    category: 'history',
    difficulty: 'medium'
  },

  // Technology Questions
  {
    id: 19,
    question: "Who founded Microsoft?",
    options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Larry Page"],
    correctAnswer: 1,
    explanation: "Bill Gates co-founded Microsoft with Paul Allen in 1975.",
    category: 'technology',
    difficulty: 'easy'
  },
  {
    id: 20,
    question: "What does 'HTTP' stand for?",
    options: ["HyperText Transfer Protocol", "High Tech Transfer Process", "Home Tool Transfer Protocol", "HyperText Technical Protocol"],
    correctAnswer: 0,
    explanation: "HTTP is the foundation of data communication for the World Wide Web.",
    category: 'technology',
    difficulty: 'medium'
  },
  {
    id: 21,
    question: "In what year was the iPhone first released?",
    options: ["2005", "2006", "2007", "2008"],
    correctAnswer: 2,
    explanation: "The first iPhone was introduced by Steve Jobs on June 29, 2007.",
    category: 'technology',
    difficulty: 'easy'
  },
  {
    id: 22,
    question: "What does 'AI' stand for?",
    options: ["Automated Intelligence", "Artificial Intelligence", "Advanced Interface", "Algorithmic Integration"],
    correctAnswer: 1,
    explanation: "Artificial Intelligence refers to computer systems that can perform tasks requiring human intelligence.",
    category: 'technology',
    difficulty: 'easy'
  },
  {
    id: 23,
    question: "Which programming language is known as the 'language of the web'?",
    options: ["Python", "Java", "JavaScript", "C++"],
    correctAnswer: 2,
    explanation: "JavaScript is essential for web development, running in virtually all web browsers.",
    category: 'technology',
    difficulty: 'easy'
  },
  {
    id: 24,
    question: "What is a 'byte' in computing?",
    options: ["8 bits", "16 bits", "32 bits", "64 bits"],
    correctAnswer: 0,
    explanation: "A byte consists of 8 bits and is the basic unit of digital information.",
    category: 'technology',
    difficulty: 'medium'
  },

  // Literature Questions
  {
    id: 25,
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
    correctAnswer: 1,
    explanation: "William Shakespeare wrote Romeo and Juliet around 1597.",
    category: 'literature',
    difficulty: 'easy'
  },
  {
    id: 26,
    question: "Which novel begins with 'It was the best of times, it was the worst of times'?",
    options: ["Pride and Prejudice", "Moby Dick", "A Tale of Two Cities", "Great Expectations"],
    correctAnswer: 2,
    explanation: "This famous opening line is from Charles Dickens' 'A Tale of Two Cities' (1859).",
    category: 'literature',
    difficulty: 'medium'
  },
  {
    id: 27,
    question: "Who wrote '1984'?",
    options: ["George Orwell", "Aldous Huxley", "Ray Bradbury", "H.G. Wells"],
    correctAnswer: 0,
    explanation: "George Orwell published '1984' in 1949, a dystopian social science fiction novel.",
    category: 'literature',
    difficulty: 'easy'
  },
  {
    id: 28,
    question: "What is the name of Harry Potter's school?",
    options: ["Beauxbatons", "Durmstrang", "Hogwarts", "Ilvermorny"],
    correctAnswer: 2,
    explanation: "Hogwarts School of Witchcraft and Wizardry is the primary setting in the Harry Potter series.",
    category: 'literature',
    difficulty: 'easy'
  },
  {
    id: 29,
    question: "Who wrote 'The Great Gatsby'?",
    options: ["Ernest Hemingway", "F. Scott Fitzgerald", "John Steinbeck", "William Faulkner"],
    correctAnswer: 1,
    explanation: "F. Scott Fitzgerald published 'The Great Gatsby' in 1925.",
    category: 'literature',
    difficulty: 'medium'
  },
  {
    id: 30,
    question: "Which poet wrote 'The Raven'?",
    options: ["Emily Dickinson", "Robert Frost", "Edgar Allan Poe", "Walt Whitman"],
    correctAnswer: 2,
    explanation: "Edgar Allan Poe published 'The Raven' in 1845, becoming an instant success.",
    category: 'literature',
    difficulty: 'easy'
  },

  // Sports Questions
  {
    id: 31,
    question: "How many players are on a basketball team on the court?",
    options: ["4", "5", "6", "7"],
    correctAnswer: 1,
    explanation: "Each basketball team has 5 players on the court during play.",
    category: 'sports',
    difficulty: 'easy'
  },
  {
    id: 32,
    question: "In which sport would you perform a 'slam dunk'?",
    options: ["Volleyball", "Tennis", "Basketball", "Baseball"],
    correctAnswer: 2,
    explanation: "A slam dunk is a basketball shot where a player jumps and pushes the ball through the hoop.",
    category: 'sports',
    difficulty: 'easy'
  },
  {
    id: 33,
    question: "How often are the Olympic Games held?",
    options: ["Every 2 years", "Every 3 years", "Every 4 years", "Every 5 years"],
    correctAnswer: 2,
    explanation: "The Summer and Winter Olympics alternate every two years, with each occurring every four years.",
    category: 'sports',
    difficulty: 'medium'
  },
  {
    id: 34,
    question: "What is the maximum score in ten-pin bowling?",
    options: ["200", "250", "300", "350"],
    correctAnswer: 2,
    explanation: "A perfect game in bowling is 300 points, achieved by rolling 12 consecutive strikes.",
    category: 'sports',
    difficulty: 'medium'
  },
  {
    id: 35,
    question: "In soccer, how many players are on each team?",
    options: ["9", "10", "11", "12"],
    correctAnswer: 2,
    explanation: "Each soccer team has 11 players on the field, including the goalkeeper.",
    category: 'sports',
    difficulty: 'easy'
  },
  {
    id: 36,
    question: "Which country has won the most FIFA World Cups?",
    options: ["Germany", "Argentina", "Brazil", "Italy"],
    correctAnswer: 2,
    explanation: "Brazil has won the FIFA World Cup 5 times (1958, 1962, 1970, 1994, 2002).",
    category: 'sports',
    difficulty: 'medium'
  }
];

export function getRandomQuestions(category?: string, count: number = 3): Question[] {
  let filteredQuestions = category 
    ? questions.filter(q => q.category === category)
    : questions;
  
  const shuffled = [...filteredQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find(cat => cat.id === id);
}