import { LSystemConfig } from './types';

const createId = () => Math.random().toString(36).substr(2, 9);

export const PRESETS: LSystemConfig[] = [
  {
    name: "Árvore Irregular",
    axiom: "B",
    rules: [
      { id: createId(), predecessor: "A", successor: "AA" },
      { id: createId(), predecessor: "B", successor: "A[[-B]+B-B]" }
    ],
    angle: 30,
    iterations: 8,
    initialLength: 5,
    lengthReduction: 1,
    startAngle: -90,
    randomness: 0,
    lineColor: "#08ff09", 
    backgroundColor: "#0f172a",
    lineWidth: 1
  },
  {
    name: "Pinheiro",
    axiom: "A",
    rules: [
      { id: createId(), predecessor: "A", successor: "F[+B][++B][-B][--B]FA" },
      { id: createId(), predecessor: "B", successor: "F[+F][-F]" },
      { id: createId(), predecessor: "F", successor: "B" }
    ],
    angle: 20,
    iterations: 12,
    initialLength: 5,
    lengthReduction: 1,
    startAngle: -90,
    randomness: 0,
    lineColor: "#4ade80",
    backgroundColor: "#0f172a",
    lineWidth: 1
  },
  {
    name: "Árvore Regular",
    axiom: "0",
    rules: [
      { id: createId(), predecessor: "1", successor: "11" },
      { id: createId(), predecessor: "0", successor: "1[-0]+0" }
    ],
    angle: 45,
    iterations: 7,
    initialLength: 10,
    lengthReduction: 1,
    startAngle: -90,
    randomness: 0,
    lineColor: "#10b981",
    backgroundColor: "#0f172a",
    lineWidth: 1
  },
  {
    name: "Dragão de Heighway",
    axiom: "FX",
    rules: [
      { id: createId(), predecessor: "X", successor: "X+YF+" },
      { id: createId(), predecessor: "Y", successor: "-FX-Y" }
    ],
    angle: 90,
    iterations: 10,
    initialLength: 5,
    lengthReduction: 1,
    startAngle: 0,
    randomness: 0,
    lineColor: "#f43f5e",
    backgroundColor: "#0f172a",
    lineWidth: 1.5
  },
  {
    name: "Floco de Neve de Koch",
    axiom: "F++F++F",
    rules: [
      { id: createId(), predecessor: "F", successor: "F-F++F-F" }
    ],
    angle: 60,
    iterations: 4,
    initialLength: 5,
    lengthReduction: 1,
    startAngle: 0,
    randomness: 0,
    lineColor: "#3b82f6",
    backgroundColor: "#0f172a",
    lineWidth: 1
  },
  {
    name: "Planta Barnsley (Simulada)",
    axiom: "X",
    rules: [
      { id: createId(), predecessor: "X", successor: "F+[[X]-X]-F[-FX]+X" },
      { id: createId(), predecessor: "F", successor: "FF" }
    ],
    angle: 25,
    iterations: 5,
    initialLength: 5,
    lengthReduction: 1,
    startAngle: -90,
    randomness: 0.1, // A little jitter looks nice here
    lineColor: "#84cc16",
    backgroundColor: "#0f172a",
    lineWidth: 1
  },
  {
    name: "Triângulo de Sierpinski",
    axiom: "F-G-G",
    rules: [
      { id: createId(), predecessor: "F", successor: "F-G+F+G-F" },
      { id: createId(), predecessor: "G", successor: "GG" }
    ],
    angle: 120,
    iterations: 5,
    initialLength: 10,
    lengthReduction: 1,
    startAngle: 0,
    randomness: 0,
    lineColor: "#d946ef",
    backgroundColor: "#0f172a",
    lineWidth: 1
  },
  {
    name: "Gosper Curve",
    axiom: "A",
    rules: [
      { id: createId(), predecessor: "A", successor: "A-B--B+A++AA+B-" },
      { id: createId(), predecessor: "B", successor: "+A-BB--B-A++A+B" }
    ],
    angle: 60,
    iterations: 4,
    initialLength: 5,
    lengthReduction: 1,
    startAngle: 0,
    randomness: 0,
    lineColor: "#eab308",
    backgroundColor: "#0f172a",
    lineWidth: 1
  }
];