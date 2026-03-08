import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, MoreHorizontal } from 'lucide-react';
import { useStore } from '../store/useStore';
import { ActionMenu } from './ActionMenu';
import { Share } from '@capacitor/share';
import { Media } from '@capacitor-community/media';
import html2canvas from 'html2canvas';

interface NotesSheetProps {
  visible: boolean;
  onClose: () => void;
}

export const NotesSheet: React.FC<NotesSheetProps> = ({ visible, onClose }) => {
  const [noteText, setNoteText] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [selectedNote, setSelectedNote] = useState<any | null>(null); // For detail view
  const { notes, addNote, deleteNote } = useStore();

  const handleSave = () => {
    if (noteText.trim()) {
      addNote(noteText.trim(), authorName.trim() || undefined);
      setNoteText('');
      setAuthorName('');
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this note?')) {
      deleteNote(id);
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed inset-0 bg-navy z-50 flex flex-col"
        >
          {/* Main List View */}
          {!selectedNote && (
            <>
              {/* Header */}
              <div className="flex flex-col items-center mb-8 space-y-2 pt-16">
                <h1 className="text-xs font-black tracking-[0.2em] text-zinc-500 uppercase">
                  Your Truths
                </h1>
                <button onClick={onClose} className="absolute top-12 right-6 p-2 text-zinc-400 hover:text-white">
                  <X size={24} />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-32">
                
                {/* Input Area */}
                <div className="space-y-4">
                  <textarea
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="WRITE YOUR OWN TRUTH..."
                    className="w-full h-32 bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 text-white placeholder-zinc-600 focus:outline-none focus:border-power-red resize-none uppercase"
                  />
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="AUTHOR (OPTIONAL)"
                    className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 text-white placeholder-zinc-600 focus:outline-none focus:border-power-red uppercase text-sm"
                  />
                  <button
                    onClick={handleSave}
                    disabled={!noteText.trim()}
                    className="w-full bg-power-red text-white font-bold uppercase tracking-widest py-4 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Save Note
                  </button>
                </div>

                {/* Notes List */}
                <div className="space-y-4">
                   {notes.length === 0 ? (
                     <p className="text-center text-zinc-600 text-sm uppercase tracking-wider py-8">
                       No notes yet. Start writing.
                     </p>
                   ) : (
                     notes.map((note) => (
                       <NoteItem 
                         key={note.id} 
                         note={note} 
                         onDelete={() => handleDelete(note.id)} 
                         onClick={() => setSelectedNote(note)}
                       />
                     ))
                   )}
                </div>
              </div>
            </>
          )}

          {/* Detail View */}
          {selectedNote && (
            <NoteDetailView 
              note={selectedNote} 
              onClose={() => setSelectedNote(null)} 
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const NoteItem: React.FC<{ note: any, onDelete: () => void, onClick: () => void }> = ({ note, onDelete, onClick }) => {
  const date = new Date(note.createdAt).toLocaleString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit'
  });

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      onClick={onClick}
      className="group relative bg-zinc-900/30 border border-zinc-800 rounded-xl p-4 active:scale-95 transition-transform"
    >
       <p className="text-white text-base font-medium mb-3 uppercase leading-relaxed line-clamp-3">
         {note.text}
       </p>
       <div className="flex justify-between items-center border-t border-zinc-800/50 pt-3">
         <div className="flex flex-col">
           <span className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase">
             {date}
           </span>
           {note.author && (
             <span className="text-[10px] text-power-red font-bold tracking-widest uppercase mt-1">
               {note.author}
             </span>
           )}
         </div>
         <button 
           onClick={(e) => { e.stopPropagation(); onDelete(); }}
           className="text-zinc-600 hover:text-red-500 transition-colors p-1"
         >
           <Trash2 size={16} />
         </button>
       </div>
    </motion.div>
  );
};

const NoteDetailView: React.FC<{ note: any, onClose: () => void }> = ({ note, onClose }) => {
  const [menuVisible, setMenuVisible] = useState(false);
  const cardRef = React.useRef<HTMLDivElement>(null);

  const handleShare = async () => {
    try {
      await Share.share({
        title: 'HardTruth',
        text: `"${note.text}"`,
        dialogTitle: 'Share Note',
      });
    } catch (err) {
      console.error('Share failed:', err);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(note.text);
    setMenuVisible(false);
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
      await Media.savePhoto({ path: base64Data });
      alert('Image saved to Photos');
      setMenuVisible(false);
    } catch (err) {
      console.error('Image generation failed:', err);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-navy relative">
      <button onClick={onClose} className="absolute top-12 right-6 p-2 text-zinc-400 hover:text-white z-20">
        <X size={24} />
      </button>

      <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto">
        <div ref={cardRef} className="bg-navy p-8 w-full max-w-md mx-auto">
           <blockquote className="text-3xl font-black text-white leading-tight uppercase mb-8 text-center">
             "{note.text}"
           </blockquote>
           <div className="flex flex-col items-center space-y-2">
             <div className="h-12 w-0.5 bg-power-red mb-4"></div>
             <p className="text-sm font-bold tracking-widest text-power-red uppercase">
               {note.author ? note.author : "MY TRUTH"}
             </p>
             <p className="text-xs font-bold tracking-widest text-zinc-500 uppercase">
               {new Date(note.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
             </p>
           </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="absolute bottom-24 right-8 z-10">
        <button 
          onClick={() => setMenuVisible(true)}
          className="p-3 rounded-full bg-zinc-900/50 backdrop-blur-md border border-zinc-800 text-white transition-all active:scale-90 shadow-lg"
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
    </div>
  );
};