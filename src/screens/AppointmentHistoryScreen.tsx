/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  History, 
  Calendar, 
  CheckCircle, 
  Star, 
  DollarSign, 
  RotateCcw, 
  ChevronRight, 
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { Booking, Sitter, Pet } from '../types';
import { PixelAvatar } from '../components/PixelAvatar';

interface AppointmentHistoryScreenProps {
  completedBookings: Booking[];
  onRebookClick: (sitter: Sitter) => void;
  onSitterFindClick: () => void;
}

export const AppointmentHistoryScreen = ({
  completedBookings,
  onRebookClick,
  onSitterFindClick
}: AppointmentHistoryScreenProps) => {
  const [reviewsList, setReviewsList] = useState<Record<string, { rating: number; text: string; submitted: boolean }>>({});
  const [activeReviewFormId, setActiveReviewFormId] = useState<string | null>(null);

  // Initialize review temporary form fields
  const [tempRating, setTempRating] = useState(5);
  const [tempText, setTempText] = useState('');

  const handleOpenReviewForm = (bookingId: string) => {
    setActiveReviewFormId(bookingId);
    setTempRating(5);
    setTempText('');
  };

  const handleSubmitReview = (bookingId: string) => {
    if (!tempText.trim()) {
      alert('Por favor, escreva um pequeno comentário sobre a experiência!');
      return;
    }

    setReviewsList(prev => ({
      ...prev,
      [bookingId]: {
        rating: tempRating,
        text: tempText,
        submitted: true
      }
    }));
    setActiveReviewFormId(null);
    alert('Obrigado pela sua valiosa opinião! Ela ajuda nossa comunidade a crescer com segurança e carinho. ❤️🐾');
  };

  const getStatusLabelAndStyle = (status: string) => {
    switch (status) {
      case 'concluido':
        return { label: 'Concluído com Sucesso', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
      case 'cancelado':
        return { label: 'Cancelado', bg: 'bg-red-50 text-red-700 border-red-200' };
      case 'em_andamento':
        return { label: 'Em Andamento', bg: 'bg-amber-50 text-amber-700 border-amber-200 animate-pulse' };
      default:
        return { label: 'Pendente', bg: 'bg-gray-50 text-gray-700 border-gray-200' };
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 md:py-10 space-y-8" id="appointment-history-page">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-brand-warm-dark/10">
        <div>
          <h2 className="text-3xl font-serif italic text-brand-warm-dark flex items-center justify-center sm:justify-start gap-2">
            <History className="text-brand-green" size={28} />
            <span>Histórico de Agendamentos</span>
          </h2>
          <p className="text-xs text-brand-warm-dark/70 font-semibold mt-1 text-center sm:text-left">
            Aqui você encontra todos os serviços passados, valores totais e avaliações enviadas.
          </p>
        </div>
        {completedBookings.length > 0 && (
          <button 
            onClick={onSitterFindClick}
            className="px-5 py-2.5 bg-brand-red hover:bg-brand-red/90 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all hover:scale-102 active:scale-95 shadow-md flex items-center gap-1.5"
          >
            Novo Agendamento
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {completedBookings.length === 0 ? (
          <motion.div 
            key="empty-history"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="bg-white/40 backdrop-blur-md rounded-[3rem] p-8 md:p-12 text-center border border-white/50 shadow-xl space-y-6 flex flex-col items-center max-w-2xl mx-auto"
          >
            <div className="text-5xl bg-brand-yellow-pastel w-20 h-20 rounded-full flex items-center justify-center border border-brand-green/20 text-brand-green">
              📚
            </div>
            
            <h3 className="text-2xl font-serif italic text-brand-warm-dark">Histórico Vazio</h3>
            <p className="text-xs text-brand-warm-dark/70 leading-relaxed max-w-md">
              Você ainda não concluiu nenhum serviço de hospedagem. Todos os agendamentos finalizados aparecerão listados aqui de forma automática!
            </p>
            <button
              onClick={onSitterFindClick}
              className="px-6 py-3.5 bg-brand-red text-white font-black uppercase tracking-widest text-[10px] rounded-xl shadow-md hover:scale-105 active:scale-95 transition-all mt-2"
            >
              Encontrar o Primeiro Cuidador
            </button>
          </motion.div>
        ) : (
          <motion.div 
            key="history-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {completedBookings.map((booking) => {
              const statusInfo = getStatusLabelAndStyle(booking.status);
              const customReview = reviewsList[booking.id];
              const reviewFormActive = activeReviewFormId === booking.id;

              return (
                <div 
                  key={booking.id}
                  className="bg-[#F5E6CA] border-8 border-[#2F1F17] p-6 shadow-[6px_6px_0px_rgba(0,0,0,0.15)] flex flex-col gap-6"
                >
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-brand-warm-dark/5 pb-4">
                    {/* Caregiver Name and avatar details */}
                    <div className="flex items-center gap-3.5">
                      <span className="bg-[#8B5A2B] border-4 border-[#2F1F17] w-14 h-14 p-1 flex items-center justify-center shadow-[2px_2px_0px_rgba(0,0,0,0.15)] flex-none">
                        <PixelAvatar sprite={booking.sitter.avatar} />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-brand-warm-dark leading-none">{booking.sitter.nome}</h3>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className="text-[10px] font-bold text-brand-warm-dark/50">Cuidou de:</span>
                          <span className="text-[10px] font-sans font-extrabold text-brand-green bg-brand-green/5 px-2 py-0.5 rounded-full uppercase">
                            {booking.pets.map(p => p.nome).join(', ')}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Status & Timing badges */}
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className={`text-[9px] font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-full border ${statusInfo.bg}`}>
                        ● {statusInfo.label}
                      </span>
                      <span className="text-[10px] font-mono text-brand-warm-dark/50 font-bold bg-white px-2.5 py-1.5 rounded-xl border border-brand-warm-dark/5 shadow-inner">
                        ID: {booking.id}
                      </span>
                    </div>
                  </div>

                  {/* Summary details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-brand-warm-dark">
                    <div className="bg-white/70 p-3 rounded-2xl border border-brand-warm-dark/5 shadow-sm space-y-1">
                      <span className="text-[9px] uppercase tracking-wider opacity-50 block font-bold">Período Contratado</span>
                      <div className="flex items-center gap-1.5 text-brand-warm-dark">
                        <Calendar size={13} className="opacity-70 text-brand-green" />
                        <span className="text-[11px]">
                          {new Date(booking.startDate).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })} a{' '}
                          {new Date(booking.endDate).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: '2-digit' })}
                        </span>
                      </div>
                    </div>

                    <div className="bg-white/70 p-3 rounded-2xl border border-brand-warm-dark/5 shadow-sm space-y-1">
                      <span className="text-[9px] uppercase tracking-wider opacity-50 block font-bold">Valor Investido</span>
                      <div className="flex items-center gap-1 text-brand-green font-black">
                        <DollarSign size={13} />
                        <span className="text-xs">R$ {booking.sitter.preco},00 / hora</span>
                      </div>
                    </div>

                    <div className="bg-white/70 p-3 rounded-2xl border border-brand-warm-dark/5 shadow-sm flex items-center justify-between">
                      <div>
                        <span className="text-[9px] uppercase tracking-wider opacity-50 block font-bold">Feedback / Nota</span>
                        <div className="flex items-center gap-1 mt-0.5 text-[#A67C00]">
                          <Star className="fill-current" size={13} />
                          <span className="text-[11px] font-bold">
                            {customReview ? `${customReview.rating}.0 Estrelas` : 'Pendente de Avaliação'}
                          </span>
                        </div>
                      </div>
                      
                      {!customReview && !reviewFormActive && booking.status === 'concluido' && (
                        <button
                          onClick={() => handleOpenReviewForm(booking.id)}
                          className="px-2.5 py-1.5 bg-brand-red/10 hover:bg-brand-red/20 text-brand-red text-[9px] uppercase font-bold tracking-wider rounded-lg transition-colors focus:outline-none"
                        >
                          Avaliar
                        </button>
                      )}
                    </div>
                  </div>

                  {/* SUBMITTED REVIEW OR FORM EXPANDER CONTAINER */}
                  <AnimatePresence mode="wait">
                    {reviewFormActive && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-brand-yellow-pastel/50 rounded-2xl p-4 border border-brand-yellow-pastel/80 text-left space-y-4"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                          <h4 className="text-xs font-bold text-brand-warm-dark flex items-center gap-1.5 uppercase tracking-wider">
                            <Sparkles size={14} className="text-[#A67C00] animate-bounce" />
                            <span>Avaliar o serviço de {booking.sitter.nome}</span>
                          </h4>
                          {/* Star clickable buttons */}
                          <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setTempRating(star)}
                                className={`p-0.5 transition-transform hover:scale-115 ${star <= tempRating ? 'text-[#A67C00]' : 'text-gray-200'}`}
                              >
                                <Star className="fill-current" size={20} />
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-1">
                          <textarea
                            placeholder="Conte com suas palavras como foi hospedar com ela(e)? Os pets voltaram bem alimentados e carinhosos?..."
                            rows={3}
                            value={tempText}
                            onChange={(e) => setTempText(e.target.value)}
                            className="w-full px-4 py-2.5 bg-white rounded-xl border border-brand-warm-dark/10 text-xs font-medium text-brand-warm-dark outline-none focus:border-brand-red focus:bg-white transition-all shadow-sm resize-none placeholder-brand-warm-dark/30"
                          />
                        </div>

                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => setActiveReviewFormId(null)}
                            className="px-4 py-2 bg-brand-warm-dark/5 hover:bg-brand-warm-dark/10 text-brand-warm-dark font-extrabold text-[10px] uppercase tracking-wider rounded-lg transition-transform active:scale-95"
                          >
                            Cancelar
                          </button>
                          <button
                            onClick={() => handleSubmitReview(booking.id)}
                            className="px-5 py-2 bg-brand-green hover:bg-brand-green/90 text-white font-extrabold text-[10px] uppercase tracking-wider rounded-lg transition-transform active:scale-95"
                          >
                            Enviar Comentário
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {customReview && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-xs"
                      >
                        <h4 className="font-bold text-emerald-800 flex items-center gap-1.5 uppercase tracking-wider">
                          <CheckCircle size={13} className="text-emerald-600" />
                          <span>Meu Comentário Publicado</span>
                        </h4>
                        <p className="text-emerald-700 italic mt-1 leading-relaxed">
                          "Sua avaliação ({customReview.rating}★): {customReview.text}"
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Re-book Quick Button footer */}
                  <div className="flex justify-end pt-2 border-t border-brand-warm-dark/5">
                    <button
                      onClick={() => onRebookClick(booking.sitter)}
                      className="px-5 py-2 hover:bg-brand-warm-dark/5 text-brand-warm-dark border border-brand-warm-dark/10 font-bold text-[10px] uppercase tracking-widest rounded-xl transition-all hover:border-brand-warm-dark text-center flex items-center gap-2"
                    >
                      <RotateCcw size={11} className="stroke-[2.5]" />
                      Reagendar com {booking.sitter.nome}
                    </button>
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
