import React from 'react';
import { NavLink } from 'react-router-dom';
import { Quote, Bookmark, Settings } from 'lucide-react';
import { cn } from '../utils/cn';

export const BottomNav: React.FC = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-navy border-t border-zinc-200 dark:border-zinc-800 z-50 pb-safe">
      <div className="flex justify-around items-center h-16">
        <NavItem to="/" icon={Quote} label="Truths" />
        <NavItem to="/marked" icon={Bookmark} label="Marked" />
        <NavItem to="/settings" icon={Settings} label="Settings" />
      </div>
    </nav>
  );
};

interface NavItemProps {
  to: string;
  icon: React.ElementType;
  label: string;
}

const NavItem: React.FC<NavItemProps> = ({ to, icon: Icon, label }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors",
          isActive ? "text-power-red" : "text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-300"
        )
      }
    >
      <Icon size={24} />
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </NavLink>
  );
};
