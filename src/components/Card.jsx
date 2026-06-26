import React from 'react';

/**
 * Card Component
 * Renders an individual game card with 3D flip transitions and state animations.
 * 
 * @param {Object} props
 * @param {Object} props.card - Card object containing {id, symbol, isFlipped, isMatched}
 * @param {Function} props.onClick - Handler triggered when card is clicked
 * @param {boolean} props.isShaking - True if the card should play the mismatch shake animation
 * @param {boolean} props.disabled - True if the board is locked (e.g. during animations)
 */
export default function Card({ card, onClick, isShaking, disabled }) {
  const { isFlipped, isMatched, symbol } = card;

  // A card is active/flipped open if it's currently selected or already matched
  const isCardFlipped = isFlipped || isMatched;

  const handleClick = () => {
    if (!isCardFlipped && !disabled && onClick) {
      onClick(card);
    }
  };

  return (
    <div 
      className={`card-wrapper ${isCardFlipped ? 'flipped' : ''} ${isMatched ? 'matched' : ''} ${isShaking ? 'shake' : ''}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label={`Card ${isMatched ? 'matched' : 'hidden'}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <div className="card-inner">
        {/* Card Back Face (shown when card is face down) */}
        <div className="card-face card-back" />
        
        {/* Card Front Face (shown when card is face up) */}
        <div className="card-front card-face">
          <span className="card-symbol" role="img" aria-label="symbol">
            {symbol}
          </span>
        </div>
      </div>
    </div>
  );
}
