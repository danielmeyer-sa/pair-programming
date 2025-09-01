"use client";

import { useState, useEffect } from "react";
import { Chord } from "@/types/chords";
import { ChordsAPI } from "@/lib/chords-api";

export default function ChordPracticeGame() {
  const [chords, setChords] = useState<Chord[]>([]);
  const [currentChord, setCurrentChord] = useState<Chord | null>(null);
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameEnded, setGameEnded] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadChords = async () => {
      try {
        const response = await ChordsAPI.getAllChords();
        setChords(response.data);
      } catch (error) {
        console.error("Failed to load chords:", error);
      } finally {
        setLoading(false);
      }
    };

    loadChords();
  }, []);

  const startGame = () => {
    setGameStarted(true);
    setGameEnded(false);
    setScore(0);
    setTotalQuestions(0);
    generateNewQuestion();
  };

  const generateNewQuestion = () => {
    if (chords.length === 0) return;

    const randomIndex = Math.floor(Math.random() * chords.length);
    const newChord = chords[randomIndex];
    setCurrentChord(newChord);
    setShowAnswer(false);
    setUserAnswer("");
    setFeedback("");
  };

  const checkAnswer = () => {
    if (!currentChord) return;

    const correctAnswer = currentChord.name.eng.toLowerCase();
    const userAnswerLower = userAnswer.toLowerCase().trim();

    const isCorrect = userAnswerLower === correctAnswer;

    if (isCorrect) {
      setScore((prev) => prev + 1);
      setFeedback("🎉 Correct! Well done!");
    } else {
      setFeedback(`❌ Incorrect. The answer was: ${currentChord.name.eng}`);
    }

    setShowAnswer(true);
    setTotalQuestions((prev) => prev + 1);
  };

  const nextQuestion = () => {
    if (totalQuestions >= 10) {
      endGame();
    } else {
      generateNewQuestion();
    }
  };

  const endGame = () => {
    setGameEnded(true);
    setGameStarted(false);
  };

  const resetGame = () => {
    setGameStarted(false);
    setGameEnded(false);
    setScore(0);
    setTotalQuestions(0);
    setCurrentChord(null);
    setShowAnswer(false);
    setUserAnswer("");
    setFeedback("");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2">Loading game...</span>
      </div>
    );
  }

  if (gameEnded) {
    const percentage = Math.round((score / totalQuestions) * 100);
    return (
      <div className="text-center space-y-6">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            🎯 Game Complete!
          </h2>
          <div className="space-y-4">
            <div className="text-6xl">
              {percentage >= 80 ? "🏆" : percentage >= 60 ? "🥈" : "🥉"}
            </div>
            <div className="text-2xl font-semibold">
              Score: {score}/{totalQuestions}
            </div>
            <div className="text-xl text-gray-600">Accuracy: {percentage}%</div>
            <div className="text-lg">
              {percentage >= 80
                ? "Excellent work! You're a chord master!"
                : percentage >= 60
                ? "Good job! Keep practicing!"
                : "Keep practicing! You'll get better!"}
            </div>
          </div>
          <button
            onClick={resetGame}
            className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Play Again
          </button>
        </div>
      </div>
    );
  }

  if (!gameStarted) {
    return (
      <div className="text-center space-y-6">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            🎮 Chord Practice Game
          </h2>
          <p className="text-gray-600 mb-6">
            Test your chord knowledge! You'll see chord diagrams and need to
            identify the chord name.
            <br />
            <strong>10 questions</strong> - How many can you get right?
          </p>
          <button
            onClick={startGame}
            className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-lg font-semibold"
          >
            Start Game
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Game Header */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <div className="flex justify-between items-center">
          <div className="text-lg font-semibold">
            Question {totalQuestions + 1}/10
          </div>
          <div className="text-lg font-semibold text-blue-600">
            Score: {score}
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((totalQuestions + 1) / 10) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question */}
      {currentChord && (
        <div className="bg-white p-8 rounded-lg shadow-md text-center space-y-6">
          <h3 className="text-xl font-semibold text-gray-700">
            What chord is this?
          </h3>

          {currentChord.images?.pos1 && (
            <div className="flex justify-center">
              <img
                src={currentChord.images.pos1}
                alt="Chord diagram"
                className="max-w-full h-48 object-contain border border-gray-200 rounded-lg"
              />
            </div>
          )}

          {!showAnswer && (
            <div className="space-y-4">
              <input
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Enter chord name (e.g., C major, Am, F#m7)"
                className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-center text-lg"
                onKeyPress={(e) => e.key === "Enter" && checkAnswer()}
              />
              <button
                onClick={checkAnswer}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Check Answer
              </button>
            </div>
          )}

          {showAnswer && (
            <div className="space-y-4">
              <div
                className={`text-xl font-semibold ${
                  feedback.includes("Correct")
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {feedback}
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-lg font-semibold text-blue-600 mb-2">
                  {currentChord.name.eng}
                </div>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>
                    <strong>Spanish:</strong> {currentChord.name.spa}
                  </p>
                  <p>
                    <strong>Type:</strong> {currentChord.type.name.eng}
                  </p>
                  <p>
                    <strong>Notes:</strong>{" "}
                    {currentChord.notes.map((n) => n.name.eng).join(", ")}
                  </p>
                  <p>
                    <strong>Intervals:</strong>{" "}
                    {currentChord.type.intervals.join(", ")}
                  </p>
                </div>
              </div>

              <button
                onClick={nextQuestion}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                {totalQuestions >= 9 ? "Finish Game" : "Next Question"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
