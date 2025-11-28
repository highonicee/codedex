// Island data structure for Codédex ocean world
// Easy to customize: add new islands, change positions, colors, or content

export interface IslandData {
  id: string;
  label: string;
  emoji: string;
  icon?: string; // Optional: for custom SVG icons
  left: string; // CSS positioning (e.g., "10%", "50px")
  bottom: string; // CSS positioning
  width: string; // Island size
  height: string; // Island size
  colorFrom: string; // Gradient start (Tailwind color)
  colorTo: string; // Gradient end
  description: string;
  route: string; // Navigation target
  animationDelay?: number; // Stagger float animations (seconds)
  depth: number; // Depth position (1-5, 1=closest, 5=farthest)
}

export const ISLANDS: IslandData[] = [
  {
    id: "syntax-shore",
    label: "Syntax Shore",
    emoji: "🏖️",
    left: "10%",
    bottom: "38%",
    width: "180px",
    height: "130px",
    colorFrom: "from-island-blue",
    colorTo: "to-island-green",
    description: "Master the fundamentals of HTML, CSS, and basic programming syntax. Your coding journey starts here on the sandy shores of web development.",
    route: "/learn/syntax",
    animationDelay: 0,
    depth: 2,
  },
  {
    id: "framework-forest",
    label: "Framework Forest",
    emoji: "🌲",
    left: "25%",
    bottom: "45%",
    width: "200px",
    height: "150px",
    colorFrom: "from-island-green",
    colorTo: "to-island-blue",
    description: "Explore the vast ecosystem of modern frameworks like React, Vue, and Angular. Navigate through the dense forest of tools and libraries.",
    route: "/learn/frameworks",
    animationDelay: 0.5,
    depth: 1,
  },
  {
    id: "algorithm-apex",
    label: "Algorithm Apex",
    emoji: "⛰️",
    left: "47%",
    bottom: "42%",
    width: "240px",
    height: "180px",
    colorFrom: "from-island-purple",
    colorTo: "to-island-pink",
    description: "Scale the heights of data structures and algorithms. Conquer coding challenges and reach the peak of computational thinking.",
    route: "/learn/algorithms",
    animationDelay: 1,
    depth: 1,
  },
  {
    id: "ai-archipelago",
    label: "AI Archipelago",
    emoji: "🤖",
    left: "70%",
    bottom: "40%",
    width: "190px",
    height: "140px",
    colorFrom: "from-island-orange",
    colorTo: "to-island-pink",
    description: "Dive into machine learning, neural networks, and artificial intelligence. Explore the scattered islands of ML models and AI tools.",
    route: "/learn/ai",
    animationDelay: 1.5,
    depth: 2,
  },
  {
    id: "community-cove",
    label: "Community Cove",
    emoji: "🏝️",
    left: "85%",
    bottom: "48%",
    width: "160px",
    height: "120px",
    colorFrom: "from-island-pink",
    colorTo: "to-island-purple",
    description: "Connect with fellow learners, share projects, and grow together. Find mentorship and collaboration in this welcoming harbor.",
    route: "/community",
    animationDelay: 2,
    depth: 3,
  },
];
