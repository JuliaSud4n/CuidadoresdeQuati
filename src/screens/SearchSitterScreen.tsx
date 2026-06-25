/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PixelAvatar } from '../components/PixelAvatar';
import { 
  Search, 
  MapPin, 
  Calendar, 
  Clock, 
  Plus, 
  Minus, 
  Check, 
  ChevronLeft, 
  User, 
  Star, 
  Compass, 
  Heart,
  FileText,
  AlertCircle
} from 'lucide-react';

interface Pet {
  nome: string;
  especie: string;
  idade: string;
  cuidados: string;
  quais: string;
  fotos?: string[];
}

interface SearchSitterScreenProps {
  onBack: () => void;
  registeredPets?: Pet[];
  userName?: string;
  onBookingConfirmed?: (booking: any) => void;
}

// Mock Sitters data located in different simulated coordinates on the map
interface Sitter {
  id: number;
  nome: string;
  rating: number;
  reviews: number;
  preco: number;
  distancia: string;
  tags: string[];
  bio: string;
  x: number; // percentage coordinate on map X
  y: number; // percentage coordinate on map Y
  avatar: string;
  animaisAtendidos: string;
  espacoOfertado: string;
  quantidadePetsCuidados: number;
  comentarios: {
    autor: string;
    nota: number;
    data: string;
    texto: string;
    resposta?: string; 
  }[];
}

const MOCK_SITTERS: Sitter[] = [
  {
    id: 1,
    nome: 'Bárbaro Viking Ragnar',
    rating: 4.9,
    reviews: 32,
    preco: 45,
    distancia: '0.8 km',
    tags: ['Forte Reforçado', 'Quatis Guerreiros'],
    bio: 'Pela força de Odin! Acolho feras quatis, cães leais e lobos de guerra no meu forte rústico de madeira de lei. Treinamentos de guarda e diversão garantida com churrasco de javali fake!',
    x: 35,
    y: 45,
    avatar: '🧔',
    animaisAtendidos: 'Quatis destemidos, cães de guarda e lobos de montaria.',
    espacoOfertado: 'Forte amuralhado de 200m² com paliçadas de madeira escura e feno limpo para repousar sob as estrelas.',
    quantidadePetsCuidados: 47,
    comentarios: [
      { autor: 'Clara de Camelot', nota: 5, data: '12/05/2026', texto: 'O Ragnar foi o melhor protetor! Meu pequeno quati voltou com uma armadura improvisada e muito feliz.', resposta: 'Obrigado, nobre Clara! Seu quati lutou bravamente nos treinos com galhos!' },
      { autor: 'Marcelo o Escudeiro', nota: 4, data: '02/05/2026', texto: 'Excelente abrigo seguro. Muito espaço aberto e limpo.' }
    ]
  },
  {
    id: 2,
    nome: 'Arquimago Eldrin',
    rating: 5.0,
    reviews: 18,
    preco: 40,
    distancia: '1.2 km',
    tags: ['Torre Silenciosa', 'Remédios & Poções'],
    bio: 'Mestre alquimista da Aliança Real. Conjuro feitiços de cura, ração temperada com ervas raras e carinho supremo na minha torre de magia silenciosa.',
    x: 65,
    y: 35,
    avatar: '🧙‍♂️',
    animaisAtendidos: 'Quatis mágicos, gatos feiticeiros e criaturas que necessitam de elixires medicinais.',
    espacoOfertado: 'Torre de pedra mágica com isolamento acústico contra trovões de dragões. Quarto de descanso com grama de oásis e ninhos flutuantes.',
    quantidadePetsCuidados: 29,
    comentarios: [
      { autor: 'Patrícia a Clerisa', nota: 5, data: '19/05/2026', texto: 'Eldrin administrou a poção de cura do meu gatinho perfeitamente. Um verdadeiro sábio do reino!', resposta: 'As bênçãos dos astros estejam com você! Sua criatura é extremamente dócil.' },
      { autor: 'Fernando o Alquimista', nota: 5, data: '05/05/2026', texto: 'Atendimento impecável. Os quatis adoram o incenso relaxante da torre.' }
    ]
  },
  {
    id: 3,
    nome: 'Gatuno das Sombras',
    rating: 4.8,
    reviews: 27,
    preco: 50,
    distancia: '1.9 km',
    tags: ['Guilda das Sombras', 'Agilidade Quati'],
    bio: 'Silencioso, ágil e astuto. Treino quatis batedores e felinos ladrões de banquete nas tábuas de madeira da taverna real.',
    x: 48,
    y: 68,
    avatar: '🐈',
    animaisAtendidos: 'Gatos da corte, quatis saltadores e esquilos acrobatas.',
    espacoOfertado: 'Sótão sombrio enriquecido com pontes suspensas, cordas de rapel de linho e esconderijos secretos de veludo.',
    quantidadePetsCuidados: 64,
    comentarios: [
      { autor: 'Lucas de Esparta', nota: 5, data: '18/05/2026', texto: 'Meu quati aprendeu a dar piruetas de esquiva! O Gatuno é espetacular.' },
      { autor: 'Regina da Bretanha', nota: 4, data: '22/04/2026', texto: 'Comida boa e diversão vertical fantástica para o meu miau.' }
    ]
  },
  {
    id: 4,
    nome: 'Sábio Rato Splinter',
    rating: 4.7,
    reviews: 15,
    preco: 35,
    distancia: '2.5 km',
    tags: ['Toca Secreta', 'Visitas e Poções'],
    bio: 'Zelo pela paz espiritual e pelo equilíbrio místico. Faço visitas secretas ao domicílio para abastecer o comedouro com sementes raras.',
    x: 25,
    y: 28,
    avatar: '🐀',
    animaisAtendidos: 'Pequenos quatis, porquinhos-da-taverna, ratinhos e aves mensageiras.',
    espacoOfertado: 'Toca subterrânea aconchegante, protegida de ameaças de dragões, com estoque infinito de feno e queijo de cura.',
    quantidadePetsCuidados: 18,
    comentarios: [
      { autor: 'Mariana a Duquesa', nota: 5, data: '14/05/2026', texto: 'Cuidou dos meus roedores de estimação com as doses perfeitas de ervas medicinais. Recomendo!' }
    ]
  }
];

export const SearchSitterScreen = ({ 
  onBack, 
  registeredPets = [], 
  userName = 'Dono',
  onBookingConfirmed
}: SearchSitterScreenProps) => {
  // Use registered pets from onboarding or default standard ones if accessed via direct Login simulation
  const [pets, setPets] = useState<Pet[]>(
    registeredPets.length > 0 
      ? registeredPets 
      : [
          { nome: 'Pipoca', especie: 'Cão', idade: '2 anos', cuidados: 'nao', quais: '' },
          { nome: 'Chico', especie: 'Gato', idade: '4 anos', cuidados: 'sim', quais: 'Remédio às 18h' }
        ]
  );

  // Maintain local state of caregivers so rating additions or Q&As aren't lost
  const [sittersData, setSittersData] = useState<Sitter[]>(MOCK_SITTERS);

  // Track which pets are currently selected for the search session
  const [selectedPetNames, setSelectedPetNames] = useState<string[]>(
    pets.map(p => p.nome)
  );


  // Date and Time inputs
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Interactive Map parameters
  const [zoom, setZoom] = useState(1);
  const [userPin, setUserPin] = useState({ x: 50, y: 50 });
  const [selectedSitter, setSelectedSitter] = useState<Sitter | null>(MOCK_SITTERS[0]);
  
  // Search state flow
  const [isSearching, setIsSearching] = useState(false);
  const [searchPhase, setSearchPhase] = useState<'form' | 'results' | 'profile' | 'booked'>('form');
  const [selectedProfileSitter, setSelectedProfileSitter] = useState<Sitter | null>(null);
  const [foundSitters, setFoundSitters] = useState<Sitter[]>([]);
  const [sitterToBook, setSitterToBook] = useState<Sitter | null>(null);
  const [isCaregiverConfirmed, setIsCaregiverConfirmed] = useState(false);
  const [navMonth, setNavMonth] = useState<number | null>(null);
  const [navYear, setNavYear] = useState<number | null>(null);

  // Real Money Payment integration states
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit'>('pix');
  const [pixCopied, setPixCopied] = useState(false);
  const [creditCardNumber, setCreditCardNumber] = useState('');
  const [creditCardName, setCreditCardName] = useState('');
  const [creditCardCv, setCreditCardCv] = useState('');

  // Comment input form states
  const [newAuthor, setNewAuthor] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newCommentText, setNewCommentText] = useState('');

  const togglePetSelection = (nome: string) => {
    setSelectedPetNames(prev => 
      prev.includes(nome) 
        ? prev.filter(n => n !== nome) 
        : [...prev, nome]
    );
  };

  // Click on map container to reposition user's pin
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setUserPin({ x, y });
  };

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.2, 1.8));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.2, 0.6));
  const handleRecenter = () => {
    setUserPin({ x: 50, y: 50 });
    setZoom(1);
  };

  // Perform search simulation
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedPetNames.length === 0) {
      alert('Por favor, selecione pelo menos um pet para a busca!');
      return;
    }
    setIsSearching(true);

    // Simulate search server animation
    setTimeout(() => {
      setIsSearching(false);
      setFoundSitters(sittersData);
      setSearchPhase('results');
    }, 2500);
  };

  const handleBooking = (sitter: Sitter) => {
    setSitterToBook(sitter);
    setIsCaregiverConfirmed(false);
    setNavMonth(null);
    setNavYear(null);
    setSearchPhase('booked');
  };

  const handleHeaderBack = () => {
    if (searchPhase === 'booked') {
      if (selectedProfileSitter) {
        setSearchPhase('profile');
      } else {
        setSearchPhase('results');
      }
    } else if (searchPhase === 'profile') {
      setSearchPhase('results');
    } else if (searchPhase === 'results') {
      setSearchPhase('form');
    } else {
      onBack();
    }
  };

  return (
    <motion.div
      key="search-sitter"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center p-4 md:p-8 relative z-10 w-full"
      id="search-sitter-screen"
    >
      {/* Header */}
      <header className="w-full flex items-center justify-between mb-6 md:mb-10 max-w-5xl mx-auto">
        <button 
          onClick={handleHeaderBack}
          className="p-2.5 bg-[#8B5A2B] border-4 border-[#2F1F17] text-white hover:bg-amber-950 transition-all shadow-[2px_2px_0px_#2F1F17] group flex items-center gap-1 focus:outline-none"
          id="back-button"
        >
          <ChevronLeft size={16} className="transition-transform group-hover:-translate-x-0.5" />
          <span className="text-[10px] font-mono uppercase font-bold tracking-wider hidden sm:inline">Voltar</span>
        </button>
        <div className="flex flex-col items-end">
          <span className="text-xl font-serif text-brand-red leading-none uppercase">
            🏰 QUATIS
          </span>
          <span className="text-[8px] font-mono uppercase tracking-widest font-bold text-brand-warm-dark/60 mt-1">Buscador de Guardiões</span>
        </div>
      </header>

      {/* Main flow wrapper */}
      <main className="w-full max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          
          {/* SEARCHING LOADER STATE */}
          {isSearching && (
            <motion.div
              key="searching"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white/50 backdrop-blur-md rounded-[3rem] p-12 text-center shadow-2xl border border-white/60 flex flex-col items-center justify-center min-h-[500px]"
            >
              <div className="relative mb-8 w-28 h-28 flex items-center justify-center">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-4 border-dashed border-brand-green opacity-30"
                />
                <motion.div 
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                  className="w-20 h-20 bg-brand-green rounded-full flex items-center justify-center text-white shadow-xl shadow-brand-green/30"
                >
                  <Compass size={40} className="stroke-[2.5]" />
                </motion.div>
              </div>
              <h2 className="text-3xl md:text-5xl font-serif italic text-brand-warm-dark mb-4">
                Buscando cuidadores...
              </h2>
              <p className="text-brand-warm-dark/70 text-sm max-w-md">
                Analisando as melhores opções perto de você para cuidar do seu pet com toda a atenção e carinho que eles merecem!
              </p>
              
              {/* Floating Paw Prints Animation */}
              <div className="flex gap-2 mt-8 text-xl">
                <span className="animate-bounce delay-75">🐾</span>
                <span className="animate-bounce delay-150">🐾</span>
                <span className="animate-bounce delay-300">🐾</span>
              </div>
            </motion.div>
          )}

          {/* INITIAL SCHEDULING & INTERACTIVE MAP FORM VIEW */}
          {!isSearching && searchPhase === 'form' && (
            <motion.div
              key="form-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              {/* Form and Selection Panel */}
              <div className="lg:col-span-5 bg-white/40 backdrop-blur-md rounded-[2.5rem] p-6 md:p-8 shadow-xl border border-white/50 space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2.5 bg-brand-green/20 rounded-2xl text-brand-green">
                      <Search size={22} className="stroke-[3]" />
                    </div>
                    <h2 className="text-2xl md:text-4xl font-serif italic text-brand-warm-dark leading-none">
                      Buscando cuidador
                    </h2>
                  </div>
                  <p className="text-xs text-brand-warm-dark/70 font-semibold ml-1">
                    Configure os detalhes para encontrar o anfitrião ideal.
                  </p>
                </div>

                <form onSubmit={handleSearch} className="space-y-6">
                  {/* STEP 1: SELECT PETS */}
                  <div className="space-y-3">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-brand-green opacity-80 border-b border-brand-green/10 pb-1 flex justify-between items-center">
                      <span>Meus Pets para Cuidar</span>
                      <span className="text-[9px] font-bold text-brand-warm-dark/50">Selecione ao menos um</span>
                    </span>
                    <div className="flex flex-col gap-2">
                      {pets.map((pet) => {
                        const isSelected = selectedPetNames.includes(pet.nome);
                        return (
                          <div key={pet.nome} className="space-y-2">
                            <div 
                              onClick={() => togglePetSelection(pet.nome)}
                              className={`flex items-center justify-between p-3.5 rounded-2xl cursor-pointer selection:bg-transparent border-2 transition-all ${
                                isSelected 
                                  ? 'bg-white border-brand-green shadow-sm' 
                                  : 'bg-white/50 border-transparent hover:bg-white/80 opacity-70'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                {pet.fotos && pet.fotos.length > 0 ? (
                                  <div className="relative">
                                    <img 
                                      src={pet.fotos[0]} 
                                      alt={pet.nome} 
                                      className="w-12 h-12 rounded-full object-cover border-2 border-brand-green/35 shadow-sm"
                                      referrerPolicy="no-referrer"
                                    />
                                    {pet.fotos.length > 1 && (
                                      <span className="absolute -bottom-1 -right-1 bg-brand-green text-white text-[8px] font-extrabold px-1.2 py-0.5 rounded-full leading-none">
                                        +{pet.fotos.length - 1}
                                      </span>
                                    )}
                                  </div>
                                ) : (
                                  <span className="text-2xl w-12 h-12 bg-white/60 rounded-full flex items-center justify-center border border-brand-green/20">
                                    {pet.especie.toLowerCase().includes('cão') || pet.especie.toLowerCase().includes('cachorro') ? '🐶' : '🐱'}
                                  </span>
                                )}
                                <div>
                                  <h4 className="text-sm font-bold text-brand-warm-dark leading-none flex items-center gap-2">
                                    <span>{pet.nome}</span>
                                    {pet.fotos && pet.fotos.length > 0 && (
                                      <span className="text-[9px] bg-brand-green/10 text-brand-green font-extrabold px-2 py-0.5 rounded-full uppercase tracking-widest">
                                        Galeria Ativa
                                      </span>
                                    )}
                                  </h4>
                                  <span className="text-[10px] text-brand-warm-dark/60 font-semibold uppercase tracking-wider">
                                    {pet.especie} • {pet.idade}
                                  </span>
                                </div>
                              </div>
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                                isSelected ? 'bg-brand-green text-white' : 'bg-gray-200'
                              }`}>
                                {isSelected && <Check size={14} className="stroke-[3]" />}
                              </div>
                            </div>

                            {/* EXCLUSIVE EXPANDABLE PHOTO GALLERY IN PROFILE CARD */}
                            {isSelected && pet.fotos && pet.fotos.length > 0 && (
                              <div className="bg-white/80 border border-brand-green/10 rounded-2xl p-3 mx-2 space-y-2">
                                <span className="text-[9px] uppercase tracking-wider font-extrabold text-brand-green flex items-center gap-1">
                                  📸 Álbum de Fotos do {pet.nome} ({pet.fotos.length})
                                </span>
                                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
                                  {pet.fotos.map((foto, fIdx) => (
                                    <div key={fIdx} className="w-14 h-14 rounded-xl overflow-hidden shadow-sm flex-none bg-gray-100 border border-brand-green/10">
                                      <img src={foto} alt={`${pet.nome} ${fIdx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* STEP 3: AGENDAMENTO (INITIAL AND FINAL DATE & TIME) */}
                  <div className="space-y-3">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-brand-green opacity-80 border-b border-brand-green/10 pb-1 block">
                      Agendamento
                    </span>
                    <div className="space-y-3">
                      {/* Data Inicial e Hora */}
                      <div className="space-y-1">
                        <label className="text-[9px] uppercase font-bold tracking-widest opacity-60 ml-2 block">Data Inicial e Hora</label>
                        <div className="relative group">
                          <input 
                            type="datetime-local" 
                            required
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="w-full pl-11 pr-4 py-3.5 bg-white border-2 border-transparent rounded-2xl outline-none focus:border-brand-red transition-all shadow-sm text-xs font-semibold text-brand-warm-dark placeholder:opacity-50"
                          />
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-warm-dark opacity-30" size={16} />
                        </div>
                      </div>

                      {/* Data Final e Hora */}
                      <div className="space-y-1">
                        <label className="text-[9px] uppercase font-bold tracking-widest opacity-60 ml-2 block">Data Final e Hora</label>
                        <div className="relative group">
                          <input 
                            type="datetime-local" 
                            required
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="w-full pl-11 pr-4 py-3.5 bg-white border-2 border-transparent rounded-2xl outline-none focus:border-brand-red transition-all shadow-sm text-xs font-semibold text-brand-warm-dark placeholder:opacity-50"
                          />
                          <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-warm-dark opacity-30" size={16} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SUBMIT ENGINE */}
                  <button
                    type="submit"
                    className="w-full py-5 bg-brand-red text-white font-bold uppercase tracking-widest rounded-full shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 mt-2 hover:shadow-brand-red/40"
                    id="search-sitter-submit"
                  >
                    <Search size={18} className="stroke-[3]" />
                    <span>Buscar cuidador</span>
                  </button>
                </form>
              </div>

              {/* MAP AND HIGHLIGHT AREA */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                
                {/* Map interface container */}
                <div className="bg-white/60 backdrop-blur-md rounded-[2.5rem] p-4 shadow-xl border border-white/50 flex flex-col h-[400px] lg:h-[500px] relative overflow-hidden group">
                  
                  {/* Interactive Map Header with Info */}
                  <div className="flex items-center justify-between mb-2 z-10 bg-white/80 px-4 py-2.5 rounded-2xl shadow-sm border border-white/50">
                    <div className="flex items-center gap-2 text-xs font-semibold text-brand-warm-dark">
                      <MapPin size={16} className="text-brand-red animate-bounce" />
                      <span>Clique no mapa para marcar sua localização</span>
                    </div>
                    {/* Zoom / Re-center controls */}
                    <div className="flex gap-1.5">
                      <button onClick={handleZoomIn} title="Zoom In" className="p-1 px-2.5 bg-brand-green/20 hover:bg-brand-green/30 text-brand-green font-bold rounded-lg text-sm transition-colors">+</button>
                      <button onClick={handleZoomOut} title="Zoom Out" className="p-1 px-3 bg-brand-green/20 hover:bg-brand-green/30 text-brand-green font-bold rounded-lg text-sm transition-colors">-</button>
                      <button onClick={handleRecenter} title="Re-centralizar" className="p-1 px-2 bg-brand-warm-dark/10 hover:bg-brand-warm-dark/20 text-brand-warm-dark font-bold rounded-lg text-[10px] uppercase transition-colors">Voltar ao Centro</button>
                    </div>
                  </div>

                  {/* Fully Interactive Vector Map Canvas */}
                  <div 
                    onClick={handleMapClick}
                    className="flex-1 relative rounded-3xl overflow-hidden cursor-crosshair bg-[#E2F0D9] border-2 border-[#C5DFB4] transition-transform duration-300"
                    style={{ backgroundSize: '40px 40px', backgroundImage: 'radial-gradient(circle, #D4EDC3 2px, transparent 2px)' }}
                  >
                    {/* Visual Roads / Streets decoration */}
                    <div className="absolute top-[20%] left-0 w-full h-8 bg-[#F4F9F1] opacity-60 transform rotate-2 pointer-events-none" />
                    <div className="absolute top-0 left-[45%] w-10 h-full bg-[#F4F9F1] opacity-60 transform -rotate-12 pointer-events-none" />
                    <div className="absolute bottom-[30%] left-0 w-full h-12 bg-[#F4F9F1] opacity-60 transform -rotate-6 pointer-events-none" />
                    <div className="absolute top-[10%] left-[10%] w-24 h-24 bg-[#A3D9C9] rounded-full blur-sm opacity-50" title="Simulando Parque" />
                    <div className="absolute bottom-[15%] right-[10%] w-32 h-32 bg-[#A3D9C9] rounded-full blur-sm opacity-50" title="Simulando Lago" />

                    {/* Neighborhood tags */}
                    <div className="absolute top-[15%] left-[20%] text-[8px] font-black tracking-widest text-[#6B8E23] select-none opacity-40">PRAÇA DOS PETS</div>
                    <div className="absolute bottom-[10%] right-[30%] text-[8px] font-black tracking-widest text-[#6B8E23] select-none opacity-40">AVENIDA PRINCIPAL</div>

                    {/* Sitters pin renders */}
                    {MOCK_SITTERS.map((sitter) => {
                      const isSelected = selectedSitter?.id === sitter.id;
                      return (
                        <button
                          key={sitter.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedSitter(sitter);
                          }}
                          className="absolute flex flex-col items-center group transition-transform hover:scale-110"
                          style={{ 
                            left: `${sitter.x}%`, 
                            top: `${sitter.y}%`, 
                            transform: `translate(-50%, -50%) scale(${zoom})`
                          }}
                        >
                          <div className={`w-12 h-12 flex items-center justify-center transition-all ${
                            isSelected ? 'scale-125 drop-shadow-[2px_2px_0px_#1D120C]' : 'opacity-90 hover:opacity-100'
                          }`}>
                            <PixelAvatar sprite={isSelected ? 'flag_red' : 'flag_green'} />
                          </div>
                          <div className="bg-brand-warm-dark text-white text-[9px] font-bold px-1.5 py-0.5 mt-1 opacity-80 group-hover:opacity-100 whitespace-nowrap shadow-sm border border-[#2F1F17]">
                            R$ {sitter.preco}/h
                          </div>
                        </button>
                      );
                    })}

                    {/* Interactive User Pin (the Drop Marker) */}
                    <motion.div 
                      layout
                      className="absolute pointer-events-none"
                      style={{ left: `${userPin.x}%`, top: `${userPin.y}%` }}
                      initial={false}
                      animate={{ y: [-15, 0] }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    >
                      <div className="relative flex flex-col items-center" style={{ transform: 'translate(-50%, -100%)' }}>
                        {/* Bubble indicating user is here */}
                        <div className="bg-brand-red text-white py-1 px-2 rounded-lg text-[9px] font-bold shadow-md whitespace-nowrap mb-1">
                          Meu Local
                        </div>
                        <MapPin size={28} className="text-brand-red fill-brand-red stroke-white stroke-[2]" />
                        <div className="w-1.5 h-1.5 bg-black/40 rounded-full blur-[1px] mt-0.5" />
                      </div>
                    </motion.div>
                  </div>

                    {/* Sitter Details Quick View panel from map */}
                  {selectedSitter && (
                    <div className="mt-3 bg-[#F5E6CA] border-4 border-[#2F1F17] p-3 shadow-[4px_4px_0px_rgba(0,0,0,0.15)] flex items-start gap-3 z-10 w-full">
                      <div className="bg-[#8B5A2B] border-4 border-[#2F1F17] w-12 h-12 p-1 flex items-center justify-center flex-none">
                        <PixelAvatar sprite={selectedSitter.avatar} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <h4 className="text-xs font-bold text-brand-warm-dark truncate">
                            {selectedSitter.nome} <span className="text-[9px] text-brand-green font-bold">({selectedSitter.distancia})</span>
                          </h4>
                          <span className="text-[10px] font-bold text-brand-green whitespace-nowrap bg-brand-green/10 px-1.5 py-0.5 rounded-md">
                            R$ {selectedSitter.preco}/hora
                          </span>
                        </div>
                        <p className="text-[10px] text-brand-warm-dark/70 truncate mt-0.5">{selectedSitter.bio}</p>
                        <div className="flex gap-1.5 flex-wrap mt-1">
                          <span className="text-[9px] text-[#A67C00] font-bold flex items-center gap-0.5">
                            ★ {selectedSitter.rating} ({selectedSitter.reviews})
                          </span>
                          <span className="text-[9px] text-brand-green font-black flex items-center gap-0.5">
                            📍 {selectedSitter.distancia}
                          </span>
                          {selectedSitter.tags.slice(0, 1).map((t, i) => (
                            <span key={i} className="text-[8px] bg-brand-warm-dark/5 text-brand-warm-dark/70 rounded px-1 font-semibold uppercase">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Simulated Location Search Badge */}
                <div className="bg-white/40 backdrop-blur-md rounded-2xl p-4 text-xs font-semibold text-brand-warm-dark flex items-center gap-3 shadow-md border border-white/50">
                  <div className="bg-brand-green text-white p-2 rounded-xl">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <span className="font-bold uppercase tracking-wider block text-[9px] opacity-60">Endereço de Busca Ativo</span>
                    <span className="text-brand-warm-dark font-bold text-sm">
                      Coordenadas: Lat {(userPin.y * 0.0002 - 25.4).toFixed(4)}, Lng {(userPin.x * 0.0002 - 49.2).toFixed(4)}
                    </span>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* SEARCH RESULTS VIEW (Contact Catalog style) */}
          {!isSearching && searchPhase === 'results' && (
            <motion.div
              key="results-view"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white/40 backdrop-blur-md rounded-[3rem] p-6 md:p-10 shadow-xl border border-white/50 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-brand-warm-dark/10">
                <div>
                  <h3 className="text-2xl font-serif text-brand-warm-dark flex items-center gap-2" id="results-title">
                    GUARDIÕES DO REINO
                  </h3>
                  <p className="text-xs font-mono text-brand-warm-dark/70 font-semibold mt-1">
                    Encontramos {foundSitters.length} anfitriões místicos para cuidar de: <span className="text-brand-green font-bold">{selectedPetNames.join(', ')}</span>
                  </p>
                </div>
                <button 
                  onClick={() => setSearchPhase('form')}
                  className="px-5 py-2.5 bg-[#8B5A2B] border-4 border-[#2F1F17] hover:bg-amber-950 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all focus:outline-none flex items-center justify-center gap-1.5 self-start sm:self-auto"
                >
                  <ChevronLeft size={14} className="stroke-[3]" />
                  Mudar Busca
                </button>
              </div>

              {/* Contacts Directory layout */}
              <div className="max-w-3xl mx-auto space-y-4">
                {foundSitters.map((sitter) => (
                  <div 
                    key={sitter.id}
                    className="bg-[#F5E6CA] border-8 border-[#2F1F17] p-5 shadow-[6px_6px_0px_rgba(0,0,0,0.15)] flex flex-col md:flex-row gap-5 items-center md:items-start group"
                  >
                    {/* Sitter profile photo/avatar badge container resembling a circular contact design */}
                    <div className="relative flex-none">
                      <div className="bg-[#8B5A2B] border-4 border-[#2F1F17] w-20 h-20 p-2 flex items-center justify-center shadow-[4px_4px_0px_#2F1F17]">
                        <PixelAvatar sprite={sitter.avatar} />
                      </div>
                      {/* Active green indicator */}
                      <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-[#2F1F17]" title="Disponível agora" />
                    </div>

                    {/* Sitter Personal Information Contact Sheet details */}
                    <div className="flex-1 min-w-0 text-center md:text-left space-y-2">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                        <div>
                          <h4 className="text-lg font-bold text-brand-warm-dark flex flex-wrap items-center justify-center md:justify-start gap-2">
                            <span>{sitter.nome}</span>
                            <span className="text-[10px] bg-brand-green/15 text-brand-green font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                              <MapPin size={11} className="stroke-[3]" />
                              {sitter.distancia} de distância
                            </span>
                          </h4>
                          <div className="flex items-center justify-center md:justify-start gap-1 text-xs text-[#A67C00] font-bold mt-0.5">
                            <span>★ {sitter.rating}</span>
                            <span className="text-brand-warm-dark/50 font-normal">({sitter.reviews} avaliações)</span>
                          </div>
                        </div>
                        {/* Cost visual feedback */}
                        <div className="text-right">
                          <span className="text-lg font-extrabold text-brand-green block">R$ {sitter.preco},00</span>
                          <span className="text-[10px] text-brand-warm-dark/50 font-bold uppercase tracking-wider block">por hora</span>
                        </div>
                      </div>

                      {/* Bio */}
                      <p className="text-xs text-brand-warm-dark/75 leading-relaxed max-w-xl">
                        "{sitter.bio}"
                      </p>

                      {/* Info Highlights Tags */}
                      <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 pt-1">
                        {sitter.tags.map((tag, i) => (
                          <span key={i} className="text-[9px] bg-brand-yellow-pastel/70 text-brand-warm-dark/80 font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border border-brand-yellow-pastel/20">
                            ✨ {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Contact Quick Action Panel */}
                    <div className="flex flex-row md:flex-col gap-2 w-full md:w-auto justify-center md:justify-start pt-3 md:pt-0 md:border-l md:border-brand-warm-dark/10 md:pl-5 self-stretch justify-center items-center">
                      <button
                        onClick={() => {
                          setSelectedProfileSitter(sitter);
                          setSearchPhase('profile');
                        }}
                        className="w-full px-5 py-3.5 bg-brand-red hover:bg-brand-red/90 text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-md transition-all hover:scale-[1.02] active:scale-95 text-center"
                        id={`view-profile-${sitter.id}`}
                      >
                        ver mais sobre esse perfil
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* DYNAMIC SITTER PROFILE VIEW */}
          {!isSearching && searchPhase === 'profile' && selectedProfileSitter && (
            <motion.div
              key="profile-view"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white/40 backdrop-blur-md rounded-[3rem] p-6 md:p-10 shadow-xl border border-white/50 space-y-8 max-w-4xl mx-auto"
            >
              {/* Back Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-brand-warm-dark/10">
                <button 
                  onClick={() => setSearchPhase('results')}
                  className="px-5 py-2 bg-brand-warm-dark/10 hover:bg-brand-warm-dark/20 text-brand-warm-dark font-bold text-xs uppercase tracking-wider rounded-full transition-colors focus:outline-none flex items-center justify-center gap-1.5"
                >
                  <ChevronLeft size={14} className="stroke-[3]" />
                  Voltar para os resultados
                </button>
                <span className="text-[10px] text-brand-green font-bold uppercase tracking-widest bg-brand-green/10 px-3 py-1 rounded-full">
                  Perfil do Cuidador
                </span>
              </div>

              {/* Profile Bio Details */}
              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                {/* Photo/Avatar circular contact badge */}
                <div className="relative flex-none">
                  <div className="bg-[#8B5A2B] border-8 border-[#2F1F17] w-32 h-32 p-3 flex items-center justify-center shadow-[6px_6px_0px_#2F1F17]">
                    <PixelAvatar sprite={selectedProfileSitter.avatar} />
                  </div>
                  <span className="absolute bottom-0 right-0 w-6 h-6 bg-emerald-500 border-4 border-[#2F1F17]" title="Disponível agora" />
                </div>

                {/* Main stats & identification */}
                <div className="flex-1 min-w-0 text-center md:text-left space-y-4 w-full">
                  <div>
                    <h2 className="text-3xl font-serif italic text-brand-warm-dark flex flex-wrap items-center justify-center md:justify-start gap-3">
                      <span>{selectedProfileSitter.nome}</span>
                      <span className="text-[10px] bg-brand-green/15 text-brand-green font-extrabold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                        📍 {selectedProfileSitter.distancia} de você
                      </span>
                    </h2>
                    <div className="flex items-center justify-center md:justify-start gap-2 mt-2">
                      <div className="flex items-center text-[#A67C00] font-bold text-sm">
                        <span className="text-lg mr-1 ml-0.5">★</span>
                        <span>{selectedProfileSitter.rating}</span>
                      </div>
                      <span className="text-xs text-brand-warm-dark/60 font-semibold">• {selectedProfileSitter.comentarios.length} avaliações recolhidas</span>
                    </div>
                  </div>

                  {/* Biografia */}
                  <div className="bg-white/80 rounded-2xl p-5 border border-brand-green/5 text-left shadow-sm">
                    <h4 className="text-[10px] uppercase font-bold tracking-widest text-brand-green opacity-80 mb-1.5">Quem Sou Eu</h4>
                    <p className="text-sm text-brand-warm-dark/85 leading-relaxed italic">
                      "{selectedProfileSitter.bio}"
                    </p>
                  </div>

                  {/* Specifications Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                    {/* Animais Atendidos */}
                    <div className="bg-white/80 rounded-2xl p-4 border border-brand-green/5 shadow-sm space-y-1">
                      <h4 className="text-[10px] uppercase font-bold tracking-widest text-brand-green opacity-80 flex items-center gap-1.5 mb-1 bg-brand-green/5 px-2 py-1 rounded-md w-fit">
                        🐾 Animais Atendidos
                      </h4>
                      <p className="text-xs text-brand-warm-dark/80 font-medium leading-relaxed">
                        {selectedProfileSitter.animaisAtendidos}
                      </p>
                    </div>

                    {/* Espaço Ofertado */}
                    <div className="bg-white/80 rounded-2xl p-4 border border-brand-green/5 shadow-sm space-y-1">
                      <h4 className="text-[10px] uppercase font-bold tracking-widest text-brand-green opacity-80 flex items-center gap-1.5 mb-1 bg-brand-green/5 px-2 py-1 rounded-md w-fit">
                        🏡 Espaço e Ambiente
                      </h4>
                      <p className="text-xs text-brand-warm-dark/80 font-medium leading-relaxed">
                        {selectedProfileSitter.espacoOfertado}
                      </p>
                    </div>
                  </div>

                  {/* Total Cared counter */}
                  <div className="bg-brand-yellow-pastel/25 rounded-2xl p-4 border border-brand-yellow-pastel/55 text-left flex items-center gap-3">
                    <span className="text-2xl">🏆</span>
                    <div>
                      <h4 className="text-xs font-bold text-brand-warm-dark mb-0.5">Experiência na Plataforma</h4>
                      <p className="text-xs text-brand-warm-dark/80 font-semibold">
                        Já cuidou de mais de <span className="font-extrabold text-brand-green text-sm">{selectedProfileSitter.quantidadePetsCuidados} pets</span> com avaliações super positivas!
                      </p>
                    </div>
                  </div>

                  {/* PRICE TAG & BOOKING REQUEST ACTIONS */}
                  <div className="bg-white rounded-3xl p-5 border border-brand-green/10 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-brand-green">R$ {selectedProfileSitter.preco},00</span>
                      <span className="text-xs text-brand-warm-dark/60 font-semibold uppercase tracking-wider">/ hora</span>
                    </div>

                    <div className="space-y-3.5 flex flex-col items-center sm:items-end w-full sm:w-auto">
                      {/* Anchor link to smooth scroll straight down to the comment form space in same page */}
                      <a
                        href="#comments-section"
                        onClick={(e) => {
                          e.preventDefault();
                          document.getElementById('comments-section')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="text-brand-red font-bold underline hover:text-brand-red/80 transition-all text-sm block cursor-pointer text-center"
                      >
                        perguntar a outro cuidador
                      </a>

                      {/* Request Booking Action Button below the link */}
                      <button
                        onClick={() => handleBooking(selectedProfileSitter)}
                        className="w-full sm:w-auto px-8 py-3.5 bg-brand-red hover:bg-brand-red/90 text-white font-bold text-xs uppercase tracking-widest rounded-2xl shadow-md transition-all hover:scale-[1.02] active:scale-95 text-center"
                      >
                        Solicitar Agendamento
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* FOOTER COMMENTS / REVIEWS SECTION */}
              <footer id="comments-section" className="bg-white rounded-3xl p-6 md:p-8 border border-brand-green/10 shadow-md mt-10 space-y-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-brand-warm-dark/10">
                  <div className="text-left">
                    <h3 className="text-lg font-bold text-brand-warm-dark flex items-center gap-1.5">
                      💬 Perguntas & Avaliações
                    </h3>
                    <p className="text-xs text-brand-warm-dark/50">Veja feedbacks e tire suas dúvidas no mural do cuidador.</p>
                  </div>

                  {/* Rating Badge */}
                  <div className="flex items-center gap-3 bg-brand-yellow-pastel/30 border border-brand-yellow-pastel/50 px-4 py-2 rounded-2xl">
                    <span className="text-3xl font-extrabold text-[#A67C00]">{selectedProfileSitter.rating}</span>
                    <div className="text-left">
                      <div className="flex text-[#A67C00] font-black text-xs leading-none mb-1">
                        {'★'.repeat(Math.ceil(selectedProfileSitter.rating))}
                      </div>
                      <span className="text-[10px] uppercase font-bold text-brand-warm-dark/50 block">Média Geral ({selectedProfileSitter.comentarios.length} reviews)</span>
                    </div>
                  </div>
                </div>

                {/* Star level diagram layout resembling typical store views */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center bg-brand-warm-dark/5 p-4 rounded-2xl border border-brand-warm-dark/5">
                  <div className="space-y-1.5 text-left">
                    <span className="text-xs font-bold text-brand-warm-dark/70 uppercase">Distribuição das notas</span>
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-12 font-bold text-brand-warm-dark/70">5 estrelas</span>
                        <div className="flex-1 bg-brand-warm-dark/10 h-2 rounded-full overflow-hidden">
                          <div className="bg-amber-400 h-full rounded-full animate-all" style={{ width: '85%' }}></div>
                        </div>
                        <span className="w-8 text-right font-bold text-brand-warm-dark/60">85%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-12 font-bold text-brand-warm-dark/70">4 estrelas</span>
                        <div className="flex-1 bg-brand-warm-dark/10 h-2 rounded-full overflow-hidden">
                          <div className="bg-amber-400 h-full rounded-full animate-all" style={{ width: '15%' }}></div>
                        </div>
                        <span className="w-8 text-right font-bold text-brand-warm-dark/60">15%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-12 font-bold text-brand-warm-dark/70">3 estrelas</span>
                        <div className="flex-1 bg-brand-warm-dark/10 h-2 rounded-full overflow-hidden">
                          <div className="bg-brand-warm-dark/10 h-full rounded-full animate-all animate-none" style={{ width: '0%' }}></div>
                        </div>
                        <span className="w-8 text-right font-bold text-brand-warm-dark/50">0%</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-brand-warm-dark/75 space-y-1 border-t md:border-t-0 md:border-l border-brand-warm-dark/10 pt-3 md:pt-0 md:pl-6 text-left">
                    <p className="font-bold flex items-center gap-1 text-brand-green">
                      ✔ 100% recomendam este profissional
                    </p>
                    <p className="text-brand-warm-dark/65 font-medium leading-relaxed">
                      Avaliações autênticas enviadas por tutores verificados após o encerramento do serviço.
                    </p>
                  </div>
                </div>

                {/* Comment feeds and reviews */}
                <div className="space-y-4">
                  {selectedProfileSitter.comentarios.map((comment, index) => (
                    <div 
                      key={index} 
                      className="p-5 bg-white rounded-2xl border border-brand-green/5 shadow-sm space-y-2.5 text-left transition-all hover:shadow-md"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-9 h-9 rounded-full bg-brand-red/10 text-brand-red font-bold text-xs flex items-center justify-center uppercase">
                            {comment.autor.slice(0, 2)}
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-brand-warm-dark leading-none">{comment.autor}</h4>
                            <span className="text-[10px] text-[#A67C00] font-extrabold flex items-center gap-0.5 mt-1">
                              {'★'.repeat(comment.nota)}
                            </span>
                          </div>
                        </div>
                        <span className="text-[10px] text-brand-warm-dark/40 font-semibold">{comment.data}</span>
                      </div>

                      <p className="text-xs text-brand-warm-dark/85 leading-relaxed pl-1">
                        "{comment.texto}"
                      </p>

                      {comment.resposta && (
                        <div className="ml-4 mt-2 p-3.5 bg-brand-yellow-pastel/20 rounded-xl border border-brand-yellow-pastel/30 text-xs text-left">
                          <span className="font-bold text-brand-warm-dark block mb-0.5">Resposta do cuidador:</span>
                          <p className="text-brand-warm-dark/80 italic">"{comment.resposta}"</p>
                        </div>
                      )}
                    </div>
                  ))}
                  {selectedProfileSitter.comentarios.length === 0 && (
                    <p className="text-xs text-brand-warm-dark/50 text-center py-4">Nenhum comentário registrado ainda. Faça a primeira pergunta!</p>
                  )}
                </div>

                {/* Submit Feedback/Q&A Form inside physical footer block on page */}
                <div className="bg-brand-yellow-pastel/15 rounded-3xl p-5 border border-brand-yellow-pastel/40 space-y-3">
                  <h4 className="text-xs font-bold text-brand-warm-dark uppercase tracking-wider text-left">
                    Deixe uma dúvida, avaliação ou faça uma pergunta sobre o perfil
                  </h4>
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newCommentText.trim()) return;
                      
                      const updated = sittersData.map(s => {
                        if (s.id === selectedProfileSitter.id) {
                          return {
                            ...s,
                            comentarios: [
                              ...s.comentarios,
                              {
                                autor: newAuthor.trim() || 'Tutor de Pet',
                                nota: newRating,
                                data: new Date().toLocaleDateString('pt-BR'),
                                texto: newCommentText.trim()
                              }
                            ]
                          };
                        }
                        return s;
                      });
                      
                      setSittersData(updated);
                      const updatedSitter = updated.find(s => s.id === selectedProfileSitter.id);
                      if (updatedSitter) {
                        setSelectedProfileSitter(updatedSitter);
                      }
                      setNewAuthor('');
                      setNewCommentText('');
                      setNewRating(5);
                    }}
                    className="space-y-3 text-left"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[9px] uppercase tracking-wider font-bold text-brand-warm-dark/60 block mb-1">Seu Nome</label>
                        <input
                          type="text"
                          placeholder="Ex: Seu Nome"
                          value={newAuthor}
                          onChange={(e) => setNewAuthor(e.target.value)}
                          className="w-full px-3 py-2 bg-white rounded-xl border border-brand-green/20 text-xs text-brand-warm-dark focus:outline-none focus:border-brand-red placeholder-brand-warm-dark/30"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] uppercase tracking-wider font-bold text-brand-warm-dark/60 block mb-1">Avaliação / Nota</label>
                        <select
                          value={newRating}
                          onChange={(e) => setNewRating(Number(e.target.value))}
                          className="w-full px-3 py-2 bg-white rounded-xl border border-brand-green/20 text-xs text-brand-warm-dark focus:outline-none focus:border-brand-red font-bold"
                        >
                          <option value={5}>⭐⭐⭐⭐⭐ (Excelente)</option>
                          <option value={4}>⭐⭐⭐⭐ (Muito Bom)</option>
                          <option value={3}>⭐⭐⭐ (Regular)</option>
                          <option value={2}>⭐⭐ (Ruim)</option>
                          <option value={1}>⭐ (Muito Ruim)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[9px] uppercase tracking-wider font-bold text-brand-warm-dark/60 block mb-1">Escreva aqui sua mensagem</label>
                      <textarea
                        placeholder="Escreva sua pergunta de disponibilidade, regras de convivência para os pets ou como foi sua experiência..."
                        rows={3}
                        value={newCommentText}
                        onChange={(e) => setNewCommentText(e.target.value)}
                        required
                        className="w-full px-3 py-2 bg-white rounded-xl border border-brand-green/20 text-xs text-brand-warm-dark focus:outline-none focus:border-brand-red placeholder-brand-warm-dark/30"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-brand-green hover:bg-brand-green/90 text-white font-bold text-[11px] uppercase tracking-widest rounded-xl shadow-md transition-all active:scale-95"
                      >
                        Publicar Pergunta
                      </button>
                    </div>
                  </form>
                </div>
              </footer>
            </motion.div>
          )}

          {/* BOOKED CONFIRMED VIEW */}
          {!isSearching && searchPhase === 'booked' && sitterToBook && (() => {
            const start = startDate ? new Date(startDate) : new Date();
            const end = endDate ? new Date(endDate) : new Date(start.getTime() + 2 * 24 * 60 * 60 * 1000);

            const currentCalendarMonth = navMonth !== null ? navMonth : start.getMonth();
            const currentCalendarYear = navYear !== null ? navYear : start.getFullYear();

            const monthsPt = [
              'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
              'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
            ];

            const firstDayIdx = new Date(currentCalendarYear, currentCalendarMonth, 1).getDay();
            const totalDays = new Date(currentCalendarYear, currentCalendarMonth + 1, 0).getDate();

            const blanks = Array(firstDayIdx).fill(null);
            const days = Array.from({ length: totalDays }, (_, i) => i + 1);
            const cells = [...blanks, ...days];

            const isHighlighted = (day: number) => {
              const cellDate = new Date(currentCalendarYear, currentCalendarMonth, day);
              const sCompare = new Date(start.getFullYear(), start.getMonth(), start.getDate());
              const eCompare = new Date(end.getFullYear(), end.getMonth(), end.getDate());
              const cCompare = new Date(cellDate.getFullYear(), cellDate.getMonth(), cellDate.getDate());
              return cCompare >= sCompare && cCompare <= eCompare;
            };

            const handlePrevMonth = () => {
              const prevDate = new Date(currentCalendarYear, currentCalendarMonth - 1, 1);
              setNavMonth(prevDate.getMonth());
              setNavYear(prevDate.getFullYear());
            };

            const handleNextMonth = () => {
              const nextDate = new Date(currentCalendarYear, currentCalendarMonth + 1, 1);
              setNavMonth(nextDate.getMonth());
              setNavYear(nextDate.getFullYear());
            };

            return (
              <motion.div
                key="booked-view"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white/40 backdrop-blur-md rounded-[3rem] p-6 md:p-10 shadow-2xl border border-white/50 max-w-xl mx-auto space-y-6"
              >
                {/* Header */}
                <div className="text-center space-y-2">
                  <span className="text-[10px] text-brand-green font-extrabold uppercase tracking-widest bg-brand-green/10 px-4.5 py-1.5 rounded-full inline-block">
                    {isCaregiverConfirmed ? '✨ AGENDAMENTO CONFIRMADO' : '📅 CONFIRMAR CRONOGRAMA'}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-serif italic text-brand-warm-dark">
                    {isCaregiverConfirmed ? 'Uhuuul! Tudo Confirmado!' : 'Quase lá! Detalhes do Período'}
                  </h2>
                  <p className="text-xs text-brand-warm-dark/70 leading-relaxed font-medium">
                    {isCaregiverConfirmed 
                      ? `Seu agendamento com ${sitterToBook.nome} foi concluído de forma bem-sucedida!` 
                      : `Verifique os dias em destaque no calendário abaixo para o atendimento de seus pets.`
                    }
                  </p>
                </div>

                {isCaregiverConfirmed && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-left"
                  >
                    <span className="text-2xl">🎉</span>
                    <div>
                      <h4 className="text-xs font-bold text-emerald-800">Parceiro Reservado com Sucesso!</h4>
                      <p className="text-[10px] text-emerald-700 leading-normal">O profissional foi notificado do seu agendamento e os dias já estão bloqueados na agenda dele.</p>
                    </div>
                  </motion.div>
                )}

                {/* SMALL CALENDAR COMPONENT & CONTROLS */}
                <div className="bg-white rounded-3xl p-5 border border-brand-green/10 shadow-sm space-y-4">
                  {/* Calendar Month Selector Header */}
                  <div className="flex items-center justify-between border-b border-brand-warm-dark/5 pb-2.5">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      className="p-1 px-2.5 bg-brand-warm-dark/5 hover:bg-brand-warm-dark/10 text-brand-warm-dark font-bold text-xs rounded-lg transition-transform hover:scale-105 active:scale-95"
                    >
                      ◀
                    </button>
                    <span className="text-xs font-bold font-sans text-brand-warm-dark tracking-wide uppercase">
                      {monthsPt[currentCalendarMonth]} {currentCalendarYear}
                    </span>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      className="p-1 px-2.5 bg-brand-warm-dark/5 hover:bg-brand-warm-dark/10 text-brand-warm-dark font-bold text-xs rounded-lg transition-transform hover:scale-105 active:scale-95"
                    >
                      ▶
                    </button>
                  </div>

                  {/* Calendar Weekdays Grid */}
                  <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] font-bold text-brand-warm-dark/50 tracking-wider">
                    <span>Dom</span>
                    <span>Seg</span>
                    <span>Ter</span>
                    <span>Qua</span>
                    <span>Qui</span>
                    <span>Sex</span>
                    <span>Sáb</span>
                  </div>

                  {/* Calendar Day Grid */}
                  <div className="grid grid-cols-7 gap-1.5 text-center mt-2">
                    {cells.map((cell, idx) => {
                      if (cell === null) {
                        return <div key={`blank-${idx}`} className="aspect-square" />;
                      }

                      const highlighted = isHighlighted(cell);

                      return (
                        <div
                          key={`day-${cell}`}
                          className={`aspect-square flex flex-col items-center justify-center text-xs rounded-full font-bold transition-all relative ${
                            highlighted 
                              ? 'bg-brand-green text-white shadow-md scale-105 ring-2 ring-brand-green/20' 
                              : 'text-brand-warm-dark hover:bg-brand-warm-dark/5'
                          }`}
                        >
                          <span>{cell}</span>
                          {highlighted && (
                            <span className="absolute bottom-1 w-1 h-1 bg-white rounded-full" />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Calendar Legends */}
                  <div className="flex items-center gap-4 text-[10px] text-brand-warm-dark/60 font-semibold justify-center pt-2.5 border-t border-brand-warm-dark/5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-green block" />
                      <span>Dias Selecionados</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-warm-dark/5 border border-brand-warm-dark/15 block" />
                      <span>Indisponível / Outros</span>
                    </div>
                  </div>
                </div>

                {/* Dynamic Price Calculation based on hours */}
                {(() => {
                  const calculateTotalPrice = () => {
                    if (!startDate || !endDate) return sitterToBook.preco * 8; // Default 8 hours
                    const start = new Date(startDate).getTime();
                    const end = new Date(endDate).getTime();
                    const diffMs = Math.max(end - start, 0);
                    const diffHours = Math.round(diffMs / (1000 * 60 * 60)) || 1;
                    return sitterToBook.preco * diffHours;
                  };
                  
                  const totalPrice = calculateTotalPrice();

                  return (
                    <div className="space-y-4">
                      {/* Booking Summary Card */}
                      <div className="bg-[#F5E6CA] border-8 border-[#2F1F17] p-5 shadow-[4px_4px_0px_rgba(0,0,0,0.15)] text-left space-y-3.5">
                        <div className="flex items-center gap-3">
                          <span className="bg-[#8B5A2B] border-4 border-[#2F1F17] w-12 h-12 p-1 flex items-center justify-center shadow-[2px_2px_0px_#2F1F17] flex-none">
                            <PixelAvatar sprite={sitterToBook.avatar} />
                          </span>
                          <div>
                            <h4 className="text-sm font-bold text-brand-warm-dark leading-none">{sitterToBook.nome}</h4>
                            <span className="text-[10px] text-[#A67C00] font-extrabold flex items-center gap-0.5 mt-1">★ {sitterToBook.rating} (Premium Verified)</span>
                          </div>
                        </div>

                        <div className="h-px bg-brand-warm-dark/5" />

                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between font-bold text-brand-warm-dark">
                            <span className="opacity-75">🐾 Pets Atendidos:</span>
                            <span className="text-brand-green font-black">{selectedPetNames.join(', ')}</span>
                          </div>
                          {startDate && (
                            <div className="flex justify-between font-bold text-brand-warm-dark">
                              <span className="opacity-75">📅 Data de Início:</span>
                              <span>{new Date(startDate).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</span>
                            </div>
                          )}
                          {endDate && (
                            <div className="flex justify-between font-bold text-brand-warm-dark">
                              <span className="opacity-75">⏰ Data de Término:</span>
                              <span>{new Date(endDate).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</span>
                            </div>
                          )}
                          <div className="flex justify-between font-bold text-brand-warm-dark">
                            <span className="opacity-75 font-bold">💵 Preço Unitário:</span>
                            <span className="font-extrabold text-brand-green">R$ {sitterToBook.preco},00 / hora</span>
                          </div>
                          
                          <div className="h-px bg-brand-warm-dark/5 my-2" />
                          
                          <div className="flex justify-between items-center text-sm font-black text-brand-warm-dark pt-1">
                            <span className="text-brand-red font-serif italic text-base">Valor Total Real:</span>
                            <span className="text-xl text-brand-green font-mono">R$ {totalPrice},00</span>
                          </div>
                        </div>
                      </div>

                      {/* REAL MONEY PAYMENT FORM SELECTION */}
                      <div className="bg-white/80 rounded-[2.5rem] p-5 border-2 border-brand-red/10 shadow-md text-left space-y-4">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">💳</span>
                          <h4 className="text-xs font-black uppercase text-brand-warm-dark tracking-wider">Forma de Pagamento (Dinheiro Real)</h4>
                        </div>

                        {/* Selector tabs */}
                        <div className="grid grid-cols-2 gap-2 bg-brand-warm-dark/5 p-1 rounded-xl">
                          <button
                            type="button"
                            onClick={() => setPaymentMethod('pix')}
                            className={`py-2 text-[10px] uppercase font-black tracking-wiest rounded-lg transition-all ${
                              paymentMethod === 'pix' 
                                ? 'bg-white text-brand-green shadow-sm' 
                                : 'text-brand-warm-dark/60 hover:text-brand-warm-dark'
                            }`}
                          >
                            Pix Instantâneo 📱
                          </button>
                          <button
                            type="button"
                            onClick={() => setPaymentMethod('credit')}
                            className={`py-2 text-[10px] uppercase font-black tracking-wiest rounded-lg transition-all ${
                              paymentMethod === 'credit' 
                                ? 'bg-white text-brand-red shadow-sm' 
                                : 'text-brand-warm-dark/60 hover:text-brand-warm-dark'
                            }`}
                          >
                            Cartão de Crédito 💳
                          </button>
                        </div>

                        {/* Pix panel detail */}
                        {paymentMethod === 'pix' ? (
                          <div className="space-y-3 bg-emerald-50/75 p-3.5 rounded-2xl border border-emerald-200 text-center flex flex-col items-center">
                            <div className="w-24 h-24 bg-white rounded-xl p-1.5 border border-emerald-100 shadow-sm flex items-center justify-center relative">
                              {/* QR Code Mock Graphic */}
                              <svg className="w-full h-full text-brand-warm-dark opacity-95" viewBox="0 0 100 100" fill="currentColor">
                                <rect x="5" y="5" width="20" height="20" />
                                <rect x="5" y="75" width="20" height="20" />
                                <rect x="75" y="5" width="20" height="20" />
                                <rect x="35" y="35" width="30" height="30" />
                                <rect x="10" y="45" width="10" height="10" />
                                <rect x="45" y="10" width="10" height="10" />
                                <rect x="80" y="45" width="10" height="10" />
                                <rect x="45" y="80" width="10" height="10" />
                              </svg>
                              <div className="absolute inset-0 bg-brand-green/5 flex items-center justify-center rounded-xl font-bold text-brand-green text-[10px] uppercase tracking-wider backdrop-blur-[0.5px]">
                                Pix Ativo
                              </div>
                            </div>

                            <p className="text-[10px] text-emerald-800 leading-normal font-semibold">
                              Escaneie o QR Code acima ou copie a Chave Pix abaixo para pagar no seu banco de preferência de forma instantânea.
                            </p>

                            <div className="w-full flex gap-1.5 pt-1.5">
                              <input
                                type="text"
                                readOnly
                                value="00020126480014BR.GOV.BCB.PIX2526cuidadores-de-quati-pagamento-real-key"
                                className="w-full px-3 py-1 bg-white border border-emerald-100 rounded-lg text-[9px] font-mono text-emerald-800 opacity-70 outline-none select-all"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  setPixCopied(true);
                                  navigator.clipboard?.writeText("00020126480014BR.GOV.BCB.PIX2526cuidadores-de-quati-pagamento-real-key");
                                  setTimeout(() => setPixCopied(false), 2000);
                                }}
                                className="px-3 bg-brand-green text-white hover:bg-emerald-700 text-[10px] font-bold uppercase rounded-lg shadow-sm whitespace-nowrap transition-transform active:scale-95"
                              >
                                {pixCopied ? 'Copiado!' : 'Copiar'}
                              </button>
                            </div>
                          </div>
                        ) : (
                          // Credit card input panel details
                          <div className="space-y-3 bg-white p-3.5 rounded-2xl border border-brand-warm-dark/5 space-y-2.5">
                            <div className="space-y-1">
                              <label className="text-[10px] uppercase tracking-wider font-extrabold text-brand-warm-dark/60 block">Número do Cartão *</label>
                              <input
                                type="text"
                                maxLength={19}
                                placeholder="4532 •••• •••• 8821"
                                value={creditCardNumber}
                                onChange={(e) => setCreditCardNumber(e.target.value.replace(/[^0-9]/g, ''))}
                                className="w-full px-3 py-2 bg-brand-yellow-pastel/20 border border-brand-warm-dark/15 rounded-xl text-xs font-semibold text-brand-warm-dark outline-none focus:border-brand-red placeholder-brand-warm-dark/35"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              <div className="space-y-1">
                                <label className="text-[10px] uppercase tracking-wider font-extrabold text-brand-warm-dark/60 block">Nome do Titular *</label>
                                <input
                                  type="text"
                                  placeholder="SILVIA R PIRES"
                                  value={creditCardName}
                                  onChange={(e) => setCreditCardName(e.target.value.toUpperCase())}
                                  className="w-full px-3 py-2 bg-brand-yellow-pastel/20 border border-brand-warm-dark/15 rounded-xl text-xs font-semibold text-brand-warm-dark outline-none focus:border-brand-red placeholder-brand-warm-dark/35"
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="text-[10px] uppercase tracking-wider font-extrabold text-brand-warm-dark/60 block">CVC / Seguranca *</label>
                                <input
                                  type="password"
                                  maxLength={3}
                                  placeholder="•••"
                                  value={creditCardCv}
                                  onChange={(e) => setCreditCardCv(e.target.value.replace(/[^0-9]/g, ''))}
                                  className="w-full px-3 py-2 bg-brand-yellow-pastel/20 border border-brand-warm-dark/15 rounded-xl text-xs font-semibold text-brand-warm-dark outline-none focus:border-brand-red placeholder-brand-warm-dark/35"
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        <div className="text-[9px] font-bold text-brand-warm-dark/50 text-center flex items-center justify-center gap-1 bg-white/50 py-1 rounded-lg">
                          <span>🔒 Transação Certificada Criptografada SSL</span> • <span>Elegível para +50 XP</span>
                        </div>
                      </div>

                      {/* Primary Button & choosing link as requested */}
                      <div className="flex flex-col items-center gap-4 pt-2">
                        <button
                          onClick={() => {
                            if (isCaregiverConfirmed) {
                              // Reset state back to search form/results
                              setSearchPhase('form');
                              setSitterToBook(null);
                            } else {
                              // Simple credit card details validation
                              if (paymentMethod === 'credit') {
                                if (!creditCardNumber || !creditCardName || !creditCardCv) {
                                  alert('Por favor preencha todos os campos do Cartão de Crédito real para efetuar o pagamento!');
                                  return;
                                }
                                if (creditCardNumber.length < 12) {
                                  alert('Número de cartão de crédito inválido! Insira um número válido.');
                                  return;
                                }
                              }

                              setIsCaregiverConfirmed(true);
                              
                              // Trigger success response
                              alert(`💳 Pagamento de R$ ${totalPrice},00 processado com sucesso!\nVocê acumulou +50 XP nos Baús Lendários dos Cuidadores de Quati. ❤️🏆`);
                              
                              if (onBookingConfirmed) {
                                const selectedPetsList = pets.filter(p => selectedPetNames.includes(p.nome));
                                onBookingConfirmed({
                                  id: `OS-${Math.floor(1000 + Math.random() * 9000)}`,
                                  sitter: sitterToBook,
                                  pets: selectedPetsList.length > 0 ? selectedPetsList : pets,
                                  startDate: startDate || new Date().toISOString(),
                                  endDate: endDate || new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
                                  status: 'em_andamento',
                                  createdAt: new Date().toISOString()
                                });
                              }
                            }
                          }}
                          className={`w-full py-4 text-white font-extrabold uppercase tracking-widest text-[11px] rounded-full shadow-lg transition-all hover:scale-[1.02] active:scale-95 text-center ${
                            isCaregiverConfirmed 
                              ? 'bg-emerald-600 hover:bg-emerald-700' 
                              : 'bg-brand-red hover:bg-brand-red/90 animate-shimmer'
                          }`}
                        >
                          {isCaregiverConfirmed ? 'Voltar para o Buscador' : `efetuar pagamento de R$ ${totalPrice},00`}
                        </button>

                        {/* LINK ESCRITO "escolher outro cuidador" */}
                        <button
                           onClick={() => {
                             setSearchPhase('results');
                             setSitterToBook(null);
                           }}
                           className="text-brand-red font-bold underline hover:text-brand-red/80 transition-all text-xs tracking-wider cursor-pointer font-extrabold"
                        >
                           cancelar e escolher outro cuidador
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            );
          })()}

        </AnimatePresence>
      </main>
    </motion.div>
  );
};
