import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, Clock, ArrowUpDown, Play } from 'lucide-react';

/**
 * Format elapsed seconds to MM:SS string.
 */
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export default function WinModal({
  moves,
  timeElapsed,
  isNewRecord,
  bestMoves,
  bestTime,
  onRestart
}) {
  // Trigger confetti when modal appears
  useEffect(() => {
    // Basic explosion
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#6366f1', '#a855f7', '#ec4899', '#10b981']
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#6366f1', '#a855f7', '#ec4899', '#10b981']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    
    frame();
  }, []);

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="win-title">
      <div className="modal-content">
        <div className="win-icon" aria-hidden="true">🎉</div>
        <h2 id="win-title" className="win-title">Congratulations!</h2>
        <p className="win-subtitle">You have successfully matched all card pairs!</p>

        {isNewRecord && (
          <div 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              padding: '0.4rem 1rem', 
              background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.2) 0%, rgba(217, 119, 6, 0.2) 100%)',
              border: '1px solid rgba(245, 158, 11, 0.4)',
              borderRadius: '9999px',
              color: '#fbbf24',
              fontWeight: 700,
              fontSize: '0.85rem',
              marginBottom: '1.5rem',
              boxShadow: '0 0 15px rgba(245, 158, 11, 0.2)'
            }}
          >
            <Trophy size={16} />
            <span>NEW PERSONAL BEST!</span>
          </div>
        )}

        <div className="win-stats-grid">
          <div className="win-stat-card">
            <span className="win-stat-label">
              <ArrowUpDown size={12} style={{ marginRight: '0.2rem' }} /> Moves
            </span>
            <span className="win-stat-value">{moves}</span>
            {bestMoves !== null && (
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                Best: {bestMoves}
              </span>
            )}
          </div>

          <div className="win-stat-card">
            <span className="win-stat-label">
              <Clock size={12} style={{ marginRight: '0.2rem' }} /> Time
            </span>
            <span className="win-stat-value">{formatTime(timeElapsed)}</span>
            {bestTime !== null && (
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                Best: {formatTime(bestTime)}
              </span>
            )}
          </div>
        </div>

        <button onClick={onRestart} className="btn btn-primary" style={{ width: '100%', padding: '0.8rem' }}>
          <Play size={16} />
          <span>Play Again</span>
        </button>
      </div>
    </div>
  );
}
