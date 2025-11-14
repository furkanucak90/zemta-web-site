
import React from 'react';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-slate-900/80 backdrop-blur-sm shadow-lg shadow-emerald-500/10">
      <div className="flex items-center">
        <svg className="w-10 h-10 text-emerald-500" viewBox="0 0 100 100">
            <path fill="currentColor" d="M 50,5 A 45,45 0 0 1 95,50 L 85,50 A 35,35 0 0 0 50,15 Z" />
            <path fill="currentColor" d="M 50,5 A 45,45 0 0 1 95,50" transform="rotate(90 50 50)" />
            <path fill="currentColor" d="M 50,5 A 45,45 0 0 1 95,50" transform="rotate(180 50 50)" />
            <path fill="currentColor" d="M 50,5 A 45,45 0 0 1 95,50" transform="rotate(270 50 50)" />
        </svg>
        <span className="ml-2 text-xl font-bold tracking-wider text-white">ZEMTA</span>
      </div>
      <button
        onClick={onMenuClick}
        className="p-2 rounded-full text-stone-300 hover:bg-slate-700 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500"
        aria-label="Menüyü aç"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </header>
  );
};

export default Header;
