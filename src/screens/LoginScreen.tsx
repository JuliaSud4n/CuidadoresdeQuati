/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, Eye, EyeOff, Chrome, Facebook, Instagram, ChevronLeft, Sword } from 'lucide-react';

interface LoginScreenProps {
  onBack: () => void;
  onRegisterClick: () => void;
  onSuccess: () => void;
}

export const LoginScreen = ({ onBack, onRegisterClick, onSuccess }: LoginScreenProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showSocialPopup, setShowSocialPopup] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSuccess();
  };

  return (
    <motion.div
      key="login"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      className="min-h-screen flex flex-col items-center p-6 md:p-12 relative z-10 w-full select-none"
      id="login-screen"
    >
      <header className="w-full flex items-center justify-between mb-8 md:mb-12 max-w-lg mx-auto">
        <button 
          onClick={onBack}
          className="p-2.5 bg-[#8B5A2B] border-4 border-[#2F1F17] text-white hover:bg-amber-950 transition-all shadow-[2px_2px_0px_#2F1F17] group active:translate-y-0.5 active:shadow-[1px_1px_0px_#2F1F17]"
          id="back-button"
        >
          <ChevronLeft size={18} className="transition-transform group-hover:-translate-x-0.5" />
        </button>
        <div className="flex flex-col items-end">
          <span className="text-lg font-serif text-brand-red leading-none uppercase">
            🏰 Cuidadores de <span className="text-brand-green">Quati</span>
          </span>
          <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-brand-warm-dark/50 mt-1">SESSÃO</span>
        </div>
      </header>

      <main className="w-full max-w-sm mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-[#F5E6CA] border-8 border-[#2F1F17] p-6 md:p-8 shadow-[6px_6px_0px_rgba(0,0,0,0.15)] relative"
        >
          {/* Castelo Details */}
          <div className="absolute top-0 left-4 right-4 h-2 bg-[#2F1F17] flex justify-between">
            <div className="w-3 h-2 bg-[#2F1F17] -mt-1" />
            <div className="w-3 h-2 bg-[#2F1F17] -mt-1" />
            <div className="w-3 h-2 bg-[#2F1F17] -mt-1" />
          </div>

          <h2 className="text-2xl font-serif mb-6 text-center text-brand-warm-dark mt-2 uppercase">ENTRAR NA TAVERNA</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4" id="login-form">
            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase font-bold tracking-wider text-brand-warm-dark/60 ml-1">E-mail de Aventureiro</label>
              <div className="relative group">
                <input 
                  type="email" 
                  placeholder="exemplo@reino.com"
                  className="w-full pl-10 pr-4 py-3 bg-[#EADCC9] border-4 border-[#2F1F17] text-brand-warm-dark font-mono text-xs rounded-none outline-none focus:bg-white transition-all shadow-inner"
                  id="email-input"
                  required
                />
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2F1F17]/50" size={14} />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase font-bold tracking-wider text-brand-warm-dark/60 ml-1">Palavra-Chave (Senha)</label>
              <div className="relative group">
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  placeholder="Sua senha secreta"
                  className="w-full pl-10 pr-12 py-3 bg-[#EADCC9] border-4 border-[#2F1F17] text-brand-warm-dark font-mono text-xs rounded-none outline-none focus:bg-white transition-all shadow-inner"
                  id="password-input"
                  required
                />
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2F1F17]/50" size={14} />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-[#2F1F17] hover:text-brand-red transition-colors"
                  id="toggle-password"
                >
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <a href="#forgot" className="text-[9px] font-mono uppercase font-black tracking-wider text-brand-red hover:underline" id="forgot-password-link">
                Esqueci Pergaminho
              </a>
            </div>

            <button 
              type="submit"
              className="w-full py-3.5 bg-brand-red hover:bg-red-800 text-white font-mono font-bold uppercase tracking-widest border-4 border-[#2F1F17] shadow-[3px_3px_0px_#2F1F17] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_#2F1F17] active:translate-y-[1px] active:shadow-[1px_1px_0px_#2F1F17] transition-all text-xs flex items-center justify-center gap-2 mt-2"
              id="submit-login"
            >
              <span>INICIAR JORNADA</span>
              <Sword size={12} />
            </button>
          </form>

          <div className="mt-6 text-center">
            <button 
              type="button"
              onClick={onRegisterClick}
              className="text-[9px] font-mono uppercase font-bold tracking-wider text-brand-warm-dark/60 hover:text-brand-red transition-all cursor-pointer inline-block w-full focus:outline-none"
              id="register-link"
            >
              Não possui escudo? <span className="underline font-bold text-brand-warm-dark">Criar nova conta</span>
            </button>
          </div>

          <div className="mt-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-1 flex-1 bg-[#2F1F17]" />
              <span className="text-[8px] font-mono uppercase font-black tracking-widest text-[#2F1F17]/40">INÍCIO PELA TAVERN</span>
              <div className="h-1 flex-1 bg-[#2F1F17]" />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setShowSocialPopup(true)}
                className="flex items-center justify-center p-3.5 bg-[#EADCC9] border-4 border-[#2F1F17] shadow-[2px_2px_0px_#2F1F17] hover:bg-white transition-all text-sm cursor-pointer"
                title="Google"
                id="google-login"
              >
                🌐
              </button>
              <button
                type="button"
                onClick={() => setShowSocialPopup(true)}
                className="flex items-center justify-center p-3.5 bg-[#EADCC9] border-4 border-[#2F1F17] shadow-[2px_2px_0px_#2F1F17] hover:bg-white transition-all text-sm cursor-pointer"
                title="Facebook"
                id="facebook-login"
              >
                🛡️
              </button>
              <button
                type="button"
                onClick={() => setShowSocialPopup(true)}
                className="flex items-center justify-center p-3.5 bg-[#EADCC9] border-4 border-[#2F1F17] shadow-[2px_2px_0px_#2F1F17] hover:bg-white transition-all text-sm cursor-pointer"
                title="Instagram"
                id="instagram-login"
              >
                📸
              </button>
            </div>
          </div>
        </motion.div>
      </main>

      <AnimatePresence>
        {showSocialPopup && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#F5E6CA] border-8 border-[#2F1F17] p-6 max-w-sm w-full text-center shadow-[8px_8px_0px_rgba(0,0,0,0.3)] relative"
            >
              {/* Castelo Details */}
              <div className="absolute top-0 left-4 right-4 h-2 bg-[#2F1F17] flex justify-between">
                <div className="w-3 h-2 bg-[#2F1F17] -mt-1" />
                <div className="w-3 h-2 bg-[#2F1F17] -mt-1" />
                <div className="w-3 h-2 bg-[#2F1F17] -mt-1" />
              </div>

              <div className="text-3xl mb-3 mt-2">📜</div>
              <h3 className="text-sm font-mono uppercase font-black text-brand-red mb-3">AVISO DA GUILDA</h3>
              <p className="text-[10px] font-mono text-brand-warm-dark font-bold leading-relaxed uppercase mb-5">
                desculpe, atualmente não podemos conectar a essas plataformas devido a legislações
              </p>
              
              <button
                type="button"
                onClick={() => setShowSocialPopup(false)}
                className="px-6 py-2 bg-brand-red hover:bg-red-800 text-white font-mono font-bold uppercase text-[10px] border-4 border-[#2F1F17] shadow-[2px_2px_0px_#2F1F17] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
                id="close-social-popup"
              >
                Retornar
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

