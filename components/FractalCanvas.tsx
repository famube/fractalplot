import React, { useRef, useEffect, useState } from 'react';
import { LSystemConfig, DrawStats } from '../types';
import { generateLSystemString, calculateBounds } from '../services/lSystem';

interface FractalCanvasProps {
  config: LSystemConfig;
  onStatsUpdate: (stats: DrawStats) => void;
}

const FractalCanvas: React.FC<FractalCanvasProps> = ({ config, onStatsUpdate }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    // Handle Resize
    const resizeObserver = new ResizeObserver(() => {
        const { width, height } = container.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        draw();
    });
    resizeObserver.observe(container);

    const draw = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const startTime = performance.now();

      // 1. Generate the string
      const instructionString = generateLSystemString(config.axiom, config.rules, config.iterations);
      const genTime = performance.now();

      // 2. Setup Canvas
      const width = canvas.width;
      const height = canvas.height;
      ctx.fillStyle = config.backgroundColor;
      ctx.fillRect(0, 0, width, height);

      // 3. Calculate Bounds (Dry Run) to Auto-Fit
      const bounds = calculateBounds(
        instructionString, 
        config.angle, 
        config.startAngle, 
        config.initialLength,
        config.randomness
      );
      
      const fractalWidth = bounds.maxX - bounds.minX;
      const fractalHeight = bounds.maxY - bounds.minY;
      
      // Determine Scale to fit
      const padding = 40 * window.devicePixelRatio;
      const scaleX = (width - padding * 2) / (fractalWidth || 1);
      const scaleY = (height - padding * 2) / (fractalHeight || 1);
      const scale = Math.min(scaleX, scaleY);

      // Center offset
      const centerX = width / 2;
      const centerY = height / 2;
      
      // The center of the fractal in its own coord system
      const fractalCenterX = bounds.minX + fractalWidth / 2;
      const fractalCenterY = bounds.minY + fractalHeight / 2;

      // 4. Actual Draw
      ctx.beginPath();
      ctx.strokeStyle = config.lineColor;
      ctx.lineWidth = config.lineWidth * window.devicePixelRatio;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      let x = centerX - (fractalCenterX * scale);
      let y = centerY - (fractalCenterY * scale);
      let angle = (config.startAngle * Math.PI) / 180;
      const radStep = (config.angle * Math.PI) / 180;
      const stepLen = config.initialLength * scale;
      
      // Draw Loop
      const stack: { x: number; y: number; angle: number }[] = [];
      let segments = 0;
      
      // Move to start without drawing a line from 0,0
      ctx.moveTo(x, y);

      for (let i = 0; i < instructionString.length; i++) {
        const char = instructionString[i];
        switch (char) {
          case 'F':
          case 'G':
          case '0':
          case '1':
          case 'A': // Support for Gosper Curve
          case 'B': // Support for Gosper Curve
            // Calculate new position
            const nx = x + Math.cos(angle) * stepLen;
            const ny = y + Math.sin(angle) * stepLen;
            ctx.lineTo(nx, ny);
            x = nx;
            y = ny;
            segments++;
            break;
          case 'f': // Move without drawing
            x += Math.cos(angle) * stepLen;
            y += Math.sin(angle) * stepLen;
            ctx.moveTo(x, y);
            break;
          case '+':
            angle += radStep;
            if (config.randomness > 0) angle += (Math.random() - 0.5) * config.randomness;
            break;
          case '-':
            angle -= radStep;
            if (config.randomness > 0) angle += (Math.random() - 0.5) * config.randomness;
            break;
          case '[':
            stack.push({ x, y, angle });
            break;
          case ']':
            if (stack.length > 0) {
              const state = stack.pop()!;
              x = state.x;
              y = state.y;
              angle = state.angle;
              ctx.moveTo(x, y);
            }
            break;
        }
      }
      
      ctx.stroke();
      
      const endTime = performance.now();
      onStatsUpdate({
        generationTime: genTime - startTime,
        renderTime: endTime - startTime,
        segmentCount: segments
      });
    };

    // Debounce draw call for smoother resizing/input
    const timeoutId = setTimeout(draw, 50);

    return () => {
      clearTimeout(timeoutId);
      resizeObserver.disconnect();
    };
  }, [config]);

  return (
    <div ref={containerRef} className="flex-1 w-full h-full relative overflow-hidden bg-black/20">
      <canvas ref={canvasRef} className="block w-full h-full touch-none" />
      
      {/* Overlay controls for zoom could go here, but auto-fit handles most cases */}
    </div>
  );
};

export default FractalCanvas;