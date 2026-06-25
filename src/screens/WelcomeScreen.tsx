/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShieldAlert, Sparkles, Sword } from 'lucide-react';
import { PixelAvatar } from '../components/PixelAvatar';

interface WelcomeScreenProps {
  onLoginClick: () => void;
}

export const WelcomeScreen = ({ onLoginClick }: WelcomeScreenProps) => {
  return (
    <motion.div
      key="welcome"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -100 }}
      className="min-h-screen flex flex-col items-center justify-between p-6 md:p-12 relative overflow-hidden z-10 w-full select-none"
      id="welcome-screen"
    >
      {/* Tavern Door Pixel Art Background */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#2F1F17]">
        <svg 
          viewBox="0 0 200 200" 
          width="100%" 
          height="100%" 
          preserveAspectRatio="none" 
          style={{ imageRendering: 'pixelated', shapeRendering: 'crispEdges' }}
          className="absolute inset-0 w-full h-full opacity-80"
        >
          {/* Base Stone Wall */}
          <rect x="0" y="0" width="200" height="200" fill="#3D2E27" />
          
          {/* Pillars / Side Stones */}
          <rect x="0" y="0" width="35" height="200" fill="#2E211B" />
          <rect x="165" y="0" width="35" height="200" fill="#2E211B" />
          
          {/* Arched Door Frame / Opening with warm light glowing inside */}
          <path d="M 35 200 L 35 55 A 65 65 0 0 1 165 55 L 165 200 Z" fill="#FEE9CD" stroke="#1D120C" strokeWidth="4" />
          
          {/* Light glowing specks inside the tavern */}
          <rect x="60" y="100" width="12" height="4" fill="#FAD19D" opacity="0.6" />
          <rect x="120" y="130" width="16" height="4" fill="#FAD19D" opacity="0.6" />
          <rect x="80" y="160" width="14" height="4" fill="#FAD19D" opacity="0.6" />
          <rect x="140" y="90" width="8" height="3" fill="#FAD19D" opacity="0.6" />

          {/* Left Door Panel (Open wide to the left) */}
          <rect x="5" y="60" width="30" height="140" fill="#5C3317" stroke="#1D120C" strokeWidth="3" />
          <line x1="15" y1="60" x2="15" y2="200" stroke="#1D120C" strokeWidth="1.5" />
          <line x1="25" y1="60" x2="25" y2="200" stroke="#1D120C" strokeWidth="1.5" />
          <rect x="2" y="80" width="3" height="10" fill="#222" />
          <rect x="2" y="150" width="3" height="10" fill="#222" />

          {/* Right Door Panel (Open wide to the right) */}
          <rect x="165" y="60" width="30" height="140" fill="#5C3317" stroke="#1D120C" strokeWidth="3" />
          <line x1="175" y1="60" x2="175" y2="200" stroke="#1D120C" strokeWidth="1.5" />
          <line x1="185" y1="60" x2="185" y2="200" stroke="#1D120C" strokeWidth="1.5" />
          <rect x="195" y="80" width="3" height="10" fill="#222" />
          <rect x="195" y="150" width="3" height="10" fill="#222" />

          {/* Side Guild Flags / Banners hanging on the left and right pillars */}
          {/* Left Guild Flag (Crimson banner) */}
          <rect x="10" y="15" width="15" height="35" fill="#A63A2B" stroke="#1D120C" strokeWidth="1.5" />
          <polygon points="10,50 17.5,42 25,50" fill="#3D2E27" stroke="#1D120C" strokeWidth="1.5" />
          <line x1="17.5" y1="15" x2="17.5" y2="40" stroke="#D4AF37" strokeWidth="2" />
          <rect x="8" y="11" width="19" height="4" fill="#8B5A2B" stroke="#1D120C" strokeWidth="1" />

          {/* Right Guild Flag (Forest green banner) */}
          <rect x="175" y="15" width="15" height="35" fill="#2F593A" stroke="#1D120C" strokeWidth="1.5" />
          <polygon points="175,50 182.5,42 190,50" fill="#3D2E27" stroke="#1D120C" strokeWidth="1.5" />
          <line x1="182.5" y1="15" x2="182.5" y2="40" stroke="#D4AF37" strokeWidth="2" />
          <rect x="173" y="11" width="19" height="4" fill="#8B5A2B" stroke="#1D120C" strokeWidth="1" />

          {/* Pixel Battle Axe hanging on left wall (Machado) */}
          <line x1="15" y1="90" x2="25" y2="150" stroke="#704214" strokeWidth="2" strokeLinecap="round" />
          <path d="M 11 85 L 19 80 L 19 100 L 11 95 Z" fill="#708090" stroke="#1D120C" strokeWidth="1.5" strokeLinejoin="miter" />
          <path d="M 19 80 L 25 83 L 25 97 L 19 100 Z" fill="#D3D3D3" stroke="#1D120C" strokeWidth="1" />
        </svg>
        {/* Subtle warm overlay */}
        <div className="absolute inset-0 bg-yellow-900/10 z-0 pointer-events-none" />
      </div>

      <main className="flex flex-col items-center mt-12 z-10 w-full max-w-2xl">
        <div className="flex flex-col items-center mb-10">
          <div className="relative mb-2">
            <motion.div 
              initial={{ scale: 0.5, opacity: 0, rotate: -15 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="w-36 h-36 flex items-center justify-center relative select-none"
            >
              <div className="w-28 h-28 animate-bounce flex items-center justify-center">
                <PixelAvatar sprite="quati" className="scale-125 drop-shadow-[5px_5px_0px_#1D120C]" />
              </div>
            </motion.div>
          </div>
          
          <div className="flex flex-col items-center text-center space-y-2 mt-2">
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-4xl md:text-5xl font-serif text-[#A63A2B] tracking-tight leading-none text-center font-black [text-shadow:2px_2px_0px_#F5E6CA]"
            >
              🏰 CUIDADORES DE QUATI
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#FFF3E3] bg-[#2F1F17] border-4 border-[#1D120C] px-3 py-1 mt-1 shadow-[4px_4px_0px_#D4AF37]"
            >
              ★ ALIANÇA DE GUARDA DE QUATIS DO REINO ★
            </motion.p>
          </div>
        </div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center relative p-6 bg-[#F5E6CA] border-8 border-[#2F1F17] max-w-xl mx-auto shadow-[6px_6px_0px_#1D120C] select-none"
          id="parchment-welcome-box"
        >
          {/* Scroll Wooden rollers styling */}
          <div className="absolute top-[-8px] left-[-12px] right-[-12px] h-3 bg-[#8B5A2B] border-2 border-[#1D120C] rounded-sm" />
          <div className="absolute bottom-[-8px] left-[-12px] right-[-12px] h-3 bg-[#8B5A2B] border-2 border-[#1D120C] rounded-sm" />
          
          <h2 className="text-2xl md:text-3.5xl font-serif text-[#A63A2B] font-black uppercase tracking-wide leading-none mb-3 [text-shadow:1px_1px_0px_white]">
            📜 BEM-VINDO, AVENTUREIRO!
          </h2>
          <p className="text-xs md:text-sm font-mono text-[#2F1F17] leading-relaxed font-bold uppercase">
            Confie seu fiel companheiro aos melhores sitters do reino, suba de nível no clube de lealdade e viva jornadas seguras!
          </p>
        </motion.div>
      </main>

      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-sm z-10 flex flex-col items-center mb-16"
      >
        <button
          onClick={onLoginClick}
          id="login-button-trigger"
          className="group flex items-center justify-center gap-3 w-full py-4 bg-brand-green hover:bg-[#1E3F27] text-[#F5E6CA] font-mono font-black uppercase tracking-widest text-xs border-4 border-[#2F1F17] shadow-[6px_6px_0px_#2F1F17] transition-all hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_#2F1F17] active:translate-y-[2px] active:shadow-[2px_2px_0px_#2F1F17]"
        >
          <span>ENTRAR NA TAVERNA 🪵</span>
          <Sword size={14} className="animate-pulse" />
        </button>
      </motion.div>
    </motion.div>
  );
};

