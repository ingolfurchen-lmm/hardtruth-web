import React from 'react';
import { motion, type PanInfo } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface SwipeBackContainerProps {
  children: React.ReactNode;
}

export const SwipeBackContainer: React.FC<SwipeBackContainerProps> = ({ children }) => {
  const navigate = useNavigate();
  const swipeConfidenceThreshold = 1000; // Lowered from 10000 for easier triggering
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const handleDragEnd = (_: any, { offset, velocity }: PanInfo) => {
    const swipe = swipePower(offset.x, velocity.x);

    // Swipe right (positive x) triggers back
    if (swipe > swipeConfidenceThreshold && offset.x > 0) {
      navigate(-1);
    }
  };

  return (
    <motion.div
      className="w-full h-full"
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={{ left: 0, right: 0.2 }} // Increased elasticity for better feedback
      onDragEnd={handleDragEnd}
      style={{ touchAction: 'pan-y' }} // Allow vertical scrolling
    >
      {children}
    </motion.div>
  );
};