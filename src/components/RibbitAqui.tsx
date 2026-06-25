/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  AlertTriangle, 
  MessageSquare, 
  CheckCircle, 
  Clock, 
  Sparkles, 
  ThumbsUp, 
  Send, 
  X, 
  AlertOctagon, 
  HelpCircle,
  CornerDownRight,
  Filter
} from 'lucide-react';

interface Complaint {
  id: string;
  title: string;
  category: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  status: 'pending' | 'analyzing' | 'resolved' | 'council_trial';
  upvotes: number;
  userLikes: boolean;
  author: string;
  createdAt: string;
  replies: {
    id: string;
    author: string;
    text: string;
    time: string;
    isOfficial: boolean;
  }[];
}

interface RibbitAquiProps {
  userName: string;
  userIcon: string;
  onAddXp?: (amount: number) => void;
}

const DEFAULT_COMPLAINTS: Complaint[] = [
  {
    id: 'ribbit-1',
    title: 'Mago Sitter dormiu e o Quati usou meu grimório lendário como mordedor!',
    category: 'Mágica de Sitter',
    description: 'Deixei meu Quati batedor com o Mago Sitter por duas luas. Ele jurou que iria treinar as runas de rastreamento do animal, mas ele acabou dormindo sob efeito de um feitiço de sono profundo. Meu Quati roeu três capítulos cruciais sobre bolas de fogo do meu grimório ancestral! Exijo retratação ou pergaminhos novos.',
    severity: 'high',
    status: 'resolved',
    upvotes: 42,
    userLikes: false,
    author: 'Arquimago Valerius',
    createdAt: 'Há 2 dias',
    replies: [
      {
        id: 'rep-1-1',
        author: 'Conselho de Guardiões de Quati',
        text: 'Ribbit! Lamentamos profundamente o incidente de roedura rúnica. Notificamos o Mago Sitter e ele providenciou um Grimório de Couro de Dragão Novo com tinta anti-saliva de quati. O item já está na agência dos correios de sua província!',
        time: 'Há 1 dia',
        isOfficial: true
      }
    ]
  },
  {
    id: 'ribbit-2',
    title: 'A porção de ração herbal de quati veio com um terrível gosto de rúcula!',
    category: 'Alimentação',
    description: 'Meu quati doméstico é extremamente refinado e recusa folhas verdes amargas. Comprei um pacote de ração premium dos Cuidadores de Quati, mas a coroa de flores silvestres continha resíduos de rúcula silvestre do bosque. Meu pet cuspiu tudo na carpete da taberna e fez um bico de raiva o dia todo.',
    severity: 'low',
    status: 'analyzing',
    upvotes: 18,
    userLikes: false,
    author: 'Lady Morgana',
    createdAt: 'Há 1 dia',
    replies: [
      {
        id: 'rep-2-1',
        author: 'Fiscalização de Alquimia de Quatis',
        text: 'Ribbit! Enviamos uma equipe de rãs farejadoras ao moinho de sementes para analisar a colheita. Não permitiremos que rúcula estrague o banquete das nossas feras divinas.',
        time: 'Há 12 horas',
        isOfficial: true
      }
    ]
  },
  {
    id: 'ribbit-3',
    title: 'Meu cão de montaria aprendeu uivos e latidos de rebeldia com o bardo!',
    category: 'Treinamento',
    description: 'Após passar o fim de semana com o cuidador bardo, meu cão de guarda sagrado não me obedece mais. Toda vez que ordeno que se sente, ele começa a uivar a canção da taverna "O Quati Bebeu Meu Vinho". Ele está influenciando as outras criaturas do quintal a fazerem greve de carinho.',
    severity: 'medium',
    status: 'council_trial',
    upvotes: 35,
    userLikes: false,
    author: 'Paladino Arthas',
    createdAt: 'Há 3 dias',
    replies: [
      {
        id: 'rep-3-1',
        author: 'Conselho Supremo de Bardos e Cuidadores',
        text: 'Convocamos um julgamento místico rúnico para conter essa canção contagiosa. O bardo foi intimado a dedilhar um contra-acorde relaxante no alaúde para reverter o comportamento.',
        time: 'Há 1 dia',
        isOfficial: true
      }
    ]
  }
];

export const RibbitAqui = ({ userName = 'Dono de Pet', userIcon, onAddXp }: RibbitAquiProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('Todos');
  
  // New Complaint Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState('Mágica de Sitter');
  const [formSeverity, setFormSeverity] = useState<'low' | 'medium' | 'high'>('medium');
  const [formDescription, setFormDescription] = useState('');

  // Individual expanded complaint replies input state
  const [replyTexts, setReplyTexts] = useState<Record<string, string>>({});

  // Load and save complaints
  useEffect(() => {
    const saved = localStorage.getItem('cuidadores_de_quati_ribbit_complaints');
    if (saved) {
      try {
        setComplaints(JSON.parse(saved));
      } catch (e) {
        setComplaints(DEFAULT_COMPLAINTS);
      }
    } else {
      setComplaints(DEFAULT_COMPLAINTS);
      localStorage.setItem('cuidadores_de_quati_ribbit_complaints', JSON.stringify(DEFAULT_COMPLAINTS));
    }
  }, []);

  const saveComplaints = (updated: Complaint[]) => {
    setComplaints(updated);
    localStorage.setItem('cuidadores_de_quati_ribbit_complaints', JSON.stringify(updated));
  };

  // Upvote/Like complaint
  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = complaints.map(c => {
      if (c.id === id) {
        const userLikes = !c.userLikes;
        return {
          ...c,
          userLikes,
          upvotes: userLikes ? c.upvotes + 1 : c.upvotes - 1
        };
      }
      return c;
    });
    saveComplaints(updated);
  };

  // Post a new complaint
  const handleSubmitComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formDescription.trim()) {
      alert('Por favor, preencha o título e a descrição da sua reclamação mística!');
      return;
    }

    const newComp: Complaint = {
      id: `ribbit-user-${Date.now()}`,
      title: formTitle,
      category: formCategory,
      description: formDescription,
      severity: formSeverity,
      status: 'pending',
      upvotes: 1,
      userLikes: true,
      author: userName || 'Tutor Secreto',
      createdAt: 'Agora mesmo',
      replies: [
        {
          id: `reply-auto-${Date.now()}`,
          author: '🐸 Sapinho Cururu de Suporte',
          text: 'Ribbit! Reclamação anotada em nosso papiro de pergaminhos. O Conselho de Cuidadores de Quati enviou um sapo-mensageiro imediatamente para investigar o ocorrido. Aguarde as próximas luas.',
          time: 'Agora mesmo',
          isOfficial: true
        }
      ]
    };

    const updated = [newComp, ...complaints];
    saveComplaints(updated);
    
    // Reset Form
    setFormTitle('');
    setFormDescription('');
    setIsFormOpen(false);

    // Reward XP for citizen duties
    if (onAddXp) {
      onAddXp(20);
    }

    alert('🐸 Ribbit! Reclamação postada no Mural da Aliança! Você recebeu +20 XP por nos ajudar a fiscalizar o Reino!');
  };

  // Submit reply on a complaint
  const handleSendReply = (complaintId: string) => {
    const text = replyTexts[complaintId];
    if (!text || !text.trim()) return;

    const updated = complaints.map(c => {
      if (c.id === complaintId) {
        return {
          ...c,
          replies: [
            ...c.replies,
            {
              id: `rep-${Date.now()}`,
              author: userName || 'Tutor Secreto',
              text: text.trim(),
              time: 'Agora mesmo',
              isOfficial: false
            }
          ]
        };
      }
      return c;
    });

    saveComplaints(updated);
    setReplyTexts(prev => ({ ...prev, [complaintId]: '' }));
  };

  // Categories list
  const categories = ['Todos', 'Mágica de Sitter', 'Alimentação', 'Treinamento', 'Hospedagem', 'Fuga de Criatura', 'Outros'];

  // Filtering Logic
  const filteredComplaints = complaints.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || c.category === selectedCategory;
    const matchesSeverity = selectedSeverity === 'Todos' || c.severity === selectedSeverity;
    
    return matchesSearch && matchesCategory && matchesSeverity;
  });

  const getSeverityStyle = (severity: 'low' | 'medium' | 'high') => {
    switch (severity) {
      case 'low':
        return { bg: 'bg-emerald-500/15', border: 'border-emerald-500/30', text: 'text-emerald-700 font-bold', label: '🟢 Baixa severidade' };
      case 'medium':
        return { bg: 'bg-amber-500/15', border: 'border-amber-500/30', text: 'text-amber-700 font-bold', label: '🟡 Média severidade' };
      case 'high':
        return { bg: 'bg-rose-500/15', border: 'border-rose-500/30', text: 'text-rose-700 font-black animate-pulse', label: '🔴 ALTA SEVERIDADE' };
    }
  };

  const getStatusStyle = (status: 'pending' | 'analyzing' | 'resolved' | 'council_trial') => {
    switch (status) {
      case 'pending':
        return { icon: <Clock size={12} />, label: 'Postado no Mural', color: 'bg-[#8FBC8F]/30 text-[#1b5e20] border-emerald-800/20' };
      case 'analyzing':
        return { icon: <Search size={12} className="animate-pulse" />, label: 'Rãs Investigando', color: 'bg-amber-100 text-amber-800 border-amber-300' };
      case 'council_trial':
        return { icon: <AlertOctagon size={12} />, label: 'Tribunal Supremo Rúnico', color: 'bg-violet-100 text-violet-800 border-violet-300' };
      case 'resolved':
        return { icon: <CheckCircle size={12} />, label: 'Resolvido com Honra', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
    }
  };

  return (
    <>
      {/* FLOATING ACTION BUTTON - BOTTOM RIGHT (STACKED RIGHT ABOVE CHEST) */}
      <div className="fixed bottom-26 right-6 z-50 flex flex-col items-end gap-1.5 pointer-events-none">
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              className="flex items-center gap-2 pointer-events-auto"
            >
              <div className="bg-[#1b5e20] text-white flex items-center gap-2 p-1 pl-3.5 pr-1 rounded-full shadow-2xl border-4 border-emerald-200">
                <div className="flex flex-col text-right pr-1">
                  <span className="text-[9px] font-black uppercase text-emerald-100 tracking-widest leading-none">Precisa de Ajuda?</span>
                  <span className="text-[10px] font-serif text-brand-yellow-pastel font-extrabold leading-none mt-1">
                    Ribbit Aqui! 🐸
                  </span>
                </div>
                <button
                  onClick={() => setIsOpen(true)}
                  className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center transition-transform hover:scale-110 active:scale-95 text-xl relative border-2 border-[#1a3a1d] shadow-md hover:bg-emerald-600 focus:outline-none"
                  title="Ribbit Aqui - Central de Suporte e Reclamações"
                  id="ribbit-floating-trigger"
                >
                  {/* SVG Pixel Art Frog */}
                  <div className="w-8 h-8 flex items-center justify-center">
                    <svg viewBox="0 0 16 16" width="100%" height="100%" style={{ imageRendering: 'pixelated' }}>
                      <rect x="3" y="2" width="10" height="10" fill="#1b5e20" />
                      <rect x="4" y="1" width="8" height="1" fill="#1b5e20" />
                      
                      <rect x="4" y="3" width="8" height="6" fill="#4caf50" />
                      <rect x="5" y="2" width="6" height="1" fill="#4caf50" />
                      
                      <rect x="3" y="3" width="3" height="3" fill="#ffffff" />
                      <rect x="4" y="4" width="1" height="1" fill="#000000" />
                      <rect x="10" y="3" width="3" height="3" fill="#ffffff" />
                      <rect x="11" y="4" width="1" height="1" fill="#000000" />
                      
                      <rect x="3" y="7" width="1" height="1" fill="#ff4081" />
                      <rect x="12" y="7" width="1" height="1" fill="#ff4081" />

                      <rect x="6" y="8" width="4" height="1" fill="#1b5e20" />
                      
                      <rect x="5" y="9" width="6" height="3" fill="#b2ff59" />
                      <rect x="6" y="12" width="4" height="1" fill="#b2ff59" />
                      
                      <rect x="2" y="10" width="2" height="3" fill="#1b5e20" />
                      <rect x="12" y="10" width="2" height="3" fill="#1b5e20" />
                      <rect x="1" y="12" width="2" height="1" fill="#1b5e20" />
                      <rect x="13" y="12" width="2" height="1" fill="#1b5e20" />
                    </svg>
                  </div>
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* RIBBIT AQUI EXPANDED DRAWER/MODAL */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 overflow-y-auto" id="ribbit-modal-overlay">
            {/* Backdrop blur overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-[#2F1F17]/80 backdrop-blur-sm"
            />

            {/* Modal Body Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="bg-[#F1F9EE] border-8 border-[#1a3a1d] rounded-[2.5rem] shadow-2xl w-full max-w-2xl relative z-10 overflow-hidden flex flex-col h-[85vh] md:h-[75vh]"
              id="ribbit-aqui-container"
              style={{ imageRendering: 'auto' }}
            >
              {/* Medieval Wooden Frame Top Accent Line */}
              <div className="h-2 bg-[#4caf50] w-full" />

              {/* Header Box - Forest Green RPG Theme */}
              <div className="bg-[#1b5e20] p-5 text-white border-b-4 border-[#123f15] flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-400 border-2 border-white flex items-center p-1 shadow-md shrink-0">
                    <svg viewBox="0 0 16 16" width="100%" height="100%" style={{ imageRendering: 'pixelated' }}>
                      <rect x="3" y="2" width="10" height="10" fill="#1b5e20" />
                      <rect x="4" y="1" width="8" height="1" fill="#1b5e20" />
                      <rect x="4" y="3" width="8" height="6" fill="#4caf50" />
                      <rect x="5" y="2" width="6" height="1" fill="#4caf50" />
                      <rect x="3" y="3" width="3" height="3" fill="#ffffff" />
                      <rect x="4" y="4" width="1" height="1" fill="#000000" />
                      <rect x="10" y="3" width="3" height="3" fill="#ffffff" />
                      <rect x="11" y="4" width="1" height="1" fill="#000000" />
                      <rect x="3" y="7" width="1" height="1" fill="#ff4081" />
                      <rect x="12" y="7" width="1" height="1" fill="#ff4081" />
                      <rect x="6" y="8" width="4" height="1" fill="#1b5e20" />
                      <rect x="5" y="9" width="6" height="3" fill="#b2ff59" />
                      <rect x="6" y="12" width="4" height="1" fill="#b2ff59" />
                      <rect x="2" y="10" width="2" height="3" fill="#1b5e20" />
                      <rect x="12" y="10" width="2" height="3" fill="#1b5e20" />
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl md:text-2xl font-serif font-black text-[#b2ff59] tracking-tight leading-none uppercase">
                        Ribbit Aqui!
                      </h3>
                      <span className="text-[7px] font-mono uppercase bg-emerald-900 border border-emerald-400 font-black tracking-widest px-1.5 py-0.5 rounded text-emerald-200">
                        CONCILIAÇÃO DO REINO
                      </span>
                    </div>
                    <p className="text-[10px] md:text-xs text-emerald-100/90 font-mono font-medium leading-none mt-1">
                      O Portal de Reclamações Oficial dos Cuidadores de Quati
                    </p>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg bg-emerald-900/40 hover:bg-red-950/50 hover:text-red-300 text-white transition-colors border border-emerald-700 focus:outline-none"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Interactive Content Area (Scrollable) */}
              <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-5 flex flex-col justify-start">
                
                {/* Introduction & Quick Navigation Bar */}
                <div className="bg-emerald-100/60 rounded-2xl p-4 border border-emerald-200 text-emerald-950 text-xs leading-relaxed space-y-2">
                  <div className="flex items-center gap-2 font-black text-emerald-800 uppercase text-[10px] tracking-wide">
                    <HelpCircle size={14} />
                    <span>Como funciona a Ouvidoria?</span>
                  </div>
                  <p>
                    Algo não saiu perfeito no seu agendamento de cuidados de pet ou quatis? O sapinho do <strong>Ribbit Aqui</strong> está pronto para coaxar alto! Relate qualquer imprevisto e receba suporte e retratação mística do Conselho da Aliança.
                  </p>
                  <div className="pt-2 flex flex-wrap justify-between items-center gap-2 border-t border-emerald-200/50">
                    <span className="text-[9px] font-bold text-emerald-800/80">🏆 Ganhe +20 XP ao relatar um problema real com suporte!</span>
                    <button
                      onClick={() => setIsFormOpen(!isFormOpen)}
                      className="px-3 py-1.5 bg-[#4caf50] hover:bg-emerald-700 text-white text-[10px] font-black uppercase tracking-wider rounded-xl shadow transition-transform active:scale-95 flex items-center gap-1"
                    >
                      <span>{isFormOpen ? 'Ver Reclamações' : '🐸 Reclamar / Suporte'}</span>
                    </button>
                  </div>
                </div>

                {/* CONDITIONAL RENDER: FORM OR LIST */}
                <AnimatePresence mode="wait">
                  {isFormOpen ? (
                    <motion.form
                      key="complaint-form"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      onSubmit={handleSubmitComplaint}
                      className="bg-white rounded-3xl p-4 md:p-5 border border-emerald-100 space-y-4 shadow-sm"
                    >
                      <h4 className="text-sm font-serif font-extrabold text-[#1b5e20] uppercase tracking-wide border-b border-emerald-500/10 pb-1">
                        Abrir Nova Reclamação Mística (Suporte)
                      </h4>

                      {/* Title input */}
                      <div className="space-y-1 text-left">
                        <label className="text-[10px] font-mono uppercase font-extrabold tracking-wider text-[#1b5e20]/80">Título do Incidente</label>
                        <input
                          type="text"
                          required
                          placeholder="Ex: Quati fugiu com o elixir ou Sitter cochilou"
                          value={formTitle}
                          onChange={(e) => setFormTitle(e.target.value)}
                          className="w-full px-3.5 py-2 bg-emerald-50/50 border border-emerald-300/65 rounded-xl text-xs font-semibold text-emerald-950 outline-none focus:border-emerald-600 focus:bg-white placeholder-emerald-800/40"
                        />
                      </div>

                      {/* Category & Severity Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono uppercase font-extrabold tracking-wider text-[#1b5e20]/80">Categoria</label>
                          <select
                            value={formCategory}
                            onChange={(e) => setFormCategory(e.target.value)}
                            className="w-full px-3 py-2 bg-emerald-50/50 border border-emerald-300/65 rounded-xl text-xs font-semibold text-emerald-950 outline-none focus:border-emerald-600 focus:bg-white"
                          >
                            <option value="Mágica de Sitter">🔮 Mágica de Sitter</option>
                            <option value="Alimentação">🍇 Alimentação & Mimos</option>
                            <option value="Treinamento">⚔️ Treinamento & Expedições</option>
                            <option value="Hospedagem">🏡 Hospedagem no Castelo</option>
                            <option value="Fuga de Criatura">🌲 Fuga do Bosque</option>
                            <option value="Outros">🌿 Outros Casos</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-mono uppercase font-extrabold tracking-wider text-[#1b5e20]/80">Nível de Gravidade</label>
                          <select
                            value={formSeverity}
                            onChange={(e) => setFormSeverity(e.target.value as any)}
                            className="w-full px-3 py-2 bg-emerald-50/50 border border-emerald-300/65 rounded-xl text-xs font-semibold text-emerald-950 outline-none focus:border-emerald-600 focus:bg-white"
                          >
                            <option value="low">🟢 Baixa (Incômodo sutil)</option>
                            <option value="medium">🟡 Média (Perda de poção/tempo)</option>
                            <option value="high">🔴 ALTA (Quati indomável / Urgência)</option>
                          </select>
                        </div>
                      </div>

                      {/* Description */}
                      <div className="space-y-1 text-left">
                        <label className="text-[10px] font-mono uppercase font-extrabold tracking-wider text-[#1b5e20]/80">Relato Detalhado do Pergaminho</label>
                        <textarea
                          required
                          rows={4}
                          placeholder="Descreva detalhadamente o problema com seu pet ou cuidador..."
                          value={formDescription}
                          onChange={(e) => setFormDescription(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-emerald-50/50 border border-emerald-300/65 rounded-xl text-xs font-semibold text-emerald-950 outline-none focus:border-emerald-600 focus:bg-white placeholder-emerald-800/40 resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3 bg-[#1b5e20] hover:bg-emerald-800 text-white font-mono font-black uppercase tracking-widest text-xs border-2 border-[#123f15] shadow-md rounded-2xl flex items-center justify-center gap-2 transition-transform active:scale-95"
                      >
                        <Send size={14} />
                        <span>Publicar Reclamação & Acionar Suporte</span>
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="complaint-list"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      {/* Search Bar & Filtering controls */}
                      <div className="bg-white p-3.5 rounded-2xl border border-emerald-200 shadow-sm space-y-3">
                        <div className="relative">
                          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1b5e20]/50" />
                          <input
                            type="text"
                            placeholder="Buscar reclamações na taberna..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 bg-emerald-50/30 border border-emerald-300/50 rounded-xl text-xs font-semibold text-[#1b5e20] placeholder-emerald-800/40 outline-none focus:border-emerald-600"
                          />
                        </div>

                        {/* Interactive Filter Pills */}
                        <div className="flex flex-col gap-2 pt-1">
                          <div className="flex items-center gap-1 text-[9px] font-mono font-bold uppercase text-emerald-800/60">
                            <Filter size={10} />
                            <span>Filtrar por Categoria:</span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {categories.map(cat => (
                              <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider transition-colors border ${
                                  selectedCategory === cat
                                    ? 'bg-[#1b5e20] text-white border-emerald-800'
                                    : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200'
                                }`}
                              >
                                {cat}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Complaints Feed */}
                      <div className="space-y-3 text-left">
                        <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase text-emerald-800/80 px-1">
                          <span>Casos no Mural ({filteredComplaints.length})</span>
                          <span>Suporte Ativo 🟢</span>
                        </div>

                        {filteredComplaints.length === 0 ? (
                          <div className="bg-white/50 border border-emerald-200 rounded-3xl p-8 text-center space-y-2">
                            <span className="text-4xl block">🐸💤</span>
                            <h5 className="font-serif font-bold text-emerald-900">Nenhum coaxar parecido encontrado!</h5>
                            <p className="text-[10px] text-emerald-900/60">Nossa taverna está pacífica ou sua busca não retornou relatos.</p>
                          </div>
                        ) : (
                          filteredComplaints.map((comp) => {
                            const sev = getSeverityStyle(comp.severity);
                            const stat = getStatusStyle(comp.status);
                            const hasUserLiked = comp.userLikes;

                            return (
                              <div
                                key={comp.id}
                                className="bg-white rounded-3xl p-4 md:p-5 border border-emerald-100 shadow-sm hover:border-emerald-300 transition-colors space-y-3"
                              >
                                {/* Top Badges */}
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-100/50 pb-2">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <span className="text-[9px] bg-emerald-500/10 text-[#1b5e20] font-mono font-black uppercase tracking-widest px-2 py-0.5 border border-emerald-500/20 rounded-full">
                                      {comp.category}
                                    </span>
                                    <span className={`text-[9px] px-2 py-0.5 rounded-full border ${sev.bg} ${sev.border} ${sev.text}`}>
                                      {sev.label}
                                    </span>
                                  </div>
                                  <div className="text-[9px] font-bold text-[#1b5e20]/50 font-mono">
                                    por {comp.author} • {comp.createdAt}
                                  </div>
                                </div>

                                {/* Content text */}
                                <div className="space-y-1.5">
                                  <h4 className="font-serif font-black text-xs md:text-sm text-brand-warm-dark leading-snug">
                                    {comp.title}
                                  </h4>
                                  <p className="text-[11px] leading-relaxed text-brand-warm-dark/80 whitespace-pre-wrap">
                                    {comp.description}
                                  </p>
                                </div>

                                {/* Status & Support Updates Indicator */}
                                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[9px] font-extrabold uppercase tracking-wide w-fit ${stat.color}`}>
                                  {stat.icon}
                                  <span>{stat.label}</span>
                                </div>

                                {/* Replies / Support thread */}
                                {comp.replies && comp.replies.length > 0 && (
                                  <div className="bg-emerald-50/50 rounded-2xl p-3 border border-emerald-100/60 space-y-2.5">
                                    <div className="text-[9px] font-mono uppercase font-black tracking-widest text-[#1b5e20]/60 flex items-center gap-1">
                                      <MessageSquare size={10} />
                                      <span>Ouvidoria de Quati Coaxou ({comp.replies.length})</span>
                                    </div>
                                    <div className="space-y-2">
                                      {comp.replies.map(rep => (
                                        <div key={rep.id} className="text-xs space-y-1 text-left">
                                          <div className="flex items-center justify-between">
                                            <span className={`text-[9px] font-extrabold uppercase ${rep.isOfficial ? 'text-[#1b5e20] flex items-center gap-1 font-serif' : 'text-brand-warm-dark/70'}`}>
                                              {rep.isOfficial && '🐸'} {rep.author}
                                            </span>
                                            <span className="text-[8px] font-semibold text-brand-warm-dark/45">{rep.time}</span>
                                          </div>
                                          <p className="text-[10.5px] leading-relaxed text-[#2F1F17] bg-white/70 p-2 rounded-xl border border-emerald-100/40">
                                            {rep.text}
                                          </p>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {/* Clap / Support interactive bar */}
                                <div className="flex items-center justify-between pt-1 border-t border-emerald-100/50 text-[10px] font-mono">
                                  <button
                                    onClick={(e) => handleLike(comp.id, e)}
                                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all ${
                                      hasUserLiked
                                        ? 'bg-emerald-500 text-white border-emerald-600 font-extrabold'
                                        : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200/60'
                                    }`}
                                  >
                                    <ThumbsUp size={11} className={hasUserLiked ? 'scale-110' : ''} />
                                    <span>Coaxar junto ({comp.upvotes})</span>
                                  </button>

                                  {/* Quick Reply Box */}
                                  <div className="flex-1 max-w-[220px] ml-4 flex gap-1">
                                    <input
                                      type="text"
                                      placeholder="Adicionar nota..."
                                      value={replyTexts[comp.id] || ''}
                                      onChange={(e) => setReplyTexts({ ...replyTexts, [comp.id]: e.target.value })}
                                      className="flex-1 px-2.5 py-1 bg-emerald-50/50 border border-emerald-200/50 rounded-lg text-[10px] font-medium outline-none text-[#1b5e20]"
                                    />
                                    <button
                                      onClick={() => handleSendReply(comp.id)}
                                      className="px-2 py-1 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-[10px] font-bold"
                                    >
                                      Enviar
                                    </button>
                                  </div>
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

              {/* RPG Sumpter Footer Decorative Bar */}
              <div className="bg-[#1b5e20] p-3 text-center text-[9px] text-[#b2ff59] font-mono uppercase tracking-widest border-t-2 border-[#123f15] select-none">
                🐸 Sandbox Ribbit Aqui • Consórcio de Ouvidoria dos Cuidadores de Quati
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
