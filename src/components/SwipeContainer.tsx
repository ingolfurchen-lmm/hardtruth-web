import React, { useState } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'framer-motion';

interface SwipeContainerProps {
  children: React.ReactNode;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  disabled?: boolean;
}

export const SwipeContainer: React.FC<SwipeContainerProps> = ({
  children,
  onSwipeUp,
  onSwipeDown,
  disabled = false,
}) => {
  const [direction, setDirection] = useState(0); // -1 for up (next), 1 for down (prev)

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const handleDragEnd = (_: any, { offset, velocity }: PanInfo) => {
    const swipe = swipePower(offset.y, velocity.y);

    if (swipe < -swipeConfidenceThreshold) {
      setDirection(-1);
      onSwipeUp?.();
    } else if (swipe > swipeConfidenceThreshold) {
      setDirection(1);
      onSwipeDown?.();
    }
  };

  // Variants for page transition
  const variants = {
    enter: (direction: number) => {
      return {
        y: direction > 0 ? -1000 : 1000,
        opacity: 0
      };
    },
    center: {
      zIndex: 1,
      y: 0,
      opacity: 1
    },
    exit: (direction: number) => {
      return {
        zIndex: 0,
        y: direction < 0 ? -1000 : 1000,
        opacity: 0
      };
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-navy touch-none">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={React.isValidElement(children) ? children.key : 'empty'}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            y: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
          className="absolute w-full h-full"
          drag={disabled ? false : "y"}
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.2}
          onDragEnd={handleDragEnd}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
