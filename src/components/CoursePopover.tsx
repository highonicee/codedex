import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface CoursePopoverProps {
  isOpen: boolean;
  onClose: () => void;
  course: {
    id: string;
    title: string;
    description: string;
    icon: string;
    url: string;
    level: string;
  };
  position: { x: number; y: number };
  onStartLearning: (courseId: string, url: string) => void;
  isMobile?: boolean;
}

export const CoursePopover = ({
  isOpen,
  onClose,
  course,
  position,
  onStartLearning,
  isMobile = false,
}: CoursePopoverProps) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
  };

  const handleStartLearning = () => {
    onStartLearning(course.id, course.url);
    window.open(course.url, "_blank", "noopener,noreferrer");
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(course.url);
    toast.success("Course URL copied to clipboard!");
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
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            aria-hidden="true"
          />

          {/* Popover */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            style={
              isMobile
                ? {
                    position: "fixed",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                  }
                : {
                    position: "fixed",
                    left: `${position.x}px`,
                    top: `${position.y}px`,
                  }
            }
            className="z-50 w-80 max-w-[90vw]"
            role="dialog"
            aria-labelledby="course-title"
            aria-describedby="course-description"
            onKeyDown={handleKeyDown}
          >
            <div className="bg-background/95 backdrop-blur-xl border border-primary/20 rounded-2xl shadow-2xl shadow-primary/10 overflow-hidden">
              {/* Header */}
              <div className="flex items-start justify-between p-4 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <div className="text-4xl">{course.icon}</div>
                  <div>
                    <h3 id="course-title" className="text-lg font-bold">
                      {course.title}
                    </h3>
                    <span className="inline-block px-2 py-0.5 text-xs font-semibold rounded-full bg-primary/10 text-primary">
                      {course.level}
                    </span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {/* Content */}
              <div className="p-4">
                <p
                  id="course-description"
                  className="text-sm text-muted-foreground leading-relaxed mb-4"
                >
                  {course.description}
                </p>

                {/* Copy URL */}
                <Button
                  onClick={handleCopyUrl}
                  variant="outline"
                  size="sm"
                  className="mb-3 w-full border-primary/30 hover:bg-primary/10 hover:border-primary/50 transition-all"
                >
                  <Copy className="h-3 w-3 mr-2" />
                  Copy Course URL
                </Button>

                {/* Start Learning — Animated */}
                <Button
                  onClick={handleStartLearning}
                  size="lg"
                  className={`
                    relative w-full font-bold text-primary-foreground overflow-hidden
                    rounded-xl transition-all duration-300
                    bg-gradient-to-r from-primary via-accent to-primary bg-[length:300%_100%]
                    hover:bg-[length:100%_100%] hover:scale-[1.03]
                    shadow-lg shadow-primary/30 hover:shadow-primary/50
                    group
                  `}
                >
                  {/* glow aura */}
                  <span
                    className="absolute inset-0 rounded-xl opacity-0
                    bg-primary/20 blur-xl transition-opacity duration-500
                    group-hover:opacity-40"
                  />

                  {/* moving gradient */}
                  <span
                    className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary
                    animate-[gradientSlide_3s_ease_infinite]"
                  />

                  <span className="relative flex items-center justify-center z-10">
                    Start Learning
                    <ExternalLink className="h-4 w-4 ml-2" />
                  </span>
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
