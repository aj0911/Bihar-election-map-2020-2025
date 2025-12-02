import React, { useState, useEffect } from 'react';
import CompareSlider from './components/CompareSlider/CompareSlider';
import Tooltip from './components/Tooltip/Tooltip';
import Legend from './components/Legend/Legend';
import Summary from './components/Summary/Summary';
import { electionData2020, summary2020 } from './data/electionData2020';
import { electionData2025, summary2025 } from './data/electionData2025';
import './App.css';

function App() {
  const [geoData, setGeoData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tooltipData, setTooltipData] = useState(null);
  const [showLegend, setShowLegend] = useState('2025');
  const [mapDimensions, setMapDimensions] = useState({ width: 700, height: 600 });

  useEffect(() => {
    // Load GeoJSON data
    fetch('/data/bihar-constituencies.json')
      .then(res => res.json())
      .then(data => {
        console.log('GeoJSON loaded:', data.features?.length, 'features');
        setGeoData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading GeoJSON:', err);
        setLoading(false);
      });

    // Handle responsive sizing
    const handleResize = () => {
      const width = Math.min(700, window.innerWidth - 48);
      const height = Math.min(600, window.innerHeight - 300);
      setMapDimensions({ width, height });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleHover = (data) => {
    if (typeof data === 'function') {
      setTooltipData(data);
    } else {
      setTooltipData(data);
      if (data?.year) {
        setShowLegend(String(data.year));
      }
    }
  };

  const handleLeave = () => {
    setTooltipData(null);
  };

  if (loading) {
    return (
      <div className="app loading">
        <div className="loader">
          <div className="loader-spinner" />
          <p>Loading Bihar Map...</p>
        </div>
      </div>
    );
  }

  if (!geoData) {
    return (
      <div className="app loading">
        <div className="loader">
          <p>Error loading map data. Please refresh the page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      {/* Background Pattern */}
      <div className="bg-pattern" />
      
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="header-badge">ELECTION RESULTS</div>
          <h1>Bihar Assembly Elections</h1>
          <p className="header-subtitle">Interactive comparison of 2020 vs 2025 results across {geoData?.features?.length || 0} constituencies</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        <div className="content-wrapper">
          {/* Map Section */}
          <section className="map-section">
            <CompareSlider
              geoData={geoData}
              electionData2020={electionData2020}
              electionData2025={electionData2025}
              width={mapDimensions.width}
              height={mapDimensions.height}
              onHover={handleHover}
              onLeave={handleLeave}
            />
          </section>

          {/* Sidebar */}
          <aside className="sidebar">
            {/* Legend Toggle */}
            <div className="legend-toggle">
              <button 
                className={`toggle-btn ${showLegend === '2020' ? 'active' : ''}`}
                onClick={() => setShowLegend('2020')}
              >
                2020
              </button>
              <button 
                className={`toggle-btn ${showLegend === '2025' ? 'active' : ''}`}
                onClick={() => setShowLegend('2025')}
              >
                2025
              </button>
            </div>

            {/* Legend */}
            <Legend 
              summary={showLegend === '2020' ? summary2020 : summary2025}
              year={showLegend}
            />

            {/* Summary */}
          </aside>
            <Summary 
              summary2020={summary2020}
              summary2025={summary2025}
            />
        </div>
      </main>

      {/* Tooltip */}
      <Tooltip data={tooltipData} visible={!!tooltipData} />

      {/* Footer */}
      <footer className="app-footer">
        <p>Data shown is for demonstration purposes only. Hover over constituencies to see details.</p>
      </footer>
    </div>
  );
}

export default App;
