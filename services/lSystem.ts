import { LSystemConfig, LSystemRule } from '../types';

/**
 * Generates the full string based on axiom, rules and iterations.
 */
export const generateLSystemString = (
  axiom: string,
  rules: LSystemRule[],
  iterations: number
): string => {
  let currentString = axiom;

  // Create a quick lookup map
  const ruleMap = new Map<string, string>();
  rules.forEach(r => {
    if (r.predecessor) {
      ruleMap.set(r.predecessor, r.successor);
    }
  });

  for (let i = 0; i < iterations; i++) {
    let nextString = "";
    // Optimization: If string gets too massive, we might want to chunk it or use a worker,
    // but for this scope, a simple loop is fine up to ~1-2M chars.
    for (const char of currentString) {
      const replacement = ruleMap.get(char);
      nextString += replacement !== undefined ? replacement : char;
    }
    currentString = nextString;
    
    // Safety break for browsers
    if (currentString.length > 2000000) {
      console.warn("Max string length reached, stopping iterations early.");
      break;
    }
  }

  return currentString;
};

interface Bounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

/**
 * Calculates the bounding box of the fractal without drawing it (Dry Run).
 * This is essential for auto-centering.
 */
export const calculateBounds = (
  instructions: string,
  angleDeg: number,
  startAngleDeg: number,
  stepLength: number,
  randomness: number
): Bounds => {
  let x = 0;
  let y = 0;
  let angle = (startAngleDeg * Math.PI) / 180;
  const radStep = (angleDeg * Math.PI) / 180;
  
  let minX = 0, maxX = 0, minY = 0, maxY = 0;
  
  const stack: { x: number; y: number; angle: number }[] = [];

  // Seeded random function for consistent "randomness" per render if needed,
  // but for bounds calculation, strict randomness might mismatch the draw. 
  // We will assume bounds are approximate if randomness is > 0.
  
  for (let i = 0; i < instructions.length; i++) {
    const char = instructions[i];

    switch (char) {
      case 'F':
      case 'G': // Common symbols for "Move Forward"
      case '0':
      case '1':
      case 'A': // Support for Gosper Curve
      case 'B': // Support for Gosper Curve
        x += Math.cos(angle) * stepLength;
        y += Math.sin(angle) * stepLength;
        
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        break;
      case '+':
        angle += radStep;
        if (randomness > 0) angle += (Math.random() - 0.5) * randomness;
        break;
      case '-':
        angle -= radStep;
        if (randomness > 0) angle += (Math.random() - 0.5) * randomness;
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
        }
        break;
      // Other symbols usually ignored for drawing
    }
  }

  return { minX, maxX, minY, maxY };
};