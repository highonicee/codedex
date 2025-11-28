import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { OceanWorld } from "./OceanWorld";
import { Button } from "@/components/ui/button";
import character1 from "@/assets/character-1.png";
import character2 from "@/assets/character-2.png";
import character3 from "@/assets/character-3.png";

interface WelcomeToCodedexProps {
  onNavigate?: (route: string) => void;
  reduceMotion?: boolean;
  skipSplash?: boolean; // For testing or repeat visits
}

/**
 * Main welcome component with splash screen and ocean scene
 * Features:
 * - Animated splash screen with "Enter the Ocean" CTA
 * - Smooth transition to interactive ocean world
 * - Responsive design with mobile-friendly layout
 */
export const WelcomeToCodedex = ({
  onNavigate,
  reduceMotion = false,
  skipSplash = false,
}: WelcomeToCodedexProps) => {
  const [showSplash, setShowSplash] = useState(!skipSplash);

  const handleEnter = () => {
    setShowSplash(false);
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        {showSplash ? (
          <motion.div
            key="splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b 
              from-sunset-purple via-sunset-pink to-ocean-deep text-center px-4"
          >
            {/* Animated background particles */}
            {!reduceMotion && (
              <div className="absolute inset-0 overflow-hidden">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-primary/30 rounded-full"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                    }}
                  />
                ))}
              </div>
            )}

            {/* Content */}
            <motion.div
              className="relative z-10 max-w-3xl flex flex-col items-center"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              {/* Pixel Art Characters - Centered */}
              <motion.div
                className="flex gap-6 md:gap-8 mb-8"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.8 }}
              >
                <motion.img
                  src={character1}
                  alt="Pixel character"
                  className="w-20 h-20 md:w-24 md:h-24"
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.img
                  src={character2}
                  alt="Pixel character"
                  className="w-20 h-20 md:w-24 md:h-24"
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.3,
                  }}
                />
                <motion.img
                  src={character3}
                  alt="Pixel character"
                  className="w-20 h-20 md:w-24 md:h-24"
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.6,
                  }}
                />
              </motion.div>
              {/* Title with glow */}
              <div className="relative mb-6">
                {/* Glow effect behind text */}
                <div className="absolute inset-0 blur-3xl opacity-30 bg-gradient-to-r from-primary via-accent to-primary" 
                     style={{ transform: 'scale(1.2)' }} />
                
                <h1 className="relative text-5xl md:text-7xl lg:text-8xl font-bold text-foreground tracking-tight">
                  Welcome to{" "}
                  <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                    Codédex
                  </span>
                </h1>
              </div>

              {/* Subtitle */}
              <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto">
                Welcome to the Codédex Fanverse — a dreamy little ocean of stars inspired by the Codédex world.
              </p>

              {/* CTA Button */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={handleEnter}
                  size="lg"
                  className="relative bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] 
                    hover:bg-right text-primary-foreground font-bold text-xl px-12 py-8 rounded-full 
                    shadow-[0_0_40px_hsl(var(--primary)/0.6)] hover:shadow-[0_0_60px_hsl(var(--primary)/0.9)]
                    transition-all duration-500 border-2 border-primary-foreground/30
                    backdrop-blur-sm"
                >
                  <span className="relative z-10">
                    Enter the Ocean
                  </span>
                  {/* Inner glow */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 blur-xl" />
                </Button>
              </motion.div>
            </motion.div>

            {/* Fan project disclaimer */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full text-center px-4">
              <p className="text-base md:text-lg text-foreground/60">
                This is a fan-made interactive map inspired by Codédex.
              </p>
            </div>

            {/* Decorative gradient orbs */}
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
          </motion.div>
        ) : (
          <motion.div
            key="ocean"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-full"
          >
            <OceanWorld onNavigate={onNavigate} reduceMotion={reduceMotion} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
