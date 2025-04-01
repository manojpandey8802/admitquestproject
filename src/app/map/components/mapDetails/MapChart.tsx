'use client';
import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import styles from './MapChart.module.scss';

interface IndiaMapProps {
  selectedState: string;
  onStateClick: (state: string) => void;
  stateData: Array<{
    state_name: string;
    institute_count: number;
  }>;
}

const MapChart = ({ selectedState, onStateClick, stateData }: IndiaMapProps) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    // Clear existing content
    svg.selectAll('*').remove();
    
    // Add a container group for transformations
    const container = svg.append('g');

    // Set up projection
    const projection = d3.geoMercator()
      .center([78.9629, 22.5937]) // Adjusted center point
      .scale(1000) // Increased base scale
      .translate([400, 300]);

    const path = d3.geoPath().projection(projection);

    // Load India GeoJSON data
    d3.json('/india-states.json').then((data: any) => {
      // Create state groups that will contain both path and text
      const stateGroups = container.selectAll('g')
        .data(data.features)
        .join('g');

      // Draw the paths within each group
      stateGroups.append('path')
        .attr('d', path as any)
        .attr('class', (d: any) => 
          `${styles.mapPath} ${d.properties.name === selectedState ? styles.selectedPath : ''}`
        )
        .attr('fill', (d: any) => 
          d.properties.name === selectedState ? 'rgba(47, 47, 47, 0.90);' : 'rgba(47, 47, 47, 0.30);'
        )
        .attr('stroke', '#fff')
        .attr('stroke-width', 1)
        .on('click', (event: any, d: any) => {
          onStateClick(d.properties.name);
        });
        
      stateGroups.append('foreignObject')
        .attr('x', (d: any) => path.centroid(d)[0] - 10) // adjust x position
        .attr('y', (d: any) => path.centroid(d)[1] - 10) // adjust y position
        .attr('width', 20)  // set width for the container
        .attr('height', 20) // set height for the container
        .append('xhtml:div')
        .attr('class', styles.stateCount)
        .style('text-align', 'center')
        .html((d: any) => {
          const stateInfo = stateData.find(s => s.state_name === d.properties.name);
          return `<span>${stateInfo ? stateInfo.institute_count : '0'}</span>`;
        });

      // Handle zoom behavior for selected state
      if (selectedState) {
        const selected = data.features.find(
          (d: any) => d.properties.name === selectedState
        );

        if (selected) {
          // Calculate bounds of the selected state
          const bounds = path.bounds(selected);
          const [[x0, y0], [x1, y1]] = bounds;
          
          // Calculate the center point of the selected state
          const centerX = (x0 + x1) / 2;
          const centerY = (y0 + y1) / 2;
          
          // Calculate the scale factor
          const dx = x1 - x0;
          const dy = y1 - y0;
          const scale = Math.min(9, 0.9 / Math.max(dx / 300, dy / 600));
          
          // Calculate the translation to center the state
          const translate = [
            300 - (centerX * scale),
            200 - (centerY * scale)
          ];

          // Apply the transformation with transition
          container.transition()
            .duration(750)
            .attr('transform', `translate(${translate}) scale(${scale})`);
        }
      } else {
        // Reset to default view with transition
        container.transition()
          .duration(750)
          .attr('transform', 'translate(0,0) scale(1)');
      }
    });

    return () => {
      svg.selectAll('*').remove();
    };
  }, [selectedState, stateData]);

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