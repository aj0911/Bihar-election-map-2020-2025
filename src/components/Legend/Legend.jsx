import React from 'react';
import { PARTY_COLORS, PARTY_NAMES } from '../../data/partyColors';
import './Legend.css';

const Legend = ({ summary, year }) => {
  // Get parties sorted by seats won
  const sortedParties = Object.entries(summary.results)
    .filter(([_, seats]) => seats > 0)
    .sort((a, b) => b[1] - a[1]);

  return (
    <div className="legend">
      <div className="legend-header">
        <span className="legend-title">Party Performance</span>
        <span className="legend-year">{year}</span>
      </div>
      
      <div className="legend-items">
        {sortedParties.map(([party, seats]) => (
          <div key={party} className="legend-item">
            <div 
              className="legend-color" 
              style={{ backgroundColor: PARTY_COLORS[party] || '#808080' }}
            />
            <div className="legend-info">
              <span className="legend-party">{party}</span>
              <span className="legend-seats">{seats}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="legend-alliances">
        <div className="alliance-header">Alliance Totals</div>
        <div className="alliance-items">
          <div className="alliance-item nda">
            <span className="alliance-name">NDA</span>
            <span className="alliance-seats">{summary.alliances.NDA}</span>
          </div>
          <div className="alliance-item mgb">
            <span className="alliance-name">MGB</span>
            <span className="alliance-seats">{summary.alliances.MGB}</span>
          </div>
          <div className="alliance-item others">
            <span className="alliance-name">Others</span>
            <span className="alliance-seats">{summary.alliances.OTHERS}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Legend;
