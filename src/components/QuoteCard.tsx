import React from 'react';
import type { Quote } from '../types';
import { cn } from '../utils/cn'; // We need to create this utility

interface QuoteCardProps {
  quote: Quote;
  className?: string;
  id?: string;
}

export const QuoteCard = React.forwardRef<HTMLDivElement, QuoteCardProps>(
  ({ quote, className, id }, ref) => {
    return (
      <div
        ref={ref}
        id={id}
        className={cn(
          "flex flex-col justify-center h-full px-8 py-12 bg-navy text-primary relative overflow-hidden select-none",
          className
        )}
      >
        {/* Visual Decoration: Red Line */}
        <div className="absolute top-0 left-8 w-1 h-32 bg-power-red opacity-80" />

        <div className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full">
          {/* Quote Text */}
          <blockquote className="font-sans font-bold text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight mb-12 text-left">
            "{quote.text}"
          </blockquote>

          {/* Metadata */}
          <div className="space-y-1 border-l-2 border-zinc-800 pl-4">
            <div className="text-power-red font-bold tracking-widest uppercase text-sm">
              {quote.name}
            </div>
            <div className="text-zinc-500 text-xs font-medium tracking-wide uppercase">
              {quote.source} • {quote.year}
            </div>
          </div>
        </div>

        {/* Watermark (visible in app and screenshot) */}
        <div className="absolute bottom-6 right-8 opacity-20 text-xs font-black tracking-[0.3em] uppercase">
          HardTruth
        </div>
      </div>
    );
  }
);

QuoteCard.displayName = 'QuoteCard';
