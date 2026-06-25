/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, 
  Send, 
  MapPin, 
  Check, 
  X, 
  AlertCircle, 
  Shield, 
  Calendar, 
  DollarSign, 
  User, 
  Sparkles, 
  Utensils, 
  HeartHandshake, 
  CornerDownRight,
  Info
} from 'lucide-react';
import { Commission, CommissionMessage, Pet } from '../types';
import { PixelAvatar } from '../components/PixelAvatar';

interface CommissionsScreenProps {
  commissions: Commission[];
  setCommissions: React.Dispatch<React.SetStateAction<Commission[]>>;
  isCuidador: boolean;
  userName: string;
}

export const CommissionsScreen = ({
  commissions,
  setCommissions,
  isCuidador,
  userName
}: CommissionsScreenProps) => {
  const [selectedCommId, setSelectedCommId] = useState<string | null>(
    commissions.length > 0 ? commissions[0].id : null
  );
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const currentCommission = commissions.find(c => c.id === selectedCommId);

  // Auto scroll to chat end with high reliability
  useEffect(() => {
    const timer = setTimeout(() => {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
    return () => clearTimeout(timer);
  }, [selectedCommId, isTyping, currentCommission?.messages?.length]);

  // Action: Add manual message to the chat
  const handleSendMessage = (text: string, customSender?: 'sitter' | 'client') => {
    if (!text.trim() || !selectedCommId) return;

    const senderRole = customSender || (isCuidador ? 'sitter' : 'client');
    const now = new Date();
    const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    const newMsg: CommissionMessage = {
      id: `MSG-${Math.floor(1000 + Math.random() * 9000)}`,
      sender: senderRole,
      text: text,
      time: timeString
    };

    setCommissions(prev => prev.map(comm => {
      if (comm.id === selectedCommId) {
        return {
          ...comm,
          status: comm.status === 'pendente' ? 'negociando' : comm.status,
          messages: [...comm.messages, newMsg]
        };
      }
      return comm;
    }));

    setInputText('');

    // Trigger simulated client/sitter response
    simulateResponse(text);
  };

  // Simulate smart replies depending on the trigger keywords
  const simulateResponse = (userText: string) => {
    if (!selectedCommId || !currentCommission) return;

    setIsTyping(true);

    setTimeout(() => {
      let replyText = 'Entendido, companheiro de guilda! Vou averiguar essas instruções com afinco.';
      const lower = userText.toLowerCase();

      const receiverRole = isCuidador ? 'client' : 'sitter';

      // Smart conditions for sitters and clients
      if (isCuidador) {
        // Sitter is talking to a Client (Lorde, Maga, etc.)
        if (lower.includes('localização') || lower.includes('coordenada') || lower.includes('onde fica') || lower.includes('endereço')) {
          replyText = `📍 Maravilhoso! Recebi as coordenadas da sua taverna. Levarei o meu amado pet ${currentCommission.petName} até você no horário combinado! Obrigado por passar a localização.`;
        } else if (lower.includes('comer') || lower.includes('alimentação') || lower.includes('ração') || lower.includes('comida') || lower.includes('fruta')) {
          replyText = `🍎 Sobre a alimentação: ${currentCommission.foodInstructions || 'ele come ração de guilda duas vezes ao dia, mas adora um petisco de banana cozida como recompensa!'}`;
        } else if (lower.includes('cuidado') || lower.includes('remédio') || lower.includes('doença') || lower.includes('poção')) {
          replyText = `💊 ${currentCommission.petDetails}. Ele precisa de cuidados gentis e bastante carinho nas orelhas!`;
        } else {
          replyText = `⚔️ Excelente! Confio plenamente em suas habilidades de cuidador da Aliança. Qualquer dúvida sobre o ${currentCommission.petName}, basta me enviar um pombo-correio aqui!`;
        }
      } else {
        // Client/Tutor is talking to a Sitter
        if (lower.includes('localização') || lower.includes('coordenada') || lower.includes('onde fica') || lower.includes('endereço')) {
          replyText = `📍 Minha taverna de cuidados fica na trilha leste do bosque, perto do riacho dos Quatis! Fique tranquilo, o espaço é 100% cercado por magia rúnica e muros de proteção.`;
        } else if (lower.includes('comer') || lower.includes('alimentação') || lower.includes('ração') || lower.includes('comida') || lower.includes('fruta')) {
          replyText = `🍎 Perfeito, anotado! Vou alimentar o ${currentCommission.petName} seguindo à risca suas instruções de banquete sagrado. Nenhuma ração proibida entrará no prato dele!`;
        } else if (lower.includes('cuidado') || lower.includes('remédio') || lower.includes('doença') || lower.includes('poção')) {
          replyText = `✨ Entendido! Vou ministrar os remédios e cuidados especiais exatamente nos horários descritos na ficha de aventura dele.`;
        } else {
          replyText = `🐾 Tudo pronto para a hospedagem do ${currentCommission.petName}! Estou ansioso(a) para começar a cuidar dele e garantir que sua aventura seja cheia de diversão!`;
        }
      }

      const now = new Date();
      const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

      const replyMsg: CommissionMessage = {
        id: `MSG-REP-${Math.floor(1000 + Math.random() * 9000)}`,
        sender: receiverRole,
        text: replyText,
        time: timeString
      };

      setCommissions(prev => prev.map(comm => {
        if (comm.id === selectedCommId) {
          return {
            ...comm,
            messages: [...comm.messages, replyMsg]
          };
        }
        return comm;
      }));

      setIsTyping(false);
    }, 1500);
  };

  // Action Buttons for Chat Negotiation
  const handleQuickAction = (type: 'location' | 'food' | 'care') => {
    if (type === 'location') {
      const msg = isCuidador 
        ? `📍 Olá! Aqui estão as coordenadas da minha Taverna de Cuidados: Rua das Palmeiras Imperiais, nº 250 (Próximo à estátua do Quati Rei). Meu portão é de carvalho escuro!`
        : `📍 Saudações! Aqui estão minhas coordenadas de tutor: Rua dos Nobres Cavaleiros, nº 44. Estarei aguardando sua chegada!`;
      handleSendMessage(msg);
    } else if (type === 'food') {
      const msg = isCuidador 
        ? `🍎 Gostaria de saber mais sobre os hábitos de alimentação do animal: O que eu posso dar de comer ao ${currentCommission?.petName}? Há alguma restrição ou banquete proibido?`
        : `🍎 Aqui estão as instruções de alimentação do ${currentCommission?.petName}: ${currentCommission?.foodInstructions || 'Por favor, servir ração duas vezes ao dia e bastante água fresca!'}`;
      handleSendMessage(msg);
    } else if (type === 'care') {
      const msg = isCuidador
        ? `💊 Sobre cuidados: O ${currentCommission?.petName} possui alguma necessidade de remédio, poção de cura diária ou comportamento que eu deva me atentar?`
        : `💊 Sobre os cuidados misticos do ${currentCommission?.petName}: ${currentCommission?.petDetails || 'Ele é dócil, mas precisa de cuidados básicos diários.'}`;
      handleSendMessage(msg);
    }
  };

  // Update Status of Commission (Accept / Reject)
  const handleUpdateStatus = (newStatus: 'aceito' | 'recusado') => {
    if (!selectedCommId) return;

    setCommissions(prev => prev.map(comm => {
      if (comm.id === selectedCommId) {
        // Append alert-like message in the chat
        const now = new Date();
        const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        const notificationMsg: CommissionMessage = {
          id: `NOTIF-${Math.floor(1000 + Math.random() * 9000)}`,
          sender: 'sitter',
          text: `🛡️ O status do contrato foi atualizado para: ${newStatus.toUpperCase()}!`,
          time: timeString
        };
        return {
          ...comm,
          status: newStatus,
          messages: [...comm.messages, notificationMsg]
        };
      }
      return comm;
    }));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-10" id="commissions-screen">
      
      {/* Upper header title block */}
      <div className="text-center mb-8 border-b-4 border-[#2F1F17]/10 pb-6">
        <h1 className="text-2xl md:text-4xl font-serif italic text-brand-warm-dark flex justify-center items-center gap-2">
          📜 <span>Mural de Contratos & Negociações</span>
        </h1>
        <p className="text-[10px] md:text-xs font-mono font-bold text-brand-red uppercase mt-2 tracking-widest">
          {isCuidador 
            ? '🛡️ Painel de Cuidadora Ativa: Gerencie suas ofertas de trabalho e negocie termos reais!' 
            : '🛡️ Painel de Contratos de Tutor: Negocie diretamente com seus guardiões rúnicos!'}
        </p>
      </div>

      {/* TOP SECTION: Active Contracts as a Wide Grid */}
      <div className="mb-8">
        <div className="border-4 border-[#2F1F17] bg-[#EADCC9] p-5 shadow-[4px_4px_0px_#2F1F17]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b-4 border-[#2F1F17] pb-3 mb-4 gap-2">
            <h2 className="text-xs font-mono font-black uppercase tracking-wider text-[#2F1F17] flex items-center gap-2">
              <span>📋 Seus Contratos Ativos</span>
              <span className="text-[9px] bg-brand-red text-white px-2.5 py-0.5 border border-[#2F1F17] font-black">
                {commissions.length} {commissions.length === 1 ? 'Contrato' : 'Contratos'}
              </span>
            </h2>
            <p className="text-[8px] font-mono text-brand-warm-dark/60 uppercase font-black">
              💡 clique em um contrato abaixo para abrir a correspondência ativa
            </p>
          </div>

          {commissions.length === 0 ? (
            <div className="p-12 text-center bg-white/40 border-4 border-dashed border-[#2F1F17]/20 rounded-sm">
              <span className="text-4xl block mb-2">🦉</span>
              <p className="text-xs font-mono font-black text-brand-warm-dark/60 uppercase">
                Nenhum contrato ativo neste mural!
              </p>
              <p className="text-[9px] font-mono text-brand-warm-dark/40 uppercase mt-1">
                Aventure-se no mapa de cuidadores para fazer novas propostas!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {commissions.map((comm) => {
                const isSelected = comm.id === selectedCommId;
                const isPending = comm.status === 'pendente';
                const isNegotiating = comm.status === 'negociando';
                const isAccepted = comm.status === 'aceito';
                const isRejected = comm.status === 'recusado';

                return (
                  <motion.button
                    key={comm.id}
                    whileHover={{ scale: 1.01, translateY: -2 }}
                    onClick={() => setSelectedCommId(comm.id)}
                    className={`w-full text-left p-4 border-4 transition-all flex flex-col justify-between rounded-none focus:outline-none relative cursor-pointer ${
                      isSelected 
                        ? 'bg-[#FFF9EE] border-brand-red shadow-[4px_4px_0px_#2F1F17]' 
                        : 'bg-[#FDF6E2]/80 border-[#2F1F17]/30 hover:bg-[#FDF6E2] hover:border-[#2F1F17]/80'
                    }`}
                    id={`comm-card-${comm.id}`}
                  >
                    {/* Contract Ticket Top Header */}
                    <div className="w-full flex items-center justify-between border-b-2 border-[#2F1F17]/10 pb-2 mb-3">
                      <span className="text-[9px] font-mono font-black text-brand-red tracking-wide bg-brand-red/10 px-2 py-0.5 border border-brand-red/20 rounded-sm uppercase">
                        📜 {comm.id}
                      </span>
                      
                      <span className={`text-[8px] font-mono font-black px-2 py-0.5 border-2 border-[#2F1F17] uppercase tracking-wider ${
                        isPending ? 'bg-amber-500 text-white shadow-[1px_1px_0px_#2F1F17]' :
                        isNegotiating ? 'bg-sky-500 text-white shadow-[1px_1px_0px_#2F1F17]' :
                        isAccepted ? 'bg-brand-green text-white shadow-[1px_1px_0px_#2F1F17]' :
                        'bg-brand-red text-white shadow-[1px_1px_0px_#2F1F17]'
                      }`}>
                        {comm.status === 'pendente' ? '⏳ Pendente' :
                         comm.status === 'negociando' ? '💬 Negociando' :
                         comm.status === 'aceito' ? '🛡️ Aceito' : '❌ Recusado'}
                      </span>
                    </div>

                    {/* Participant Avatar & Name Row */}
                    <div className="w-full flex items-center gap-3 mb-3">
                      <div className="shrink-0">
                        <PixelAvatar 
                          sprite={isCuidador ? comm.clientAvatar : comm.sitterAvatar} 
                          className="w-10 h-10 border-2 border-[#2F1F17] bg-white rounded-none shadow-[2px_2px_0px_#2F1F17]"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[7px] font-mono font-bold text-brand-warm-dark/50 uppercase tracking-wider leading-none">
                          {isCuidador ? 'Cliente Contratante' : 'Cuidador Contratado'}
                        </p>
                        <h3 className="text-[11px] font-mono font-black text-[#2F1F17] truncate uppercase tracking-tight mt-1">
                          {isCuidador ? comm.clientName : comm.sitterName}
                        </h3>
                      </div>
                    </div>

                    {/* Beautiful separating dotted line */}
                    <div className="w-full border-t border-dashed border-[#2F1F17]/20 my-1" />

                    {/* Parameters Grid */}
                    <div className="w-full bg-white/55 p-3 border-2 border-[#2F1F17]/10 space-y-2 mt-2">
                      {/* Pet */}
                      <div className="flex items-center justify-between text-[9px] font-mono font-bold uppercase">
                        <span className="text-brand-warm-dark/60 flex items-center gap-1">🐾 Mascote:</span>
                        <div className="flex items-center gap-1 min-w-0">
                          <span className="text-brand-red font-black truncate max-w-[80px]">{comm.petName}</span>
                          <span className="text-[7px] bg-brand-green/20 text-brand-green font-black px-1.5 py-0.2 border border-brand-green/25 whitespace-nowrap">
                            {comm.petEspecie}
                          </span>
                        </div>
                      </div>

                      {/* Period */}
                      <div className="flex items-center justify-between text-[9px] font-mono font-bold uppercase">
                        <span className="text-brand-warm-dark/60">📅 Período:</span>
                        <span className="text-[#2F1F17] font-medium truncate max-w-[120px] text-right" title={comm.dates}>
                          {comm.dates}
                        </span>
                      </div>

                      {/* Divider inside Parameters */}
                      <div className="border-t border-[#2F1F17]/5 my-1" />

                      {/* Reward */}
                      <div className="flex items-center justify-between text-[9px] font-mono font-bold uppercase">
                        <span className="text-brand-warm-dark/60">💰 Recompensa:</span>
                        <span className="bg-emerald-100 text-emerald-800 font-black px-2 py-0.5 border border-emerald-300 rounded-sm">
                          R$ {comm.price},00
                        </span>
                      </div>
                    </div>

                    {/* Card Footer Interaction Bar */}
                    <div className="w-full mt-3 pt-2.5 border-t-2 border-[#2F1F17]/10 flex items-center justify-between text-[8px] font-mono uppercase font-black">
                      {isSelected ? (
                        <span className="text-[#228B22] flex items-center gap-1.5">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#228B22] animate-pulse" />
                          Chat Selecionado
                        </span>
                      ) : (
                        <span className="text-brand-warm-dark/50 flex items-center gap-1">
                          ✉️ Abrir Diálogo
                        </span>
                      )}
                      <span className="text-[8px] text-brand-red font-bold flex items-center gap-0.5">
                        Ver detalhes <span className="text-[9px]">→</span>
                      </span>
                    </div>

                  </motion.button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* BOTTOM SECTION: Chat Box & Details Sheet (Split Column layout) */}
      <div className="w-full mt-6" id="commissions-chat-section">
        <AnimatePresence mode="wait">
          {!currentCommission ? (
            <motion.div
              key="empty-chat"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="border-4 border-dashed border-[#2F1F17]/30 bg-[#EADCC9]/50 p-16 text-center flex flex-col items-center justify-center min-h-[300px] shadow-sm rounded-sm"
            >
              <span className="text-6xl block animate-bounce mb-3">🕊️</span>
              <h3 className="text-sm font-serif uppercase text-brand-warm-dark font-black">
                Pombo-Correio de Correspondência
              </h3>
              <p className="text-[10px] font-mono text-brand-warm-dark/50 uppercase mt-2 max-w-md leading-relaxed font-bold">
                Selecione uma guilda de contrato ativo acima para iniciar o pergaminho de chat, definir rituais de alimentação e combinar a localização da taverna de forma segura!
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={`chat-active-${currentCommission.id}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
              
              {/* DETAILS SIDEBOARD: Quest Info Sheet (Take up 4/12 width) */}
              <div className="lg:col-span-4 flex flex-col gap-4">
                
                {/* Contract Sheet */}
                <div className="border-4 border-[#2F1F17] bg-[#EADCC9] p-5 shadow-[4px_4px_0px_#2F1F17] flex-1 text-left flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-mono font-black text-brand-red uppercase border-b-4 border-[#2F1F17] pb-2 mb-4 flex items-center gap-1.5">
                      📜 Ficha Detalhada do Pet
                    </h3>
                    
                    <div className="space-y-4">
                      {/* Pet Basic Badge */}
                      <div className="bg-white/60 p-3 border-2 border-[#2F1F17] rounded-sm space-y-1">
                        <span className="text-[8px] font-mono uppercase bg-brand-green text-white font-black px-1.5 py-0.5 rounded-sm border border-[#2F1F17]">
                          {currentCommission.petEspecie}
                        </span>
                        <h4 className="text-sm font-mono font-black text-[#2F1F17] uppercase">
                          {currentCommission.petName}
                        </h4>
                      </div>

                      {/* Detail points */}
                      <div className="text-[10px] font-mono uppercase text-brand-warm-dark/90 space-y-3 leading-relaxed font-bold">
                        <div>
                          <p className="text-brand-red font-black mb-1">⚔️ Comportamento & Atributos:</p>
                          <p className="bg-white/40 p-2.5 border-2 border-[#2F1F17]/20 rounded-none text-[9px] normal-case font-medium">
                            {currentCommission.petDetails}
                          </p>
                        </div>

                        <div>
                          <p className="text-emerald-800 font-black mb-1">🍎 Banquete de Alimentação:</p>
                          <p className="bg-white/40 p-2.5 border-2 border-[#2F1F17]/20 rounded-none text-[9px] normal-case font-medium">
                            {currentCommission.foodInstructions || 'Nenhuma instrução restrita cadastrada no banquete do pet.'}
                          </p>
                        </div>

                        {currentCommission.clientLocation && (
                          <div>
                            <p className="text-blue-900 font-black mb-1">📍 Coordenadas de Encontro:</p>
                            <p className="bg-white/40 p-2.5 border-2 border-[#2F1F17]/20 rounded-none text-[9px] normal-case font-medium flex items-start gap-1">
                              <span>🗺️</span>
                              <span>{currentCommission.clientLocation.address}</span>
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t-2 border-[#2F1F17]/20">
                    <span className="text-[8px] font-mono text-brand-warm-dark/50 uppercase block font-bold">
                      🛡️ Aliança de Quatis segura • ID: {currentCommission.id}
                    </span>
                  </div>
                </div>

                {/* Quick Council Rules */}
                <div className="border-4 border-[#2F1F17] bg-[#F5E6CA] p-4 rounded-none text-left shadow-[4px_4px_0px_#2F1F17]">
                  <h4 className="text-[9px] font-mono font-black text-[#2F1F17] uppercase flex items-center gap-1.5 border-b-2 border-[#2F1F17]/15 pb-1 mb-2">
                    <Info size={11} /> SELO DE SEGURANÇA
                  </h4>
                  <ul className="text-[8px] font-mono text-brand-warm-dark/75 space-y-1 uppercase leading-relaxed font-bold">
                    <li>• Use os botões de ação rápida no chat para esclarecer termos de alimentação ou localização num único clique.</li>
                    <li>• O acordo final sela o XP de aventureiro e a reputação na taverna!</li>
                  </ul>
                </div>
              </div>

              {/* CHAT INTERACTIVE PANEL: Take up 8/12 width, much taller! */}
              <div className="lg:col-span-8">
                <div className="border-4 border-[#2F1F17] bg-[#F5E6CA] shadow-[6px_6px_0px_#2F1F17] flex flex-col h-[580px] rounded-none">
                  
                  {/* Chat Header */}
                  <div className="p-4 bg-[#EADCC9] border-b-4 border-[#2F1F17] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 shrink-0">
                        <PixelAvatar 
                          sprite={isCuidador ? currentCommission.clientAvatar : currentCommission.sitterAvatar} 
                          className="w-full h-full border-4 border-[#2F1F17] bg-white rounded-none shadow-[2px_2px_0px_#2F1F17]" 
                        />
                      </div>
                      <div className="text-left">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[8px] font-mono bg-brand-red text-white font-black px-1.5 py-0.5 rounded-sm border border-[#2F1F17]">
                            {currentCommission.id}
                          </span>
                          <span className="text-[8px] font-mono uppercase bg-brand-green/10 text-brand-green font-black px-2 py-0.5 border border-brand-green/20">
                            {currentCommission.petName}
                          </span>
                        </div>
                        <h2 className="text-xs font-mono font-black text-[#2F1F17] uppercase mt-1">
                          Correspondência com {isCuidador ? currentCommission.clientName : currentCommission.sitterName}
                        </h2>
                      </div>
                    </div>

                    {/* Sitter Action Buttons (Accept / Decline) if Cuidador */}
                    {isCuidador && (
                      <div className="flex items-center gap-1.5 w-full sm:w-auto shrink-0">
                        {currentCommission.status !== 'aceito' && currentCommission.status !== 'recusado' ? (
                          <>
                            <button
                              onClick={() => handleUpdateStatus('recusado')}
                              className="flex-1 sm:flex-initial py-2 px-3 bg-brand-red text-white text-[9px] font-mono font-black uppercase border-2 border-[#2F1F17] hover:bg-red-800 transition-colors focus:outline-none shadow-[2px_2px_0px_#2F1F17] active:translate-y-0.5 active:shadow-none"
                            >
                              Recusar
                            </button>
                            <button
                              onClick={() => handleUpdateStatus('aceito')}
                              className="flex-1 sm:flex-initial py-2 px-3 bg-brand-green text-white text-[9px] font-mono font-black uppercase border-2 border-[#2F1F17] hover:bg-emerald-800 transition-colors focus:outline-none shadow-[2px_2px_0px_#2F1F17] active:translate-y-0.5 active:shadow-none"
                            >
                              ✓ Aceitar Contrato
                            </button>
                          </>
                        ) : (
                          <div className={`text-[9px] font-mono font-black uppercase px-3 py-2 border-2 border-[#2F1F17] ${
                            currentCommission.status === 'aceito' ? 'bg-brand-green text-white' : 'bg-brand-red text-white'
                          }`}>
                            🛡️ CONTRATO {currentCommission.status.toUpperCase()}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Client status representation */}
                    {!isCuidador && (
                      <div className="text-right text-[9px] font-mono font-black uppercase tracking-wider">
                        <span className={`px-3 py-2 border-2 border-[#2F1F17] block shadow-[2px_2px_0px_#2F1F17] ${
                          currentCommission.status === 'aceito' ? 'bg-brand-green text-white' :
                          currentCommission.status === 'recusado' ? 'bg-brand-red text-white' :
                          'bg-amber-500 text-white'
                        }`}>
                          STATUS: {currentCommission.status === 'pendente' ? '⏳ Pendente' :
                                   currentCommission.status === 'negociando' ? '💬 Negociando' :
                                   currentCommission.status === 'aceito' ? '🛡️ Aceito' : '❌ Recusado'}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* CHAT MESSAGES BODY */}
                  <div className="flex-1 p-5 overflow-y-auto bg-[#efeae2] space-y-4 relative border-b-2 border-[#2F1F17]/20">
                    {/* Retro Grid Background Pattern Layer */}
                    <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#2f1f17_1px,transparent_1px)] [background-size:16px_16px]" />

                    {currentCommission.messages.map((msg) => {
                      const isMyMessage = isCuidador 
                        ? msg.sender === 'sitter' 
                        : msg.sender === 'client';

                      return (
                        <div 
                          key={msg.id}
                          className={`flex flex-col max-w-[85%] relative z-10 ${
                            isMyMessage ? 'ml-auto items-end' : 'mr-auto items-start'
                          }`}
                        >
                          {/* Sender Tag */}
                          <span className="text-[8px] font-mono text-brand-warm-dark/60 uppercase mb-1 tracking-wider px-1.5 font-black">
                            {isMyMessage ? 'Você (Aventureiro)' : (isCuidador ? currentCommission.clientName : currentCommission.sitterName)}
                          </span>

                          {/* Message Bubble WhatsApp Style */}
                          <div className={`p-3.5 border-2 border-[#2F1F17] text-[10px] font-mono leading-relaxed text-left shadow-[3px_3px_0px_#2F1F17] relative ${
                            isMyMessage 
                              ? 'bg-[#d9fdd3] text-[#111b21] rounded-2xl rounded-tr-none' 
                              : 'bg-white text-[#111b21] rounded-2xl rounded-tl-none'
                          }`}>
                            {/* Message content */}
                            <p className="whitespace-pre-wrap select-text font-bold">{msg.text}</p>
                            
                            {/* Micro timestamp tucked nicely at the bottom right */}
                            <div className="text-right mt-1.5 flex items-center justify-end gap-1 text-[7px] text-brand-warm-dark/55 font-mono select-none uppercase font-extrabold">
                              <span>{msg.time}</span>
                              {isMyMessage && <span className="text-brand-green">✓✓</span>}
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {/* Typing Indicator */}
                    {isTyping && (
                      <div className="flex items-center gap-1.5 p-2 mr-auto bg-white border-2 border-[#2F1F17] rounded-xl text-[9px] font-mono text-brand-warm-dark/70 shadow-[2px_2px_0px_#2F1F17] relative z-10">
                        <span className="inline-block w-1.5 h-1.5 bg-brand-warm-dark rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="inline-block w-1.5 h-1.5 bg-brand-warm-dark rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="inline-block w-1.5 h-1.5 bg-brand-warm-dark rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        <span className="uppercase tracking-widest font-black text-[8px]">Pombo-correio a caminho...</span>
                      </div>
                    )}

                    <div ref={chatEndRef} />
                  </div>

                  {/* QUICK CONVERSATIONAL SHORTCUTS */}
                  <div className="p-3 bg-[#EADCC9] border-t-2 border-b-2 border-[#2F1F17]/20 flex flex-wrap gap-2 items-center justify-start">
                    <span className="text-[8px] font-mono font-black text-brand-red uppercase tracking-wider block w-full text-left">
                      ⚡ Rituais de Diálogo Rápido:
                    </span>
                    
                    <button
                      onClick={() => handleQuickAction('location')}
                      className="flex items-center gap-1.5 py-1.5 px-3 bg-white text-[#2F1F17] hover:bg-brand-red hover:text-white text-[8px] font-mono font-black uppercase border-2 border-[#2F1F17] transition-all focus:outline-none shadow-[2px_2px_0px_#2F1F17] active:translate-y-0.5 active:shadow-none cursor-pointer"
                      id="btn-quick-location"
                    >
                      <MapPin size={10} />
                      <span>📍 Enviar Localização</span>
                    </button>

                    <button
                      onClick={() => handleQuickAction('food')}
                      className="flex items-center gap-1.5 py-1.5 px-3 bg-white text-[#2F1F17] hover:bg-brand-red hover:text-white text-[8px] font-mono font-black uppercase border-2 border-[#2F1F17] transition-all focus:outline-none shadow-[2px_2px_0px_#2F1F17] active:translate-y-0.5 active:shadow-none cursor-pointer"
                      id="btn-quick-food"
                    >
                      <Utensils size={10} />
                      <span>🍎 Questionar Alimentação</span>
                    </button>

                    <button
                      onClick={() => handleQuickAction('care')}
                      className="flex items-center gap-1.5 py-1.5 px-3 bg-white text-[#2F1F17] hover:bg-brand-red hover:text-white text-[8px] font-mono font-black uppercase border-2 border-[#2F1F17] transition-all focus:outline-none shadow-[2px_2px_0px_#2F1F17] active:translate-y-0.5 active:shadow-none cursor-pointer"
                      id="btn-quick-care"
                    >
                      <HeartHandshake size={10} />
                      <span>💊 Questionar Cuidados</span>
                    </button>
                  </div>

                  {/* WRITE MESSAGE INPUT PANEL */}
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (inputText.trim()) {
                        handleSendMessage(inputText);
                      }
                    }}
                    className="p-3 bg-[#EADCC9] border-t-4 border-[#2F1F17] flex gap-2"
                  >
                    <input
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder="Escreva sua mensagem na correspondência da guilda..."
                      className="flex-1 px-4 py-3 bg-white border-4 border-[#2F1F17] text-brand-warm-dark font-mono text-xs rounded-none outline-none focus:bg-white/95 shadow-inner"
                      id="chat-input-commissions"
                    />
                    <button
                      type="submit"
                      disabled={!inputText.trim()}
                      className="px-4 py-3 bg-brand-green text-white border-4 border-[#2F1F17] shadow-[2px_2px_0px_#2F1F17] hover:bg-emerald-800 disabled:opacity-40 disabled:pointer-events-none active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center focus:outline-none cursor-pointer"
                      id="chat-submit-commissions"
                    >
                      <Send size={15} />
                    </button>
                  </form>

                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
};
