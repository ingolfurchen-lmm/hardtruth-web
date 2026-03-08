import React, { useState, useRef } from 'react';
import { Heart, MoreHorizontal, PenLine } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Share } from '@capacitor/share';
import { Media } from '@capacitor-community/media';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { QuoteCard } from '../components/QuoteCard';
import { SwipeContainer } from '../components/SwipeContainer';
import { ActionMenu } from '../components/ActionMenu';
import { NotesSheet } from '../components/NotesSheet';
import { cn } from '../utils/cn';
import html2canvas from 'html2canvas';

export const Home: React.FC = () => {
  const { 
    quotes, 
    currentQuoteId, 
    favorites, 
    likes,
    toggleFavorite, 
    nextQuote, 
    prevQuote
  } = useStore();

  const [menuVisible, setMenuVisible] = useState(false);
  const [notesVisible, setNotesVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Find current quote object
  const currentQuote = quotes.find(q => q.id === currentQuoteId) || quotes[0];
  const isFavorite = favorites.includes(currentQuote.id);
  const likeCount = likes[currentQuote.id] || 0;

  const handleSwipeUp = () => {
    nextQuote();
  };

  const handleSwipeDown = () => {
    prevQuote();
  };

  const handleShare = async () => {
    try {
      await Share.share({
        title: 'HardTruth',
        text: `"${currentQuote.text}" - ${currentQuote.name}`,
        url: 'https://hardtruth.app', // Placeholder or remove if not needed
        dialogTitle: 'Share Truth',
      });
    } catch (err) {
      console.error('Share failed:', err);
    }
  };

  const handleSaveImage = async () => {
    if (!cardRef.current) return;
    
    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 3,
        useCORS: true,
        backgroundColor: null,
      });
      
      const base64Data = canvas.toDataURL("image/jpeg", 0.9);
      
      // Use Media plugin to save directly to gallery
      await Media.savePhoto({
        path: base64Data,
        // album: 'HardTruth' // Removed album property as it is not supported in MediaSaveOptions
      });
      
      alert('Image saved to Photos');
      setMenuVisible(false);
    } catch (err) {
      console.error('Image generation failed:', err);
      // Fallback for web testing or error
      alert('Failed to save image. Please check permissions.');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(`"${currentQuote.text}" - ${currentQuote.name}`);
    setMenuVisible(false);
  };

  const handleDoubleTap = async () => {
    await Haptics.impact({ style: ImpactStyle.Light });
    toggleFavorite(currentQuote.id);
  };

  return (
    <div className="h-screen w-full flex flex-col relative pb-20">
      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden relative" onDoubleClick={handleDoubleTap}>
        <SwipeContainer onSwipeUp={handleSwipeUp} onSwipeDown={handleSwipeDown}>
           {/* Key forces re-render/animation on quote change */}
           <QuoteCard 
             key={currentQuote.id} 
             quote={currentQuote} 
             ref={cardRef}
           />
        </SwipeContainer>
      </div>

      {/* Action Bar - Positioned above BottomNav with safe area buffer */}
      <div className="absolute bottom-36 left-0 right-0 px-8 z-10 flex justify-center gap-6 items-center max-w-md mx-auto w-full pointer-events-none">
        
        {/* Favorite Button */}
        <div className="relative flex flex-col items-center pointer-events-auto">
          <button 
            onClick={() => toggleFavorite(currentQuote.id)}
            className="p-3 rounded-full bg-zinc-900/50 backdrop-blur-md border border-zinc-800 text-white transition-all active:scale-90 shadow-lg"
          >
            <Heart 
              size={24} 
              className={cn("transition-colors", isFavorite ? "fill-power-red text-power-red" : "text-white")} 
            />
          </button>
          <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 text-xs font-bold text-white/80 shadow-black drop-shadow-md whitespace-nowrap">
            {likeCount}
          </span>
        </div>

        {/* Pen/Notes Button (Replaces Share) */}
        <button 
          onClick={() => setNotesVisible(true)}
          className="p-3 rounded-full bg-zinc-900/50 backdrop-blur-md border border-zinc-800 text-white transition-all active:scale-90 pointer-events-auto shadow-lg"
        >
          <PenLine size={24} />
        </button>

        {/* Menu Button */}
        <button 
          onClick={() => setMenuVisible(true)}
          className="p-3 rounded-full bg-zinc-900/50 backdrop-blur-md border border-zinc-800 text-white transition-all active:scale-90 pointer-events-auto shadow-lg"
        >
          <MoreHorizontal size={24} />
        </button>

      </div>

      <ActionMenu 
        visible={menuVisible} 
        onClose={() => setMenuVisible(false)}
        onCopy={handleCopy}
        onSave={handleSaveImage}
        onShare={handleShare}
        onWallpaper={() => {}}
      />

      <NotesSheet 
        visible={notesVisible}
        onClose={() => setNotesVisible(false)}
      />
    </div>
  );
};
