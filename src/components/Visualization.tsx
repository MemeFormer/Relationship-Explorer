import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';
import { GraphData, Node, Link, Category, NodeType, RelationshipType, FilterState } from '../types';
import { getCategoryColor, getRelationshipColor } from '../utils/colorUtils';

interface VisualizationProps {
  data: GraphData;
  filters: FilterState;
  searchTerm: string;
  selectedNode: Node | null;
  onNodeSelect: (node: Node | null) => void;
}

const Visualization: React.FC<VisualizationProps> = ({
  data,
  filters,
  searchTerm,
  selectedNode,
  onNodeSelect,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const [filteredData, setFilteredData] = useState<GraphData>({ nodes: [], links: [] });

  // Filter data based on filters and search term
  useEffect(() => {
    // Filter nodes based on category and search term
    const filteredNodes = data.nodes.filter(node => {
      const matchesCategory = filters.categories[node.category];
      const matchesType = filters.nodeTypes[node.type];
      const matchesSearch = searchTerm === '' || 
        node.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (node.description && node.description.toLowerCase().includes(searchTerm.toLowerCase()));
      
      return matchesCategory && matchesType && matchesSearch;
    });

    // Get IDs of filtered nodes
    const filteredNodeIds = new Set(filteredNodes.map(node => node.id));

    // Filter links based on relationship type and if both source and target nodes are visible
    const filteredLinks = data.links.filter(link => {
      const matchesType = filters.relationshipTypes[link.type];
      const hasSourceAndTarget = filteredNodeIds.has(link.source) && filteredNodeIds.has(link.target);
      
      return matchesType && hasSourceAndTarget;
    });

    setFilteredData({ nodes: filteredNodes, links: filteredLinks });
  }, [data, filters, searchTerm]);

  // Update dimensions on window resize
  useEffect(() => {
    const updateDimensions = () => {
      if (svgRef.current && svgRef.current.parentElement) {
        const { width, height } = svgRef.current.parentElement.getBoundingClientRect();
        setDimensions({ width, height });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Helper function to check if a value is valid (not NaN, not undefined, not null)
  const isValidNumber = (value: any): boolean => {
    return value !== undefined && value !== null && !isNaN(value);
  };

  // Render the graph using D3
  useEffect(() => {
    if (!svgRef.current || filteredData.nodes.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = dimensions.width;
    const height = dimensions.height;

    // Create a force simulation
    const simulation = d3.forceSimulation(filteredData.nodes as d3.SimulationNodeDatum[])
      .force('link', d3.forceLink(filteredData.links)
        .id((d: any) => d.id)
        .distance(100))
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(40));

    // Create a container for the graph
    const g = svg.append('g');

    // Create links
    const link = g.append('g')
      .attr('class', 'links')
      .selectAll('line')
      .data(filteredData.links)
      .enter()
      .append('line')
      .attr('stroke', (d: Link) => getRelationshipColor(d.type))
      .attr('stroke-width', 2)
      .attr('opacity', 0.6);

    // Create nodes
    const node = g.append('g')
      .attr('class', 'nodes')
      .selectAll('g')
      .data(filteredData.nodes)
      .enter()
      .append('g')
      .call(d3.drag<SVGGElement, Node>()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended));

    // Add circles for nodes
    node.append('circle')
      .attr('r', 20)
      .attr('fill', (d: Node) => getCategoryColor(d.category))
      .attr('stroke', '#fff')
      .attr('stroke-width', 2)
      .attr('cursor', 'pointer')
      .on('click', (event: MouseEvent, d: Node) => {
        event.stopPropagation();
        onNodeSelect(d);
      });

    // Add labels to nodes
    node.append('text')
      .text((d: Node) => d.name)
      .attr('x', 0)
      .attr('y', 30)
      .attr('text-anchor', 'middle')
      .attr('fill', '#333')
      .attr('font-size', '10px')
      .attr('pointer-events', 'none');

    // Highlight the selected node if any
    if (selectedNode) {
      node.filter((d: Node) => d.id === selectedNode.id)
        .select('circle')
        .attr('stroke', '#000')
        .attr('stroke-width', 3);
    }

    // Update positions on simulation tick
    simulation.on('tick', () => {
      link
        .attr('x1', (d: any) => isValidNumber(d.source.x) ? d.source.x : width / 2)
        .attr('y1', (d: any) => isValidNumber(d.source.y) ? d.source.y : height / 2)
        .attr('x2', (d: any) => isValidNumber(d.target.x) ? d.target.x : width / 2)
        .attr('y2', (d: any) => isValidNumber(d.target.y) ? d.target.y : height / 2);

      node
        .attr('transform', (d: any) => {
          const x = isValidNumber(d.x) ? d.x : width / 2;
          const y = isValidNumber(d.y) ? d.y : height / 2;
          return `translate(${x},${y})`;
        });
    });

    // Drag functions
    function dragstarted(event: d3.D3DragEvent<SVGGElement, Node, any>, d: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = isValidNumber(d.x) ? d.x : width / 2;
      d.fy = isValidNumber(d.y) ? d.y : height / 2;
    }

    function dragged(event: d3.D3DragEvent<SVGGElement, Node, any>, d: any) {
      if (isValidNumber(event.x) && isValidNumber(event.y)) {
        d.fx = event.x;
        d.fy = event.y;
      }
    }

    function dragended(event: d3.D3DragEvent<SVGGElement, Node, any>, d: any) {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }

    // Clear selection when clicking on the background
    svg.on('click', () => {
      onNodeSelect(null);
    });

    return () => {
      simulation.stop();
    };
  }, [filteredData, dimensions, selectedNode, onNodeSelect]);

  return (
    <div className="w-full h-full">
      <TransformWrapper
        initialScale={1}
        minScale={0.1}
        maxScale={8}
        wheel={{ step: 0.1 }}
      >
        <TransformComponent wrapperClass="w-full h-full">
          <svg
            ref={svgRef}
            width={dimensions.width}
            height={dimensions.height}
            className="bg-gray-50"
          />
        </TransformComponent>
      </TransformWrapper>
    </div>
  );
};

export default Visualization;