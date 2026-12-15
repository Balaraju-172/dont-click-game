
import { useEffect, useState } from "react";
import "./App.css";

const funnyMessages = [
  "Too slow! 😂",
  "Nice try, bro!",
  "You almost got me 💀",
  "Skill issue detected!",
  "Haha! Missed again!",
  "I'm faster than your Wi-Fi 🚀",
  "Catch me if you can!",
  "Your mouse needs exercise 😂",
];

const randomMessage = () =>
  funnyMessages[Math.floor(Math.random() * funnyMessages.length)];

function App() {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [message, setMessage] = useState("Try clicking me. I dare you!");
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  // Timer
  useEffect(() => {
    if (!gameStarted || gameOver) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setGameOver(true);
          setGameStarted(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameStarted, gameOver]);

  // Move the button to a random position
  const moveButton = () => {
    if (!gameStarted || gameOver) return;

    const x = Math.random() * 75 + 5;
    const y = Math.random() * 75 + 5;

    setPosition({ x, y });
    setMessage(randomMessage());
  };

  // Start the game
  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setPosition({ x: 50, y: 50 });
    setMessage("Let's see if you can catch me!");
    setGameOver(false);
    setGameStarted(true);
  };

  // When player successfully clicks the button
  const handleCatch = () => {
    if (!gameStarted || gameOver) return;

    setScore((prev) => prev + 1);
    setMessage("OMG! You actually caught me?! 😱");
    moveButton();
  };

  return (
    <div className="game-page">
      <div className="game-card">
        <div className="top-label">THE ULTIMATE CHALLENGE</div>

        <h1>
          Don't Click <span>Me!</span> 😈
        </h1>

        <p className="subtitle">
          A button with commitment issues. Good luck catching it!
        </p>

        <div className="stats">
          <div className="stat-box">
            <span>🏆 SCORE</span>
            <strong>{score}</strong>
          </div>

          <div className="stat-box">
            <span>⏱️ TIME</span>
            <strong className={timeLeft <= 10 ? "danger" : ""}>
              {timeLeft}s
            </strong>
          </div>
        </div>

        <div className="arena">
          {!gameStarted && !gameOver && (
            <div className="start-content">
              <div className="emoji">👀</div>
              <h2>Think you can catch me?</h2>
              <p>You have 30 seconds. Catch as many buttons as possible!</p>
              <button className="start-btn" onClick={startGame}>
                Start Game 🚀
              </button>
            </div>
          )}

          {gameStarted && (
            <>
              <div className="message">{message}</div>

              <button
                className="runaway-btn"
                style={{
                  left: `${position.x}%`,
                  top: `${position.y}%`,
                }}
                onMouseEnter={moveButton}
                onClick={handleCatch}
              >
                CATCH ME!
              </button>
            </>
          )}

          {gameOver && (
            <div className="result-content">
              <div className="emoji">🏁</div>
              <h2>Time's Up!</h2>
              <p>You caught the button <strong>{score}</strong> times.</p>

              <h3>
                {score === 0
                  ? "The button owns you 😂"
                  : score < 5
                  ? "Not bad, keep practicing!"
                  : score < 10
                  ? "Pretty impressive! 🔥"
                  : "BUTTON DESTROYER! 👑"}
              </h3>

              <button className="start-btn" onClick={startGame}>
                Play Again 🔄
              </button>
            </div>
          )}
        </div>

        <div className="game-footer">
          <span>💡 TIP: Move fast. Think faster.</span>
          <span>Made with ❤️ and mischief</span>
        </div>
      </div>
    </div>
  );
}

export default App;
