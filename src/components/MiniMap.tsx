import { motion } from "framer-motion";
import { ZoomIn, ZoomOut, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import courseStarsData from "@/data/courseStars.json";
import { IslandData } from "@/types/islands";

interface MiniMapProps {
  islands: IslandData[];
  zoomLevel: number;
  onNavigate: (x: number, y: number) => void;
  onZoomChange: (zoom: number) => void;
  hoveredStarId?: string | null;
}

/**
 * Mini-map navigation component showing overview of ocean world
 * Features:
 * - Visual representation of all islands and stars
 * - Click to navigate to specific areas
 * - Zoom controls
 * - Collapsible for minimal interference
 */
export const MiniMap = ({ islands, zoomLevel, onNavigate, onZoomChange, hoveredStarId }: MiniMapProps) => {
  const stars = courseStarsData;

  const handleZoomIn = () => {
    onZoomChange(Math.min(2, zoomLevel + 0.2));
  };

  const handleZoomOut = () => {
    onZoomChange(Math.max(0.5, zoomLevel - 0.2));
  };

  const handleNavigate = (left: string, bottom: string) => {
    // Convert CSS percentages to pixel coordinates
    const xPct = parseFloat(left);
    const yPct = 100 - parseFloat(bottom); // Invert because bottom is measured from bottom
    const x = (xPct / 100) * window.innerWidth;
    const y = (yPct / 100) * window.innerHeight;
    onNavigate(x, y);
  };

  const handleStarNavigate = (xPct: number, yPct: number) => {
    const x = (xPct / 100) * window.innerWidth;
    const y = (yPct / 100) * window.innerHeight;
    onNavigate(x, y);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-2"
    >
      {/* Zoom controls */}
      <div className="flex flex-col gap-1 bg-background/80 backdrop-blur-md border border-primary/20 rounded-lg p-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={handleZoomIn}
          className="h-8 w-8 hover:bg-primary/10"
          aria-label="Zoom in"
        >
          <ZoomIn className="h-4 w-4" />
        </Button>
        <div className="text-xs text-center text-muted-foreground font-mono">
          {Math.round(zoomLevel * 100)}%
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleZoomOut}
          className="h-8 w-8 hover:bg-primary/10"
          aria-label="Zoom out"
        >
          <ZoomOut className="h-4 w-4" />
        </Button>
      </div>

      {/* Mini-map */}
      <div 
        className="bg-background/80 backdrop-blur-md border border-primary/20 rounded-lg p-3 w-48 h-32 relative overflow-hidden"
        aria-label="Navigation mini-map"
      >
        {/* Mini-map header */}
        <div className="flex items-center gap-2 mb-2">
          <Compass className="h-4 w-4 text-primary" />
          <span className="text-xs font-semibold text-foreground">Ocean Map</span>
        </div>

        {/* Mini-map canvas */}
        <div className="relative w-full h-full bg-gradient-to-b from-primary/5 to-accent/5 rounded border border-border/30">
          {/* Islands */}
          {islands.map((island) => (
            <button
              key={island.id}
              onClick={() => handleNavigate(island.left, island.bottom)}
              className="absolute w-2 h-2 rounded-full bg-accent/60 hover:bg-accent hover:scale-150 transition-all cursor-pointer border border-accent-foreground/20"
              style={{
                left: island.left,
                bottom: island.bottom,
                transform: "translate(-50%, 50%)",
              }}
              title={island.label}
              aria-label={`Navigate to ${island.label}`}
            />
          ))}

          {/* Stars */}
          {stars.map((star) => {
            const isHovered = hoveredStarId === star.courseId;
            return (
              <button
                key={star.id}
                onClick={() => handleStarNavigate(star.xPct, star.yPct)}
                className={`absolute w-1 h-1 rounded-full transition-all duration-300 cursor-pointer
                  ${isHovered 
                    ? 'bg-primary scale-[2.5] shadow-lg shadow-primary/60 ring-2 ring-primary/40 ring-offset-1 ring-offset-background/20' 
                    : 'bg-primary/60 hover:bg-primary hover:scale-150 hover:shadow-md hover:shadow-primary/40'
                  }`}
                style={{
                  left: `${star.xPct}%`,
                  top: `${star.yPct}%`,
                  transform: "translate(-50%, -50%)",
                }}
                title={star.shortName}
                aria-label={`Navigate to ${star.shortName} course`}
              />
            );
          })}

          {/* Current view indicator */}
          <div 
            className="absolute border-2 border-primary/50 rounded pointer-events-none"
            style={{
              width: `${100 / zoomLevel}%`,
              height: `${100 / zoomLevel}%`,
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
            }}
          />
        </div>
      </div>
    </motion.div>
  );
};
