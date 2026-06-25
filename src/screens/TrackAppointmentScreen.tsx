/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, 
  MapPin, 
  MessageSquare, 
  Send, 
  PhoneCall, 
  Check, 
  AlertTriangle, 
  Sparkles, 
  Plus,
  Play,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { Booking, TrackerStep, TrackerMessage } from '../types';
import { PetCareDiary } from '../components/PetCareDiary';
import { PixelAvatar } from '../components/PixelAvatar';

interface TrackAppointmentScreenProps {
  activeBooking: Booking | null;
  onSitterFindClick: () => void;
  onCompleteBooking: (bookingId: string) => void;
  onStartSimulatedBooking?: () => void;
}

export const TrackAppointmentScreen = ({
  activeBooking,
  onSitterFindClick,
  onCompleteBooking,
  onStartSimulatedBooking
}: TrackAppointmentScreenProps) => {
  const [messages, setMessages] = useState<TrackerMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [steps, setSteps] = useState<TrackerStep[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to chat end when messages change
  useEffect(() => {
    const timer = setTimeout(() => {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
    return () => clearTimeout(timer);
  }, [messages.length]);
  const [progressVal, setProgressVal] = useState(0);
  const [showConfirmFinish, setShowConfirmFinish] = useState(false);
  const [showSOSAlert, setShowSOSAlert] = useState(false);

  // Suggested pre-made quick messages for high-quality interactions in RPG style
  const SUGGESTED_QUESTIONS = [
    'Revelai-me pelo Oráculo: como estão as feras sob vossa tutela agora? 🔮',
    'Beberam do Banquete Sagrado e dos elixires? 🥣✨',
    'Travaram batalhas de treino e caminhadas pelas terras? ⚔️',
    'Invoque runas visuais (fotos) ricas de seus rostos heróicos! 📸✨'
  ];

  // Load state from active booking or setup standard defaults
  useEffect(() => {
    if (activeBooking) {
      // Default initial steps in high-fantasy wizard theme
      setSteps(
        activeBooking.trackerSteps || [
          { id: '1', title: 'Invocação do Guardião & Portal', description: 'O Mago de Elite cruzou os portões da taverna pontualmente, selando o início do ritual de acolhimento!', time: '10:00', done: true, active: false, emoji: '🚶' },
          { id: '2', title: 'Banquete Sagrado & Elixires', description: 'Porções mágicas de ração e sacramentos foram devidamente servidas às feras.', time: '11:15', done: true, active: false, emoji: '🥣' },
          { id: '3', title: 'Expedição pelas Terras Altas', description: 'Uma jornada heróica de exploração sob os ventos do reino, com treinos de velocidade e esferas.', time: '12:30', done: false, active: true, emoji: '🦮' },
          { id: '4', title: 'Dormitório Arcano & Purificação', description: 'Repouso dos guerreiros sob o brilho suave de velas com escovação especial para revigorar a aura.', time: '14:00', done: false, active: false, emoji: '💤' },
        ]
      );

      // Default messages pool in epic wizard roleplay
      setMessages(
        activeBooking.trackerMessages || [
          { id: 'm1', sender: 'cuidador', text: `Saudações, nobre aliado! O Portal foi aberto e as vossas feras sagradas já me aceitaram como seu guardião temporário. Seus rabos balançam feito chamas divinas! 🧙‍♂️🪄✨`, time: '10:05' },
          { id: 'm2', sender: 'cuidador', text: `O Banquete Sagrado foi completado com louvor! O elixir de energia foi absorvido e agora eles se preparam para cruzar as colinas do reino na jornada da tarde. 🏆`, time: '11:20' }
        ]
      );
    }
  }, [activeBooking]);

  // Handle auto progress styling based on completed steps
  useEffect(() => {
    if (steps.length > 0) {
      const completedCount = steps.filter(s => s.done).length;
      setProgressVal(Math.round((completedCount / steps.length) * 100));
    }
  }, [steps]);

  // Cycle / click steps to simulate live updates
  const handleToggleStep = (stepId: string) => {
    setSteps(prev => {
      const updated = prev.map(s => {
        if (s.id === stepId) {
          const wasDone = s.done;
          return { ...s, done: !wasDone, active: wasDone };
        }
        return s;
      });
      return updated;
    });
  };

  // Automated chatbot to simulate organic, caring replies in high-fantasy wizard dialogue style
  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim() || !activeBooking) return;

    const userMsg: TrackerMessage = {
      id: `u-${Date.now()}`,
      sender: 'dono',
      text: textToSend,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // Generate responsive reply from sitter
    setTimeout(() => {
      let responseText = '';
      const lowercase = textToSend.toLowerCase();

      if (lowercase.includes('como') || lowercase.includes('pet') || lowercase.includes('ora') || lowercase.includes('agora')) {
        responseText = `Pela bola de cristal, vejo que estão perfeitamente saudáveis e cheios de vitalidade! As feras sagradas repousam felizes conjurando ronrons sob o meu cajado mágico! 🔮🐈🐕💨`;
      } else if (lowercase.includes('comeu') || lowercase.includes('sachê') || lowercase.includes('ração') || lowercase.includes('elix') || lowercase.includes('🥣') || lowercase.includes('banquete')) {
        responseText = `Sim, de fato, devoraram o Banquete Sagrado da Aliança por completo! O caldeirão de comilança está limpo e límpido como as nascentes da montanha! 🥣🐉`;
      } else if (lowercase.includes('brincar') || lowercase.includes('passeio') || lowercase.includes('batalh') || lowercase.includes('🦮')) {
        responseText = `Concluímos um grandioso treino de expedição no bosque! Enfrentamos a lendária fera da bolinha de borracha e hoje saímos vitoriosos! Agora, descansamos à sombra do carvalho sagrado. 🌳🛡️`;
      } else if (lowercase.includes('foto') || lowercase.includes('fotinhas') || lowercase.includes('runa') || lowercase.includes('📸')) {
        responseText = `Sim, nobre mago! Conjuguei as runas visuais na galeria rúnica da guilda! Contemplem o olhar triunfal de suas fiéis e divinas criaturas! 📸⚡🤴`;
      } else {
        responseText = `A aura de vossos companheiros emana puro poder! Continuo guardando a integridade das criaturas com meus selos ancestrais de proteção pet. Qualquer comando adicional, basta invocar aos ventos! 🪄💫🌾`;
      }

      const sitterMsg: TrackerMessage = {
        id: `s-${Date.now()}`,
        sender: 'cuidador',
        text: responseText,
        time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, sitterMsg]);
    }, 1500);
  };

  // Simulated Emergency Button
  const handleSOS = () => {
    setShowSOSAlert(true);
  };

  if (!activeBooking) {
    return (
      <div className="w-full flex justify-center py-10 px-4" id="empty-tracker">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl bg-[#F5E6CA] border-8 border-[#2F1F17] p-8 md:p-12 text-center shadow-[6px_6px_0px_rgba(0,0,0,0.15)] space-y-6 flex flex-col items-center relative"
        >
          {/* Battlements decorative header */}
          <div className="absolute top-0 left-6 right-6 h-2 bg-[#2F1F17] flex justify-between">
            <div className="w-3 h-2 bg-[#2F1F17]" />
            <div className="w-3 h-2 bg-[#2F1F17]" />
            <div className="w-3 h-2 bg-[#2F1F17]" />
          </div>

          <div className="w-20 h-20 bg-[#8B5A2B] border-4 border-[#2F1F17] text-white flex items-center justify-center shadow-[3px_3px_0px_#2F1F17] mb-2 font-mono">
            <span className="text-4xl text-yellow-100">📜</span>
          </div>

          <h2 className="text-xl md:text-2xl font-serif text-brand-warm-dark uppercase tracking-wide">
            Sem Hospedagem Ativa
          </h2>
          
          <div className="w-16 h-1.5 bg-[#2F1F17]" />

          <p className="text-brand-warm-dark/80 text-xs font-mono leading-relaxed max-w-md">
            Vosso pergaminho está em branco! Nenhuma fera indomável está sob os cuidados da nossa Guilda de Guardiões neste momento. Encontre um anfitrião tutor ideal perto da sua taberna!
          </p>

          <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md pt-2">
            <button
              onClick={onSitterFindClick}
              className="flex-1 py-3.5 bg-brand-red text-[#F5E6CA] font-mono uppercase tracking-widest text-[10px] border-4 border-[#2F1F17] shadow-[3px_3px_0px_#2F1F17] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_#2F1F17] active:translate-y-[1px] active:shadow-[1px_1px_0px_#2F1F17] transition-all"
            >
              🧙‍♂️ Buscar Guardiões
            </button>

            {onStartSimulatedBooking && (
              <button
                onClick={onStartSimulatedBooking}
                className="flex-1 py-3.5 bg-brand-green text-[#F5E6CA] font-mono uppercase tracking-widest text-[10px] border-4 border-[#2F1F17] shadow-[3px_3px_0px_#2F1F17] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_#2F1F17] active:translate-y-[1px] active:shadow-[1px_1px_0px_#2F1F17] transition-all"
                title="Cria um agendamento de teste ativo instantaneamente"
              >
                ⚡ Simular Hospedagem
              </button>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  const { sitter, pets } = activeBooking;

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-10 space-y-8 animate-fade-in" id="active-tracker-page">
      {/* Tracker Overview Banner */}
      <div className="bg-[#F5E6CA] border-8 border-[#2F1F17] p-6 md:p-8 shadow-[6px_6px_0px_rgba(0,0,0,0.15)] flex flex-col md:flex-row justify-between items-center gap-6 relative">
        <div className="absolute top-0 left-6 right-6 h-2 bg-[#2F1F17] flex justify-between">
          <div className="w-3 h-2 bg-[#2F1F17]" />
          <div className="w-3 h-2 bg-[#2F1F17]" />
        </div>

        <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
          <div className="relative">
            <span className="text-4xl bg-[#8B5A2B] border-4 border-[#2F1F17] w-20 h-20 rounded-none p-1.5 flex items-center justify-center shadow-[3px_3px_0px_rgba(0,0,0,0.15)]">
              <PixelAvatar sprite={sitter.avatar} />
            </span>
            <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-[#2F1F17] rounded-none animate-ping" />
            <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-[#2F1F17]" />
          </div>
          <div>
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <h1 className="text-xl font-serif text-brand-warm-dark uppercase tracking-wide">CUIDADO EM TEMPO REAL</h1>
              <span className="text-[9px] bg-brand-red text-white border-2 border-[#2F1F17] font-mono font-bold px-2 py-0.5 uppercase tracking-wider animate-pulse">VIVO</span>
            </div>
            <p className="text-xs font-mono text-brand-warm-dark/80 mt-1">
              Guardião: <span className="text-brand-green font-bold">{sitter.nome}</span> • Atendendo a:{' '}
              <span className="text-brand-red font-bold">{pets.map(p => p.nome).join(', ')}</span>
            </p>
          </div>
        </div>

        {/* Mini progress bar & Complete Booking Button */}
        <div className="flex flex-col items-center md:items-end gap-3 w-full md:w-auto">
          <div className="w-full md:w-64 bg-[#EADCC9] border-4 border-[#2F1F17] p-3 text-left">
            <div className="flex justify-between text-[9px] font-mono font-black tracking-wider text-brand-warm-dark/70 mb-1.5 uppercase">
              <span>CRONOGRAMA</span>
              <span className="text-brand-green font-bold">{progressVal}% FEITO</span>
            </div>
            <div className="w-full bg-white/50 h-3.5 border-2 border-[#2F1F17] overflow-hidden p-0.5">
              <div 
                className="bg-brand-green h-full transition-all duration-500"
                style={{ width: `${progressVal}%` }}
              />
            </div>
          </div>

          <button
            onClick={() => setShowConfirmFinish(true)}
            className="w-full md:w-auto px-6 py-2.5 bg-brand-green hover:bg-emerald-800 text-[#F5E6CA] font-mono font-bold uppercase tracking-widest text-[10px] border-4 border-[#2F1F17] shadow-[3px_3px_0px_#2F1F17] hover:translate-y-[-1.5px] hover:shadow-[4px_4px_0px_#2F1F17] active:translate-y-[1.5px] active:shadow-[1px_1px_0px_#2F1F17] transition-all text-center"
          >
            FINALIZAR AGENDAMENTO ➔
          </button>
        </div>
      </div>

      {/* INDIVIDUAL PET CARDS - CAREGIVER & TUTOR FEED TIMELINE */}
      <PetCareDiary activeBooking={activeBooking} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Cronograma / Live Timeline Checklist */}
        <div className="lg:col-span-7 bg-white/40 backdrop-blur-md border border-white/60 rounded-[3.5rem] p-6 md:p-8 shadow-xl space-y-6">
          <div>
            <h2 className="text-2xl font-serif italic text-brand-warm-dark flex items-center gap-2">
              📋 Cronograma de Atividades
            </h2>
            <p className="text-[10px] text-brand-warm-dark/70 font-semibold uppercase tracking-wider mt-1">
              Clique nos círculos para simular marcos adicionais ou editá-los!
            </p>
          </div>

          {/* Sitter Check-in status messages */}
          <div className="space-y-4">
            {steps.map((step) => (
              <div 
                key={step.id} 
                className={`relative flex items-start gap-4 p-4 rounded-3xl transition-all border ${
                  step.done 
                    ? 'bg-white/80 border-brand-green/20 opacity-90' 
                    : step.active 
                      ? 'bg-white border-brand-red shadow-md ring-2 ring-brand-red/10 animate-pulse' 
                      : 'bg-white/30 border-transparent opacity-60'
                }`}
              >
                {/* Simulated Tick check circles */}
                <button
                  type="button"
                  onClick={() => handleToggleStep(step.id)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-sm transition-transform hover:scale-110 active:scale-90 flex-none ${
                    step.done 
                      ? 'bg-brand-green text-white' 
                      : step.active 
                        ? 'bg-brand-red text-white' 
                        : 'bg-gray-200 text-brand-warm-dark/40'
                  }`}
                  title="Mudar Status"
                >
                  {step.done ? <Check size={16} className="stroke-[3]" /> : step.emoji}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-brand-warm-dark flex items-center gap-2">
                      <span>{step.title}</span>
                      {step.active && (
                        <span className="text-[8px] bg-brand-red/10 text-brand-red font-black px-1.5 py-0.5 rounded uppercase tracking-wider animate-bounce">
                          Em andamento
                        </span>
                      )}
                    </h4>
                    <span className="text-[10px] font-mono text-brand-warm-dark/50">{step.time}h</span>
                  </div>
                  <p className="text-xs text-brand-warm-dark/70 mt-1 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Live Action Tracker Walk representation */}
          <div className="bg-brand-yellow-pastel/50 rounded-3xl p-5 border border-brand-yellow-pastel/60 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">🦮</span>
              <h4 className="text-xs font-extrabold tracking-wide uppercase text-brand-warm-dark">Visualização de Passeio</h4>
            </div>
            
            {/* Visual Route Walk Map */}
            <div className="h-32 bg-[#D1E7DD] border-2 border-[#BADBCC] rounded-2xl relative overflow-hidden flex items-center justify-center">
              {/* Park grid details */}
              <div className="absolute inset-0 opacity-10" style={{ backgroundSize: '15px 15px', backgroundImage: 'radial-gradient(circle, #0f5132 1px, transparent 1px)' }} />
              {/* Dynamic glowing line resembling GPS */}
              <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 90 Q 100 20, 180 80 T 360 40" fill="none" stroke="#2c5f2d" strokeWidth="4" strokeLinecap="round" strokeDasharray="8,6" className="animate-[dash_10s_linear_infinite]" />
              </svg>
              {/* User Pet pin moving along the map */}
              <motion.div 
                animate={{ x: [-150, 150, -150] }}
                transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute flex items-center gap-1.5 bg-brand-green text-white text-[9px] font-extrabold px-2.5 py-1 rounded-full shadow-md"
              >
                <span>🐶 Caminhando</span>
                <span className="w-1.5 h-1.5 bg-emerald-300 rounded-full animate-ping" />
              </motion.div>
            </div>
            
            <p className="text-[10px] text-brand-warm-dark/65 font-medium leading-normal text-center">
              Simulação de GPS: Passeio concentrado na Praça Central e ruas arborizadas seguras do setor.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Chat Room & SOS */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Chat with Caregiver */}
          <div className="bg-white/40 backdrop-blur-md border border-white/60 rounded-[3.5rem] p-6 shadow-xl flex flex-col h-[520px]">
            {/* Chat header */}
            <div className="border-b border-brand-warm-dark/10 pb-4 mb-4 flex items-center gap-3">
              <span className="text-3xl bg-white w-12 h-12 rounded-2xl flex items-center justify-center border border-brand-green/20">
                💬
              </span>
              <div>
                <h3 className="text-base font-bold text-brand-warm-dark flex items-center gap-1.5 leading-none">
                  <span>Chat com Cuidador</span>
                </h3>
                <span className="text-[9px] text-[#A67C00] font-black uppercase tracking-wider block mt-1">
                  Responde normalmente em instantes
                </span>
              </div>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-thin">
              <AnimatePresence initial={false}>
                {messages.map((m) => {
                  const isUser = m.sender === 'dono';
                  return (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, scale: 0.9, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                    >
                      <div className={`p-3.5 rounded-2xl max-w-[85%] text-xs font-medium leading-relaxed shadow-sm ${
                        isUser 
                          ? 'bg-brand-red text-white rounded-tr-none' 
                          : 'bg-white text-brand-warm-dark rounded-tl-none border-l-4 border-brand-green'
                      }`}>
                        {m.text}
                      </div>
                      <span className="text-[8px] opacity-40 font-bold uppercase tracking-wider mt-1 px-1.5">
                        {m.sender === 'cuidador' ? sitter.nome : 'Você'} • {m.time}
                      </span>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
              <div ref={chatEndRef} />
            </div>

            {/* Quick questions list */}
            <div className="py-2.5 space-y-1.5 border-t border-brand-warm-dark/5 mt-3">
              <span className="text-[8px] uppercase tracking-widest font-extrabold text-brand-warm-dark/50 ml-1">Perguntas Rápidas:</span>
              <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {SUGGESTED_QUESTIONS.map((question, qIdx) => (
                  <button
                    key={qIdx}
                    onClick={() => handleSendMessage(question)}
                    className="p-1.5 px-3 bg-white hover:bg-brand-yellow-pastel text-brand-warm-dark text-[10px] font-bold rounded-full border border-brand-warm-dark/10 shadow-sm transition-transform active:scale-95 whitespace-nowrap"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom inputs */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="flex gap-2 pt-2 border-t border-brand-warm-dark/5"
            >
              <input
                type="text"
                placeholder="Perguntar ao cuidador..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 px-4 py-3 bg-white/80 border border-brand-warm-dark/10 rounded-2xl text-xs font-semibold text-brand-warm-dark outline-none focus:border-brand-red focus:bg-white transition-all shadow-sm"
              />
              <button
                type="submit"
                className="p-3 bg-brand-red text-white hover:bg-brand-red/90 rounded-2xl shadow-md transition-transform hover:scale-105 active:scale-95 flex items-center justify-center"
              >
                <Send size={15} className="stroke-[3]" />
              </button>
            </form>
          </div>

          {/* Security & SOS panel */}
          <div className="bg-white/45 backdrop-blur-md border border-white/60 rounded-[3rem] p-5 shadow-lg flex items-center justify-between gap-4">
            <div className="flex gap-3 items-center">
              <span className="text-2xl bg-brand-red/10 text-brand-red p-2.5 rounded-xl block">
                <AlertTriangle size={20} className="stroke-[2.5]" />
              </span>
              <div>
                <h4 className="text-xs font-bold text-brand-warm-dark">Precisa de Suporte?</h4>
                <p className="text-[10px] text-brand-warm-dark/65 leading-normal">Suporte dos Cuidadores de Quati em caso de imprevistos urgentes.</p>
              </div>
            </div>
            
            <button
              onClick={handleSOS}
              className="px-4 py-2.5 bg-brand-red hover:bg-red-700 text-white font-extrabold uppercase tracking-widest text-[9px] rounded-xl transition-all shadow-sm active:scale-95 border-b-2 border-red-800"
            >
              Acionar SOS
            </button>
          </div>
        </div>
      </div>

      {/* HIGH-QUALITY ANIMATED IFRAME-SAFE CONFIRMATION MODALS */}
      <AnimatePresence>
        {showConfirmFinish && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-[2.5rem] border border-brand-green/20 max-w-md w-full p-8 shadow-2xl space-y-6 text-center text-brand-warm-dark relative overflow-hidden"
            >
              <div className="w-16 h-16 bg-brand-green/10 text-brand-green rounded-full flex items-center justify-center mx-auto text-3xl">
                🐕
              </div>
              
              <div className="space-y-2">
                <h3 className="text-2xl font-serif italic font-bold">Finalizar Agendamento?</h3>
                <p className="text-xs text-brand-warm-dark/70 leading-relaxed">
                  Tem certeza de que gostaria de finalizar este agendamento? Ele será movido de forma permanente para o seu histórico de hospedagem, onde você poderá avaliar o cuidador e ganhar suas recompensas do clube de pontos!
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowConfirmFinish(false)}
                  className="flex-1 py-3 bg-brand-warm-dark/10 hover:bg-brand-warm-dark/15 text-brand-warm-dark font-extrabold uppercase tracking-widest text-[11px] rounded-xl transition-all"
                >
                  Voltar ao Chat
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowConfirmFinish(false);
                    onCompleteBooking(activeBooking.id);
                  }}
                  className="flex-1 py-3 bg-brand-green hover:bg-brand-green/90 text-white font-extrabold uppercase tracking-widest text-[11px] rounded-xl shadow-md transition-all"
                >
                  Sim, Finalizar!
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {showSOSAlert && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-[2.5rem] border border-brand-red/20 max-w-md w-full p-8 shadow-2xl space-y-6 text-center text-brand-warm-dark relative overflow-hidden"
            >
              <div className="w-16 h-16 bg-brand-red/10 text-brand-red rounded-full flex items-center justify-center mx-auto text-3xl animate-pulse">
                🚨
              </div>
              
              <div className="space-y-2">
                <h3 className="text-2xl font-serif italic font-bold text-brand-red">Canal de Emergência</h3>
                <p className="text-xs text-brand-warm-dark/70 leading-relaxed">
                  Acionando suporte profissional imediato! Nossa central de atendimento veterinário 24h e suporte à distância foi avisada do seu agendamento ativo com <strong>{activeBooking?.sitter.nome}</strong>.<br/><br/>
                  Entraremos em contato via telefone e chat com prioridade máxima imediatamente!
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowSOSAlert(false)}
                className="w-full py-3 bg-brand-red hover:bg-brand-red/90 text-white font-extrabold uppercase tracking-widest text-[11px] rounded-xl shadow-md transition-all"
              >
                Entendido, Obrigado!
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
