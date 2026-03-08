import React from 'react';
import { RefreshCw, ChevronRight, Mail, Shield, Eye, FileText, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { registerPlugin } from '@capacitor/core';

// Define the interface for our custom IAP plugin
export interface IAPPlugin {
  restorePurchases(): Promise<{ status: string; message: string }>;
}

const IAPPlugin = registerPlugin<IAPPlugin>('IAPPlugin');

export const Settings: React.FC = () => {
  const handleRestorePurchases = async () => {
    try {
      if (!IAPPlugin) {
        alert("In-App Purchases are only available on iOS devices.");
        return;
      }

      const result = await IAPPlugin.restorePurchases();
      alert(result.message);
      
    } catch (error: any) {
      alert(`Restore failed: ${error.message || error}`);
    }
  };

  const handleSupport = () => {
    window.location.href = "mailto:hardtruth.app@atomicmail.io";
  };

  return (
    <div className="h-screen overflow-y-auto p-6 pb-32 no-scrollbar">
      <div className="space-y-8 pt-12">
        
        {/* SECTION 1: MEMBERSHIP */}
        <section>
          <h2 className="text-xs font-bold text-zinc-500 tracking-widest uppercase mb-3 px-1">Membership</h2>
          <div className="bg-white/80 dark:bg-zinc-900/50 border border-zinc-200 dark:border-transparent shadow-sm dark:shadow-none rounded-xl overflow-hidden">
            <button 
              onClick={handleRestorePurchases}
              className="w-full flex items-center justify-between p-4 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-power-red/10 text-power-red">
                  <RefreshCw size={20} />
                </div>
                <span className="text-sm font-bold text-zinc-800 dark:text-white uppercase tracking-wider">Restore Purchases</span>
              </div>
            </button>
          </div>
        </section>

        {/* SECTION 2: EXPERIENCE */}
        <section>
          <h2 className="text-xs font-bold text-zinc-500 tracking-widest uppercase mb-3 px-1">Experience</h2>
          <div className="bg-white/80 dark:bg-zinc-900/50 border border-zinc-200 dark:border-transparent shadow-sm dark:shadow-none rounded-xl overflow-hidden">
            <SettingsLink 
              to="/settings/appearance" 
              icon={Smartphone} 
              label="Appearance" 
            />
          </div>
        </section>

        {/* SECTION 3: TRUST */}
        <section>
          <h2 className="text-xs font-bold text-zinc-500 tracking-widest uppercase mb-3 px-1">Trust</h2>
          <div className="bg-white/80 dark:bg-zinc-900/50 border border-zinc-200 dark:border-transparent shadow-sm dark:shadow-none rounded-xl overflow-hidden">
            <SettingsLink 
              to="/settings/verification" 
              icon={Shield} 
              label="Content Verification" 
            />
          </div>
        </section>

        {/* SECTION 4: LEGAL & SUPPORT */}
        <section>
          <h2 className="text-xs font-bold text-zinc-500 tracking-widest uppercase mb-3 px-1">Legal & Support</h2>
          <div className="bg-white/80 dark:bg-zinc-900/50 border border-zinc-200 dark:border-transparent shadow-sm dark:shadow-none rounded-xl overflow-hidden divide-y divide-zinc-100 dark:divide-zinc-800">
            <button 
              onClick={handleSupport}
              className="w-full flex items-center justify-between p-4 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                  <Mail size={20} />
                </div>
                <span className="text-sm font-bold text-zinc-800 dark:text-white uppercase tracking-wider">Contact Support</span>
              </div>
              <ChevronRight size={16} className="text-zinc-400" />
            </button>
            
            <SettingsLink to="/settings/privacy" icon={Eye} label="Privacy Policy" />
            <SettingsLink to="/settings/terms" icon={FileText} label="Terms of Service" />
          </div>
          
          <div className="mt-6 px-1">
             <p className="text-[10px] text-zinc-500 leading-relaxed uppercase tracking-wide text-justify mb-8">
              Disclaimer: This app uses publicly available speech for archival and design purposes. We do not represent any political party or candidate.
            </p>
            <p className="text-xs text-zinc-400 dark:text-zinc-600 text-center uppercase font-bold tracking-widest">
              HardTruth v1.0.0
            </p>
          </div>
        </section>

      </div>
    </div>
  );
};

interface SettingsLinkProps {
  to: string;
  icon: React.ElementType;
  label: string;
}

const SettingsLink: React.FC<SettingsLinkProps> = ({ to, icon: Icon, label }) => (
  <Link 
    to={to}
    className="w-full flex items-center justify-between p-4 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
  >
    <div className="flex items-center space-x-3">
      <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
        <Icon size={20} />
      </div>
      <span className="text-sm font-bold text-zinc-800 dark:text-white uppercase tracking-wider">{label}</span>
    </div>
    <ChevronRight size={16} className="text-zinc-400" />
  </Link>
);
