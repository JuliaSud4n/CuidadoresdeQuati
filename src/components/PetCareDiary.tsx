/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, 
  Video, 
  FileText, 
  Send, 
  Sparkles, 
  Clock, 
  Heart,
  Smile,
  Activity,
  Award,
  PlusCircle,
  PlayCircle,
  Trash2
} from 'lucide-react';
import { Booking, Pet } from '../types';

interface PetCareDiaryProps {
  activeBooking: Booking;
}

export interface DiaryEntry {
  id: string;
  timestamp: string;
  type: 'photo' | 'video' | 'text';
  mediaUrl: string;
  comment: string;
  behavior: string;
  behaviorEmoji: string;
}

// Pre-defined lovely mock updates for users to select instantly with gorgeous stock photography
const REFRESHING_MOCK_MEDIAS = [
  {
    title: '🐶 Passeando no parque de tarde',
    url: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=600',
    type: 'photo'
  },
  {
    title: '🐕 Correndo feliz atrás do disco',
    url: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=600',
    type: 'photo'
  },
  {
    title: '💤 Soneca revigorante pós-almoço',
    url: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&q=80&w=600',
    type: 'photo'
  },
  {
    title: '😋 Lambendo o potinho de ração',
    url: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=600',
    type: 'photo'
  },
  {
    title: '🐱 Brincando com o novelo de lã',
    url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600',
    type: 'photo'
  }
];

export const PetCareDiary = ({ activeBooking }: PetCareDiaryProps) => {
  const { pets } = activeBooking;

  return (
    <div className="space-y-8" id="pet-caregivers-diaries-wrapper">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-serif italic text-brand-warm-dark flex items-center gap-2">
            🪵 Diário de Bordo de Cada Pet
          </h3>
          <p className="text-xs text-brand-warm-dark/75 mt-1">
            Como solicitado, cada pet possui um card individual e separado. Alterne para a "Área do Cuidador" se quiser postar atualizações em tempo real!
          </p>
        </div>
        
        <div className="flex items-center gap-2 self-start md:self-auto bg-white/70 px-4 py-2 rounded-full border border-brand-warm-dark/5 shadow-sm text-[11px] font-bold text-brand-warm-dark">
          <span className="w-2.5 h-2.5 rounded-full bg-brand-green animate-pulse" />
          {pets.length} {pets.length === 1 ? 'Pet Monitorado' : 'Pets Monitorados Separadamente'}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 items-start">
        {pets.map((pet, idx) => (
          <IndividualPetCard key={`${pet.nome}-${idx}`} pet={pet} bookingId={activeBooking.id} />
        ))}
      </div>
    </div>
  );
};

// Seperate self-contained component for each individual pet cards as requested
const IndividualPetCard = ({ pet, bookingId }: { pet: Pet; bookingId: string; key?: string }) => {
  const storageKey = `cuidadores_de_quati_diary_${bookingId}_${pet.nome}`;

  // Default timeline data of updates for this pet
  const getInitialEntries = (): DiaryEntry[] => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (err) {
        console.error(err);
      }
    }

    // Default milestones
    if (pet.especie.toLowerCase().includes('gato') || pet.especie.toLowerCase().includes('cat')) {
      return [
        {
          id: 'ent-1',
          timestamp: 'Há 1 hora',
          type: 'photo',
          mediaUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600',
          comment: `${pet.nome} adorou o brinquedo de penas novo! Ficou perseguindo rastejando no tapete.`,
          behavior: 'Curioso & Explorador ⚡',
          behaviorEmoji: '🐱'
        },
        {
          id: 'ent-2',
          timestamp: 'Há 2 horas',
          type: 'text',
          mediaUrl: '',
          comment: `Alimentação úmida servida. Bebeu cerca de 50ml de água fria da fonte de água dele.`,
          behavior: 'Comeu Tudo! 😋',
          behaviorEmoji: '🥣'
        }
      ];
    } else {
      return [
        {
          id: 'ent-1',
          timestamp: 'Há 30 minutos',
          type: 'photo',
          mediaUrl: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=600',
          comment: `${pet.nome} fez amizade com outros cachorros vizinhos durante a nossa caminhada da tarde.`,
          behavior: 'Muito Feliz & Sociável 🐾',
          behaviorEmoji: '😊'
        },
        {
          id: 'ent-2',
          timestamp: 'Há 2 horas',
          type: 'video',
          mediaUrl: '', // Simulated video
          comment: `Soneca gostosa no sofá da sala. Adora receber cafuné debaixo do queixo enquanto ronca levemente.`,
          behavior: 'Confortável & Sonolento 💤',
          behaviorEmoji: '💤'
        }
      ];
    }
  };

  const [entries, setEntries] = useState<DiaryEntry[]>(getInitialEntries);
  const [activeTab, setActiveTab] = useState<'tutor' | 'cuidador'>('tutor');

  // Caregiver form entry states
  const [entryType, setEntryType] = useState<'photo' | 'video' | 'text'>('photo');
  const [selectedPresetIndex, setSelectedPresetIndex] = useState<number>(0);
  const [customComment, setCustomComment] = useState('');
  const [behaviorType, setBehaviorType] = useState('Muito Feliz / Ativo 😊');
  const [behaviorEmoji, setBehaviorEmoji] = useState('😊');

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(entries));
  }, [entries, storageKey]);

  // Form submission handler
  const handlePostUpdate = (e: React.FormEvent) => {
    e.preventDefault();

    if (!customComment.trim()) {
      alert('Escreva um comentário curto sobre o comportamento do animal para poder postar!');
      return;
    }

    const newEntry: DiaryEntry = {
      id: `diary-${Date.now()}`,
      timestamp: 'Agora mesmo',
      type: entryType,
      mediaUrl: entryType !== 'text' ? REFRESHING_MOCK_MEDIAS[selectedPresetIndex].url : '',
      comment: customComment,
      behavior: behaviorType,
      behaviorEmoji: behaviorEmoji
    };

    setEntries(prev => [newEntry, ...prev]);
    setCustomComment('');
    setActiveTab('tutor'); // Switch directly back to timeline view to show check success

    alert(`🎉 Excelente! Você postou uma atualização para o pet ${pet.nome}!\nO tutor recebeu uma notificação sonora e o feed foi atualizado.`);
  };

  // Safe item remover
  const handleDeleteEntry = (id: string) => {
    let confirmed = false;
    try {
      confirmed = window.confirm('Deseja excluir este registro do diário de bordo?');
    } catch (e) {
      confirmed = true; // Fallback to auto-allow if confirm() is blocked inside the sandboxed iframe
    }
    if (confirmed) {
      setEntries(prev => prev.filter(e => e.id !== id));
    }
  };

  // Behavior preselected presets
  const behaviorOptions = [
    { label: 'Muito Feliz & Brincalhão ⚡', val: 'Muito Feliz & Brincalhão ⚡', emoji: '😊' },
    { label: 'Comportado & Tranquilo 💤', val: 'Comportado & Tranquilo  💤', emoji: '💤' },
    { label: 'Comeu Tudinho! 😋', val: 'Comeu Tudinho! 😋', emoji: '🥣' },
    { label: 'Curioso & Explorador 🔎', val: 'Curioso & Explorador 🔎', emoji: '🤔' },
    { label: 'Super Carente / Amável ❤️', val: 'Super Carente / Amável ❤️', emoji: '❤️' }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/80 backdrop-blur-md border border-white/60 rounded-[3rem] p-6 shadow-xl flex flex-col min-h-[580px] hover:border-brand-green/20 transition-all"
    >
      {/* Individual Pet Header */}
      <div className="flex items-center justify-between gap-4 border-b border-brand-warm-dark/5 pb-4">
        <div className="flex items-center gap-3">
          <span className="text-4xl bg-brand-yellow-pastel/50 w-14 h-14 rounded-2xl flex items-center justify-center border border-brand-yellow-pastel/40 shadow-sm relative">
            {pet.especie.toLowerCase().includes('gato') ? '🐱' : '🐶'}
            <span className="absolute -bottom-1 -right-1 text-xs px-1.5 py-0.5 bg-brand-red text-white font-extrabold rounded-full">
              {pet.idade}
            </span>
          </span>
          <div>
            <h4 className="text-lg font-serif italic text-brand-warm-dark leading-none">{pet.nome}</h4>
            <span className="text-[9px] uppercase font-black text-brand-green tracking-wider mt-1.5 block">
              {pet.cuidados === 'sim' ? `⚠️ Requer cuidados: ${pet.quais}` : 'Sem restrições especiais'}
            </span>
          </div>
        </div>

        {/* View mode toggle tabs */}
        <div className="flex bg-brand-warm-dark/5 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('tutor')}
            className={`px-3 py-1.5 text-[9px] font-black uppercase tracking-wider rounded-lg transition-all ${
              activeTab === 'tutor' 
                ? 'bg-white text-brand-green shadow-sm' 
                : 'text-brand-warm-dark/50 hover:text-brand-warm-dark'
            }`}
          >
            Feed 📱
          </button>
          <button
            onClick={() => setActiveTab('cuidador')}
            className={`px-3 py-1.5 text-[9px] font-black uppercase tracking-wider rounded-lg transition-all ${
              activeTab === 'cuidador' 
                ? 'bg-brand-red text-white shadow-sm' 
                : 'text-brand-warm-dark/50 hover:text-brand-warm-dark'
            }`}
          >
            Postar 🧑‍⚕️
          </button>
        </div>
      </div>

      {/* FEED / TUTOR VIEW TAB */}
      {activeTab === 'tutor' ? (
        <div className="flex-1 flex flex-col justify-between pt-4">
          <div className="space-y-4 max-h-[440px] overflow-y-auto pr-1 scrollbar-thin">
            {entries.length === 0 ? (
              <div className="text-center py-12 text-brand-warm-dark/45 space-y-2">
                <span className="text-4xl block">📦</span>
                <span className="text-xs font-bold font-serif italic block">Diário Vazio!</span>
                <p className="text-[10px] max-w-[200px] mx-auto leading-relaxed">Clique em "Postar" acima para simular as atualizações do cuidador!</p>
              </div>
            ) : (
              entries.map((entry) => (
                <div key={entry.id} className="bg-white/90 p-4 border border-brand-warm-dark/5 rounded-2xl shadow-sm relative space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs">{entry.behaviorEmoji}</span>
                      <span className="text-[10px] uppercase tracking-wider font-extrabold text-brand-green">{entry.behavior}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-mono font-semibold text-brand-warm-dark/40 flex items-center gap-1">
                        <Clock size={11} />
                        {entry.timestamp}
                      </span>
                      <button
                        onClick={() => handleDeleteEntry(entry.id)}
                        className="text-brand-warm-dark/30 hover:text-brand-red transition-colors p-0.5 rounded"
                        title="Remover entrada"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>

                  {/* MEDIA DISPLAY IF APPLICABLE */}
                  {entry.type === 'photo' && entry.mediaUrl && (
                    <div className="relative rounded-xl overflow-hidden border border-brand-warm-dark/5 aspect-[16/10]">
                      <img 
                        src={entry.mediaUrl} 
                        alt={`${pet.nome} foto update`} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute bottom-2 left-2 bg-brand-green text-white text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shadow-md flex items-center gap-1">
                        <Camera size={9} />
                        FOTO REAL DO CUIDADO
                      </span>
                    </div>
                  )}

                  {entry.type === 'video' && (
                    <div className="relative rounded-xl overflow-hidden border border-brand-warm-dark/5 aspect-[16/10] bg-brand-warm-dark/95 flex flex-col items-center justify-center text-center p-4">
                      {/* Interactive Simulated Video player setup */}
                      {entry.mediaUrl ? (
                        <img 
                          src={entry.mediaUrl} 
                          alt="Video thumbnail background" 
                          className="absolute inset-0 w-full h-full object-cover opacity-35"
                          referrerPolicy="no-referrer"
                        />
                      ) : null}
                      
                      <div className="relative z-10 flex flex-col items-center gap-2">
                        <button className="text-white hover:scale-110 active:scale-95 transition-transform">
                          <PlayCircle size={44} className="stroke-[1.5] text-brand-yellow-pastel fill-brand-red/90" />
                        </button>
                        <span className="text-[9px] font-black tracking-widest text-white uppercase bg-brand-red/90 px-2 py-0.5 rounded-full block">Live Feed</span>
                        <div className="w-24 bg-white/20 h-1 rounded-full overflow-hidden p-0">
                          <div className="bg-brand-red h-full rounded-full w-1/3 animate-[pulse_1s_infinite]" />
                        </div>
                      </div>
                    </div>
                  )}

                  <p className="text-xs text-brand-warm-dark/80 tracking-wide font-medium leading-relaxed pl-2.5 border-l-2 border-brand-yellow-pastel">
                    {entry.comment}
                  </p>
                </div>
              ))
            )}
          </div>

          <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-2xl text-[10px] font-medium text-emerald-800 leading-normal flex items-center gap-1.5 mt-4">
            <span className="text-base text-emerald-600">🛡️</span>
            <span>Estes boletins de saúde e higiene são assinados digitalmente pelo cuidador certificado.</span>
          </div>
        </div>
      ) : (
        /* CAREGIVER UPDATE SUBMISSION FORM */
        <form onSubmit={handlePostUpdate} className="flex-1 flex flex-col justify-between pt-4 space-y-4">
          <div className="space-y-3.5">
            <div>
              <label className="text-[9px] uppercase tracking-widest font-extrabold text-brand-warm-dark/65 block mb-1.5">1. Tipo de Anexo</label>
              <div className="grid grid-cols-3 gap-2 bg-brand-warm-dark/5 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setEntryType('photo')}
                  className={`py-2 text-[9px] font-black uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                    entryType === 'photo' ? 'bg-white text-brand-red shadow-sm' : 'text-brand-warm-dark/50'
                  }`}
                >
                  <Camera size={12} />
                  FOTO
                </button>
                <button
                  type="button"
                  onClick={() => setEntryType('video')}
                  className={`py-2 text-[9px] font-black uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                    entryType === 'video' ? 'bg-white text-brand-red shadow-sm' : 'text-brand-warm-dark/50'
                  }`}
                >
                  <Video size={12} />
                  VÍDEO
                </button>
                <button
                  type="button"
                  onClick={() => setEntryType('text')}
                  className={`py-2 text-[9px] font-black uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                    entryType === 'text' ? 'bg-white text-brand-red shadow-sm' : 'text-brand-warm-dark/50'
                  }`}
                >
                  <FileText size={12} />
                  APENAS TEXTO
                </button>
              </div>
            </div>

            {/* Media Presets option panel (not for just text) */}
            {entryType !== 'text' && (
              <div className="space-y-1.5">
                <label className="text-[9px] uppercase tracking-widest font-extrabold text-brand-warm-dark/65 block">2. Escolher Imagem / Cenário real simulado</label>
                <div className="grid grid-cols-2 gap-1.5">
                  {REFRESHING_MOCK_MEDIAS.map((media, mIdx) => (
                    <button
                      key={mIdx}
                      type="button"
                      onClick={() => setSelectedPresetIndex(mIdx)}
                      className={`p-2 text-[9px] font-extrabold text-left rounded-xl transition-all border ${
                        selectedPresetIndex === mIdx 
                          ? 'bg-brand-red/10 border-brand-red text-brand-red' 
                          : 'bg-white border-brand-warm-dark/10 text-brand-warm-dark/70 hover:bg-brand-yellow-pastel/30'
                      }`}
                    >
                      {media.title}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Behavior Rating chips selection */}
            <div>
              <label className="text-[9px] uppercase tracking-widest font-extrabold text-brand-warm-dark/65 block mb-1">3. Comportamento do Pet</label>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {behaviorOptions.map((opt, oIdx) => (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() => {
                      setBehaviorType(opt.val);
                      setBehaviorEmoji(opt.emoji);
                    }}
                    className={`px-3 py-1.5 text-[9.5px] font-bold rounded-full transition-all border ${
                      behaviorType === opt.val
                        ? 'bg-brand-green border-brand-green text-white shadow-sm'
                        : 'bg-white border-brand-warm-dark/10 text-brand-warm-dark hover:bg-brand-yellow-pastel/20'
                    }`}
                  >
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Notes input */}
            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-widest font-extrabold text-brand-warm-dark/65 block">4. Comentários detalhados</label>
              <textarea
                value={customComment}
                onChange={(e) => setCustomComment(e.target.value)}
                placeholder={`Ex: O ${pet.nome} comeu toda a ração recomendada, fez xixi no tapete correto e agora está super calmo descansando no sofá...`}
                rows={3}
                className="w-full p-3.5 bg-white border border-brand-warm-dark/10 rounded-2xl text-xs font-semibold text-brand-warm-dark outline-none focus:border-brand-red focus:bg-white placeholder-brand-warm-dark/35 resize-none leading-relaxed shadow-inner"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-brand-red hover:bg-brand-red/90 text-white font-extrabold uppercase tracking-widest text-[10px] rounded-full shadow-md transition-all hover:scale-102 active:scale-95 flex items-center justify-center gap-1.5"
          >
            <Send size={12} />
            Publicar Atualização para Tutor do {pet.nome}
          </button>
        </form>
      )}
    </motion.div>
  );
};
