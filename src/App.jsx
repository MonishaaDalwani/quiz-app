import { useState, useEffect } from "react";
import "./App.css";

const questions = [
  {
    question: "What is Spring Boot mainly used for?",
    options: [
      "Frontend UI",
      "Building backend applications",
      "Designing databases",
      "Mobile development",
    ],
    answer: "Building backend applications",
  },
  {
    question: "Which annotation is used for REST APIs?",
    options: ["@Controller", "@RestController", "@Service", "@Bean"],
    answer: "@RestController",
  },
  {
    question: "Which embedded server does Spring Boot use by default?",
    options: ["Tomcat", "Nginx", "Apache", "Jetty only"],
    answer: "Tomcat",
  },
  {
    question: "Which file configures Spring Boot properties?",
    options: ["config.json", "application.properties", "server.xml", "index.html"],
    answer: "application.properties",
  },
  {
    question: "Which dependency manager works with Spring Boot?",
    options: ["npm", "Maven or Gradle", "pip", "composer"],
    answer: "Maven or Gradle",
  },
  {
    question: "Which AWS service hosts backend apps?",
    options: ["EC2", "S3", "CloudFront", "IAM"],
    answer: "EC2",
  },
  {
    question: "Which HTTP method creates new data?",
    options: ["GET", "POST", "DELETE", "OPTIONS"],
    answer: "POST",
  },
  {
    question: "Which tool tests REST APIs?",
    options: ["Postman", "Figma", "Canva", "Photoshop"],
    answer: "Postman",
  },
  {
    question: "What does @Autowired do?",
    options: [
      "Styles UI",
      "Injects dependencies",
      "Creates database",
      "Handles routing",
    ],
    answer: "Injects dependencies",
  },
  {
    question: "Which AWS service stores static files?",
    options: ["EC2", "S3", "Lambda", "RDS"],
    answer: "S3",
  },
];

const TIMER_DURATION = 20;

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIMER_DURATION);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (timeLeft === 0) {
      nextQuestion();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleAnswerClick = (option) => {
    if (option === questions[currentQuestion].answer) {
      setScore((prev) => prev + 1);
    }
    nextQuestion();
  };

  const nextQuestion = () => {
    const next = currentQuestion + 1;
    if (next < questions.length) {
      setCurrentQuestion(next);
      setTimeLeft(TIMER_DURATION);
    } else {
      setShowScore(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setTimeLeft(TIMER_DURATION);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <div className="quiz-container">
        <div className="top-bar">
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "Light" : "Dark"}
          </button>
        </div>

        <h1>Spring Boot & Hosting Quiz</h1>

        {!showScore && (
          <>
            <div className="progress-bar">
              <div
                className="progress"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <div className="timer">⏳ {timeLeft}s</div>
          </>
        )}

        {showScore ? (
          <div className="score-section">
            <h2>
              Final Score: {score} / {questions.length}
            </h2>
            <button onClick={restartQuiz}>Restart Quiz</button>
          </div>
        ) : (
          <>
            <h3>
              Question {currentQuestion + 1} / {questions.length}
            </h3>
            <p className="question">
              {questions[currentQuestion].question}
            </p>

            <div className="options">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerClick(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;