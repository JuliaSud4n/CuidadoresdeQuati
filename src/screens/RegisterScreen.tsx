/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, User, Mail, Phone, FileText, MapPin, Hash, Home, Map, Globe, Check, Camera, Upload, Trash2, Image } from 'lucide-react';
import { PixelAvatar } from '../components/PixelAvatar';

interface Pet {
  nome: string;
  especie: string;
  idade: string;
  cuidados: string;
  quais: string;
  fotos?: string[];
}

interface ConfettiParticle {
  id: number;
  color: string;
  shape: 'circle' | 'square' | 'triangle' | 'streamer';
  size: number;
  delay: number;
  duration: number;
  x: string;
}

interface ConfettiEmoji {
  id: number;
  emoji: string;
  delay: number;
  duration: number;
  x: string;
  startSize: number;
}

const BirthdayConfetti = () => {
  const particles = React.useMemo(() => {
    const arr: ConfettiParticle[] = [];
    const colors = [
      '#FFC107', '#FF5722', '#E91E63', '#9C27B0', 
      '#3F51B5', '#00BCD4', '#4CAF50', '#8BC34A', 
      '#FFD700', '#FF69B4', '#00FFFF', '#FF9800'
    ];
    const shapes: ('circle' | 'square' | 'triangle' | 'streamer')[] = ['circle', 'square', 'triangle', 'streamer'];
    
    for (let i = 0; i < 75; i++) {
      arr.push({
        id: i,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        size: Math.random() * 8 + 8, // 8px to 16px
        delay: Math.random() * 5,
        duration: Math.random() * 4 + 4, // 4s to 8s
        x: `${Math.random() * 94 + 3}%`,
      });
    }
    return arr;
  }, []);

  const emojis = React.useMemo(() => {
    const list = ['🎉', '🎈', '🎁', '🍰', '🧁', '🥳', '🐾', '🐶', '🐱', '✨', '👑', '🎂'];
    const arr: ConfettiEmoji[] = [];
    for (let i = 0; i < 16; i++) {
      arr.push({
        id: i,
        emoji: list[Math.floor(Math.random() * list.length)],
        delay: Math.random() * 6,
        duration: Math.random() * 5 + 5, // 5s to 10s
        x: `${Math.random() * 90 + 5}%`,
        startSize: Math.random() * 16 + 22, // 22px to 38px
      });
    }
    return arr;
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[9999]" id="birthday-confetti-layer">
      {particles.map((p) => (
        <motion.div
          key={`particle-${p.id}`}
          style={{
            position: 'absolute',
            left: p.x,
            top: '-5%',
            width: p.size,
            height: p.shape === 'streamer' ? p.size * 3.5 : p.size,
            borderRadius: p.shape === 'circle' ? '50%' : p.shape === 'streamer' ? '99px' : '2px',
            backgroundColor: p.color,
            pointerEvents: 'none',
          }}
          initial={{ y: '-10vh', rotate: 0, opacity: 1 }}
          animate={{
            y: '110vh',
            rotate: [0, 360, 720],
            x: [0, Math.sin(p.id) * 35, -Math.sin(p.id) * 35, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}

      {emojis.map((e) => (
        <motion.div
          key={`emoji-${e.id}`}
          style={{
            position: 'absolute',
            left: e.x,
            bottom: '-12%',
            fontSize: e.startSize,
            pointerEvents: 'none',
          }}
          initial={{ y: '0vh', opacity: 0, scale: 0.5, rotate: 0 }}
          animate={{
            y: '-115vh',
            opacity: [0, 1, 1, 0],
            scale: [0.5, 1.3, 1, 0.7],
            rotate: [-15, 15, -15, 15],
          }}
          transition={{
            duration: e.duration,
            delay: e.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

interface RegisterScreenProps {
  onBack: () => void;
  onSuccess: (name: string, pets: Pet[], icon: string, fullProfile?: any) => void;
}

const formatCPF = (val: string): string => {
  const digits = val.replace(/\D/g, '').substring(0, 11);
  if (digits.length > 9) {
    return `${digits.substring(0, 3)}.${digits.substring(3, 6)}.${digits.substring(6, 9)}-${digits.substring(9)}`;
  } else if (digits.length > 6) {
    return `${digits.substring(0, 3)}.${digits.substring(3, 6)}.${digits.substring(6)}`;
  } else if (digits.length > 3) {
    return `${digits.substring(0, 3)}.${digits.substring(3)}`;
  }
  return digits;
};

const formatTelefone = (val: string): string => {
  const digits = val.replace(/\D/g, '').substring(0, 11);
  if (digits.length === 0) return '';
  
  let formatted = '(';
  formatted += digits.substring(0, 2);
  
  if (digits.length > 2) {
    formatted += ') ';
    if (digits.length > 7) {
      formatted += `${digits.substring(2, 7)}-${digits.substring(7)}`;
    } else {
      formatted += digits.substring(2);
    }
  }
  return formatted;
};

const formatCEP = (val: string): string => {
  const digits = val.replace(/\D/g, '').substring(0, 8);
  if (digits.length > 5) {
    return `${digits.substring(0, 5)}-${digits.substring(5)}`;
  }
  return digits;
};

const formatAgencia = (val: string): string => {
  const cleaned = val.replace(/[^0-9a-zA-Z]/g, '').substring(0, 5);
  if (cleaned.length > 4) {
    return `${cleaned.substring(0, 4)}-${cleaned.substring(4)}`;
  }
  return cleaned;
};

const formatConta = (val: string): string => {
  const cleaned = val.replace(/[^0-9a-zA-Z]/g, '').substring(0, 12);
  if (cleaned.length > 1) {
    return `${cleaned.substring(0, cleaned.length - 1)}-${cleaned.substring(cleaned.length - 1)}`;
  }
  return cleaned;
};

export const RegisterScreen = ({ onBack, onSuccess }: RegisterScreenProps) => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    cpf: '',
    cep: '',
    logradouro: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    uf: '',
    banco: '',
    agencia: '',
    conta: '',
    chavePix: '',
    isCuidador: false,
  });

  const [selectedOwnerIcon, setSelectedOwnerIcon] = useState('wizard');
  
  const [cepLoading, setCepLoading] = useState(false);
  const [cepError, setCepError] = useState('');

  const [petData, setPetData] = useState({
    nome: '',
    especie: '',
    idade: '',
    cuidados: 'nao',
    quais: '',
  });

  const [petPhotos, setPetPhotos] = useState<string[]>([]);

  const [registeredPets, setRegisteredPets] = useState<Array<any>>([]);
  const [petMessage, setPetMessage] = useState('');

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [allSubmittedPhotos, setAllSubmittedPhotos] = useState<string[]>([]);
  const [finalRegisteredPets, setFinalRegisteredPets] = useState<Pet[]>([]);
  const [carouselIndex, setCarouselIndex] = useState(0);

  React.useEffect(() => {
    if (isSubmitted && allSubmittedPhotos.length > 1) {
      const interval = setInterval(() => {
        setCarouselIndex((prev) => (prev + 1) % allSubmittedPhotos.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isSubmitted, allSubmittedPhotos]);

  const fetchAddressByCEP = async (cepStr: string) => {
    const cleanCEP = cepStr.replace(/\D/g, '');
    if (cleanCEP.length === 8) {
      setCepLoading(true);
      setCepError('');
      try {
        const res = await fetch(`https://viacep.com.br/ws/${cleanCEP}/json/`);
        const data = await res.json();
        if (data && !data.erro) {
          setFormData((prev) => ({
            ...prev,
            logradouro: data.logradouro || '',
            bairro: data.bairro || '',
            cidade: data.localidade || '',
            uf: data.uf || '',
          }));
        } else {
          setCepError('CEP não encontrado.');
        }
      } catch (err) {
        console.error('Erro ao buscar CEP:', err);
        setCepError('Erro de conexão ao buscar o CEP.');
      } finally {
        setCepLoading(false);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;
    
    if (name === 'telefone') {
      formattedValue = formatTelefone(value);
    } else if (name === 'cpf') {
      formattedValue = formatCPF(value);
    } else if (name === 'cep') {
      formattedValue = formatCEP(value);
      fetchAddressByCEP(formattedValue);
    } else if (name === 'agencia') {
      formattedValue = formatAgencia(value);
    } else if (name === 'conta') {
      formattedValue = formatConta(value);
    }
    
    setFormData((prev) => ({ ...prev, [name]: formattedValue }));
  };

  const handlePetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPetData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddAnotherPet = () => {
    if (!petData.nome) {
      setPetMessage('Por favor, informe pelo menos o nome do pet atual.');
      setTimeout(() => setPetMessage(''), 3000);
      return;
    }
    if (petPhotos.length < 1) {
      setPetMessage('Por favor, adicione pelo menos 1 foto para o seu pet (mín: 1, máx: 20).');
      setTimeout(() => setPetMessage(''), 3000);
      return;
    }
    setRegisteredPets(prev => [...prev, { ...petData, fotos: petPhotos }]);
    setPetData({
      nome: '',
      especie: '',
      idade: '',
      cuidados: 'nao',
      quais: '',
    });
    setPetPhotos([]);
    setPetMessage(`Seu pet "${petData.nome}" foi cadastrado com sucesso!`);
    setTimeout(() => setPetMessage(''), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Compile pets, including current petData inputs if a pet name was entered
    const finalPets = [...registeredPets];
    if (petData.nome.trim()) {
      if (petPhotos.length < 1) {
        setPetMessage('Por favor, adicione pelo menos 1 foto do seu pet (mín: 1, máx: 20) para cadastrá-lo.');
        setTimeout(() => setPetMessage(''), 4000);
        return;
      }
      finalPets.push({ ...petData, fotos: petPhotos });
    } else if (finalPets.length === 0 && !formData.isCuidador) {
      setPetMessage('Adicione pelo menos um pet para concluir o cadastro.');
      setTimeout(() => setPetMessage(''), 4000);
      return;
    }
    
    // Compile all inserted photos across all pets for the success carousel
    const compiledPhotos: string[] = [];
    finalPets.forEach(pet => {
      if (pet.fotos && pet.fotos.length > 0) {
        compiledPhotos.push(...pet.fotos);
      }
    });

    setAllSubmittedPhotos(compiledPhotos);
    setFinalRegisteredPets(finalPets);
    setIsSubmitted(true);
  };

  return (
    <motion.div
      key="register"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      className="min-h-screen flex flex-col items-center p-6 md:p-12 relative z-10 w-full"
      id="register-screen"
    >
      <header className="w-full flex items-center justify-between mb-8 md:mb-12 max-w-2xl mx-auto">
        <button 
          onClick={onBack}
          className="p-2.5 bg-[#8B5A2B] border-4 border-[#2F1F17] text-white hover:bg-amber-950 transition-all shadow-[2px_2px_0px_#2F1F17] group active:translate-y-0.5 active:shadow-[1px_1px_0px_#2F1F17]"
          id="back-button"
        >
          <ChevronLeft size={18} className="transition-transform group-hover:-translate-x-0.5" />
        </button>
        <div className="flex flex-col items-end">
          <span className="text-xl font-serif text-brand-red leading-none">
            🏰 Cuidadores de <span className="text-brand-green">Quati</span>
          </span>
          <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-brand-warm-dark/50 mt-1">ESCUDO</span>
        </div>
      </header>

      <main className="w-full max-w-2xl mx-auto bg-[#F5E6CA] border-8 border-[#2F1F17] p-6 md:p-10 shadow-[8px_8px_0px_rgba(0,0,0,0.15)] relative">
        {/* Castle Battlements styling */}
        <div className="absolute top-0 left-6 right-6 h-2 bg-[#2F1F17] flex justify-between">
          <div className="w-3 h-2 bg-[#2F1F17]" />
          <div className="w-3 h-2 bg-[#2F1F17]" />
          <div className="w-3 h-2 bg-[#2F1F17]" />
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {isSubmitted ? (
            <motion.div 
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               className="flex flex-col items-center justify-center py-6 text-center space-y-6"
            >
              {/* Confetti celebration mount! */}
              <BirthdayConfetti />

              <div className="w-20 h-20 bg-[#8B5A2B] border-4 border-[#2F1F17] shadow-[4px_4px_0px_#2F1F17] flex items-center justify-center text-white mb-2 animate-bounce">
                <span className="text-4xl">👑</span>
              </div>

              {/* EXACT USER-REQUESTED LABEL: "cadastro finalizadooooooo" */}
              <h2 className="text-2xl md:text-3xl font-serif font-black text-brand-red tracking-tight leading-tight uppercase text-center" id="cadastro-finalizado-header">
                cadastro finalizadooooooo
              </h2>

              <p className="text-brand-warm-dark/80 max-w-md text-xs font-mono font-semibold leading-relaxed">
                o pet mais lendário do reino está cadastrado no pergaminho de honra!
              </p>

              {/* CAROUSEL CONTAINER */}
              {allSubmittedPhotos.length > 0 ? (
                <div className="w-full max-w-md space-y-4" id="pet-success-carousel">
                  <div className="relative w-full aspect-square border-8 border-[#2F1F17] overflow-hidden shadow-2xl bg-[#EADCC9] flex items-center justify-center group">
                    {/* Active Image with transition */}
                    {allSubmittedPhotos.map((photo, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ 
                          opacity: index === carouselIndex ? 1 : 0,
                          scale: index === carouselIndex ? 1 : 0.95
                        }}
                        transition={{ duration: 0.4 }}
                        className={`absolute inset-0 w-full h-full ${index === carouselIndex ? 'z-10' : 'z-0 pointer-events-none'}`}
                      >
                        <img
                          src={photo}
                          alt={`Foto de cadastro ${index + 1}`}
                          className="w-full h-full object-cover select-none"
                          referrerPolicy="no-referrer"
                        />
                      </motion.div>
                    ))}

                    {/* Gradient Overlay for design elegance */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent z-15 pointer-events-none" />

                    {/* Carousel Left Navigation Arrow */}
                    {allSubmittedPhotos.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setCarouselIndex((prev) => (prev - 1 + allSubmittedPhotos.length) % allSubmittedPhotos.length)}
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-25 w-10 h-10 bg-[#8B5A2B] hover:bg-amber-950 text-[#F5E6CA] border-4 border-[#2F1F17] flex items-center justify-center shadow-md active:translate-y-[calc(50%-2px)] transition-all text-xs font-mono font-bold"
                      >
                        ◀
                      </button>
                    )}

                    {/* Carousel Right Navigation Arrow */}
                    {allSubmittedPhotos.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setCarouselIndex((prev) => (prev + 1) % allSubmittedPhotos.length)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-25 w-10 h-10 bg-[#8B5A2B] hover:bg-amber-950 text-[#F5E6CA] border-4 border-[#2F1F17] flex items-center justify-center shadow-md active:translate-y-[calc(50%-2px)] transition-all text-xs font-mono font-bold"
                      >
                        ▶
                      </button>
                    )}

                    {/* Carousel Bottom indicators dots */}
                    {allSubmittedPhotos.length > 1 && (
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-25 flex gap-1 px-2.5 py-1 bg-[#2F1F17] border-2 border-[#1e1313]">
                        {allSubmittedPhotos.map((_, index) => (
                          <button
                            key={index}
                            type="button"
                            onClick={() => setCarouselIndex(index)}
                            className={`w-2.5 h-2.5 transition-all ${index === carouselIndex ? 'bg-[#D4AF37] scale-110' : 'bg-[#EADCC9]/50'}`}
                          />
                        ))}
                      </div>
                    )}

                    {/* Cute Over-image Sticker Badge */}
                    <span className="absolute top-4 right-4 z-20 bg-[#2F1F17] text-[#D4AF37] text-[9px] uppercase tracking-wider font-extrabold px-3 py-1.5 border-2 border-[#D4AF37] shadow-md flex items-center gap-1 font-mono">
                      📸 Registro {carouselIndex + 1} / {allSubmittedPhotos.length}
                    </span>
                  </div>

                  {/* Micro Thumbnails Bar */}
                  {allSubmittedPhotos.length > 1 && (
                    <div className="flex gap-2 justify-center overflow-x-auto py-1 max-w-full px-2 scrollbar-none">
                      {allSubmittedPhotos.map((photo, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => setCarouselIndex(index)}
                          className={`w-11 h-11 border-4 transition-all ${
                            index === carouselIndex 
                              ? 'border-[#D4AF37] scale-105' 
                              : 'border-[#2F1F17] opacity-60 hover:opacity-100 hover:scale-102'
                          }`}
                        >
                          <img src={photo} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-8 bg-[#EADCC9] border-4 border-[#2F1F17] text-xs font-mono font-bold text-center">
                  🐩 Nenhum arquivo de foto enviado.
                </div>
              )}

              {/* Action Confirm Button to Proceed */}
              <div className="pt-4 w-full max-w-xs">
                <button
                  type="button"
                  onClick={() => onSuccess(formData.nome, finalRegisteredPets, selectedOwnerIcon, formData)}
                  className="w-full py-4.5 bg-brand-green hover:bg-emerald-800 text-[#F5E6CA] font-mono font-extrabold uppercase tracking-widest text-[11px] border-4 border-[#2F1F17] shadow-[4px_4px_0px_#2F1F17] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#2F1F17] active:translate-y-[2px] active:shadow-[1px_1px_0px_#2F1F17] transition-all text-center"
                >
                  ENTRAR NA TAVERNA ★
                </button>
              </div>
            </motion.div>
          ) : (
            <>
              <h2 className="text-2xl md:text-3xl font-serif text-center text-brand-warm-dark mb-8">
                ESCRIÇÃO DE NOVO DONO
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6" id="register-form">
                {/* Seção: Informações Pessoais */}
                <div className="space-y-4">
                  <h3 className="text-[11px] font-mono uppercase font-black tracking-wider text-brand-green mb-2 opacity-80 border-b-4 border-[#2F1F17] pb-1">
                    🌟 Informações Pessoais
                  </h3>

                  {/* Escolha do Tipo de Aliança / Conta */}
                  <div className="bg-[#EADCC9] border-4 border-[#2F1F17] p-4 mb-4 rounded-sm">
                    <span className="block text-[10px] font-mono uppercase font-black tracking-wide text-brand-warm-dark mb-2 text-center">
                      ⚔️ Tipo de Cadastro na Aliança de Quatis
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, isCuidador: false }))}
                        className={`py-3 px-2 border-4 text-center font-mono font-black text-[10px] uppercase transition-all shadow-[2px_2px_0px_rgba(0,0,0,0.1)] ${
                          !formData.isCuidador 
                            ? 'bg-brand-red text-white border-[#2F1F17]' 
                            : 'bg-white/40 text-[#2F1F17]/70 border-[#2F1F17]/30 hover:bg-white/70'
                        }`}
                        id="select-tutor-role"
                      >
                        🛡️ Tutor de Pets
                        <span className="block text-[7px] font-normal opacity-80 mt-1 uppercase">Quero contratar</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, isCuidador: true }))}
                        className={`py-3 px-2 border-4 text-center font-mono font-black text-[10px] uppercase transition-all shadow-[2px_2px_0px_rgba(0,0,0,0.1)] ${
                          formData.isCuidador 
                            ? 'bg-brand-green text-white border-[#2F1F17]' 
                            : 'bg-white/40 text-[#2F1F17]/70 border-[#2F1F17]/30 hover:bg-white/70'
                        }`}
                        id="select-sitter-role"
                      >
                        ✨ Cuidador(a)
                        <span className="block text-[7px] font-normal opacity-80 mt-1 uppercase">Prestar serviços</span>
                      </button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Nome */}
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase font-bold tracking-wider opacity-60 ml-1">Nome de Cavaleiro</label>
                      <div className="relative group">
                        <input 
                          type="text" 
                          name="nome"
                          required
                          value={formData.nome}
                          onChange={handleChange}
                          placeholder="Seu nome legítimo"
                          className="w-full pl-10 pr-4 py-3 bg-[#EADCC9] border-4 border-[#2F1F17] text-brand-warm-dark font-mono text-xs rounded-none outline-none focus:bg-white transition-all shadow-inner"
                          id="register-nome"
                        />
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2F1F17]/50" size={14} />
                      </div>
                    </div>


                    {/* Email */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold tracking-widest opacity-60 ml-2">E-mail</label>
                      <div className="relative group">
                        <input 
                          type="email" 
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Seu melhor e-mail"
                          className="w-full pl-11 pr-4 py-4 bg-white border-2 border-transparent rounded-2xl outline-none focus:border-brand-red transition-all shadow-sm group-hover:shadow-md text-sm text-brand-warm-dark"
                          id="register-email"
                        />
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-warm-dark opacity-30" size={18} />
                      </div>
                    </div>

                    {/* Telefone */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold tracking-widest opacity-60 ml-2">Telefone (com DDD)</label>
                      <div className="relative group">
                        <input 
                          type="tel" 
                          name="telefone"
                          required
                          value={formData.telefone}
                          onChange={handleChange}
                          placeholder="(11) 99999-9999"
                          className="w-full pl-11 pr-4 py-4 bg-white border-2 border-transparent rounded-2xl outline-none focus:border-brand-red transition-all shadow-sm group-hover:shadow-md text-sm text-brand-warm-dark"
                          id="register-telefone"
                        />
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-warm-dark opacity-30" size={18} />
                      </div>
                    </div>

                    {/* CPF */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold tracking-widest opacity-60 ml-2">CPF</label>
                      <div className="relative group">
                        <input 
                          type="text" 
                          name="cpf"
                          required
                          value={formData.cpf}
                          onChange={handleChange}
                          placeholder="000.000.000-00"
                          className="w-full pl-11 pr-4 py-4 bg-white border-2 border-transparent rounded-2xl outline-none focus:border-brand-red transition-all shadow-sm group-hover:shadow-md text-sm text-brand-warm-dark"
                          id="register-cpf"
                        />
                        <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-warm-dark opacity-30" size={18} />
                      </div>
                    </div>
                  </div>

                  {/* Escolha do Ícone do Dono em Pixel Art Temático */}
                  <div className="space-y-4 pt-4">
                    <label className="text-[9px] font-mono uppercase font-bold tracking-wider opacity-80 block ml-1 text-brand-green">
                      ESCOLHA O SEU AVATAR EM PIXEL ART PARA O REINO (OBRIGATÓRIO)
                    </label>
                    <div className="flex flex-wrap gap-[#15px] p-6 bg-[#EADCC9]/50 border-4 border-[#2F1F17] justify-center">
                      {[
                        { icon: 'wizard', label: 'Magos' },
                        { icon: 'viking', label: 'Vikings' },
                        { icon: 'caveira', label: 'Caveiras' },
                        { icon: 'pirata', label: 'Piratas' }
                      ].map((item) => (
                        <button
                          key={item.icon}
                          type="button"
                          onClick={() => setSelectedOwnerIcon(item.icon)}
                          className={`w-[72px] h-[72px] border-4 p-2 transition-all flex flex-col items-center justify-center relative rounded-md ${
                            selectedOwnerIcon === item.icon
                              ? 'bg-amber-100 border-brand-red scale-110 shadow-md'
                              : 'bg-stone-100 border-[#2F1F17] hover:bg-white hover:border-brand-green hover:scale-105'
                          }`}
                          title={item.label}
                        >
                          <PixelAvatar sprite={item.icon} className="w-[36px] h-[36px]" />
                          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-[#2F1F17] text-[#FFF3E3] text-[6px] font-mono border border-brand-yellow-pastel/55 px-1 py-0.5 leading-none whitespace-nowrap uppercase tracking-wider">
                            {item.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Seção: Endereço */}
                <div className="space-y-4 pt-2">
                  <h3 className="text-xs uppercase font-bold tracking-widest text-brand-green mb-2 opacity-80 border-b border-brand-green/10 pb-1">
                    Endereço
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* CEP */}
                    <div className="space-y-1 md:col-span-1">
                      <div className="flex justify-between items-center mr-1">
                        <label className="text-[10px] uppercase font-bold tracking-widest opacity-60 ml-2">CEP</label>
                        {cepLoading && (
                          <span className="text-[9px] text-brand-green font-bold animate-pulse">Buscando... 🔎</span>
                        )}
                      </div>
                      <div className="relative group">
                        <input 
                          type="text" 
                          name="cep"
                          required
                          value={formData.cep}
                          onChange={handleChange}
                          placeholder="00000-000"
                          className="w-full pl-11 pr-4 py-4 bg-white border-2 border-transparent rounded-2xl outline-none focus:border-brand-red transition-all shadow-sm group-hover:shadow-md text-sm text-brand-warm-dark font-medium"
                          id="register-cep"
                        />
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-warm-dark opacity-30" size={18} />
                      </div>
                      {cepError && (
                        <p className="text-[9px] text-brand-red font-bold ml-2 mt-0.5">{cepError}</p>
                      )}
                      {!cepError && !cepLoading && formData.cep.replace(/\D/g, '').length === 8 && (
                        <p className="text-[9px] text-emerald-600 font-bold ml-2 mt-0.5">✓ Endereço autocompletado!</p>
                      )}
                    </div>

                    {/* Logradouro */}
                    <div className="space-y-1 md:col-span-2">
                      <label className="text-[10px] uppercase font-bold tracking-widest opacity-60 ml-2">Logradouro / Rua</label>
                      <div className="relative group">
                        <input 
                          type="text" 
                          name="logradouro"
                          required
                          value={formData.logradouro}
                          onChange={handleChange}
                          placeholder="Av, Rua, Travessa..."
                          className="w-full pl-11 pr-4 py-4 bg-white border-2 border-transparent rounded-2xl outline-none focus:border-brand-red transition-all shadow-sm group-hover:shadow-md text-sm text-brand-warm-dark"
                          id="register-logradouro"
                        />
                        <Home className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-warm-dark opacity-30" size={18} />
                      </div>
                    </div>

                    {/* Número */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold tracking-widest opacity-60 ml-2">Número</label>
                      <div className="relative group">
                        <input 
                          type="text" 
                          name="numero"
                          required
                          value={formData.numero}
                          onChange={handleChange}
                          placeholder="Ex: 123"
                          className="w-full pl-11 pr-4 py-4 bg-white border-2 border-transparent rounded-2xl outline-none focus:border-brand-red transition-all shadow-sm group-hover:shadow-md text-sm text-brand-warm-dark"
                          id="register-numero"
                        />
                        <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-warm-dark opacity-30" size={18} />
                      </div>
                    </div>

                    {/* Complemento */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold tracking-widest opacity-60 ml-2">Complemento</label>
                      <div className="relative group">
                        <input 
                          type="text" 
                          name="complemento"
                          value={formData.complemento}
                          onChange={handleChange}
                          placeholder="Apto, Bloco, etc."
                          className="w-full pl-4 pr-4 py-4 bg-white border-2 border-transparent rounded-2xl outline-none focus:border-brand-red transition-all shadow-sm group-hover:shadow-md text-sm text-brand-warm-dark"
                          id="register-complemento"
                        />
                      </div>
                    </div>

                    {/* Bairro */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold tracking-widest opacity-60 ml-2">Bairro</label>
                      <div className="relative group">
                        <input 
                          type="text" 
                          name="bairro"
                          required
                          value={formData.bairro}
                          onChange={handleChange}
                          placeholder="Bairro"
                          className="w-full pl-11 pr-4 py-4 bg-white border-2 border-transparent rounded-2xl outline-none focus:border-brand-red transition-all shadow-sm group-hover:shadow-md text-sm text-brand-warm-dark"
                          id="register-bairro"
                        />
                        <Map className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-warm-dark opacity-30" size={18} />
                      </div>
                    </div>

                    {/* Cidade */}
                    <div className="space-y-1 md:col-span-2">
                      <label className="text-[10px] uppercase font-bold tracking-widest opacity-60 ml-2">Cidade</label>
                      <div className="relative group">
                        <input 
                          type="text" 
                          name="cidade"
                          required
                          value={formData.cidade}
                          onChange={handleChange}
                          placeholder="Cidade"
                          className="w-full pl-11 pr-4 py-4 bg-white border-2 border-transparent rounded-2xl outline-none focus:border-brand-red transition-all shadow-sm group-hover:shadow-md text-sm text-brand-warm-dark"
                          id="register-cidade"
                        />
                        <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-warm-dark opacity-30" size={18} />
                      </div>
                    </div>

                    {/* UF */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold tracking-widest opacity-60 ml-2">UF</label>
                      <div className="relative group">
                        <input 
                          type="text" 
                          name="uf"
                          required
                          maxLength={2}
                          value={formData.uf}
                          onChange={handleChange}
                          placeholder="SP"
                          className="w-full px-4 py-4 bg-white border-2 border-transparent rounded-2xl outline-none focus:border-brand-red transition-all shadow-sm group-hover:shadow-md text-sm text-brand-warm-dark text-center uppercase"
                          id="register-uf"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Seção: Dados Bancários */}
                <div className="space-y-4 pt-2">
                  <h3 className="text-[11px] font-mono uppercase font-black tracking-wider text-brand-red mb-2 opacity-80 border-b-4 border-[#2F1F17] pb-1 flex items-center gap-1.5">
                    💰 Dados Bancários da Aliança
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Banco */}
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase font-bold tracking-wider opacity-60 ml-1">Banco / Guilda</label>
                      <div className="relative group">
                        <input 
                          type="text" 
                          name="banco"
                          required
                          value={formData.banco}
                          onChange={handleChange}
                          placeholder="Ex: Nubank, Itaú, BB"
                          className="w-full pl-4 pr-4 py-3 bg-[#EADCC9] border-4 border-[#2F1F17] text-brand-warm-dark font-mono text-xs rounded-none outline-none focus:bg-white transition-all shadow-inner"
                          id="register-banco"
                        />
                      </div>
                    </div>

                    {/* Agência */}
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase font-bold tracking-wider opacity-60 ml-1">Agência</label>
                      <div className="relative group">
                        <input 
                          type="text" 
                          name="agencia"
                          required
                          value={formData.agencia}
                          onChange={handleChange}
                          placeholder="Ex: 0001"
                          className="w-full pl-4 pr-4 py-3 bg-[#EADCC9] border-4 border-[#2F1F17] text-brand-warm-dark font-mono text-xs rounded-none outline-none focus:bg-white transition-all shadow-inner"
                          id="register-agencia"
                        />
                      </div>
                    </div>

                    {/* Conta */}
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase font-bold tracking-wider opacity-60 ml-1">Conta com Dígito</label>
                      <div className="relative group">
                        <input 
                          type="text" 
                          name="conta"
                          required
                          value={formData.conta}
                          onChange={handleChange}
                          placeholder="Ex: 123456-7"
                          className="w-full pl-4 pr-4 py-3 bg-[#EADCC9] border-4 border-[#2F1F17] text-brand-warm-dark font-mono text-xs rounded-none outline-none focus:bg-white transition-all shadow-inner"
                          id="register-conta"
                        />
                      </div>
                    </div>

                    {/* Chave Pix */}
                    <div className="space-y-1 md:col-span-3">
                      <label className="text-[9px] font-mono uppercase font-bold tracking-wider opacity-60 ml-1">Chave Pix para Resgate de Moedas</label>
                      <div className="relative group">
                        <input 
                          type="text" 
                          name="chavePix"
                          required
                          value={formData.chavePix}
                          onChange={handleChange}
                          placeholder="CPF, E-mail, Celular ou Aliança Aleatória"
                          className="w-full pl-4 pr-4 py-3 bg-[#EADCC9] border-4 border-[#2F1F17] text-brand-warm-dark font-mono text-xs rounded-none outline-none focus:bg-white transition-all shadow-inner"
                          id="register-chavepix"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Linha Divisória */}
                <hr className="border-[#2F1F17] border-t-4 my-8" />

                {/* Seção: Cadastro do Pet */}
                <div className="space-y-4">
                  <h3 className="text-[11px] font-mono uppercase font-black tracking-wider text-brand-green mb-2 opacity-80 border-b-4 border-[#2F1F17] pb-1">
                    🌟 Cadastro do Pet {formData.isCuidador ? '(Opcional para Cuidadores)' : ''}
                  </h3>

                  {formData.isCuidador && (
                    <div className="p-3.5 bg-brand-green/10 border-4 border-[#2F1F17] text-[9px] font-mono text-emerald-900 uppercase leading-relaxed rounded-sm">
                      💡 Como cuidador, você não precisa ter um pet cadastrado para entrar na taverna! Mas sinta-se livre para cadastrar os seus se tiver.
                    </div>
                  )}

                  {/* COMPONENTE COLOCAR FOTOS NO TOPO DO CADASTRO DO PET */}
                  <div className="space-y-3 bg-white/60 p-5 rounded-[2rem] border border-brand-green/10" id="pet-photo-gallery-container">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-brand-green/5 pb-2">
                      <div>
                        <h4 className="text-xs font-bold text-brand-green uppercase tracking-wider flex items-center gap-1.5">
                          📸 Galeria de Fotos do Pet <span className="text-brand-red font-black">*</span>
                        </h4>
                        <p className="text-[10px] text-brand-warm-dark/60 font-medium font-sans">Selecione de 1 a 20 fotos para o perfil do seu pet.</p>
                      </div>
                      <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                        petPhotos.length >= 1 ? 'bg-brand-green/10 text-brand-green' : 'bg-brand-red/10 text-brand-red animate-pulse'
                      }`}>
                        {petPhotos.length} / 20 Fotos
                      </span>
                    </div>

                    {/* Dragger area & file selection */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Upload Box */}
                      <div className="border-2 border-dashed border-brand-green/35 rounded-2xl p-4 flex flex-col items-center justify-center bg-white/40 hover:bg-white/80 transition-all text-center relative group min-h-[140px] cursor-pointer">
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={(e) => {
                            if (e.target.files) {
                              const filesArray = Array.from(e.target.files) as File[];
                              const newPhotos: string[] = [];
                              filesArray.forEach((file) => {
                                const url = URL.createObjectURL(file);
                                newPhotos.push(url);
                              });
                              setPetPhotos((prev) => {
                                const combined = [...prev, ...newPhotos];
                                if (combined.length > 20) {
                                  setPetMessage('Limite de 20 fotos atingido. Apenas as 20 primeiras foram salvas.');
                                  setTimeout(() => setPetMessage(''), 3000);
                                  return combined.slice(0, 20);
                                }
                                return combined;
                              });
                            }
                          }}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        <Upload className="text-brand-green mb-2 opacity-70 group-hover:scale-110 transition-transform" size={28} />
                        <span className="text-xs font-bold text-brand-warm-dark block">Arraste ou Clique para enviar</span>
                        <span className="text-[9px] text-brand-warm-dark/50 font-medium mt-1">JPEG, PNG ou WEBP</span>
                      </div>

                      {/* Cute Preset Quick Select - Amazing UX! */}
                      <div className="bg-brand-yellow-pastel/15 rounded-2xl p-4 border border-brand-yellow-pastel/50 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] uppercase font-bold text-brand-warm-dark/70 tracking-widest block mb-1">Sem fotos no aparelho?</span>
                          <p className="text-[9px] text-brand-warm-dark/60 leading-relaxed">
                            Clique nas imagens ou botões abaixo para adicionar fotos pré-definidas de pets fofinhos instantaneamente!
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {[
                            { name: 'Husky 🐶', url: 'https://images.unsplash.com/photo-1531804055935-76f44d7c3621?auto=format&fit=crop&q=80&w=200' },
                            { name: 'Siamese 🐱', url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=200' },
                            { name: 'Rabbit 🐰', url: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&q=80&w=200' },
                            { name: 'Pug 🐕', url: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80&w=200' },
                            { name: 'Calopsita 🦜', url: 'https://images.unsplash.com/photo-1522858164446-a44c06c3529b?auto=format&fit=crop&q=80&w=200' }
                          ].map((preset, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => {
                                setPetPhotos((prev) => {
                                  if (prev.length >= 20) {
                                    setPetMessage('Limite de 20 fotos atingido.');
                                    setTimeout(() => setPetMessage(''), 3000);
                                    return prev;
                                  }
                                  return [...prev, preset.url];
                                });
                              }}
                              className="text-[10px] font-bold bg-white hover:bg-brand-yellow-pastel border border-brand-green/10 px-2 py-1 rounded-lg shadow-sm hover:scale-105 active:scale-95 transition-all text-brand-warm-dark"
                            >
                              {preset.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Image thumbnails preview gallery */}
                    {petPhotos.length > 0 && (
                      <div className="bg-white/40 p-3 rounded-2xl border border-brand-green/5 max-h-[190px] overflow-y-auto">
                        <span className="text-[9px] uppercase tracking-wider font-extrabold text-brand-green/80 block mb-2">Fotos Selecionadas (Mín: 1, Máx: 20)</span>
                        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
                          {petPhotos.map((photoUrl, idx) => (
                            <div key={idx} className="relative aspect-square rounded-xl overflow-hidden group shadow-sm bg-gray-100 border border-brand-green/10">
                              <img
                                src={photoUrl}
                                alt={`Sua foto número ${idx + 1}`}
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  setPetPhotos((prev) => prev.filter((_, i) => i !== idx));
                                }}
                                className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white focus:outline-none"
                              >
                                <Trash2 size={14} className="stroke-[2.5]" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {registeredPets.length > 0 && (
                    <div className="bg-brand-green/10 rounded-2xl p-4 mb-4 text-xs font-semibold text-brand-green flex flex-col gap-1.5">
                      <span className="font-bold uppercase tracking-wider text-[10px]">Pets cadastrados nesta sessão ({registeredPets.length}):</span>
                      <div className="flex flex-wrap gap-2.5 mt-1">
                        {registeredPets.map((p, idx) => (
                          <span key={idx} className="bg-white/90 px-3 py-1.5 rounded-full border border-brand-green/20 flex items-center gap-2 shadow-sm text-brand-warm-dark">
                            {p.fotos && p.fotos.length > 0 ? (
                              <img src={p.fotos[0]} alt={p.nome} className="w-6 h-6 rounded-full object-cover border border-brand-green/10" referrerPolicy="no-referrer" />
                            ) : (
                              <span className="text-sm">🐾</span>
                            )}
                            <span className="font-bold">{p.nome}</span>
                            <span className="text-[9px] text-brand-warm-dark/60">({p.especie || 'Pet'}{p.idade ? `, ${p.idade}` : ''})</span>
                            <span className="text-[9px] bg-brand-green/10 text-brand-green px-2 py-0.5 rounded-full font-extrabold flex items-center gap-1">
                              📷 {p.fotos?.length || 0}
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {petMessage && (
                    <div className="bg-brand-red/10 text-brand-red rounded-xl p-3 text-xs font-bold text-center">
                      {petMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Nome do Pet */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold tracking-widest opacity-60 ml-2">Nome do Pet</label>
                      <div className="relative group">
                        <input 
                          type="text" 
                          name="nome"
                          value={petData.nome}
                          onChange={handlePetChange}
                          placeholder="Nome do pet"
                          className="w-full px-4 py-4 bg-white border-2 border-transparent rounded-2xl outline-none focus:border-brand-red transition-all shadow-sm group-hover:shadow-md text-sm text-brand-warm-dark"
                          id="register-pet-nome"
                        />
                      </div>
                    </div>

                    {/* Espécie */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold tracking-widest opacity-60 ml-2">Espécie</label>
                      <div className="relative group">
                        <input 
                          type="text" 
                          name="especie"
                          value={petData.especie}
                          onChange={handlePetChange}
                          placeholder="Ex: Gato, Cão..."
                          className="w-full px-4 py-4 bg-white border-2 border-transparent rounded-2xl outline-none focus:border-brand-red transition-all shadow-sm group-hover:shadow-md text-sm text-brand-warm-dark"
                          id="register-pet-especie"
                        />
                      </div>
                    </div>

                    {/* Idade */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold tracking-widest opacity-60 ml-2">Idade</label>
                      <div className="relative group">
                        <input 
                          type="text" 
                          name="idade"
                          value={petData.idade}
                          onChange={handlePetChange}
                          placeholder="Ex: 2 anos"
                          className="w-full px-4 py-4 bg-white border-2 border-transparent rounded-2xl outline-none focus:border-brand-red transition-all shadow-sm group-hover:shadow-md text-sm text-brand-warm-dark"
                          id="register-pet-idade"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Cuidados Especiais */}
                  <div className="space-y-3 pt-2">
                    <p className="text-[10px] uppercase font-bold tracking-widest opacity-60 ml-2">
                      Necessita de cuidados especiais?
                    </p>
                    <div className="flex gap-6 pl-2">
                      <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold select-none text-brand-warm-dark">
                        <input 
                          type="radio" 
                          name="cuidados" 
                          value="sim" 
                          checked={petData.cuidados === 'sim'}
                          onChange={handlePetChange}
                          className="w-4 h-4 text-brand-red focus:ring-brand-red border-gray-300 accent-brand-red" 
                        />
                        <span>Sim</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold select-none text-brand-warm-dark">
                        <input 
                          type="radio" 
                          name="cuidados" 
                          value="nao" 
                          checked={petData.cuidados === 'nao'}
                          onChange={handlePetChange}
                          className="w-4 h-4 text-brand-red focus:ring-brand-red border-gray-300 accent-brand-red" 
                        />
                        <span>Não</span>
                      </label>
                    </div>
                  </div>

                  {/* Quais? */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-widest opacity-60 ml-2">Quais?</label>
                    <div className="relative group">
                      <input 
                        type="text" 
                        name="quais"
                        value={petData.quais}
                        onChange={handlePetChange}
                        disabled={petData.cuidados !== 'sim'}
                        placeholder={petData.cuidados === 'sim' ? "Medicamentos, restrições..." : "Marque 'Sim' para detalhar"}
                        className={`w-full px-4 py-4 bg-white border-2 border-transparent rounded-2xl outline-none focus:border-brand-red transition-all shadow-sm group-hover:shadow-md text-sm text-brand-warm-dark ${petData.cuidados !== 'sim' ? 'opacity-50 cursor-not-allowed bg-gray-50/50' : ''}`}
                        id="register-pet-quais"
                      />
                    </div>
                  </div>

                  {/* Link no canto */}
                  <div className="flex justify-end pr-2 pt-2">
                    <button 
                      type="button" 
                      onClick={handleAddAnotherPet}
                      className="text-[11px] font-bold text-brand-green hover:text-brand-green/80 hover:underline uppercase tracking-widest focus:outline-none"
                      id="add-another-pet"
                    >
                      cadastrar outro pet?
                    </button>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    className="w-full py-5 bg-brand-red text-white font-bold uppercase tracking-widest rounded-full shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 text-sm md:text-base hover:shadow-brand-red/40"
                    id="submit-register"
                  >
                    Salvar Cadastro
                  </button>
                </div>
              </form>
            </>
          )}
        </motion.div>
      </main>
    </motion.div>
  );
};
