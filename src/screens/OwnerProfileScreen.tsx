/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  MessageCircle, 
  Grid, 
  User, 
  Smile, 
  Camera, 
  Plus, 
  ChevronRight, 
  Instagram, 
  Bookmark, 
  Sparkles,
  Share2,
  Trash2,
  Lock,
  Eye,
  EyeOff
} from 'lucide-react';
import { Pet } from '../types';
import { PixelAvatar } from '../components/PixelAvatar';

// Let's declare local storage key for Instagram-style pet feed likes & data
const LIKES_STORAGE_KEY_PREFIX = 'cuidadores_de_quati_insta_likes_';
const FEED_STORAGE_KEY_PREFIX = 'cuidadores_de_quati_insta_feed_';

interface OwnerProfileScreenProps {
  registeredPets: Pet[];
  userName: string;
  userIcon?: string;
  userProfile?: any;
}

interface PetFeedItem {
  id: string;
  url: string;
  caption: string;
  date: string;
  likes: number;
  comments: string[];
  likedByUser?: boolean;
}

// Preset stunning dog & cat photos for default instagram feed injection
const CAT_DEFAULT_PHOTOS = [
  'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&q=80&w=800'
];

const DOG_DEFAULT_PHOTOS = [
  'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=800'
];

const GENERAL_DEFAULT_PHOTOS = [
  'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&q=80&w=800', // Rabbit
  'https://images.unsplash.com/photo-1522858164446-a44c06c3529b?auto=format&fit=crop&q=80&w=800', // bird
  'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?auto=format&fit=crop&q=80&w=800'  // Hamster
];

const RANDOM_COMMENTS = [
  'Que nenezinho perfeito! ❤️',
  'A carinha de quem não quebra um prato! 😍',
  'Merece 1 bilhão de petiscos!',
  'Muito modelo, arrasou demais! 📸',
  'Que olhar mais fofinho do reino!',
  'Essa foto me trouxe paz instantânea ✨',
  'Coisa mais linda! Beijos do meu pet pra você 🐾'
];

export const OwnerProfileScreen = ({ registeredPets, userName, userIcon, userProfile }: OwnerProfileScreenProps) => {
  // Let's track selected pet tab for Instagram preview
  const [selectedPetIdx, setSelectedPetIdx] = useState<number>(0);
  const currentPet = registeredPets[selectedPetIdx] || registeredPets[0] || null;

  // Track global stats
  const totalPets = registeredPets.length;
  const [globalLikes, setGlobalLikes] = useState<number>(142);

  // Load feed items for the selected pet
  const [feedItems, setFeedItems] = useState<PetFeedItem[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<PetFeedItem | null>(null);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [newPhotoCaption, setNewPhotoCaption] = useState('');
  const [isAddingPhoto, setIsAddingPhoto] = useState(false);
  const [triggerLikeAnim, setTriggerLikeAnim] = useState<string | null>(null);

  // New comment input form
  const [newCommentText, setNewCommentText] = useState('');
  const [showBankDetails, setShowBankDetails] = useState(false);

  // Loaded default items on selection of a different pet
  useEffect(() => {
    if (!currentPet) return;
    const storageKey = `${FEED_STORAGE_KEY_PREFIX}${currentPet.nome}`;
    const saved = localStorage.getItem(storageKey);
    
    if (saved) {
      try {
        setFeedItems(JSON.parse(saved));
      } catch (err) {
        console.error(err);
      }
    } else {
      // Build default initial Instagram stories and gallery photos
      const isCat = currentPet.especie.toLowerCase().includes('gat') || currentPet.especie.toLowerCase().includes('cat');
      const sourcePhotos = isCat ? CAT_DEFAULT_PHOTOS : (currentPet.especie.toLowerCase().includes('cã') || currentPet.especie.toLowerCase().includes('dog') ? DOG_DEFAULT_PHOTOS : GENERAL_DEFAULT_PHOTOS);
      
      const defaults: PetFeedItem[] = sourcePhotos.map((url, i) => {
        const initialLikes = Math.floor(Math.random() * 45) + 8;
        // Inject random 2 comments initially
        const comms = [
          RANDOM_COMMENTS[Math.floor(Math.random() * RANDOM_COMMENTS.length)],
          RANDOM_COMMENTS[Math.floor(Math.random() * RANDOM_COMMENTS.length)]
        ];
        return {
          id: `feed-${currentPet.nome}-${i}-${Date.now()}`,
          url,
          caption: `Aventuras de ${currentPet.nome}! Dia ${i + 1} de pura diversão e amor. 🐾🌟`,
          date: `Há ${i + 1} dias`,
          likes: initialLikes,
          comments: comms,
          likedByUser: false
        };
      });

      localStorage.setItem(storageKey, JSON.stringify(defaults));
      setFeedItems(defaults);
    }
  }, [currentPet]);

  // Recalculating combined likes count for all pets
  useEffect(() => {
    let likesAccumulator = 120; // Default baseline base likes
    registeredPets.forEach(pet => {
      const storageKey = `${FEED_STORAGE_KEY_PREFIX}${pet.nome}`;
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        try {
          const items: PetFeedItem[] = JSON.parse(saved);
          items.forEach(itm => {
            likesAccumulator += itm.likes;
          });
        } catch (_) {}
      }
    });
    setGlobalLikes(likesAccumulator);
  }, [feedItems, registeredPets]);

  const saveFeedItems = (updated: PetFeedItem[]) => {
    if (!currentPet) return;
    const storageKey = `${FEED_STORAGE_KEY_PREFIX}${currentPet.nome}`;
    localStorage.setItem(storageKey, JSON.stringify(updated));
    setFeedItems(updated);
  };

  const handleLikePhoto = (itemId: string, event?: React.MouseEvent) => {
    if (event) event.stopPropagation();

    const updated = feedItems.map(item => {
      if (item.id === itemId) {
        const isCurrentlyLiked = !!item.likedByUser;
        return {
          ...item,
          likes: isCurrentlyLiked ? item.likes - 1 : item.likes + 1,
          likedByUser: !isCurrentlyLiked
        };
      }
      return item;
    });

    saveFeedItems(updated);

    // Double-tap or heart rating pop confirmation
    setTriggerLikeAnim(itemId);
    setTimeout(() => {
      setTriggerLikeAnim(null);
    }, 800);

    // If modal is active, sync selectedPhoto too
    if (selectedPhoto && selectedPhoto.id === itemId) {
      setSelectedPhoto(prev => {
        if (!prev) return null;
        const wasLiked = !!prev.likedByUser;
        return {
          ...prev,
          likes: wasLiked ? prev.likes - 1 : prev.likes + 1,
          likedByUser: !wasLiked
        };
      });
    }
  };

  const handlePostNewPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhotoUrl.trim()) return alert('Insira um link de imagem do pet!');
    
    const newItem: PetFeedItem = {
      id: `feed-custom-${Date.now()}`,
      url: newPhotoUrl,
      caption: newPhotoCaption.trim() || `Olha que lindeza perfeita! ${currentPet?.nome} passeando esbanjando carisma. ✨💖`,
      date: 'Agora mesmo',
      likes: 0,
      comments: [],
      likedByUser: false
    };

    const updated = [newItem, ...feedItems];
    saveFeedItems(updated);
    setNewPhotoUrl('');
    setNewPhotoCaption('');
    setIsAddingPhoto(false);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim() || !selectedPhoto) return;

    const updatedFeed = feedItems.map(item => {
      if (item.id === selectedPhoto.id) {
        return {
          ...item,
          comments: [...item.comments, newCommentText.trim()]
        };
      }
      return item;
    });

    saveFeedItems(updatedFeed);
    
    // Update selected modal text
    setSelectedPhoto(prev => {
      if (!prev) return null;
      return {
        ...prev,
        comments: [...prev.comments, newCommentText.trim()]
      };
    });

    setNewCommentText('');
  };

  const handleDeletePhoto = (itemId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    let confirmed = false;
    try {
      confirmed = window.confirm('Deseja excluir esta foto exclusiva do seu pet do Instagram?');
    } catch (e) {
      confirmed = true; // Fallback to auto-allow if confirm() is blocked by the iframe sandbox
    }
    if (confirmed) {
      const updated = feedItems.filter(i => i.id !== itemId);
      saveFeedItems(updated);
      if (selectedPhoto?.id === itemId) setSelectedPhoto(null);
    }
  };

  if (!currentPet) {
    return (
      <div className="max-w-4xl mx-auto p-6 md:p-12 text-center" id="empty-owner-profile">
        <div className="bg-white/40 p-12 rounded-[3.5rem] border border-white/60 shadow-xl space-y-4">
          <span className="text-6xl block animate-bounce">🦎</span>
          <h2 className="text-2xl font-serif italic text-brand-warm-dark">Nenhum pet cadastrado!</h2>
          <p className="text-xs text-brand-warm-dark/70">Vá para a busca ou realize o seu cadastro para monitorar e registrar seus pets aqui!</p>
        </div>
      </div>
    );
  }

  return (
    <motion.main 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="max-w-5xl mx-auto p-4 md:p-8 space-y-8 pb-24"
      id="owner-profile-main-container"
    >
      {/* INSTAGRAM BIO HEADER REGION */}
      <div className="bg-white/50 backdrop-blur-md rounded-[3rem] p-6 md:p-8 border border-white/80 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-brand-yellow-pastel/30 rounded-bl-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-16 h-16 bg-brand-green/5 rounded-tr-full pointer-events-none" />
        
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 relative z-10">
          {/* Main User Avatar Frame */}
          <div className="relative">
            <div className="w-24 h-24 sm:w-28 sm:h-28 bg-[#EADCC9] border-4 border-[#2F1F17] flex items-center justify-center shadow-md p-1.5 rounded-sm">
              <PixelAvatar sprite={userIcon || 'wizard'} className="w-20 h-20" />
            </div>
            <span className="absolute -bottom-1 -right-1 bg-brand-red text-[#FFF3E3] text-[8px] font-mono uppercase tracking-wider px-2 py-0.5 border-2 border-[#2F1F17] flex items-center gap-1 shadow-sm font-bold">
              <Sparkles size={8} /> Pro
            </span>
          </div>

          {/* Owner details & statistics dashboard */}
          <div className="flex-1 space-y-4 text-center md:text-left">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 justify-center md:justify-start">
                <h2 className="text-2xl font-serif italic font-extrabold text-brand-warm-dark leading-none">
                  {userName}
                </h2>
                {userProfile?.isCuidador ? (
                  <span className="text-[10px] bg-brand-green text-[#FFF3E3] font-mono font-black px-2.5 py-0.5 border border-[#2F1F17] shadow-[1px_1px_0px_#00000020] uppercase tracking-wider self-center">
                    ✨ Cuidador(a) Oficial
                  </span>
                ) : (
                  <span className="text-[10px] bg-brand-green/10 text-brand-green font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider self-center">
                    Tutor Certificado Cuidadores de Quati
                  </span>
                )}
              </div>
              <p className="text-xs text-brand-warm-dark/60 mt-1.5 font-medium"> @{userName.toLowerCase().replace(/\s+/g, '')} • Matrícula Ativa #29402 </p>
            </div>

            {/* Profile Statistics counts - similar to Instagram metrics */}
            <div className="flex items-center justify-center md:justify-start gap-8 border-t border-b border-brand-warm-dark/5 py-3 select-none">
              <div className="text-center md:text-left">
                <span className="block text-lg font-extrabold text-brand-red">{totalPets}</span>
                <span className="text-[9px] font-bold text-brand-warm-dark/50 uppercase tracking-widest">Meus Pets</span>
              </div>
              <div className="text-center md:text-left">
                <span className="block text-lg font-extrabold text-brand-red flex items-center gap-1 justify-center md:justify-start">
                  ❤️ {globalLikes}
                </span>
                <span className="text-[9px] font-bold text-brand-warm-dark/50 uppercase tracking-widest">Likes Totais</span>
              </div>
              <div className="text-center md:text-left">
                <span className="block text-lg font-extrabold text-brand-red">8.3k XP</span>
                <span className="text-[9px] font-bold text-brand-warm-dark/50 uppercase tracking-widest">Nível Herói</span>
              </div>
            </div>

            <p className="text-xs text-brand-warm-dark/75 leading-relaxed max-w-xl font-medium">
              🐾 Apaixonado por animais de estimação. Meus bebês têm tratamento real e hotel 5 estrelas! 
              Cada filhinho de quatro patas possui abaixo seu **perfil individual Instagram** com galeria de fotos exclusiva e curtidas personalizadas!
            </p>

            {/* Secure Bank Details / Reward Vault Card */}
            {userProfile && (
              <div className="mt-6 border-4 border-[#2F1F17] bg-[#F5E6CA] p-5 shadow-[4px_4px_0px_rgba(0,0,0,0.15)] rounded-sm">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b-2 border-[#2F1F17]/20 pb-2 mb-4">
                  <div className="flex flex-col items-start">
                    <h4 className="text-[10px] font-mono font-bold tracking-widest text-brand-red uppercase flex items-center gap-1.5 leading-none">
                      <span>💰</span> COFRE DE RECOMPENSAS (DADOS PRIVADOS)
                    </h4>
                    <span className="text-[7px] font-mono font-bold text-emerald-800 uppercase tracking-widest mt-1">
                      🔒 PRIVACIDADE ATIVA • APENAS VISÍVEL PARA VOCÊ
                    </span>
                  </div>
                  <button
                    onClick={() => setShowBankDetails(!showBankDetails)}
                    className="flex items-center gap-1 px-2.5 py-1 bg-brand-warm-dark text-white text-[9px] font-mono font-black uppercase tracking-wider hover:bg-brand-red transition-all focus:outline-none self-stretch sm:self-auto justify-center"
                    id="toggle-bank-details"
                  >
                    {showBankDetails ? (
                      <>
                        <EyeOff size={11} />
                        <span>Ocultar Dados</span>
                      </>
                    ) : (
                      <>
                        <Eye size={11} />
                        <span>Revelar Dados</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-[10px] font-mono">
                  <div className="bg-[#EADCC9] p-3 border-2 border-[#2F1F17]/10 flex flex-col justify-between">
                    <span className="text-[8px] opacity-60 uppercase font-bold text-brand-warm-dark/60">Banco/Guilda</span>
                    <span className="font-bold text-[#2F1F17] mt-1 pr-1">
                      {showBankDetails ? (userProfile.banco || 'Não informado') : '••••••••'}
                    </span>
                  </div>
                  <div className="bg-[#EADCC9] p-3 border-2 border-[#2F1F17]/10 flex flex-col justify-between">
                    <span className="text-[8px] opacity-60 uppercase font-bold text-brand-warm-dark/60">Agência</span>
                    <span className="font-bold text-[#2F1F17] mt-1">
                      {showBankDetails ? (userProfile.agencia || 'Não informado') : '••••'}
                    </span>
                  </div>
                  <div className="bg-[#EADCC9] p-3 border-2 border-[#2F1F17]/10 flex flex-col justify-between">
                    <span className="text-[8px] opacity-60 uppercase font-bold text-brand-warm-dark/60">Conta Corrente</span>
                    <span className="font-bold text-[#2F1F17] mt-1">
                      {showBankDetails ? (userProfile.conta || 'Não informado') : '••••••••-•'}
                    </span>
                  </div>
                  <div className="bg-[#EADCC9] p-3 border-2 border-[#2F1F17]/10 flex flex-col justify-between">
                    <span className="text-[8px] opacity-60 uppercase font-bold text-brand-warm-dark/60">Chave Pix</span>
                    <span className="font-bold text-[#2F1F17] mt-1 select-all break-all">
                      {showBankDetails ? (userProfile.chavePix || 'Não informado') : '••••••••••••••••'}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* INDIVIDUAL PET PROFILE SELECTOR (Instagram Stories-like circles) */}
      <div className="space-y-3.5" id="individual-pet-profiles-stories">
        <div className="flex items-center justify-between">
          <h3 className="text-xs uppercase font-extrabold tracking-widest text-[#B36B00]">
            📬 Perfis de Cuidado Individuais (Escolha um Pet)
          </h3>
          <span className="text-[10px] font-bold text-brand-warm-dark/60">
            {registeredPets.length} {registeredPets.length === 1 ? 'membro cadastrado' : 'membros cadastrados'}
          </span>
        </div>

        <div className="flex gap-4 overflow-x-auto py-2.5 px-1 scrollbar-none">
          {registeredPets.map((pet, idx) => {
            const isSelected = selectedPetIdx === idx;
            const petAvatar = pet.especie.toLowerCase().includes('gato') ? '🐱' : (pet.especie.toLowerCase().includes('coel') ? '🐰' : '🐶');
            return (
              <button
                key={`${pet.nome}-${idx}`}
                onClick={() => setSelectedPetIdx(idx)}
                className="flex flex-col items-center gap-1.5 focus:outline-none flex-none cursor-pointer group"
              >
                <div className={`relative p-1 rounded-full transition-all duration-300 ${
                  isSelected 
                    ? 'bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-600 scale-110 shadow-lg' 
                    : 'bg-white border border-brand-warm-dark/15 group-hover:scale-105'
                }`}>
                  <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-3xl border-2 border-white shadow-inner relative overflow-hidden">
                    {pet.fotos && pet.fotos.length > 0 ? (
                      <img src={pet.fotos[0]} alt={pet.nome} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <span>{petAvatar}</span>
                    )}
                  </div>
                </div>
                <span className={`text-[11px] font-extrabold tracking-tight transition-colors ${
                  isSelected ? 'text-brand-red' : 'text-brand-warm-dark/65'
                }`}>
                  {pet.nome}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* INSTAGRAM FEED VIEW - EXCLUSIVE FOR SELECTED PET */}
      <div className="bg-white rounded-[3.5rem] border border-brand-warm-dark/10 shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        {/* LEFT COLUMN: Pet Bio card & Post new Photo Form */}
        <div className="md:w-1/3 bg-brand-warm-dark/5 p-6 md:p-8 space-y-6 border-b md:border-b-0 md:border-r border-brand-warm-dark/15">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-4xl bg-brand-yellow-pastel shadow-sm border border-brand-yellow-pastel/50 w-14 h-14 rounded-2xl flex items-center justify-center">
                {currentPet.especie.toLowerCase().includes('gato') ? '🐱' : '🐶'}
              </span>
              <div>
                <h3 className="text-xl font-serif italic text-brand-warm-dark leading-none">{currentPet.nome}</h3>
                <span className="text-[9px] uppercase tracking-wider font-extrabold text-brand-green bg-brand-green/10 px-2 py-0.5 rounded mt-1.5 inline-block">
                  {currentPet.especie} • {currentPet.idade}
                </span>
              </div>
            </div>

            <p className="text-xs text-brand-warm-dark/80 italic font-medium leading-relaxed pl-2 border-l-2 border-brand-red">
              "Amo brincar no parque, deitar pertinho na hora da soneca e receber cafuné debaixo do queixo. 🐕❤️"
            </p>

            <div className="bg-white p-4 rounded-2xl border border-brand-warm-dark/5 space-y-2 text-[10px] font-bold text-brand-warm-dark/70">
              <div className="flex justify-between">
                <span>⚠️ Cuidados especiais:</span>
                <span className="text-brand-red whitespace-nowrap">{currentPet.cuidados === 'sim' ? currentPet.quais : 'Nenhum'}</span>
              </div>
              <div className="flex justify-between">
                <span>🛡️ Vacinação:</span>
                <span className="text-emerald-600">Completa / Em Dia</span>
              </div>
            </div>
          </div>

          <hr className="border-t border-brand-warm-dark/10" />

          {/* Post New Photo to Instagram Feed */}
          {isAddingPhoto ? (
            <motion.form 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              onSubmit={handlePostNewPhoto}
              className="bg-white p-4 rounded-3xl border border-brand-green/20 space-y-3.5"
            >
              <div className="flex justify-between items-center">
                <span className="text-[10px] uppercase font-black tracking-wider text-brand-green">Nova Foto Exclusiva</span>
                <button 
                  type="button" 
                  onClick={() => setIsAddingPhoto(false)}
                  className="text-[10px] font-bold text-brand-red hover:underline"
                >
                  Cancelar
                </button>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] uppercase font-extrabold text-brand-warm-dark/65 block">URL do Retrato do Pet</label>
                <input
                  type="url"
                  required
                  placeholder="https://images.unsplash.com/..."
                  value={newPhotoUrl}
                  onChange={(e) => setNewPhotoUrl(e.target.value)}
                  className="w-full p-2 bg-brand-warm-dark/5 border border-brand-warm-dark/10 rounded-xl text-xs font-semibold outline-none focus:border-brand-green focus:bg-white text-brand-warm-dark"
                />
                <span className="text-[8px] text-brand-warm-dark/50 block leading-none">Insira uma imagem .jpeg, .png de pet.</span>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] uppercase font-extrabold text-brand-warm-dark/65 block">Legenda da Foto</label>
                <textarea
                  placeholder="Escreva algo divertido como se o seu pet estivesse falando..."
                  value={newPhotoCaption}
                  onChange={(e) => setNewPhotoCaption(e.target.value)}
                  className="w-full p-2.5 bg-brand-warm-dark/5 border border-brand-warm-dark/10 rounded-xl text-xs font-semibold outline-none focus:border-brand-green focus:bg-white text-brand-warm-dark resize-none h-16 leading-normal"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-brand-green text-white font-extrabold uppercase tracking-widest text-[9px] rounded-xl shadow-md flex items-center justify-center gap-1"
              >
                <Plus size={12} /> Publicar no Insta do Pet
              </button>
            </motion.form>
          ) : (
            <button
              onClick={() => setIsAddingPhoto(true)}
              className="w-full py-3 border-2 border-dashed border-brand-red/35 text-[#B36B00] bg-white hover:bg-brand-red/5 hover:border-brand-red rounded-3xl font-extrabold uppercase tracking-widest text-[10px] transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <Camera size={13} />
              Adicionar Nova Foto de {currentPet.nome}
            </button>
          )}

          <div className="p-4 bg-yellow-50 rounded-2xl border border-yellow-100 text-[10px] font-medium text-amber-800 leading-normal flex gap-1.5">
            <span>✨</span>
            <span>Estes perfis simulam uma rede social interna para que amigos e familiares mandem carinho enquanto o pet está hospedado!</span>
          </div>
        </div>

        {/* RIGHT COLUMN: Grid gallery Instagram-style with mouse hovers */}
        <div className="flex-1 p-6 md:p-8 flex flex-col justify-between" id="pet-instagram-gallery-view">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-brand-warm-dark/10 pb-4">
              <span className="text-sm font-bold text-brand-warm-dark flex items-center gap-1.5 uppercase tracking-wider">
                <Grid size={15} className="text-brand-red" />
                Álbum de Fotos Coletâneas ({feedItems.length})
              </span>
              <span className="text-[10px] font-bold text-brand-warm-dark/50 italic flex items-center gap-1.5">
                <Smile size={12} className="text-brand-green" /> Clique para ver e amar!
              </span>
            </div>

            {feedItems.length === 0 ? (
              <div className="text-center py-20 text-brand-warm-dark/40 space-y-2">
                <span className="text-4xl block">🎑</span>
                <span className="text-sm font-bold">Nenhuma foto postada ainda!</span>
                <p className="text-[10px] max-w-xs mx-auto">Use o painel ao lado para publicar a primeira foto exclusiva de {currentPet.nome}!</p>
              </div>
            ) : (
              /* THE INSTAGRAM-LIKE 3-COLUMN RESPONSIVE GRID LAYOUT */
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
                {feedItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedPhoto(item)}
                    className="relative aspect-square rounded-2xl overflow-hidden shadow-sm group bg-neutral-150 cursor-pointer border border-brand-warm-dark/5 hover:-translate-y-0.5 hover:shadow-md transition-all"
                  >
                    <img 
                      src={item.url} 
                      alt="" 
                      className="w-full h-full object-cover select-none"
                      referrerPolicy="no-referrer"
                    />

                    {/* Double-tap heart splash indicator */}
                    <AnimatePresence>
                      {triggerLikeAnim === item.id && (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.3 }}
                          animate={{ opacity: 1, scale: 1.4 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="absolute inset-0 m-auto w-12 h-12 text-white fill-white flex items-center justify-center z-15 pointer-events-none drop-shadow-xl"
                        >
                          <Heart size={44} className="fill-brand-red stroke-[1.5] text-brand-red" />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Hover Overlay with Likes & Comments Counts */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-5 transition-opacity duration-200 z-10 text-white font-extrabold text-xs">
                      <button 
                        onClick={(e) => handleLikePhoto(item.id, e)}
                        className={`flex items-center gap-1.5 hover:scale-115 active:scale-90 transition-transform ${
                          item.likedByUser ? 'text-brand-red' : 'text-white'
                        }`}
                        title={item.likedByUser ? 'Descurtir' : 'Curtir'}
                      >
                        <Heart size={16} className={item.likedByUser ? 'fill-brand-red text-brand-red' : ''} />
                        <span>{item.likes}</span>
                      </button>

                      <div className="flex items-center gap-1.5">
                        <MessageCircle size={16} />
                        <span>{item.comments.length}</span>
                      </div>

                      {/* Photo removal */}
                      <button 
                        onClick={(e) => handleDeletePhoto(item.id, e)}
                        className="absolute top-2 right-2 p-1.5 bg-black/40 hover:bg-brand-red rounded-full opacity-0 group-hover:opacity-100 transition-all text-white"
                        title="Deletar foto"
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="text-center pt-8 text-[10px] text-brand-warm-dark/45 uppercase tracking-widest font-black leading-none border-t border-brand-warm-dark/5 mt-8 select-none">
            🛡️ Sandbox de Instagram dos Cuidadores de Quati
          </div>
        </div>
      </div>

      {/* DETAIL MODAL OVERLAY (To read comments, add feedback, see full description) */}
      <AnimatePresence>
        {selectedPhoto && (
          <div 
            className="fixed inset-0 z-100 bg-neutral-900/80 backdrop-blur-md flex items-center justify-center p-4"
            id="instagram-photo-modal-overlay"
            onClick={() => setSelectedPhoto(null)}
          >
            {/* Modal Body Container */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 15 }}
              className="bg-white rounded-[3rem] overflow-hidden max-w-4xl w-full flex flex-col md:flex-row shadow-2xl border-2 border-white/20 h-auto md:h-[540px]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Detailed Image frame */}
              <div className="md:w-3/5 bg-neutral-950 flex items-center justify-center overflow-hidden relative aspect-square md:aspect-auto h-[300px] md:h-full">
                <img 
                  src={selectedPhoto.url} 
                  alt="" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Image top action badge */}
                <span className="absolute top-4 left-4 bg-brand-green/90 text-white text-[8px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-sm shadow-md">
                  🐾 EXCLUSIVA DO PET
                </span>
              </div>

              {/* Comments & like posting sidebar details */}
              <div className="md:w-2/5 p-6 md:p-8 flex flex-col justify-between h-auto md:h-full">
                <div className="space-y-4 overflow-y-auto max-h-[300px] md:max-h-[380px] pr-2 scrollbar-thin">
                  {/* Insta Post Header */}
                  <div className="flex items-center gap-2.5 border-b border-brand-warm-dark/5 pb-3">
                    <span className="text-2xl bg-brand-yellow-pastel w-8 h-8 rounded-lg flex items-center justify-center">
                      🐶
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-brand-warm-dark leading-none">{currentPet.nome}</h4>
                      <span className="text-[8px] font-mono font-semibold text-brand-warm-dark/50 mt-1 block">{selectedPhoto.date}</span>
                    </div>
                  </div>

                  {/* Caption */}
                  <p className="text-xs text-brand-warm-dark/85 leading-relaxed font-semibold pl-2 border-l-2 border-brand-red py-0.5">
                    {selectedPhoto.caption}
                  </p>

                  {/* Comments loop feed */}
                  <div className="space-y-3.5 pt-2">
                    <span className="text-[9px] uppercase tracking-widest font-black text-[#B36B00] block mb-1">Comentários do Reino ({selectedPhoto.comments.length})</span>
                    {selectedPhoto.comments.length === 0 ? (
                      <p className="text-[10px] italic text-brand-warm-dark/50 pl-2">Seja o primeiro a curtir e enviar elogios para esta fera!</p>
                    ) : (
                      selectedPhoto.comments.map((comm, idx) => (
                        <div key={idx} className="bg-brand-warm-dark/5 p-3 rounded-2xl text-[11px] font-medium text-brand-warm-dark/95 leading-relaxed relative">
                          <span className="text-[10px] font-bold text-brand-green block mb-0.5">🐾 Visitante {idx + 1}</span>
                          {comm}
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Bottom Interaction controls & add comment form */}
                <div className="border-t border-brand-warm-dark/5 pt-4 space-y-4">
                  {/* Likes summary row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleLikePhoto(selectedPhoto.id)}
                        className={`p-2 rounded-full transition-transform hover:scale-115 active:scale-95 ${
                          selectedPhoto.likedByUser ? 'bg-brand-red/10 text-brand-red' : 'bg-brand-warm-dark/5 text-brand-warm-dark/50'
                        }`}
                      >
                        <Heart size={18} className={selectedPhoto.likedByUser ? 'fill-brand-red text-brand-red' : ''} />
                      </button>
                      <span className="text-xs font-bold text-brand-warm-dark">{selectedPhoto.likes} curtidas exclusivas</span>
                    </div>

                    <button 
                      onClick={() => alert(`Link de foto secreta copiado para a área de transferência! Envie para outros donos.`)}
                      className="p-2 bg-brand-warm-dark/5 hover:bg-brand-warm-dark/15 text-brand-warm-dark/60 hover:text-brand-warm-dark rounded-full transition-colors"
                      title="Compartilhar"
                    >
                      <Share2 size={13} />
                    </button>
                  </div>

                  {/* Comment Insertion form */}
                  <form onSubmit={handleAddComment} className="flex gap-1.5">
                    <input
                      type="text"
                      required
                      placeholder="Deixe um elogio carinhoso..."
                      value={newCommentText}
                      onChange={(e) => setNewCommentText(e.target.value)}
                      className="flex-1 px-3 py-2 bg-brand-warm-dark/5 border border-brand-warm-dark/10 rounded-xl text-xs font-semibold outline-none focus:border-brand-green text-brand-warm-dark"
                    />
                    <button
                      type="submit"
                      className="px-3 bg-brand-green hover:bg-brand-green/90 text-white font-extrabold uppercase text-[9px] rounded-xl shadow-sm transition-transform active:scale-95 whitespace-nowrap"
                    >
                      Enviar
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.main>
  );
};
