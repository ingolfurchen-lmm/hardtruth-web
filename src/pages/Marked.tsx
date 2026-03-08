import React from 'react';
import { useStore } from '../store/useStore';
import { motion, useAnimation, type PanInfo } from 'framer-motion';
import { Trash2 } from 'lucide-react';

export const Marked: React.FC = () => {
  const { favorites, quotes, toggleFavorite } = useStore();
  const favQuotes = quotes.filter(q => favorites.includes(q.id));

  return (
    <div className="h-screen overflow-y-auto p-6 pb-32 no-scrollbar">
       <header className="flex flex-col items-center mb-8 space-y-2 pt-12">
         <h1 className="text-xs font-black tracking-[0.2em] text-zinc-500 uppercase">
           Marked Truths
         </h1>
         <p className="text-xs font-medium tracking-[0.3em] text-zinc-400/80 uppercase text-center">
           They're meant to stay with you
         </p>
       </header>

       {favQuotes.length === 0 ? (
         <div className="flex flex-col items-center justify-center h-[60vh] text-zinc-600">
           <p className="text-sm tracking-widest uppercase">No marked truths yet.</p>
         </div>
       ) : (
         <div className="space-y-4">
           {favQuotes.map(q => (
             <SwipeableItem key={q.id} quote={q} onDelete={() => toggleFavorite(q.id)} />
           ))}
         </div>
       )}
    </div>
  );
};

interface SwipeableItemProps {
  quote: any;
  onDelete: () => void;
}

const SwipeableItem: React.FC<SwipeableItemProps> = ({ quote, onDelete }) => {
  const controls = useAnimation();
  const threshold = -50;

  const handleDragEnd = async (_: any, info: PanInfo) => {
    if (info.offset.x < threshold) {
      await controls.start({ x: -60 });
    } else {
      await controls.start({ x: 0 });
    }
  };

  return (
    <div className="relative overflow-hidden rounded-lg">
      {/* Background Actions (Trash) */}
      <div className="absolute inset-y-0 right-0 w-20 flex items-center justify-center bg-red-600 rounded-r-lg z-0" onClick={onDelete}>
        <Trash2 size={24} className="text-white" />
      </div>

      {/* Foreground Content */}
      <motion.div 
        drag="x"
        dragConstraints={{ left: -80, right: 0 }}
        dragElastic={0.1}
        onDragEnd={handleDragEnd}
        animate={controls}
        className="relative bg-white/80 dark:bg-zinc-900 border border-zinc-200 dark:border-transparent shadow-sm dark:shadow-none p-6 dark:border-l-2 dark:border-l-power-red rounded-lg z-10 select-none"
      >
        <blockquote className="text-lg font-bold mb-4 leading-snug text-zinc-800 dark:text-white">
          "{quote.text}"
        </blockquote>
        <div className="flex flex-col space-y-1 border-t border-zinc-200 dark:border-zinc-800 pt-4 mt-2">
           <span className="text-xs font-bold text-zinc-600 dark:text-white uppercase tracking-wider">
             {quote.name}
           </span>
           <div className="flex justify-between items-center text-xs text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
             <span>{quote.source}</span>
             <span>{quote.year}</span>
           </div>
        </div>
      </motion.div>
    </div>
  );
};
