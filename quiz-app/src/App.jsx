import { useState } from 'react';
import { GoogleGenerativeAI } from "@google/generative-ai";
import Home from './components/Home';
import Loader from './components/Loader';
import Quiz from './components/Quiz';
import Results from './components/Results';
import Review from './components/Review';
import './App.css';

function App() {
  const [screen, setScreen] = useState('home');
  const [topic, setTopic] = useState('');
  const [questions, setQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState({});
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');

  const generateQuestions = async (selectedTopic) => {
    setTopic(selectedTopic);
    setScreen('loading');

    const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
    if (!API_KEY) {
      alert("API Key not found. Please add VITE_GEMINI_API_KEY to your .env file.");
      setScreen('home');
      return;
    }

    try {
      const genAI = new GoogleGenerativeAI(API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

      const prompt = `Generate exactly 5 multiple choice questions about ${selectedTopic}. For each question provide: the question text, 4 options, and the index (0-3) of the correct answer. Return ONLY a valid JSON array with the format: [{"question": "string", "options": ["string", "string", "string", "string"], "correctAnswer": number}]`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      let jsonText = response.text();
      
      jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      
      const parsedQuestions = JSON.parse(jsonText);

      if (!Array.isArray(parsedQuestions) || parsedQuestions.length === 0) {
        throw new Error("Invalid question format");
      }

      setQuestions(parsedQuestions);
      setScreen('quiz');
    } catch (error) {
      console.error("Error generating questions:", error);
      alert("Sorry, there was an error generating the quiz. Please try again.");
      setScreen('home');
    }
  };

  const handleQuizComplete = async (answers) => {
    setUserAnswers(answers);

    let correct = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) correct++;
    });
    
    setScore(correct);

    try {
      const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
      const genAI = new GoogleGenerativeAI(API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
      
      const percentage = Math.round((correct / questions.length) * 100);
      const prompt = `Generate short and encouraging feedback for a student who scored ${correct} out of ${questions.length} (${percentage}%) on a quiz about "${topic}". Keep it motivating and constructive in 2-3 sentences. Address the user directly.`;
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const feedbackText = response.text();

      setFeedback(feedbackText);
    } catch (error) {
      console.error("Error generating feedback:", error);
      setFeedback("Great effort! Review your answers to see how you can improve next time.");
    } finally {
      setScreen('results');
    }
  };

  const handleRetake = () => {
    setScreen('home');
    setQuestions([]);
    setUserAnswers({});
    setScore(0);
    setFeedback('');
  };

  return (
    <div className="app">
      {screen === 'home' && <Home onStartQuiz={generateQuestions} />}
      {screen === 'loading' && <Loader />}
      {screen === 'quiz' && questions.length > 0 && (
        <Quiz questions={questions} onComplete={handleQuizComplete} />
      )}
      {screen === 'results' && (
        <Results
          score={score}
          total={questions.length}
          feedback={feedback}
          onRetake={handleRetake}
          onReview={() => setScreen('review')}
        />
      )}
      {screen === 'review' && (
        <Review
          questions={questions}
          userAnswers={userAnswers}
          onRetake={handleRetake}
        />
      )}
    </div>
  );
}

export default App;