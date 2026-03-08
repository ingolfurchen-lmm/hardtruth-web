import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SwipeBackContainer } from '../components/SwipeBackContainer';

interface PrivacyPolicyProps {
  isPublic?: boolean;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ isPublic = false }) => {
  const content = (
    <div className="h-screen overflow-y-auto p-6 pb-32 no-scrollbar bg-white dark:bg-navy text-zinc-800 dark:text-white">
      {isPublic ? (
        <header className="mb-8 pt-4">
          <h1 className="text-2xl font-bold tracking-tight uppercase text-center">Privacy Policy</h1>
        </header>
      ) : (
        <header className="flex items-center mb-8 pt-4 space-x-4">
          <Link to="/settings" className="p-2 -ml-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-xl font-bold tracking-tight uppercase">Privacy Policy</h1>
        </header>
      )}

      <div className={`space-y-8 max-w-lg ${isPublic ? 'mx-auto' : ''}`}>
        <section>
          <p className="font-bold text-sm uppercase leading-relaxed text-zinc-700 dark:text-zinc-200">
            HardTruth is committed to protecting your privacy. We believe that what you read is your business, and nobody else's.
          </p>
        </section>

        <section>
           <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">Data Collection</h2>
           <div className="space-y-4">
              <div className="bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800">
                <h3 className="text-xs font-bold uppercase tracking-wider mb-1">No Personal Data</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">We do not collect names, emails, phone numbers, or any personal identifiers.</p>
              </div>
              <div className="bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800">
                <h3 className="text-xs font-bold uppercase tracking-wider mb-1">No Tracking</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">We do not track your location or your behavior within the app.</p>
              </div>
              <div className="bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800">
                <h3 className="text-xs font-bold uppercase tracking-wider mb-1">No Third-Party Sharing</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">Since we don't collect data, we have nothing to sell or share with third parties.</p>
              </div>
           </div>
        </section>

        <section>
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">Payments</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed uppercase">
            All financial transactions are processed through Apple's secure In-App Purchase system. HardTruth does not have access to your credit card or billing information.
          </p>
        </section>

        <section>
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">Contact</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed uppercase">
            For any privacy concerns, contact us via the support link in Settings.
          </p>
        </section>
      </div>
    </div>
  );

  if (isPublic) return content;

  return (
    <SwipeBackContainer>
      {content}
    </SwipeBackContainer>
  );
};