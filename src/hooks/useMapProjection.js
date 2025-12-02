import { useMemo } from 'react';
import * as d3 from 'd3';

export const useMapProjection = (geoData, width, height, padding = 20) => {
  return useMemo(() => {
    if (!geoData || !geoData.features || geoData.features.length === 0) {
      return {
        projection: null,
        pathGenerator: null,
        bounds: null,
      };
    }

    // Create a Mercator projection centered on Bihar
    const projection = d3.geoMercator();
    
    // Create path generator
    const pathGenerator = d3.geoPath().projection(projection);
    
    // Calculate bounds
    const bounds = pathGenerator.bounds(geoData);
    
    // Calculate scale and translation to fit the map
    const dx = bounds[1][0] - bounds[0][0];
    const dy = bounds[1][1] - bounds[0][1];
    const x = (bounds[0][0] + bounds[1][0]) / 2;
    const y = (bounds[0][1] + bounds[1][1]) / 2;
    
    const scale = 0.9 / Math.max(dx / width, dy / height);
    const translate = [width / 2 - scale * x, height / 2 - scale * y];
    
    // Update projection with calculated values
    projection
      .scale(scale)
      .translate(translate);
    
    // Recalculate path generator with updated projection
    const updatedPathGenerator = d3.geoPath().projection(projection);
    
    return {
      projection,
      pathGenerator: updatedPathGenerator,
      bounds,
    };
  }, [geoData, width, height, padding]);
};

export default useMapProjection;
