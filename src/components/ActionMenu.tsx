import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Download, Share2 } from 'lucide-react';
import { cn } from '../utils/cn';

interface ActionMenuProps {
  visible: boolean;
  onClose: () => void;
  onCopy: () => void;
  onSave: () => void;
  onShare: () => void;
  onWallpaper: () => void;
}

export const ActionMenu: React.FC<ActionMenuProps> = ({
  visible,
  onClose,
  onCopy,
  onSave,
  onShare,
}) => {
  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 z-40 backdrop-blur-sm"
          />

          {/* Menu Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 bg-navy border-t border-zinc-800 rounded-t-3xl z-50 p-6 pb-24 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-zinc-500 text-sm font-bold tracking-widest uppercase">Menu</h3>
              <button onClick={onClose} className="p-2 -mr-2 text-zinc-500 hover:text-primary">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6">
              {/* Actions Section */}
              <div className="space-y-2">
                <MenuItem icon={Share2} label="Share" onClick={onShare} />
                <MenuItem icon={Copy} label="Copy Text" onClick={onCopy} />
                <MenuItem icon={Download} label="Save as Image" onClick={onSave} />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

interface MenuItemProps {
  icon: React.ElementType;
  label: string;
  onClick: () => void;
  danger?: boolean;
}

const MenuItem: React.FC<MenuItemProps> = ({ icon: Icon, label, onClick, danger }) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center space-x-4 p-4 rounded-xl transition-colors active:scale-95",
        danger 
          ? "bg-red-950/20 text-red-500 hover:bg-red-950/30" 
          : "bg-zinc-900/10 dark:bg-zinc-800 text-primary hover:bg-zinc-900/20 dark:hover:bg-zinc-700"
      )}
    >
      <Icon size={20} />
      <span className="font-medium uppercase tracking-wide text-sm">{label}</span>
    </button>
  );
};
