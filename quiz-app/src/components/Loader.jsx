import './Loader.css';

function Loader() {
  return (
    <div className="loader-container">
      <div className="loader-content">
        <div className="spinner"></div>
        <p className="loader-text">Generating questions...</p>
      </div>
    </div>
  );
}

export default Loader;