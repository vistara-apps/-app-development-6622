import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Heart } from 'lucide-react';

const AppShell = ({ children, variant = 'default' }) => {
  const containerClass = variant === 'compact' 
    ? 'min-h-screen bg-bg px-4 py-sm' 
    : 'min-h-screen bg-bg';

  return (
    <div className={containerClass}>
      <div className="max-w-screen-sm mx-auto">
        {/* Header */}
        <header className="flex items-center justify-between py-md px-4 bg-surface rounded-lg shadow-card mb-md">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">ImpactAI</h1>
              <p className="text-xs text-gray-600">Donate with Purpose</p>
            </div>
          </div>
          <ConnectButton />
        </header>

        {/* Main Content */}
        <main className="animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AppShell;