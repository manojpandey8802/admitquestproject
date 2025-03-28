'use client';
import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import styles from './MapChart.module.scss';

interface IndiaMapProps {
  selectedState: string;
  onStateClick: (state: string) => void; // Callback for state click
}

const MapChart = ({ selectedState, onStateClick }: IndiaMapProps) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);

    // Set up projection with dynamic scaling
    const projection = d3.geoMercator()
      .center([78.9629, 24.5937]) // Coordinates for India
      .scale(1000)
      .translate([400, 300]);

    const path = d3.geoPath().projection(projection);

    // Load India GeoJSON data
    d3.json('/india-states.json').then((data: any) => {
      svg.selectAll('path')
        .data(data.features)
        .join('path')
        .attr('d', path as any) // Type assertion to fix the TypeScript error
        .attr('class', (d: any) => 
          `${styles.mapPath} ${d.properties.name === selectedState ? styles.selectedPath : ''}`
        )
        .attr('fill', (d: any) => 
          d.properties.name === selectedState ? 'rgba(47, 47, 47, 0.90);' : 'rgba(47, 47, 47, 0.30);'
        )
        .attr('stroke', '#fff')
        .attr('stroke-width', 1)
        .on('click', (event: any, d: any) => {
          onStateClick(d.properties.name); // Notify parent about the clicked state
        });

      // Zoom to selected state
      if (selectedState) {
        const selected = data.features.find(
          (d: any) => d.properties.name === selectedState
        );
        if (selected) {
          const bounds = path.bounds(selected);
          const dx = bounds[1][0] - bounds[0][0];
          const dy = bounds[1][1] - bounds[0][1];
          const x = (bounds[0][0] + bounds[1][0]) / 2;
          const y = (bounds[0][1] + bounds[1][1]) / 2;
          const scale = 0.9 / Math.max(dx / 100, dy / 100);
          const translate = [400 - scale * x, 300 - scale * y];

          svg.transition()
            .duration(750)
            .attr('transform', `translate(${translate}) scale(${scale})`);
        }
      } else {
        // Reset zoom
        svg.transition()
          .duration(750)
          .attr('transform', '');
      }
    });
  }, [selectedState]);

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