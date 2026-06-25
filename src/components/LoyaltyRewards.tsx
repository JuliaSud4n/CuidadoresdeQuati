/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Gift, 
  Sparkles, 
  Check, 
  Lock, 
  TrendingUp, 
  X, 
  Coins, 
  Calendar,
  Heart
} from 'lucide-react';

interface LoyaltyRewardsProps {
  xp: number;
  onAddSimulatedXp: () => void;
}

export interface LoyaltyRewardItem {
  id: string;
  xpRequired: number;
  title: string;
  description: string;
  icon: string;
  claimed: boolean;
  type: string;
}

export const LoyaltyRewards = ({ xp, onAddSimulatedXp }: LoyaltyRewardsProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [claimedRewards, setClaimedRewards] = useState<string[]>([]);

  // Configure rewarding milestones as requested (accessories, toy, grooming discount, organic gourmet pet treat)
  const milestones: LoyaltyRewardItem[] = [
    { 
      id: 'acc_1', 
      xpRequired: 100, 
      title: 'Kit Enfeite de Gravatinha Charmosa', 
      description: 'Lenço premium estilizado com gravata ou lacinho para deixar seu pet impecável.', 
      icon: '🎀', 
      claimed: false,
      type: 'Acessório'
    },
    { 
      id: 'toy_1', 
      xpRequired: 250, 
      title: 'Brinquedo Mordedor de Cenoura Resistente', 
      description: 'Feito de borracha atóxica ecologicamente correta para aliviar ansiedade.', 
      icon: '🥕', 
      claimed: false,
      type: 'Brinquedo'
    },
    { 
      id: 'groom_15', 
      xpRequired: 450, 
      title: 'Banho & Tosa com 25% OFF', 
      description: 'Cupom de desconto válido em qualquer pet shop certificado parceiro dos Cuidadores de Quati.', 
      icon: '✂️', 
      claimed: false,
      type: 'Desconto'
    },
    { 
      id: 'treat_lux', 
      xpRequired: 650, 
      title: 'Lata de Petisco Gourmet Natural de Cordeiro', 
      description: 'Alimento úmido hipoalergênico e extremamente saboroso para recompensar seu amigo.', 
      icon: '🥩', 
      claimed: false,
      type: 'Petisco'
    },
    { 
      id: 'telemed_free', 
      xpRequired: 900, 
      title: 'Consulta de Telemedicina Veterinária Grátis', 
      description: 'Uma consulta completa online por chamada de vídeo com veterinário qualificado.', 
      icon: '🩺', 
      claimed: false,
      type: 'Saúde'
    }
  ];

  // Title rank based on total experience accumulated
  const getRankInfo = (currentXp: number) => {
    if (currentXp >= 900) return { title: 'Lendário Protetor de Patas 👑', color: 'text-violet-600 border-violet-200 bg-violet-50' };
    if (currentXp >= 650) return { title: 'Herói de Ouro Reluzente 🥇', color: 'text-amber-600 border-amber-200 bg-amber-50' };
    if (currentXp >= 450) return { title: 'Fiel Auxiliar Prata 🥈', color: 'text-slate-600 border-slate-200 bg-slate-50' };
    if (currentXp >= 250) return { title: 'Explorador de Bronze 🥉', color: 'text-amber-800 border-orange-200 bg-orange-50' };
    if (currentXp >= 100) return { title: 'Aventureiro Iniciante 🐾', color: 'text-emerald-700 border-emerald-200 bg-emerald-50' };
    return { title: 'Baús Lendários do Reino', color: 'text-brand-warm-dark/70 border-brand-warm-dark/10 bg-white/70' };
  };

  const currentRank = getRankInfo(xp);

  // Simple next milestone calculation
  const nextMilestone = milestones.find(m => xp < m.xpRequired) || milestones[milestones.length - 1];
  const progressToNext = nextMilestone 
    ? Math.min(Math.round((xp / nextMilestone.xpRequired) * 100), 100)
    : 100;

  const handleClaimReward = (id: string, name: string) => {
    if (claimedRewards.includes(id)) return;
    setClaimedRewards(prev => [...prev, id]);
    alert(`🎉 Excelente! Você resgatou seu prêmio: "${name}"!\nO código do seu cupom e as instruções de envio do presente físico foram enviados para seu e-mail cadastrado.`);
  };

  return (
    <>
      {/* FLOATING ACTION BUTTON - BOTTOM RIGHT */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              className="bg-brand-red flex items-center gap-2 p-1 pl-4 pr-1 rounded-full shadow-2xl border-4 border-white pointer-events-auto"
            >
              <div className="flex flex-col text-right">
                <span className="text-[10px] font-black uppercase text-white tracking-widest leading-none">Baús Lendários</span>
                <span className="text-[9px] font-mono text-brand-yellow-pastel font-extrabold mt-0.5 leading-none">
                  Lvl {Math.floor(xp / 200) + 1} • {xp} XP
                </span>
              </div>
              <button
                onClick={() => setIsOpen(true)}
                className="w-12 h-12 rounded-full bg-brand-yellow-pastel text-brand-red flex items-center justify-center transition-transform hover:scale-110 active:scale-95 text-xl relative border-2 border-[#2F1F17]"
                title="Baús Lendários & Prêmios"
                id="loyalty-floating-trigger"
              >
                📦
                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* LOYALTY CARD EXPANDED DRAWER/MODAL */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 overflow-y-auto">
            {/* Backdrop filter overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-brand-warm-dark/45 backdrop-blur-sm"
            />

            {/* Main Panel Content Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              className="relative w-full max-w-lg bg-brand-yellow-pastel border-4 border-white rounded-[3.5rem] shadow-2xl p-6 md:p-8 overflow-hidden my-8"
              id="loyalty-expanded-panel"
            >
              {/* Confetti or decoration patterns */}
              <div className="absolute top-0 right-0 p-8 text-7xl opacity-10 select-none pointer-events-none">
                📦
              </div>

               {/* Header Title with quick Close Button */}
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-4xl bg-white w-14 h-14 rounded-2xl flex items-center justify-center border border-brand-red/10 shadow-md">
                    📦
                  </span>
                  <div>
                    <h3 className="text-2xl font-serif italic text-brand-warm-dark leading-none">Baús Lendários</h3>
                    <span className="text-[9px] font-black uppercase text-brand-red tracking-wider block mt-1.5">
                      Fidelidade, Descontos & Brindes Reais
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-2.5 bg-brand-warm-dark/5 hover:bg-brand-red hover:text-white rounded-full transition-colors text-brand-warm-dark"
                >
                  <X size={16} />
                </button>
              </div>

              {/* XP Rank Badge and Progression metrics */}
              <div className="bg-white/70 border border-brand-warm-dark/5 rounded-3xl p-5 mb-6 space-y-4 shadow-sm">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-brand-warm-dark/50 block font-black">Patente Atual do Tutor</span>
                    <span className={`text-xs font-extrabold px-3 py-1 rounded-full border inline-block mt-1 ${currentRank.color}`}>
                      {currentRank.title}
                    </span>
                  </div>
                  <div className="text-right sm:text-right">
                    <span className="text-[9px] uppercase tracking-wider text-brand-warm-dark/50 block font-black">Total Acumulado</span>
                    <span className="text-xl font-bold text-brand-green font-mono">{xp} XP</span>
                  </div>
                </div>

                {/* Progress Bar & next goal pointer */}
                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between items-center text-[10px] font-extrabold text-brand-warm-dark/70">
                    <span className="flex items-center gap-1">
                      <TrendingUp size={12} className="text-brand-green" />
                      Até a próxima recompensa
                    </span>
                    <span>{xp} / {nextMilestone?.xpRequired || 1000} XP</span>
                  </div>
                  
                  <div className="w-full bg-brand-warm-dark/10 h-3 rounded-full overflow-hidden p-0.5 shadow-inner">
                    <div 
                      className="bg-brand-green h-full rounded-full transition-all duration-700 relative overflow-hidden"
                      style={{ width: `${progressToNext}%` }}
                    >
                      <span className="absolute inset-0 bg-white/10 animate-[pulse_1.5s_infinite]" />
                    </div>
                  </div>

                  <p className="text-[10px] text-brand-warm-dark/65 font-medium leading-relaxed italic">
                    {xp < 900 
                      ? `Você está a apenas ${nextMilestone.xpRequired - xp} XP de liberar "${nextMilestone.title}" para o seu amiguinho!`
                      : 'Parabéns! Você alcançou o nível supremo de cuidados de Baús Lendários!'
                    }
                  </p>
                </div>
              </div>

              {/* TIMELINE OF GIFTS & MILESTONES */}
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1 scrollbar-thin mb-6">
                <span className="text-[10px] uppercase font-black text-brand-warm-dark/50 tracking-widest block mb-2 px-1">Linha do Tempo de Prêmios</span>
                
                <div className="relative border-l-2 border-brand-warm-dark/10 ml-5 space-y-4 pl-6">
                  {milestones.map((milestone) => {
                    const isUnlocked = xp >= milestone.xpRequired;
                    const isClaimed = claimedRewards.includes(milestone.id);

                    return (
                      <div key={milestone.id} className="relative z-10">
                        {/* Timeline absolute node locator */}
                        <div className={`absolute -left-[35px] top-1.5 w-6 h-6 rounded-full flex items-center justify-center text-xs border-2 shadow-sm ${
                          isUnlocked 
                            ? 'bg-brand-green border-white text-white' 
                            : 'bg-white border-brand-warm-dark/15 text-brand-warm-dark/45'
                        }`}>
                          {isUnlocked ? <Check size={12} className="stroke-[3]" /> : <Lock size={10} />}
                        </div>

                        {/* Gift details card wrapper */}
                        <div className={`p-4 rounded-2xl border transition-all ${
                          isUnlocked 
                            ? 'bg-white border-brand-green/20 hover:border-brand-green' 
                            : 'bg-white/40 border-transparent opacity-65'
                        }`}>
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span className="text-2xl p-1 bg-brand-yellow-pastel/55 rounded-xl block shadow-sm border border-brand-yellow-pastel">{milestone.icon}</span>
                              <div>
                                <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full tracking-wider ${
                                  isUnlocked ? 'bg-brand-green/10 text-brand-green' : 'bg-brand-warm-dark/5 text-brand-warm-dark/60'
                                }`}>
                                  {milestone.type} • {milestone.xpRequired} XP
                                </span>
                                <h4 className="text-xs font-bold text-brand-warm-dark mt-1 leading-normal">
                                  {milestone.title}
                                </h4>
                              </div>
                            </div>

                            {/* Reward interaction action button */}
                            {isUnlocked ? (
                              <button
                                onClick={() => handleClaimReward(milestone.id, milestone.title)}
                                disabled={isClaimed}
                                className={`px-3 py-1.5 text-[10px] uppercase font-black tracking-wider rounded-xl transition-all ${
                                  isClaimed 
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                                    : 'bg-brand-red hover:bg-brand-red/90 text-white shadow-md hover:scale-105 active:scale-95'
                                }`}
                              >
                                {isClaimed ? 'Resgatado' : 'Resgatar'}
                              </button>
                            ) : (
                              <span className="text-[10px] text-brand-warm-dark/45 font-mono font-bold leading-normal">
                                Bloqueado
                              </span>
                            )}
                          </div>
                          
                          <p className="text-[10px] text-brand-warm-dark/70 leading-relaxed mt-2 pl-1.5 border-l-2 border-brand-yellow-pastel">
                            {milestone.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* XP HOW TO GAIN / EARN INFORMATION FOOTER PANEL */}
              <div className="bg-brand-green/15 border border-brand-green/20 rounded-3xl p-4 text-xs font-semibold text-brand-warm-dark space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">💰</span>
                  <h4 className="text-brand-green uppercase font-black text-[10px] tracking-wider">Como funciona o Pagamento & XP?</h4>
                </div>
                <p className="text-[11px] leading-relaxed text-brand-warm-dark/95">
                  Ao agendar uma hospedagem, você realiza um pagamento real via **Pix**, **Cartão de Crédito** ou **Boleto**. De forma instantânea, após a confirmação da transação com dinheiro real, o cuidador é alertado, o chat de atendimento é aberto e você ganha **+50 XP** por transação!
                </p>

                {/* Quick Simulation Trigger block */}
                <div className="pt-2 border-t border-brand-green/20 flex flex-col sm:flex-row items-center justify-between gap-2">
                  <span className="text-[10px] text-brand-warm-dark/60 font-medium italic">Quer testar o acúmulo de XP agora?</span>
                  
                  <button
                    onClick={() => {
                      onAddSimulatedXp();
                      // Play dynamic cute sounds alerts
                    }}
                    className="flex items-center gap-1 px-3.5 py-1.5 bg-brand-green hover:bg-emerald-700 text-white text-[9px] font-black uppercase tracking-wider rounded-xl shadow-md transition-transform active:scale-95"
                  >
                    <Sparkles size={11} className="animate-spin" />
                    Simular +50 XP
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
