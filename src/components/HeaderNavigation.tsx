/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Search, Clock, History, LogOut, User } from 'lucide-react';

interface HeaderNavigationProps {
  currentTab: 'search' | 'commissions' | 'track' | 'history' | 'profile';
  onTabChange: (tab: 'search' | 'commissions' | 'track' | 'history' | 'profile') => void;
  userName: string;
  onLogout: () => void;
}

export const HeaderNavigation = ({
  currentTab,
  onTabChange,
  userName = 'Dono',
  onLogout
}: HeaderNavigationProps) => {
  return (
    <header 
      className="sticky top-0 z-50 w-full bg-[#EADCC9] border-b-8 border-[#2F1F17] shadow-[0_4px_0_rgba(0,0,0,0.15)] px-4 py-3 md:py-4 select-none"
      id="main-app-header"
      style={{ imageRendering: 'pixelated' }}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand Logo & Name */}
        <div className="flex items-center justify-between w-full sm:w-auto">
          <div className="flex flex-col items-start gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xl md:text-2xl font-serif text-brand-red tracking-tight leading-none uppercase">
                🏰 Cuidadores de Quati
              </span>
              <span className="text-[9px] bg-[#2F1F17] text-[#D4AF37] font-semibold px-2 py-1 border border-[#D4AF37] uppercase tracking-widest inline-block select-none font-mono">
                ★ ALIANÇA DE QUATIS ★
              </span>
            </div>
            <span className="text-[9px] text-brand-warm-dark/70 font-mono tracking-wider font-extrabold uppercase">
              TAVERNA DOS CUIDADORES DE QUATI
            </span>
          </div>

          {/* Quick Profile & Logout for Mobile */}
          <div className="flex items-center gap-2 sm:hidden">
            <div className="flex items-center gap-1.5 text-xs font-bold text-white bg-[#8B5A2B] px-2.5 py-1.5 border-2 border-[#2F1F17] rounded">
              <span>🛡️ {userName}</span>
            </div>
            <button
              onClick={onLogout}
              className="p-1.5 bg-brand-red text-white border-2 border-[#2F1F17] hover:scale-105 active:scale-95 transition-transform"
              title="Sair"
            >
              <LogOut size={14} />
            </button>
          </div>
        </div>

        {/* Navigation Tabs - RPG Menu Style */}
        <nav className="flex flex-wrap gap-1.5 p-1.5 bg-[#2F1F17] shadow-inner w-full sm:flex sm:flex-row sm:items-center sm:gap-1 sm:w-auto border-2 border-[#1e1313]">
          <button
            onClick={() => onTabChange('search')}
            className={`relative flex items-center justify-center gap-1 px-2.5 py-1.5 sm:gap-1.5 sm:px-3.5 sm:py-2 font-mono font-bold uppercase tracking-normal sm:tracking-widest text-[9px] sm:text-[10px] transition-all flex-1 sm:flex-initial sm:w-auto whitespace-nowrap focus:outline-none border-2 ${
              currentTab === 'search'
                ? 'bg-brand-green text-white border-[#D4AF37] shadow-[inset_-2px_-2px_0px_#00000040]'
                : 'text-[#F5E6CA]/75 border-transparent hover:text-white hover:bg-white/5'
            }`}
          >
            <span>⚔️ BUSCAR</span>
          </button>

          <button
            onClick={() => onTabChange('commissions')}
            className={`relative flex items-center justify-center gap-1 px-2.5 py-1.5 sm:gap-1.5 sm:px-3.5 sm:py-2 font-mono font-bold uppercase tracking-normal sm:tracking-widest text-[9px] sm:text-[10px] transition-all flex-1 sm:flex-initial sm:w-auto whitespace-nowrap focus:outline-none border-2 ${
              currentTab === 'commissions'
                ? 'bg-[#B22222] text-white border-[#D4AF37] shadow-[inset_-2px_-2px_0px_#00000040]'
                : 'text-[#F5E6CA]/75 border-transparent hover:text-white hover:bg-white/5'
            }`}
            id="nav-commissions"
          >
            <span>📜 COMISSÕES</span>
          </button>

          <button
            onClick={() => onTabChange('track')}
            className={`relative flex items-center justify-center gap-1 px-2.5 py-1.5 sm:gap-1.5 sm:px-3.5 sm:py-2 font-mono font-bold uppercase tracking-normal sm:tracking-widest text-[9px] sm:text-[10px] transition-all flex-1 sm:flex-initial sm:w-auto whitespace-nowrap focus:outline-none border-2 ${
              currentTab === 'track'
                ? 'bg-[#8B5A2B] text-white border-[#D4AF37] shadow-[inset_-2px_-2px_0px_#00000040]'
                : 'text-[#F5E6CA]/75 border-transparent hover:text-white hover:bg-white/5'
            }`}
          >
            <span>📜 AVENTURAS</span>
          </button>

          <button
            onClick={() => onTabChange('history')}
            className={`relative flex items-center justify-center gap-1 px-2.5 py-1.5 sm:gap-1.5 sm:px-3.5 sm:py-2 font-mono font-bold uppercase tracking-normal sm:tracking-widest text-[9px] sm:text-[10px] transition-all flex-1 sm:flex-initial sm:w-auto whitespace-nowrap focus:outline-none border-2 ${
              currentTab === 'history'
                ? 'bg-[#A0522D] text-white border-[#D4AF37] shadow-[inset_-2px_-2px_0px_#00000040]'
                : 'text-[#F5E6CA]/75 border-transparent hover:text-white hover:bg-white/5'
            }`}
          >
            <span>🏆 CONQUISTAS</span>
          </button>

          <button
            onClick={() => onTabChange('profile')}
            className={`relative flex items-center justify-center gap-1 px-2.5 py-1.5 sm:gap-1.5 sm:px-3.5 sm:py-2 font-mono font-bold uppercase tracking-normal sm:tracking-widest text-[9px] sm:text-[10px] transition-all flex-1 sm:flex-initial sm:w-auto whitespace-nowrap focus:outline-none border-2 ${
              currentTab === 'profile'
                ? 'bg-[#6A5ACD] text-white border-[#D4AF37] shadow-[inset_-2px_-2px_0px_#00000040]'
                : 'text-[#F5E6CA]/75 border-transparent hover:text-white hover:bg-white/5'
            }`}
          >
            <span>🐕 GUILDA</span>
          </button>
        </nav>

        {/* Profile & Logout Action panel (Desktop Only) */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-brand-warm-dark bg-[#F5E6CA] border-4 border-[#2F1F17] px-4 py-2 hover:translate-y-[-1px] transition-all shadow-[2px_2px_0px_#2F1F17]">
            <span className="text-base">🛡️</span>
            <span>Olá, <strong className="text-brand-red">{userName}</strong>!</span>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center justify-center gap-1.5 px-3 py-2 bg-brand-red text-white font-mono font-bold text-[10px] uppercase tracking-wider border-4 border-[#2F1F17] shadow-[2px_2px_0px_#2F1F17] hover:bg-red-700 active:translate-y-0.5 active:shadow-[1px_1px_0px_#2F1F17] transition-all"
            title="Sair da Conta"
          >
            <LogOut size={12} />
            <span>SAIR</span>
          </button>
        </div>
      </div>
    </header>
  );
};

