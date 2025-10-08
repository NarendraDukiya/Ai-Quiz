# Ai-Quiz

An interactive AI-powered quiz application built with React and Vite, featuring dynamic question generation using Google Generative AI (Gemini). Test your knowledge across various topics with customizable quizzes, difficulty levels, and personalized feedback.

## Features

- **Topic Selection**: Choose from predefined topics including Wellness, Tech Trends, History, Science, Sports, and Geography
- **Custom Quizzes**: Generate quizzes on any topic by entering a custom subject
- **Difficulty Levels**: Select from Easy, Medium, or Hard difficulty levels
- **AI-Generated Questions**: Powered by Google Gemini AI to create unique multiple-choice questions
- **Interactive Quiz Interface**: Navigate through questions with progress tracking
- **Instant Results**: View your score and detailed performance breakdown
- **AI Feedback**: Receive personalized, encouraging feedback based on your performance
- **Review Mode**: Review all questions with correct answers highlighted
- **Responsive Design**: Optimized for desktop and mobile devices

## Technologies Used

- **Frontend**: React 19, Vite
- **AI Integration**: Google Generative AI (Gemini 2.0 Flash)
- **Styling**: CSS Modules
- **Build Tool**: Vite

## Prerequisites

- Node.js (version 16 or higher)
- A Google Gemini API key (obtain from [Google AI Studio](https://makersuite.google.com/app/apikey))

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd ai-quiz
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your Gemini API key:
   ```
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Select a Topic**: Choose from the available topics or enter a custom topic in the search bar
2. **Choose Difficulty**: Select your preferred difficulty level (Easy, Medium, Hard)
3. **Start Quiz**: Click "Start Quiz" to begin
4. **Answer Questions**: Navigate through the 5 AI-generated questions
5. **View Results**: See your score and receive personalized feedback
6. **Review Answers**: Optionally review all questions with correct answers
7. **Retake Quiz**: Start a new quiz anytime

## Project Structure

```
ai-quiz/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── Home.jsx          # Topic selection and quiz start
│   │   ├── Home.css
│   │   ├── Quiz.jsx          # Quiz interface and navigation
│   │   ├── Quiz.css
│   │   ├── Results.jsx       # Score display and feedback
│   │   ├── Results.css
│   │   ├── Review.jsx        # Answer review mode
│   │   ├── Review.css
│   │   ├── Loader.jsx        # Loading spinner
│   │   └── Loader.css
│   ├── App.jsx               # Main application logic
│   ├── App.css
│   ├── main.jsx              # Application entry point
│   ├── index.css             # Global styles
│   └── index.html
├── .gitignore
├── eslint.config.js
├── package.json
├── vite.config.js
└── README.md
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

