import React from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SwipeBackContainer } from '../components/SwipeBackContainer';

export const ContentVerification: React.FC = () => {
  return (
    <SwipeBackContainer>
      <div className="h-screen overflow-y-auto p-6 pb-32 no-scrollbar bg-white dark:bg-navy text-zinc-800 dark:text-white">
        <header className="flex items-center mb-8 pt-4 space-x-4">
          <Link to="/settings" className="p-2 -ml-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-xl font-bold tracking-tight uppercase">Content Verification</h1>
        </header>

        <div className="space-y-8 max-w-lg">
          <div className="flex justify-center py-8">
            <ShieldCheck size={64} className="text-zinc-300 dark:text-zinc-700" />
          </div>

          <section className="space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-500">Methodology</h2>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              HardTruth is committed to accuracy and authenticity. Every quote presented in this application is verified against public records, including:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li>Official campaign transcripts</li>
              <li>Published books (e.g., The Art of the Deal)</li>
              <li>Televised interviews and media appearances</li>
              <li>Social media archives</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-500">Source Attribution</h2>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              We provide context for every statement. Each quote card includes the year of the statement and the context (e.g., "Campaign Speech 2016", "Interview, Time Magazine"). This allows users to verify the origin and context of the information independently.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-500">Archival Purpose</h2>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              This collection is curated for historical and archival purposes. The selection of quotes focuses on themes of leadership, resilience, and American values. The app serves as a digital repository for these public statements.
            </p>
          </section>
        </div>
      </div>
    </SwipeBackContainer>
  );
};