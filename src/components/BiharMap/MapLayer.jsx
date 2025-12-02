import React, { useMemo, useCallback } from 'react';
import { geoMercator, geoPath } from 'd3-geo';
import { getPartyColor } from '../../data/partyColors';
import './MapLayer.css';

// Helper function to get constituency code from GeoJSON properties
const getConstituencyCode = (feature) => {
  // Handle both old format (code/AC001) and new format (AC_NO)
  if (feature.properties.code) {
    return feature.properties.code;
  }
  if (feature.properties.AC_NO) {
    // Convert AC_NO (1, 2, 3...) to AC001, AC002, AC003... format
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

const MapLayer = ({ 
  geoData, 
  electionData, 
  width, 
  height, 
  onHover, 
  onLeave,
  clipId,
  year 
}) => {
  // Calculate projection and path generator using fitSize
  const pathGenerator = useMemo(() => {
    if (!geoData || !geoData.features || geoData.features.length === 0) {
      console.log('No geoData available');
      return null;
    }

    console.log(`Creating projection for ${geoData.features.length} features, width: ${width}, height: ${height}`);

    // Use fitSize to automatically calculate projection that fits the data
    const projection = geoMercator()
      .fitSize([width * 0.9, height * 0.9], geoData);
    
    // Center the projection
    const currentTranslate = projection.translate();
    projection.translate([
      currentTranslate[0] + width * 0.05,
      currentTranslate[1] + height * 0.05
    ]);
    
    return geoPath().projection(projection);
  }, [geoData, width, height]);

  const handleMouseEnter = useCallback((feature, event) => {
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
  }, [electionData, onHover, year]);

  const handleMouseMove = useCallback((event) => {
    onHover?.(prev => prev ? { ...prev, x: event.clientX, y: event.clientY } : null);
  }, [onHover]);

  const handleMouseLeave = useCallback(() => {
    onLeave?.();
  }, [onLeave]);

  if (!pathGenerator || !geoData) {
    console.log('pathGenerator or geoData is null');
    return null;
  }

  return (
    <g clipPath={clipId ? `url(#${clipId})` : undefined}>
      {geoData.features.map((feature, index) => {
        const code = getConstituencyCode(feature);
        const result = electionData[code];
        const fillColor = result ? getPartyColor(result.winner) : '#e0e0e0';
        const pathData = pathGenerator(feature);
        
        // Skip if path is invalid
        if (!pathData) {
          console.log(`Invalid path for feature ${code}`);
          return null;
        }
        
        return (
          <path
            key={`${code}-${index}`}
            d={pathData}
            fill={fillColor}
            fillOpacity={1}
            stroke="#ffffff"
            strokeWidth="0.5"
            className="constituency-path"
            onMouseEnter={(e) => handleMouseEnter(feature, e)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          />
        );
      })}
    </g>
  );
};

export default MapLayer;
