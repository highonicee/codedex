import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CoursePopover } from "./CoursePopover";
import courseStarsData from "@/data/courseStars.json";

interface StarData {
  id: string;
  courseId: string;
  title: string;
  shortName: string;
  description: string;
  icon: string;
  url: string;
  level: string;
  xPct: number;
  yPct: number;
  size: "small" | "medium" | "large";
  brightness: number;
  related?: string[];
}

interface StarsLayerProps {
  reduceMotion?: boolean;
  onStartLearning?: (courseId: string, url: string) => void;
  onStarClick?: (courseId: string) => void;
  onStarHover?: (courseId: string | null) => void;
}

/**
 * Interactive starfield layer overlaying the ocean scene
 */
export const StarsLayer = ({
  reduceMotion = false,
  onStartLearning,
  onStarClick,
  onStarHover,
}: StarsLayerProps) => {
  const [selectedStar, setSelectedStar] = useState<StarData | null>(null);
  const [popoverPosition, setPopoverPosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [showHint, setShowHint] = useState(true);

  const stars: StarData[] = courseStarsData as StarData[];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const getStarSize = (size: string): number => {
    switch (size) {
      case "small":
        return 3;
      case "medium":
        return 5;
      case "large":
        return 7;
      default:
        return 4;
    }
  };

  const handleStarClick = (
    star: StarData,
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    const popoverWidth = 320;
    const popoverHeight = 250;
    const adjustedX =
      x + popoverWidth > window.innerWidth ? x - popoverWidth : x;
    const adjustedY =
      y + popoverHeight > window.innerHeight ? y - popoverHeight : y;

    setPopoverPosition({ x: adjustedX, y: adjustedY });
    setSelectedStar(star);

    if (onStarClick) {
      onStarClick(star.courseId);
    }
  };

  const handleKeyDown = (
    star: StarData,
    event: React.KeyboardEvent<HTMLButtonElement>
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      // emulate click using the focused element
      handleStarClick(star, {
        currentTarget: event.currentTarget,
      } as React.MouseEvent<HTMLButtonElement>);
    }
  };

  const handleStartLearning = (courseId: string, url: string) => {
    console.info("startLearning", { courseId, url, timestamp: Date.now() });
    if (onStartLearning) {
      onStartLearning(courseId, url);
    }
    setSelectedStar(null);
  };

  return (
    <>
      <div
        className="absolute inset-0 pointer-events-none z-30"
        aria-label="Course stars"
      >
        {stars.map((star, index) => {
          const size = getStarSize(star.size);
          const shouldTwinkle = !reduceMotion && star.brightness > 0.7;
          const isFirstStar = index === 0;

          return (
            <motion.button
              key={star.id}
              onClick={(e) => handleStarClick(star, e)}
              onKeyDown={(e) => handleKeyDown(star, e)}
              onMouseEnter={() => onStarHover?.(star.courseId)}
              onMouseLeave={() => onStarHover?.(null)}
              className="absolute pointer-events-auto cursor-pointer group touch-manipulation"
              style={{
                left: `${star.xPct}%`,
                top: `${star.yPct}%`,
                width: isMobile ? `${size * 4}px` : `${size * 2}px`,
                height: isMobile ? `${size * 4}px` : `${size * 2}px`,
              }}
              aria-label={`${star.title} course`}
              aria-haspopup="dialog"
              animate={
                isFirstStar && showHint
                  ? {
                      scale: [1, 1.5, 1],
                      opacity: [star.brightness, 1, star.brightness],
                    }
                  : shouldTwinkle
                  ? {
                      scale: [1, 1.3, 1],
                      opacity: [
                        star.brightness,
                        star.brightness * 1.2,
                        star.brightness,
                      ],
                    }
                  : { opacity: star.brightness }
              }
              transition={
                isFirstStar && showHint
                  ? { duration: 2, repeat: 1 }
                  : {
                      duration: 2 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                    }
              }
            >
              {/* Star glow */}
              <div
                className="absolute inset-0 rounded-full bg-primary blur-md transition-all duration-300
                  group-hover:opacity-100 group-hover:scale-150 group-focus:opacity-100 group-focus:scale-150"
                style={{
                  opacity: 0.4,
                  boxShadow: `0 0 ${size * 4}px ${size * 1.5}px hsl(var(--primary) / 0.6)`,
                }}
              />

              {/* Star core */}
              <div
                className="absolute inset-0 rounded-full bg-primary 
                  group-hover:scale-125 group-focus:scale-125 transition-transform"
                style={{
                  width: `${size}px`,
                  height: `${size}px`,
                  left: "50%",
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                  opacity: star.brightness,
                }}
              />

              {/* Tooltip on hover */}
              <div
                className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap
                  opacity-0 group-hover:opacity-100 group-focus:opacity-100 
                  transition-opacity pointer-events-none z-10
                  bg-background/90 backdrop-blur-sm px-2 py-1 rounded text-xs 
                  text-foreground border border-primary/20"
              >
                {star.shortName}
              </div>

              {/* Focus ring for accessibility */}
              <div
                className="absolute inset-0 rounded-full ring-2 ring-primary ring-offset-2 
                  ring-offset-background opacity-0 group-focus:opacity-100"
                style={{
                  width: `${size * 3}px`,
                  height: `${size * 3}px`,
                  left: "50%",
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                }}
              />
            </motion.button>
          );
        })}
      </div>

      {selectedStar && (
        <CoursePopover
          isOpen={!!selectedStar}
          onClose={() => setSelectedStar(null)}
          course={selectedStar}
          position={popoverPosition}
          onStartLearning={handleStartLearning}
          isMobile={isMobile}
        />
      )}

      {showHint && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
        >
          <div className="px-8 py-4 bg-ocean-deep/90 backdrop-blur-md rounded-2xl border border-primary/30 shadow-2xl">
            <p className="text-lg font-medium text-white tracking-wide">
              Click the stars to explore courses
            </p>
          </div>
        </motion.div>
      )}
    </>
  );
};
