import React from 'react';
import { Timer, ArrowUpDown, RefreshCw, Layers, Palette, Trophy } from 'lucide-react';
import { CARD_THEMES, DIFFICULTY_SETTINGS } from '../utils/CardThemes';

/**
 * Format elapsed seconds to MM:SS string.
 */
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export default function StatsBar({
  moves,
  timeElapsed,
  difficulty,
  theme,
  bestMoves,
  onDifficultyChange,
  onThemeChange,
  onRestart
}) {
  return (
    <div className="game-header">
      {/* Settings Panel */}
      <div className="glass-panel settings-panel">
        <div className="control-group">
          <label className="control-label" htmlFor="difficulty-select">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
              <Layers size={14} /> Difficulty
            </span>
          </label>
          <div className="custom-select-wrapper">
            <select
              id="difficulty-select"
              value={difficulty}
              onChange={(e) => onDifficultyChange(e.target.value)}
              className="custom-select"
            >
              {Object.entries(DIFFICULTY_SETTINGS).map(([key, value]) => (
                <option key={key} value={key}>
                  {value.name} ({value.cardsCount} Cards)
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="control-group">
          <label className="control-label" htmlFor="theme-select">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
              <Palette size={14} /> Card Theme
            </span>
          </label>
          <div className="custom-select-wrapper">
            <select
              id="theme-select"
              value={theme}
              onChange={(e) => onThemeChange(e.target.value)}
              className="custom-select"
            >
              {Object.entries(CARD_THEMES).map(([key, value]) => (
                <option key={key} value={key}>
                  {value.icon} {value.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <button 
            onClick={onRestart} 
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '0.5rem' }}
            aria-label="Restart game"
          >
            <RefreshCw size={16} />
            <span>Restart Game</span>
          </button>
        </div>
      </div>

      {/* Stats Dashboard */}
      <div className="glass-panel stats-panel">
        <div className="stat-box">
          <span className="stat-label">
            <Timer size={14} /> Time
          </span>
          <span className="stat-value">{formatTime(timeElapsed)}</span>
        </div>

        <div className="stat-box">
          <span className="stat-label">
            <ArrowUpDown size={14} /> Moves
          </span>
          <span className="stat-value">{moves}</span>
        </div>

        <div className="stat-box">
          <span className="stat-label">
            <Trophy size={14} /> Personal Best
          </span>
          <span className="stat-value" style={{ fontSize: '1.25rem' }}>
            {bestMoves !== null ? `${bestMoves} moves` : '--'}
          </span>
          {bestMoves !== null && (
            <span className="best-score-badge">
              <Trophy size={10} /> Record Holder
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
