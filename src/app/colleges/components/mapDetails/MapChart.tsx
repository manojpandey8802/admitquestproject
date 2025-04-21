'use client';
import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import styles from './MapChart.module.scss';
import { IndiaMapProps, GeoFeature } from '@/app/colleges/colleges';

const MapChart = ({ selectedStates, onStateClick, stateData, isAddingState = false }: IndiaMapProps) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const geoDataRef = useRef<{ features: GeoFeature[] } | null>(null);
  const [geoDataLoaded, setGeoDataLoaded] = useState(false);
  
  // Load GeoJSON data only once when component mounts
  useEffect(() => {
    if (geoDataRef.current) return;
    
    d3.json('/india-states.json').then((data: unknown) => {
      geoDataRef.current = data as { features: GeoFeature[] };
      setGeoDataLoaded(true);
    });
  }, []);
  
  // Render map whenever dependencies change, but only after GeoJSON is loaded
  useEffect(() => {
    if (!svgRef.current || !geoDataRef.current || !geoDataLoaded) return;

    const svg = d3.select(svgRef.current);
    // Clear existing content
    svg.selectAll('*').remove();
    
    // Add a container group for transformations
    const container = svg.append('g');

    // Set up projection
    const projection = d3.geoMercator()
      .center([78.9629, 22.5937])
      .scale(1000)
      .translate([400, 300]);

    const path = d3.geoPath().projection(projection);

    // Add zoom behavior
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 10])
      .on('zoom', (event) => {
        container.attr('transform', event.transform.toString());
      });

    svg.call(zoom);

    // Use the cached GeoJSON data
    const geoData = geoDataRef.current;
    
    // Create state groups that will contain both path and text
    const stateGroups = container.selectAll('g')
      .data(geoData.features)
      .join('g');

    // Draw the paths within each group
    stateGroups.append('path')
      .attr('d', (d: GeoFeature) => {
        return (path as unknown as (d: GeoFeature) => string)(d);
      })
      .attr('class', (d: GeoFeature) => 
        `${styles.mapPath} ${selectedStates.some(state => state.state_name === d.properties.name) ? styles.selectedPat : ''}`
      )
      .attr('fill', (d: GeoFeature) => {
        if (isAddingState && selectedStates.some(state => state.state_name === d.properties.name)) {
          return 'rgba(251, 40, 61, 0.50)';
        }
        return selectedStates.some(state => state.state_name === d.properties.name) ? 'rgba(47, 47, 47, 0.90)' : 'rgba(47, 47, 47, 0.30)';
      })
      .attr('stroke', '#fff')
      .attr('stroke-width', 1)
      .on('click', (event: MouseEvent, d: GeoFeature) => {
        onStateClick(d.properties.name);
      });
      
    if(!isAddingState){
    stateGroups.filter((d: GeoFeature) => {
      const stateInfo = stateData.find(s => s.state_name === d.properties.name);
      return Boolean(stateInfo && stateInfo.institute_count > 0);
    })
    .append('foreignObject')
      .attr('x', (d: GeoFeature) => {
        return ((path.centroid as unknown as (d: GeoFeature) => [number, number])(d))[0] - 10;
      })
      .attr('y', (d: GeoFeature) => {
        return ((path.centroid as unknown as (d: GeoFeature) => [number, number])(d))[1] - 10;
      })
      .attr('width', 20)
      .attr('height', 20)
      .style('pointer-events', 'all')
      .on('click', (event: MouseEvent, d: GeoFeature) => {
        event.stopPropagation();
        onStateClick(d.properties.name);
      })
      .append('xhtml:div')
      .attr('class', styles.stateCount)
      .style('text-align', 'center')
      .style('cursor', 'pointer')
      .html((d: GeoFeature) => {
        const stateInfo = stateData.find(s => s.state_name === d.properties.name);
        return `<span>${stateInfo?.institute_count}</span>`;
      });
    }

    // Handle zoom behavior for selected states
    if (selectedStates.length > 0 && !isAddingState) {
      const selectedFeatures = geoData.features.filter(
        (d: GeoFeature) => selectedStates.some(state => state.state_name === d.properties.name)
      );

      if (selectedFeatures.length > 0) {
        // Calculate bounds of all selected states
        const bounds = selectedFeatures.reduce((acc, feature) => {
          const featureBounds = (path.bounds as unknown as (d: GeoFeature) => [[number, number], [number, number]])(feature);
          return [
            [Math.min(acc[0][0], featureBounds[0][0]), Math.min(acc[0][1], featureBounds[0][1])],
            [Math.max(acc[1][0], featureBounds[1][0]), Math.max(acc[1][1], featureBounds[1][1])]
          ];
        }, [[Infinity, Infinity], [-Infinity, -Infinity]]);

        const [[x0, y0], [x1, y1]] = bounds;
        const centerX = (x0 + x1) / 2;
        const centerY = (y0 + y1) / 2;
        const dx = x1 - x0;
        const dy = y1 - y0;
        const scale = Math.min(9, 0.9 / Math.max(dx / 300, dy / 600));
        const translate = [
          500 - (centerX * scale),
          300 - (centerY * scale)
        ];

        svg.transition()
          .duration(750)
          .call(
            zoom.transform,
            d3.zoomIdentity.translate(translate[0], translate[1]).scale(scale)
          );
      }
    } else {
      // Reset to default view with transition
      svg.transition()
        .duration(750)
        .call(zoom.transform, d3.zoomIdentity);
    }

    return () => {
      svg.selectAll('*').remove();
    };
  }, [selectedStates, stateData, onStateClick, isAddingState, geoDataLoaded]);

  return (
    <svg 
      ref={svgRef} 
      viewBox="200 0 550 600" 
      preserveAspectRatio="xMidYMid meet"
      className={styles.mapSvg} 
    />
  );
};

export default MapChart;