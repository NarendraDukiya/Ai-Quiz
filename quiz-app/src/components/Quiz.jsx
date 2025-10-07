import { useState } from 'react';
import './Quiz.css';

function Quiz({ questions, onComplete }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);

  const handleAnswer = (optionIndex) => {
    setSelected(optionIndex);
  };

  const handleNext = () => {
    if (selected !== null) {
      setAnswers({ ...answers, [currentQ]: selected });
      setSelected(answers[currentQ + 1] ?? null);
      setCurrentQ(currentQ + 1);
    }
  };

  const handlePrev = () => {
    if (currentQ > 0) {
      setAnswers({ ...answers, [currentQ]: selected });
      setCurrentQ(currentQ - 1);
      setSelected(answers[currentQ - 1] ?? null);
    }
  };

  const handleSubmit = () => {
    const finalAnswers = { ...answers, [currentQ]: selected };
    onComplete(finalAnswers);
  };

  const question = questions[currentQ];
  const progress = ((currentQ + 1) / questions.length) * 100;

  if (!question) {
    return <div className="loading">Loading question...</div>;
  }

  return (
    <div className="quiz-container">
      <div className="quiz-content">
        <div className="quiz-card">
          <div className="progress-section">
            <div className="progress-info">
              <span>Question {currentQ + 1} of {questions.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <h2 className="question-text">{question.question}</h2>

          <div className="options-list">
            {question.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                className={`option-btn ${selected === idx ? 'selected' : ''}`}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="navigation-buttons">
            <button
              onClick={handlePrev}
              disabled={currentQ === 0}
              className="nav-btn prev-btn"
            >
              Previous
            </button>
            
            {currentQ === questions.length - 1 ? (
              <button
                onClick={handleSubmit}
                disabled={selected === null}
                className="nav-btn submit-btn"
              >
                Submit
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={selected === null}
                className="nav-btn next-btn"
              >
                Next
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Quiz;