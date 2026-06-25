/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Eye, 
  Settings, 
  X, 
  Check, 
  FileText, 
  Sparkles, 
  Circle,
  Minimize2,
  Bookmark
} from 'lucide-react';

export interface AccessibilityConfig {
  readableFonts: boolean;
  highContrast: boolean;
  enableRounded: boolean;
  largeText: boolean;
  reducedMotion: boolean;
}

const DEFAULT_CONFIG: AccessibilityConfig = {
  readableFonts: false,
  highContrast: false,
  enableRounded: false,
  largeText: false,
  reducedMotion: false,
};

export const AccessibilitySettings = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [config, setConfig] = useState<AccessibilityConfig>(() => {
    const saved = localStorage.getItem('cuidadores_de_quati_accessibility');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_CONFIG;
      }
    }
    return DEFAULT_CONFIG;
  });

  // Apply classes to root element when config changes
  useEffect(() => {
    const root = document.documentElement;
    
    // Persist
    localStorage.setItem('cuidadores_de_quati_accessibility', JSON.stringify(config));

    // 1. Readable Fonts
    if (config.readableFonts) {
      root.classList.add('readable-fonts');
    } else {
      root.classList.remove('readable-fonts');
    }

    // 2. High Contrast
    if (config.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }

    // 3. Enable Rounded Corners
    if (config.enableRounded) {
      root.classList.add('enable-rounded');
    } else {
      root.classList.remove('enable-rounded');
    }

    // 4. Large Text
    if (config.largeText) {
      root.classList.add('large-text');
    } else {
      root.classList.remove('large-text');
    }
  }, [config]);

  const toggleOption = (key: keyof AccessibilityConfig) => {
    setConfig(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleReset = () => {
    setConfig(DEFAULT_CONFIG);
  };

  return (
    <>
      {/* Accessibility Sticky Button - Bottom Left */}
      <div className="fixed bottom-6 left-6 z-50 pointer-events-none">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className="pointer-events-auto w-12 h-12 rounded-full bg-[#8B5A2B] hover:bg-[#A0522D] text-[#FFF3E3] flex items-center justify-center border-4 border-[#2F1F17] shadow-[2px_2px_0_rgba(0,0,0,0.15)] transition-colors focus:outline-none"
          title="Acessibilidade e Aparência"
          id="accessibility-floating-button"
        >
          <Settings size={20} className="animate-spin-slow" />
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4" id="accessibility-modal-overlay">
            {/* Backdrop blur overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-[#2F1F17]/70 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="bg-[#F5E6CA] border-8 border-[#2F1F17] p-6 shadow-2xl w-full max-w-md relative z-10"
              id="accessibility-container"
            >
              {/* Header */}
              <div className="flex justify-between items-center border-b-4 border-[#2F1F17]/20 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⚙️</span>
                  <div>
                    <h3 className="text-xs font-serif uppercase tracking-wider font-extrabold text-brand-red">
                      Acessibilidade
                    </h3>
                    <p className="text-[9px] font-mono text-brand-warm-dark/60 uppercase">Personalize sua experiência</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded bg-brand-red text-white border-2 border-[#2F1F17] hover:bg-red-700 transition-colors focus:outline-none"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Settings Body Options */}
              <div className="space-y-4">
                
                {/* 1. Readable Fonts */}
                <div className="flex items-center justify-between p-3.5 bg-white/50 border-2 border-[#2F1F17]/10 hover:bg-white transition-all">
                  <div className="space-y-1 text-left">
                    <span className="block text-[10px] font-mono uppercase font-black tracking-wide text-brand-warm-dark">
                      👁️ Fontes Super Legíveis
                    </span>
                    <span className="block text-[8px] text-brand-warm-dark/60 uppercase leading-normal">
                      Substitui fontes pixeladas e cursivas por fontes padrão limpas
                    </span>
                  </div>
                  <button
                    onClick={() => toggleOption('readableFonts')}
                    className={`w-12 h-6 border-2 border-[#2F1F17] relative flex items-center transition-colors focus:outline-none ${
                      config.readableFonts ? 'bg-brand-green' : 'bg-[#EADCC9]'
                    }`}
                  >
                    <span className={`absolute w-4 h-4 bg-[#FFF3E3] border-2 border-[#2F1F17] transition-all ${
                      config.readableFonts ? 'left-6' : 'left-0.5'
                    }`} />
                  </button>
                </div>

                {/* 2. Enable Rounded Corners */}
                <div className="flex items-center justify-between p-3.5 bg-white/50 border-2 border-[#2F1F17]/10 hover:bg-white transition-all">
                  <div className="space-y-1 text-left">
                    <span className="block text-[10px] font-mono uppercase font-black tracking-wide text-brand-warm-dark">
                      🌸 Bordas Arredondadas
                    </span>
                    <span className="block text-[8px] text-brand-warm-dark/60 uppercase leading-normal">
                      Ativa cantos redondos modernos e suaves em todo o app
                    </span>
                  </div>
                  <button
                    onClick={() => toggleOption('enableRounded')}
                    className={`w-12 h-6 border-2 border-[#2F1F17] relative flex items-center transition-colors focus:outline-none ${
                      config.enableRounded ? 'bg-brand-green' : 'bg-[#EADCC9]'
                    }`}
                  >
                    <span className={`absolute w-4 h-4 bg-[#FFF3E3] border-2 border-[#2F1F17] transition-all ${
                      config.enableRounded ? 'left-6' : 'left-0.5'
                    }`} />
                  </button>
                </div>

                {/* 3. High Contrast Mode */}
                <div className="flex items-center justify-between p-3.5 bg-white/50 border-2 border-[#2F1F17]/10 hover:bg-white transition-all">
                  <div className="space-y-1 text-left">
                    <span className="block text-[10px] font-mono uppercase font-black tracking-wide text-brand-warm-dark">
                      🌓 Alto Contraste de Cores
                    </span>
                    <span className="block text-[8px] text-brand-warm-dark/60 uppercase leading-normal">
                      Aplica fundo preto e textos de alto destaque visual
                    </span>
                  </div>
                  <button
                    onClick={() => toggleOption('highContrast')}
                    className={`w-12 h-6 border-2 border-[#2F1F17] relative flex items-center transition-colors focus:outline-none ${
                      config.highContrast ? 'bg-brand-green' : 'bg-[#EADCC9]'
                    }`}
                  >
                    <span className={`absolute w-4 h-4 bg-[#FFF3E3] border-2 border-[#2F1F17] transition-all ${
                      config.highContrast ? 'left-6' : 'left-0.5'
                    }`} />
                  </button>
                </div>

                {/* 4. Large Text */}
                <div className="flex items-center justify-between p-3.5 bg-white/50 border-2 border-[#2F1F17]/10 hover:bg-white transition-all">
                  <div className="space-y-1 text-left">
                    <span className="block text-[10px] font-mono uppercase font-black tracking-wide text-brand-warm-dark">
                      🔎 Aumentar Letras (Zoom)
                    </span>
                    <span className="block text-[8px] text-brand-warm-dark/60 uppercase leading-normal">
                      Amplia a escala do texto para facilitar a leitura
                    </span>
                  </div>
                  <button
                    onClick={() => toggleOption('largeText')}
                    className={`w-12 h-6 border-2 border-[#2F1F17] relative flex items-center transition-colors focus:outline-none ${
                      config.largeText ? 'bg-brand-green' : 'bg-[#EADCC9]'
                    }`}
                  >
                    <span className={`absolute w-4 h-4 bg-[#FFF3E3] border-2 border-[#2F1F17] transition-all ${
                      config.largeText ? 'left-6' : 'left-0.5'
                    }`} />
                  </button>
                </div>

              </div>

              {/* Actions Footer */}
              <div className="mt-6 pt-4 border-t-2 border-[#2F1F17]/20 flex gap-2">
                <button
                  onClick={handleReset}
                  className="flex-1 py-2 bg-[#EADCC9] border-4 border-[#2F1F17] text-brand-warm-dark hover:bg-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-[2px_2px_0px_#2F1F17] active:translate-y-0.5 active:shadow-[1px_1px_0px_#2F1F17] transition-all"
                >
                  Restaurar Padrão
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex-1 py-2 bg-[#1b5e20] text-white border-4 border-[#2F1F17] hover:bg-emerald-700 text-[10px] font-mono font-bold uppercase tracking-wider shadow-[2px_2px_0px_#2F1F17] active:translate-y-0.5 active:shadow-[1px_1px_0px_#2F1F17] transition-all"
                >
                  Confirmar
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
