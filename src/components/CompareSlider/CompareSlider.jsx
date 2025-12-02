import React, { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { geoMercator, geoPath } from 'd3-geo';
import { getPartyColor } from '../../data/partyColors';
import './CompareSlider.css';

// Helper function to get constituency code from GeoJSON properties
const getConstituencyCode = (feature) => {
  if (feature.properties.code) {
    return feature.properties.code;
  }
  if (feature.properties.AC_NO) {
    return `AC${String(feature.properties.AC_NO).padStart(3, '0')}`;
  }
  return feature.id;
};

// Helper function to get constituency name
const getConstituencyName = (feature) => {
  return feature.properties.AC_NAME || feature.properties.name || 'Unknown';
};

// Helper function to get district name
const getDistrictName = (feature) => {
  return feature.properties.DIST_NAME || feature.properties.district || 'Unknown';
};

const CompareSlider = ({ 
  geoData, 
  electionData2020, 
  electionData2025, 
  width, 
  height,
  onHover,
  onLeave
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  // Create path generator
  const pathGenerator = useMemo(() => {
    if (!geoData || !geoData.features || geoData.features.length === 0) {
      return null;
    }

    const projection = geoMercator()
      .fitSize([width - 40, height - 40], geoData);
    
    const translate = projection.translate();
    projection.translate([translate[0] + 20, translate[1] + 20]);
    
    return geoPath().projection(projection);
  }, [geoData, width, height]);

  const handleMouseDown = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseMove = useCallback((e) => {
    if (!isDragging || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, [isDragging]);

  const handleTouchStart = useCallback((e) => {
    setIsDragging(true);
  }, []);

  const handleTouchMove = useCallback((e) => {
    if (!isDragging || !containerRef.current) return;

    const touch = e.touches[0];
    const rect = containerRef.current.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, [isDragging]);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleTouchEnd);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove, handleTouchEnd]);

  const handleFeatureHover = useCallback((feature, electionData, year, event) => {
    const code = getConstituencyCode(feature);
    const result = electionData[code];
    
    onHover?.({
      constituency: getConstituencyName(feature),
      district: getDistrictName(feature),
      code,
      result,
      year,
      x: event.clientX,
      y: event.clientY,
    });
  }, [onHover]);

  const handleFeatureLeave = useCallback(() => {
    onLeave?.();
  }, [onLeave]);

  // Render map paths
  const renderMap = (electionData, year) => {
    if (!pathGenerator || !geoData) return null;
    
    return geoData.features.map((feature, index) => {
      const code = getConstituencyCode(feature);
      const result = electionData[code];
      const fillColor = result ? getPartyColor(result.winner) : '#cccccc';
      const pathData = pathGenerator(feature);
      
      if (!pathData) return null;
      
      return (
        <path
          key={`${year}-${code}-${index}`}
          d={pathData}
          fill={fillColor}
          fillOpacity={1}
          stroke="#ffffff"
          strokeWidth="0.5"
          style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
          onMouseEnter={(e) => handleFeatureHover(feature, electionData, year, e)}
          onMouseLeave={handleFeatureLeave}
        />
      );
    });
  };

  const clipPathLeft = `inset(0 ${100 - sliderPosition}% 0 0)`;
  const clipPathRight = `inset(0 0 0 ${sliderPosition}%)`;

  if (!pathGenerator) {
    return (
      <div 
        className="compare-slider"
        style={{ width, height, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <p style={{ color: '#666' }}>Loading map...</p>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className="compare-slider"
      style={{ width, height }}
    >
      {/* Year Labels */}
      <div className="year-label left" style={{ opacity: sliderPosition > 15 ? 1 : 0 }}>
        <span className="year-text">2020</span>
        <span className="year-subtitle">Assembly Election</span>
      </div>
      <div className="year-label right" style={{ opacity: sliderPosition < 85 ? 1 : 0 }}>
        <span className="year-text">2025</span>
        <span className="year-subtitle">Assembly Election</span>
      </div>

      {/* Left Map (2020) */}
      <div className="map-container left-map" style={{ clipPath: clipPathLeft }}>
        <svg 
          width={width} 
          height={height} 
          viewBox={`0 0 ${width} ${height}`}
          style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}
        >
          {renderMap(electionData2020, 2020)}
        </svg>
      </div>

      {/* Right Map (2025) */}
      <div className="map-container right-map" style={{ clipPath: clipPathRight }}>
        <svg 
          width={width} 
          height={height} 
          viewBox={`0 0 ${width} ${height}`}
          style={{ background: 'linear-gradient(135deg, #f0f4f8 0%, #e2e8f0 100%)' }}
        >
          {renderMap(electionData2025, 2025)}
        </svg>
      </div>

      {/* Slider Handle */}
      <div 
        className={`slider-handle ${isDragging ? 'dragging' : ''}`}
        style={{ left: `${sliderPosition}%` }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        <div className="slider-line" />
        <div className="slider-button">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M7 4L3 10L7 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M13 4L17 10L13 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="slider-line" />
      </div>

      {/* Instruction tooltip */}
      <div className="slider-instruction">
        Drag to compare
      </div>
    </div>
  );
};

export default CompareSlider;
