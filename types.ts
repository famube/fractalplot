export interface LSystemRule {
  id: string;
  predecessor: string;
  successor: string;
  probability?: number; // For future stochastic implementation
}

export interface LSystemConfig {
  name: string;
  axiom: string;
  rules: LSystemRule[];
  angle: number;
  iterations: number;
  initialLength: number;
  lengthReduction: number; // Factor to reduce length per iteration (0-1) is rarely used in standard L-systems but useful for visuals
  startAngle: number;
  randomness: number; // 0 to 1, affects angle jitter
  lineColor: string;
  backgroundColor: string;
  lineWidth: number;
}

export interface DrawStats {
  generationTime: number;
  renderTime: number;
  segmentCount: number;
}
