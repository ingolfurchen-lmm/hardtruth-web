import React from 'react';
import { ArrowLeft, Moon, Sun, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { cn } from '../utils/cn';
import { SwipeBackContainer } from '../components/SwipeBackContainer';

export const Appearance: React.FC = () => {
  const { theme, setTheme } = useStore();

  return (
    <SwipeBackContainer>
      <div className="h-screen overflow-y-auto p-6 pb-32 no-scrollbar bg-white dark:bg-navy text-zinc-800 dark:text-white">
        <header className="flex items-center mb-8 pt-4 space-x-4">
          <Link to="/settings" className="p-2 -ml-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-xl font-bold tracking-tight uppercase">Appearance</h1>
        </header>

        <section>
          <div className="grid grid-cols-1 gap-4">
            <ThemeOption 
              active={theme === 'dark'}
              onClick={() => setTheme('dark')}
              icon={Moon}
              label="Dark Mode"
              description="Classic HardTruth experience. Deep blacks and power reds."
            />
            <ThemeOption 
              active={theme === 'light'}
              onClick={() => setTheme('light')}
              icon={Sun}
              label="Light Mode"
              description="Clean, high-contrast white interface."
            />
            <ThemeOption 
              active={theme === 'american'}
              onClick={() => setTheme('american')}
              icon={Star}
              label="American Mode"
              description="Patriotic themes with subtle flag elements."
            />
          </div>
        </section>
      </div>
    </SwipeBackContainer>
  );
};

interface ThemeOptionProps {
  active: boolean;
  onClick: () => void;
  icon: React.ElementType;
  label: string;
  description: string;
}

const ThemeOption: React.FC<ThemeOptionProps> = ({ active, onClick, icon: Icon, label, description }) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center p-4 rounded-xl border transition-all text-left w-full",
      active 
        ? "bg-zinc-100 dark:bg-zinc-800 border-power-red ring-1 ring-power-red" 
        : "bg-white/50 dark:bg-zinc-900/30 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900/50"
    )}
  >
    <div className={cn(
      "p-3 rounded-lg mr-4",
      active ? "bg-power-red/10 text-power-red" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500"
    )}>
      <Icon size={24} />
    </div>
    <div>
      <h3 className={cn("text-sm font-bold uppercase tracking-wider mb-1", active ? "text-power-red" : "text-zinc-700 dark:text-zinc-200")}>
        {label}
      </h3>
      <p className="text-xs text-zinc-500 dark:text-zinc-400">{description}</p>
    </div>
  </button>
);