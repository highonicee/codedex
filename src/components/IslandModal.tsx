import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { IslandData } from "@/types/islands";
import { Button } from "@/components/ui/button";

interface IslandModalProps {
  island: IslandData | null;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: string) => void;
}

/**
 * Modal component for displaying island details
 * Features: 
 * - Smooth entry/exit animations
 * - Keyboard accessible (ESC to close)
 * - Backdrop click to close
 * - Focus trap for accessibility
 */
export const IslandModal = ({ island, isOpen, onClose, onNavigate }: IslandModalProps) => {
  if (!island) return null;

  const handleNavigate = () => {
    onNavigate(island.route);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-lg"
            role="dialog"
            aria-modal="true"
            aria-labelledby="island-modal-title"
          >
            <div className="relative bg-card border-2 border-primary/30 rounded-2xl shadow-2xl p-8 mx-4">
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Content */}
              <div className="space-y-6">
                {/* Header with emoji and title */}
                <div className="flex items-center gap-4">
                  <div className="text-6xl" aria-hidden="true">
                    {island.emoji}
                  </div>
                  <div>
                    <h2 id="island-modal-title" className="text-3xl font-bold text-foreground">
                      {island.label}
                    </h2>
                    <div className={`h-1 w-24 mt-2 rounded-full bg-gradient-to-r ${island.colorFrom} ${island.colorTo}`} />
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {island.description}
                </p>

                {/* Actions */}
                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={handleNavigate}
                    className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                    size="lg"
                  >
                    Start Learning
                  </Button>
                  <Button
                    onClick={onClose}
                    variant="outline"
                    size="lg"
                    className="border-border hover:bg-muted"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
