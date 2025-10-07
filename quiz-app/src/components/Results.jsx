import './Results.css';

function Results({ score, total, feedback, onRetake, onReview }) {
  const percentage = Math.round((score / total) * 100);

  return (
    <div className="results-container">
      <div className="results-card">
        <div className="results-header">
          <h2 className="results-title">Quiz Complete!</h2>
          <div className="score-display">{score}/{total}</div>
          <p className="percentage">{percentage}% Correct</p>
        </div>

        <div className="feedback-box">
          <h3 className="feedback-title">AI Feedback:</h3>
          <p className="feedback-text">{feedback}</p>
        </div>

        <div className="action-buttons">
          <button onClick={onReview} className="review-btn">
            Review Answers
          </button>
          <button onClick={onRetake} className="retake-btn">
            Retake Quiz
          </button>
        </div>
      </div>
    </div>
  );
}

export default Results;