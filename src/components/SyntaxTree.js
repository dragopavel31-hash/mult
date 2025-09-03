import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import styles from './SyntaxTree.module.css';

const SyntaxTree = ({ data }) => {
  const svgRef = useRef();

  useEffect(() => {
    if (!data || !data.name) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous tree

    const width = 800;
    const height = 400;
    const margin = { top: 20, right: 90, bottom: 30, left: 90 };

    svg.attr("width", width).attr("height", height);

    const g = svg.append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Create tree layout
    const tree = d3.tree()
      .size([height - margin.top - margin.bottom, width - margin.left - margin.right]);

    // Convert data to hierarchy
    const root = d3.hierarchy(data);
    tree(root);

    // Add links
    g.selectAll(".link")
      .data(root.links())
      .enter().append("path")
      .attr("class", "link")
      .attr("d", d3.linkHorizontal()
        .x(d => d.y)
        .y(d => d.x))
      .style("fill", "none")
      .style("stroke", "#555")
      .style("stroke-width", "2px");

    // Add nodes
    const node = g.selectAll(".node")
      .data(root.descendants())
      .enter().append("g")
      .attr("class", "node")
      .attr("transform", d => `translate(${d.y},${d.x})`);

    // Add circles for nodes
    node.append("circle")
      .attr("r", 8)
      .style("fill", d => {
        switch(d.data.type) {
          case 'sentence': return '#ff6b6b';
          case 'noun_phrase': return '#4ecdc4';
          case 'verb_phrase': return '#45b7d1';
          case 'noun': return '#96ceb4';
          case 'verb': return '#ffeaa7';
          case 'adjective': return '#dda0dd';
          case 'adverb': return '#98d8c8';
          default: return '#f7f1e3';
        }
      })
      .style("stroke", "#333")
      .style("stroke-width", "2px");

    // Add labels
    node.append("text")
      .attr("dy", ".35em")
      .attr("x", d => d.children ? -13 : 13)
      .style("text-anchor", d => d.children ? "end" : "start")
      .style("font-size", "12px")
      .style("font-family", "Arial, sans-serif")
      .text(d => d.data.name);

    // Add POS tags as smaller text
    node.append("text")
      .attr("dy", "1.5em")
      .attr("x", d => d.children ? -13 : 13)
      .style("text-anchor", d => d.children ? "end" : "start")
      .style("font-size", "10px")
      .style("font-family", "Arial, sans-serif")
      .style("fill", "#666")
      .text(d => d.data.pos || "");

  }, [data]);

  return (
    <div className={styles.syntaxTree}>
      <h3>Syntax Tree</h3>
      <svg ref={svgRef} className={styles.treeSvg}></svg>
    </div>
  );
};

export default SyntaxTree;
