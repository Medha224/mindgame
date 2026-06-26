export const CARD_THEMES = {
  emojis: {
    name: 'General Emojis',
    icon: '🔮',
    items: ['🎮', '🎲', '🧩', '🎨', '🚀', '🛸', '🌈', '🍭', '🎸', '🎭', '🔮', '💎', '💡', '⚡', '🔥', '🎈']
  },
  animals: {
    name: 'Cute Animals',
    icon: '🦁',
    items: ['🦁', '🐯', '🐼', '🐨', '🦊', '🐰', '🐸', '🐵', '🐙', '🐬', '🦄', '🐝', '🦉', '🐧', '🦖', '🦈']
  },
  food: {
    name: 'Delicious Food',
    icon: '🍕',
    items: ['🍕', '🍔', '🍟', '🌭', '🍿', '🍩', '🍰', '🍦', '🍓', '🍒', '🥑', '🍣', '🌮', '🍫', '🍉', '🍪']
  },
  sports: {
    name: 'Sports & Games',
    icon: '⚽',
    items: ['⚽', '🏀', '🏈', '⚾', '🎾', '🏐', '🏉', '🎱', '🏓', '🏸', '🥊', '🛹', '🏂', '🚴', '🏆', '🥇']
  }
};

export const DIFFICULTY_SETTINGS = {
  easy: {
    name: 'Easy',
    pairs: 6,
    gridClass: 'grid-cols-3 md:grid-cols-4',
    cardsCount: 12
  },
  medium: {
    name: 'Medium',
    pairs: 8,
    gridClass: 'grid-cols-4',
    cardsCount: 16
  },
  hard: {
    name: 'Hard',
    pairs: 12,
    gridClass: 'grid-cols-4 md:grid-cols-6',
    cardsCount: 24
  }
};

/**
 * Shuffles an array using Fisher-Yates shuffle algorithm.
 */
export function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Generates a randomized deck of cards for the matching game.
 * @param {string} themeKey - The key of the theme to use.
 * @param {string} difficultyKey - The key of the difficulty level.
 * @returns {Array} List of card objects.
 */
export function generateDeck(themeKey = 'emojis', difficultyKey = 'medium') {
  const theme = CARD_THEMES[themeKey] || CARD_THEMES.emojis;
  const difficulty = DIFFICULTY_SETTINGS[difficultyKey] || DIFFICULTY_SETTINGS.medium;
  
  // Select the number of unique items needed
  const selectedItems = shuffleArray(theme.items).slice(0, difficulty.pairs);
  
  // Duplicate items to make pairs
  const deckItems = [...selectedItems, ...selectedItems];
  
  // Shuffle the final deck
  const shuffledDeck = shuffleArray(deckItems);
  
  // Map to card objects
  return shuffledDeck.map((symbol, index) => ({
    id: `card-${index}-${Math.random().toString(36).substr(2, 9)}`,
    symbol,
    isFlipped: false,
    isMatched: false
  }));
}
