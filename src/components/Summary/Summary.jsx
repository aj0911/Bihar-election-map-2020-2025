import React from 'react';
import { PARTY_COLORS } from '../../data/partyColors';
import './Summary.css';

const Summary = ({ summary2020, summary2025 }) => {
  const calculateSwing = (party) => {
    const seats2020 = summary2020.results[party] || 0;
    const seats2025 = summary2025.results[party] || 0;
    return seats2025 - seats2020;
  };

  const majorParties = ['BJP', 'JDU', 'RJD', 'LJP(RV)', 'INC'];
  
  const ndaChange = summary2025.alliances.NDA - summary2020.alliances.NDA;
  const mgbChange = summary2025.alliances.MGB - summary2020.alliances.MGB;

  return (
    <div className="summary">
      <div className="summary-header">
        <h3>Election Comparison</h3>
        <span className="summary-subtitle">2020 vs 2025</span>
      </div>

      {/* Alliance Cards */}
      <div className="summary-grid">
        {/* NDA Alliance */}
        <div className="alliance-card nda">
          <div className="alliance-card-header">
            <span className="alliance-label">NDA</span>
            <span className={`alliance-badge ${ndaChange >= 0 ? 'up' : 'down'}`}>
              {ndaChange >= 0 ? '+' : ''}{ndaChange}
            </span>
          </div>
          <div className="alliance-stats">
            <div className="stat-item">
              <span className="stat-year">2020</span>
              <span className="stat-value">{summary2020.alliances.NDA}</span>
            </div>
            <div className="stat-arrow">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="stat-item highlight">
              <span className="stat-year">2025</span>
              <span className="stat-value">{summary2025.alliances.NDA}</span>
            </div>
          </div>
        </div>

        {/* Mahagathbandhan Alliance */}
        <div className="alliance-card mgb">
          <div className="alliance-card-header">
            <span className="alliance-label">MGB</span>
            <span className={`alliance-badge ${mgbChange >= 0 ? 'up' : 'down'}`}>
              {mgbChange >= 0 ? '+' : ''}{mgbChange}
            </span>
          </div>
          <div className="alliance-stats">
            <div className="stat-item">
              <span className="stat-year">2020</span>
              <span className="stat-value">{summary2020.alliances.MGB}</span>
            </div>
            <div className="stat-arrow">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="stat-item highlight">
              <span className="stat-year">2025</span>
              <span className="stat-value">{summary2025.alliances.MGB}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Seat Distribution Bar */}
      <div className="distribution-section">
        <div className="distribution-header">
          <span>Seat Distribution 2025</span>
          <span className="majority-mark">Majority: 122</span>
        </div>
        <div className="distribution-bar">
          <div 
            className="dist-fill nda" 
            style={{ width: `${(summary2025.alliances.NDA / 243) * 100}%` }}
          >
            <span className="dist-label">{summary2025.alliances.NDA}</span>
          </div>
          <div 
            className="dist-fill mgb" 
            style={{ width: `${(summary2025.alliances.MGB / 243) * 100}%` }}
          >
            <span className="dist-label">{summary2025.alliances.MGB}</span>
          </div>
          <div 
            className="dist-fill others" 
            style={{ width: `${(summary2025.alliances.OTHERS / 243) * 100}%` }}
          >
            <span className="dist-label">{summary2025.alliances.OTHERS}</span>
          </div>
          <div className="majority-line" />
        </div>
        <div className="distribution-legend">
          <div className="legend-item">
            <span className="legend-dot nda"></span>
            <span>NDA</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot mgb"></span>
            <span>MGB</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot others"></span>
            <span>Others</span>
          </div>
        </div>
      </div>

      {/* Party-wise swing */}
      <div className="swing-section">
        <h4>Party-wise Change</h4>
        <div className="swing-bars">
          {majorParties.map(party => {
            const swing = calculateSwing(party);
            const maxSwing = 80;
            const barWidth = Math.min(Math.abs(swing) / maxSwing * 100, 100);
            
            return (
              <div key={party} className="swing-row">
                <div className="swing-party">
                  <div 
                    className="party-dot"
                    style={{ backgroundColor: PARTY_COLORS[party] || '#808080' }}
                  />
                  <span>{party}</span>
                </div>
                <div className="swing-bar-container">
                  <div className="swing-bar-track">
                    <div 
                      className={`swing-bar-fill ${swing >= 0 ? 'positive' : 'negative'}`}
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>
                <span className={`swing-value ${swing >= 0 ? 'positive' : 'negative'}`}>
                  {swing >= 0 ? '+' : ''}{swing}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Turnout Comparison */}
      <div className="turnout-section">
        <h4>Voter Turnout</h4>
        <div className="turnout-comparison">
          <div className="turnout-item">
            <span className="turnout-year">2020</span>
            <div className="turnout-bar-wrapper">
              <div className="turnout-bar" style={{ width: `${summary2020.turnout}%` }} />
            </div>
            <span className="turnout-value">{summary2020.turnout}%</span>
          </div>
          <div className="turnout-item">
            <span className="turnout-year">2025</span>
            <div className="turnout-bar-wrapper">
              <div className="turnout-bar highlight" style={{ width: `${summary2025.turnout}%` }} />
            </div>
            <span className="turnout-value">{summary2025.turnout}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summary;
