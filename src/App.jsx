import React, { useState, useEffect, useRef, useCallback } from 'react';
import Card from './components/Card';
import StatsBar from './components/StatsBar';
import WinModal from './components/WinModal';
import { generateDeck } from './utils/CardThemes';

// Default best scores structure
const DEFAULT_BEST_SCORES = {
  easy: { moves: null, time: null },
  medium: { moves: null, time: null },
  hard: { moves: null, time: null }
};

export default function App() {
  // Config States
  const [difficulty, setDifficulty] = useState(() => {
    return localStorage.getItem('memcard_difficulty') || 'medium';
  });
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('memcard_theme') || 'emojis';
  });

  // Game Play States
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]); // indices of active selection (max 2)
  const [mismatchedIds, setMismatchedIds] = useState([]); // card ids currently shaking
  const [lockBoard, setLockBoard] = useState(false);
  const [moves, setMoves] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameWon, setGameWon] = useState(false);

  // Leaderboard / Best Scores
  const [bestScores, setBestScores] = useState(() => {
    try {
      const stored = localStorage.getItem('memcard_best_scores');
      return stored ? JSON.parse(stored) : DEFAULT_BEST_SCORES;
    } catch {
      return DEFAULT_BEST_SCORES;
    }
  });
  const [isNewRecord, setIsNewRecord] = useState(false);

  // Timer reference
  const timerRef = useRef(null);

  // Initialize/Restart Game
  const initGame = useCallback(() => {
    // Clear any active timer
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    // Reset game parameters
    setCards(generateDeck(theme, difficulty));
    setFlippedCards([]);
    setMismatchedIds([]);
    setLockBoard(false);
    setMoves(0);
    setTimeElapsed(0);
    setGameStarted(false);
    setGameWon(false);
    setIsNewRecord(false);
  }, [theme, difficulty]);

  // Run initial setup or restart when difficulty/theme changes
  useEffect(() => {
    initGame();
    // Cache preferences
    localStorage.setItem('memcard_difficulty', difficulty);
    localStorage.setItem('memcard_theme', theme);
  }, [difficulty, theme, initGame]);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Timer Tick Trigger
  useEffect(() => {
    if (gameStarted && !gameWon) {
      timerRef.current = setInterval(() => {
        setTimeElapsed((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameStarted, gameWon]);

  // Handle Card Click Action
  const handleCardClick = (clickedCard) => {
    // Prevent interaction if locked
    if (lockBoard) return;
    
    // Find index of clicked card
    const cardIndex = cards.findIndex(c => c.id === clickedCard.id);
    if (cardIndex === -1) return;

    // Prevent double clicking already selected or matched cards
    if (cards[cardIndex].isFlipped || cards[cardIndex].isMatched) return;
    if (flippedCards.includes(cardIndex)) return;

    // Start timer on first interaction
    if (!gameStarted) {
      setGameStarted(true);
    }

    // Capture first card
    if (flippedCards.length === 0) {
      const updatedCards = [...cards];
      updatedCards[cardIndex].isFlipped = true;
      setCards(updatedCards);
      setFlippedCards([cardIndex]);
    } 
    // Capture second card and evaluate match
    else if (flippedCards.length === 1) {
      const firstIndex = flippedCards[0];
      
      // Update state to show the second flipped card
      const updatedCards = [...cards];
      updatedCards[cardIndex].isFlipped = true;
      setCards(updatedCards);
      
      const newFlipped = [firstIndex, cardIndex];
      setFlippedCards(newFlipped);
      
      // Increment moves
      setMoves((prev) => prev + 1);
      setLockBoard(true);

      const firstCard = cards[firstIndex];
      const secondCard = cards[cardIndex];

      // Match evaluation
      if (firstCard.symbol === secondCard.symbol) {
        // MATCH FOUND
        setTimeout(() => {
          setCards((prevCards) => {
            const temp = [...prevCards];
            temp[firstIndex].isMatched = true;
            temp[firstIndex].isFlipped = false;
            temp[cardIndex].isMatched = true;
            temp[cardIndex].isFlipped = false;
            
            // Check win condition on the updated deck state
            const allMatched = temp.every((c) => c.isMatched);
            if (allMatched) {
              handleWin();
            }
            
            return temp;
          });
          setFlippedCards([]);
          setLockBoard(false);
        }, 300); // Small delay to let the flip animation finish
      } else {
        // MISMATCH
        setTimeout(() => {
          // Play shake animation
          setMismatchedIds([firstCard.id, secondCard.id]);
          
          // Wait for shake animation to run before flipping back
          setTimeout(() => {
            setCards((prevCards) => {
              const temp = [...prevCards];
              temp[firstIndex].isFlipped = false;
              temp[cardIndex].isFlipped = false;
              return temp;
            });
            setFlippedCards([]);
            setMismatchedIds([]);
            setLockBoard(false);
          }, 600); // Duration of the shake animation
        }, 400); // Delay before shake starts
      }
    }
  };

  // Win Action Handler
  const handleWin = () => {
    setGameWon(true);

    // Calculate if it's a personal best
    setBestScores((currentScores) => {
      const prevBest = currentScores[difficulty];
      let newRecord = false;
      const updatedDiff = { ...prevBest };

      // Check moves record
      if (prevBest.moves === null || moves + 1 < prevBest.moves) {
        updatedDiff.moves = moves + 1; // plus this final matched turn
        newRecord = true;
      }
      
      // Check time record
      if (prevBest.time === null || timeElapsed < prevBest.time) {
        updatedDiff.time = timeElapsed;
        newRecord = true;
      }

      if (newRecord) {
        setIsNewRecord(true);
        const nextScores = { ...currentScores, [difficulty]: updatedDiff };
        localStorage.setItem('memcard_best_scores', JSON.stringify(nextScores));
        return nextScores;
      }

      return currentScores;
    });
  };

  const currentBest = bestScores[difficulty] || { moves: null, time: null };

  return (
    <>
      <header style={{ marginBottom: '1rem', width: '100%' }}>
        <h1>MindMatch</h1>
        <p style={{ textAlign: 'center', margin: '0 auto 1.5rem', maxWidth: '500px', fontSize: '0.95rem' }}>
          Test your cognitive speed. Match pairs of cards with the fewest moves and in the fastest time.
        </p>
      </header>

      <StatsBar
        moves={moves}
        timeElapsed={timeElapsed}
        difficulty={difficulty}
        theme={theme}
        bestMoves={currentBest.moves}
        onDifficultyChange={setDifficulty}
        onThemeChange={setTheme}
        onRestart={initGame}
      />

      <main className="board-container">
        <div className={`grid-board grid-${difficulty}`} role="grid" aria-label="Memory Card Matching Grid">
          {cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              onClick={handleCardClick}
              isShaking={mismatchedIds.includes(card.id)}
              disabled={lockBoard}
            />
          ))}
        </div>
      </main>

      {gameWon && (
        <WinModal
          moves={moves}
          timeElapsed={timeElapsed}
          isNewRecord={isNewRecord}
          bestMoves={currentBest.moves}
          bestTime={currentBest.time}
          onRestart={initGame}
        />
      )}

      <footer>
        <p>
          Memory Card Matching Game © 2026. Made with ❤️ for Frontend Internship Assignment.
        </p>
      </footer>
    </>
  );
}
