import { motion } from "framer-motion";
import { IslandData } from "@/types/islands";
import { useState } from "react";

interface IslandProps {
  island: IslandData;
  reduceMotion?: boolean;
  zoomLevel?: number;
}

/**
 * Individual island component with hover effects and float animation
 * Decorative visual element - course links are via stars
 */
export const Island = ({ island, reduceMotion = false, zoomLevel = 1 }: IslandProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  // Calculate depth effects
  const depthScale = 1 - (island.depth - 1) * 0.1;
  const depthOpacity = 1 - (island.depth - 1) * 0.15;
  const depthBlur = (island.depth - 1) * 0.5;

  return (
    <motion.div
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="absolute rounded-3xl pointer-events-none"
      style={{
        left: island.left,
        bottom: island.bottom,
        width: island.width,
        height: island.height,
      }}
      initial={{ opacity: 0, y: 50, scale: depthScale }}
      animate={{
        opacity: depthOpacity,
        y: reduceMotion ? 0 : [0, -15 - island.depth * 3, 0],
        scale: depthScale,
        filter: `blur(${depthBlur}px) saturate(${1 + (5 - island.depth) * 0.1})`,
      }}
      transition={{
        opacity: { duration: 0.6, delay: island.animationDelay },
        scale: { duration: 0.8, ease: "easeOut" },
        filter: { duration: 0.8, ease: "easeOut" },
        y: reduceMotion
          ? {}
          : {
              duration: 5 + island.depth,
              repeat: Infinity,
              ease: "easeInOut",
              delay: island.animationDelay,
            },
      }}
      aria-label={`${island.label} island - decorative`}
      role="img"
    >
      {/* Island base with gradient */}
      <div
        className={`w-full h-full rounded-3xl bg-gradient-to-br ${island.colorFrom} ${island.colorTo} 
          shadow-2xl relative overflow-hidden border-4 border-white/10
          transition-all duration-500`}
        style={{
          boxShadow: isHovered
            ? "0 20px 60px -10px rgba(0, 255, 255, 0.5), 0 0 40px rgba(0, 255, 255, 0.3)"
            : `0 ${10 + (5 - island.depth) * 5}px ${30 + (5 - island.depth) * 10}px -5px rgba(0, 0, 0, ${0.3 + island.depth * 0.1})`,
        }}
      >
        {/* Glow effect on hover */}
        {isHovered && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-white/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}

        {/* Emoji icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="text-5xl md:text-6xl lg:text-7xl filter drop-shadow-lg transition-transform duration-300"
            style={{
              transform: isHovered ? "scale(1.2) rotate(-5deg)" : "scale(1)",
            }}
          >
            {island.emoji}
          </span>
        </div>

        {/* Label tooltip on hover */}
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -top-16 left-1/2 -translate-x-1/2 bg-card border-2 border-primary 
              px-4 py-2 rounded-xl shadow-xl whitespace-nowrap z-10"
          >
            <div className="text-sm font-semibold text-foreground">{island.label}</div>
            <div
              className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-0 h-0 
              border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-primary"
            />
          </motion.div>
        )}
      </div>

      {/* Subtle data stream connections (SVG lines to other islands) */}
      {/* TODO: Add inter-island connection lines here if needed */}
    </motion.div>
  );
};
