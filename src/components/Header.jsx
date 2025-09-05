import React from 'react';
import { Shield } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

function Header() {
  return (
    <header className="bg-surface border-b border-border px-4 py-3">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary rounded-lg">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-textPrimary">RightsGuardian</h1>
            <p className="text-xs text-textSecondary">Your pocket guide to legal clarity</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <ConnectButton />
        </div>
      </div>
    </header>
  );
}

export default Header;