import GameHeader from "./components/GameHeader.jsx";
import Card from "./components/Card.jsx";
import WinMessage from "./components/WinMessage.jsx"; // <-- import WinMessage
import { useEffect, useState } from "react";

const cardValues = [
  "🐱",
  "🐱",
  "🐭",
  "🐭",
  "🦁",
  "🦁",
  "🐮",
  "🐮",
  "🐰",
  "🐰",
  "🦑",
  "🦑",
  "🐶",
  "🐶",
  "🐣",
  "🐣",
  "🦋",
  "🦋",
  "🐒",
  "🐒",
  "🐻",
  "🐻",
  "🐸",
  "🐸",
  "🐢",
  "🐢",
  "🐘",
  "🐘",
];

function App() {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [hasWon, setHasWon] = useState(false); // <-- new win state
  const [level, setLevel] = useState(1); // <-- new level state
  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const initializeCards = () => {
    let levelValues = [];

    if (level === 1) {
      levelValues = cardValues.slice(0, 8);
    } else if (level === 2) {
      levelValues = cardValues.slice(0, 12);
    } else if (level === 3) {
      levelValues = cardValues.slice(0, 16);
    } else if (level === 4) {
      levelValues = cardValues.slice(0, 20);
    } else if (level === 5) {
      levelValues = cardValues.slice(0, 24);
    } else if (level === 6) {
      levelValues = cardValues.slice(0, 28);
    }

    const shuffledValues = shuffleArray(levelValues);
    const finalCards = shuffledValues.map((card, index) => ({
      id: index,
      value: card,
      isFlipped: false,
      isMatched: false,
    }));

    setFlippedCards([]);
    setMatchedCards([]);
    setScore(0);
    setMoves(0);
    setCards(finalCards);
    setHasWon(false);
  };

  const onReset = () => {
    initializeCards();
  };

  useEffect(() => {
    initializeCards();
  }, [level]);

  // Run at each card click
  const handleCardClick = (card) => {
    if (card.isFlipped || card.isMatched) return;
    if (flippedCards.length === 2) return;

    const newCards = cards.map((c) =>
      card.id === c.id ? { ...c, isFlipped: true } : c,
    );
    setCards(newCards);

    const newFlippedCards = [...flippedCards, card.id];
    setFlippedCards(newFlippedCards);

    if (flippedCards.length === 1) {
      setMoves((prev) => prev + 1);
      const firstCard = cards[flippedCards[0]];

      if (firstCard.value === card.value) {
        setScore((prev) => prev + 1);
        setMatchedCards((prev) => [...prev, firstCard.id, card.id]);

        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === card.id || c.id === firstCard.id
                ? { ...c, isMatched: true }
                : c,
            ),
          );
          setFlippedCards([]);
        }, 500);
      } else {
        setTimeout(() => {
          const flippedBackCards = newCards.map((c) =>
            newFlippedCards.includes(c.id) || c.id === card.id
              ? { ...c, isFlipped: false }
              : c,
          );
          setCards(flippedBackCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  // Check win condition
  useEffect(() => {
    if (matchedCards.length === cards.length && cards.length > 0) {
      setHasWon(true);
    }
  }, [matchedCards, cards]);

  const handlePlayAgain = () => {
    setHasWon(false); // hide WinMessage
    setLevel((prev) => (prev < 6 ? prev + 1 : 1)); // advance level
  };

  return (
    <div className="app">
      {hasWon && <WinMessage onPlayAgain={handlePlayAgain} />}
      <GameHeader score={score} moves={moves} onReset={onReset} />
      <div className="cards-grid">
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            onClick={() => handleCardClick(card)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
