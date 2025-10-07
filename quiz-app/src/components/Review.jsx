import './Review.css';

function Review({ questions, userAnswers, onRetake }) {
  return (
    <div className="review-container">
      <div className="review-content">
        <h1 className="review-title">Answer Review</h1>
        
        {questions.map((q, idx) => {
          const userAns = userAnswers[idx];
          const isCorrect = userAns === q.correctAnswer;
          
          return (
            <div key={idx} className="review-card">
              <div className="question-header">
                <span className="question-number">Q{idx + 1}.</span>
                <p className="question-text-review">{q.question}</p>
              </div>

              <div className="options-review">
                {q.options.map((option, optIdx) => {
                  let className = 'option-review';
                  
                  if (optIdx === q.correctAnswer) {
                    className += ' correct-answer';
                  } else if (optIdx === userAns && !isCorrect) {
                    className += ' wrong-answer';
                  }

                  return (
                    <div key={optIdx} className={className}>
                      <div className="option-content">
                        <span>{option}</span>
                        {optIdx === q.correctAnswer && (
                          <span className="badge correct-badge">✓ Correct</span>
                        )}
                        {optIdx === userAns && !isCorrect && (
                          <span className="badge wrong-badge">✗ Your Answer</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        <button onClick={onRetake} className="retake-final-btn">
          Retake Quiz
        </button>
      </div>
    </div>
  );
}

export default Review;