import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { StarsLayer } from "./StarsLayer";
import { AmbientAudio } from "./AmbientAudio";
import oceanBg from "@/assets/ocean-sunset-bg.jpg";

interface OceanWorldProps {
  onNavigate?: (route: string) => void;
  reduceMotion?: boolean;
}

/**
 * Main ocean scene with animated background and stars
 * Features:
 * - Parallax effects with mouse movement
 * - Scroll-based zoom with smooth camera panning
 * - Interactive star courses (main navigation)
 
 */
export const OceanWorld = ({ onNavigate, reduceMotion = false }: OceanWorldProps) => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panPosition, setPanPosition] = useState({ x: 0, y: 0 });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredStarId, setHoveredStarId] = useState<string | null>(null);

  // Handle scroll-based zoom
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = e.deltaY * -0.001;
      setZoomLevel((prev) => Math.max(0.5, Math.min(2, prev + delta)));
    };

    const container = document.getElementById("ocean-world");
    container?.addEventListener("wheel", handleWheel, { passive: false });
    return () => container?.removeEventListener("wheel", handleWheel);
  }, []);

  // Handle mouse movement for parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleMiniMapNavigate = (targetX: number, targetY: number) => {
    setPanPosition({ x: -targetX * zoomLevel, y: -targetY * zoomLevel });
  };

  return (
    <div 
      id="ocean-world"
      className="relative w-full h-full min-h-screen overflow-hidden bg-gradient-to-b from-sunset-purple via-sunset-pink to-ocean-deep"
    >
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-60"
        style={{ 
          backgroundImage: `url(${oceanBg})`,
        }}
      />

      {/* Animated gradient overlay for depth */}
      <div 
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to bottom, transparent, hsl(var(--sunset-pink)/0.2), hsl(var(--ocean-deep)/0.8))`,
        }}
      />

      {/* Sun with glow effect and heat pulse - with parallax */}
      <motion.div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 z-5"
        style={{
          x: reduceMotion ? 0 : mousePosition.x * 20,
          y: reduceMotion ? 0 : mousePosition.y * 20,
        }}
        transition={{ type: "spring", damping: 30, stiffness: 100 }}
      >
        <motion.div
          className="relative"
          style={{
            width: '160px',
            height: '160px',
          }}
          animate={reduceMotion ? {} : { scale: [1, 1.05, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Outer heat glow with pulse */}
          <motion.div 
            className="absolute inset-0 rounded-full blur-3xl bg-sunset-orange/30"
            animate={reduceMotion ? {} : { opacity: [0.3, 0.5, 0.3], scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Sun */}
          <div 
            className="absolute inset-4 rounded-full shadow-2xl bg-gradient-to-br from-sunset-orange via-sunset-pink to-sunset-coral"
          />
        </motion.div>
      </motion.div>

      {/* Floating glowing sea creatures / jellyfish */}
      {!reduceMotion && (
        <div className="absolute inset-0 pointer-events-none z-10">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`creature-${i}`}
              className="absolute w-8 h-8 rounded-full bg-gradient-to-b from-primary/30 to-accent/20 blur-md"
              style={{
                left: `${20 + i * 15}%`,
                top: `${40 + i * 10}%`,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, Math.sin(i) * 20, 0],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 4 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3,
              }}
            />
          ))}
        </div>
      )}

      {/* Drifting fog layer */}
      {!reduceMotion && (
        <motion.div
          className="absolute inset-0 pointer-events-none z-15"
          style={{
            background: 'radial-gradient(ellipse at 50% 60%, hsl(var(--ocean-light)/0.1), transparent 70%)',
          }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}

      {/* Animated wave layers (3 layers for parallax effect with gentle tide) */}
      <div className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none z-20">
        {/* Back wave */}
        <motion.div
          className="absolute bottom-0 left-0 w-[200%] h-32 opacity-30"
          style={{
            x: reduceMotion ? 0 : mousePosition.x * 5,
          }}
          animate={reduceMotion ? {} : { 
            x: [mousePosition.x * 5, mousePosition.x * 5 + "-50%"],
            y: [0, -3, 0]
          }}
          transition={{ 
            x: { duration: 30, repeat: Infinity, ease: "linear" },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full">
            <path
              d="M0,50 C300,100 600,0 900,50 C1050,75 1200,50 1200,50 L1200,120 L0,120 Z"
              fill="hsl(var(--ocean-deep))"
            />
          </svg>
        </motion.div>

        {/* Middle wave */}
        <motion.div
          className="absolute bottom-0 left-0 w-[200%] h-40 opacity-50"
          style={{
            x: reduceMotion ? 0 : mousePosition.x * 10,
          }}
          animate={reduceMotion ? {} : { 
            x: [mousePosition.x * 10, mousePosition.x * 10 + "-50%"],
            y: [0, -5, 0]
          }}
          transition={{ 
            x: { duration: 20, repeat: Infinity, ease: "linear" },
            y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full">
            <path
              d="M0,60 C200,90 400,30 600,60 C800,90 1000,30 1200,60 L1200,120 L0,120 Z"
              fill="hsl(var(--ocean-mid))"
            />
          </svg>
        </motion.div>

        {/* Front wave */}
        <motion.div
          className="absolute bottom-0 left-0 w-[200%] h-48 opacity-80"
          style={{
            x: reduceMotion ? 0 : mousePosition.x * 15,
          }}
          animate={reduceMotion ? {} : { 
            x: [mousePosition.x * 15, mousePosition.x * 15 + "-50%"],
            y: [0, -8, 0]
          }}
          transition={{ 
            x: { duration: 15, repeat: Infinity, ease: "linear" },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full">
            <path
              d="M0,70 C300,110 600,30 900,70 C1050,90 1200,70 1200,70 L1200,120 L0,120 Z"
              fill="hsl(var(--ocean-light))"
            />
          </svg>
        </motion.div>
      </div>

      {/* Star reflections on water surface */}
      {!reduceMotion && (
        <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none z-25 overflow-hidden">
          <motion.div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at 50% 0%, hsl(var(--primary)/0.15), transparent 60%)',
            }}
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`reflection-${i}`}
              className="absolute w-1 h-4 bg-primary/20 blur-sm"
              style={{
                left: `${10 + i * 12}%`,
                bottom: `${10 + (i % 3) * 8}px`,
              }}
              animate={{
                opacity: [0.2, 0.6, 0.2],
                scaleY: [1, 1.3, 1],
              }}
              transition={{
                duration: 2 + (i % 3) * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      )}

      {/* Floating clouds for depth with parallax */}
      {!reduceMotion && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-5">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={`cloud-${i}`}
              className="absolute opacity-20"
              style={{
                top: `${20 + i * 15}%`,
                left: `${-20 + i * 30}%`,
                x: mousePosition.x * (10 + i * 5),
                y: mousePosition.y * (5 + i * 3),
              }}
              animate={{
                x: [mousePosition.x * (10 + i * 5), mousePosition.x * (10 + i * 5) + "120%"],
                opacity: [0, 0.2, 0],
              }}
              transition={{
                duration: 40 + i * 10,
                repeat: Infinity,
                delay: i * 8,
                ease: "linear",
              }}
            >
              <div className="w-32 h-16 bg-white/30 rounded-full blur-xl" />
            </motion.div>
          ))}
        </div>
      )}
      
      {/* Light shimmer effects on water with parallax */}
      {!reduceMotion && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-15">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`shimmer-${i}`}
              className="absolute w-24 h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              style={{
                bottom: `${30 + i * 5}%`,
                left: `${i * 20}%`,
                x: mousePosition.x * 3,
              }}
              animate={{
                opacity: [0, 0.6, 0],
                x: [mousePosition.x * 3, mousePosition.x * 3 + 50, mousePosition.x * 3],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.8,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      {/* Sparkle drift animation */}
      {!reduceMotion && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-25">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={`sparkle-${i}`}
              className="absolute w-1 h-1 bg-primary/60 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 60}%`,
              }}
              animate={{
                y: [0, -window.innerHeight],
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: 8 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      {/* Interactive Stars layer - course hotspots in the sky */}
      <div className="absolute inset-0 z-30">
        <StarsLayer 
          reduceMotion={reduceMotion}
          onStartLearning={(courseId, url) => {
            console.info("Course started:", courseId, url);
          }}
          onStarClick={(courseId) => {
            console.log(`Star clicked: ${courseId}`);
          }}
          onStarHover={setHoveredStarId}
        />
      </div>

      {/* Ambient audio toggle */}
      <AmbientAudio />

      {/* Codédex watermark */}
      <div className="absolute top-4 right-4 text-foreground/60 font-bold text-lg tracking-wider z-10">
        Codédex
      </div>

      {/* Fan project disclaimer footer */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
        <p className="text-xs text-foreground/40 text-center">
          This is a fan-made interactive map inspired by Codédex.
        </p>
      </div>
    </div>
  );
};
