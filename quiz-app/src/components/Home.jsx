import { useState } from 'react';
import './Home.css';

const Home = ({ onStartQuiz }) => {
  const [search, setSearch] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('Easy');

  const topics = [
    {
      name: 'Wellness',
      icon: '🧘',
      description: 'Master the fundamentals of health and wellness practices.'
    },
    {
      name: 'Tech Trends',
      icon: '🚀',
      description: 'Learn about modern technology and emerging trends.'
    },
    {
      name: 'History',
      icon: '📜',
      description: 'Explore historical events and their impact on society.'
    },
    {
      name: 'Science',
      icon: '🔬',
      description: 'Discover scientific concepts and breakthrough innovations.'
    },
    {
      name: 'Sports',
      icon: '⚽',
      description: 'Test your knowledge about various sports and athletes.'
    },
    {
      name: 'Geography',
      icon: '🌍',
      description: 'Learn about countries, capitals, and geographical features.'
    }
  ];

  const difficulties = ['Easy', 'Medium', 'Hard'];

  const filteredTopics = topics.filter(topic =>
    topic.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleStartQuiz = (topicName) => {
    onStartQuiz(topicName);
  };

  const handleGenerateCustomQuiz = () => {
    if (search.trim()) {
      onStartQuiz(search.trim());
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h2>Quiz Master</h2>
        <p>Test your knowledge and level up your skills</p>
      </div>

      <div className="controls">
        <div className="search-container">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search topics or enter custom topic..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && search.trim()) {
                handleGenerateCustomQuiz();
              }
            }}
          />
        </div>

        {search.trim() && filteredTopics.length === 0 && (
          <div className="custom-topic-section">
            <p className="custom-topic-text">
              Can't find "{search}"? Generate a custom quiz!
            </p>
            <button 
              className="generate-custom-btn"
              onClick={handleGenerateCustomQuiz}
            >
              Generate Quiz
            </button>
          </div>
        )}

        <div className="difficulty-section">
          <span className="difficulty-label">Choose Difficulty Level</span>
          <div className="difficulty-buttons">
            {difficulties.map((level) => (
              <button
                key={level}
                className={`difficulty-btn ${selectedDifficulty === level ? 'active' : ''}`}
                onClick={() => setSelectedDifficulty(level)}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredTopics.length > 0 ? (
        <div className="topics-grid">
          {filteredTopics.map((topic) => (
            <div className="topic-card" key={topic.name}>
              <span className="topic-icon">{topic.icon}</span>
              <h3 className="topic-title">{topic.name}</h3>
              <p className="topic-description">{topic.description}</p>
              <button
                className="start-quiz-btn"
                onClick={() => handleStartQuiz(topic.name)}
              >
                Start Quiz
              </button>
            </div>
          ))}
        </div>
      ) : search.trim() === '' ? (
        <div className="topics-grid">
          {topics.map((topic) => (
            <div className="topic-card" key={topic.name}>
              <span className="topic-icon">{topic.icon}</span>
              <h3 className="topic-title">{topic.name}</h3>
              <p className="topic-description">{topic.description}</p>
              <button
                className="start-quiz-btn"
                onClick={() => handleStartQuiz(topic.name)}
              >
                Start Quiz
              </button>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default Home;