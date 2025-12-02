import React from 'react';
import { getPartyColor, PARTY_NAMES } from '../../data/partyColors';
import './Tooltip.css';

const Tooltip = ({ data, visible }) => {
  if (!visible || !data || !data.result) {
    return null;
  }

  const { constituency, district, result, year, x, y } = data;
  const partyColor = getPartyColor(result.winner);
  const partyName = PARTY_NAMES[result.winner] || result.winner;

  // Position tooltip with offset and boundary checking
  const tooltipStyle = {
    left: `${x + 15}px`,
    top: `${y - 10}px`,
  };

  return (
    <div className="tooltip" style={tooltipStyle}>
      <div className="tooltip-header">
        <span className="tooltip-year">{year}</span>
        <span className="tooltip-constituency">{constituency}</span>
      </div>
      
      <div className="tooltip-district">{district} District</div>
      
      <div className="tooltip-divider"></div>
      
      <div className="tooltip-winner">
        <div 
          className="party-indicator" 
          style={{ backgroundColor: partyColor }}
        />
        <div className="winner-info">
          <span className="candidate-name">{result.candidate}</span>
          <span className="party-name">{partyName} ({result.winner})</span>
        </div>
      </div>
      
      <div className="tooltip-stats">
        <div className="stat">
          <span className="stat-label">Votes</span>
          <span className="stat-value">{result.votes.toLocaleString()}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Margin</span>
          <span className="stat-value">{result.margin.toLocaleString()}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Turnout</span>
          <span className="stat-value">{result.turnout}%</span>
        </div>
      </div>
    </div>
  );
};

export default Tooltip;
