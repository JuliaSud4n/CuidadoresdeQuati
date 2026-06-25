/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { BackgroundDecoration } from './components/BackgroundDecoration';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { LoginScreen } from './screens/LoginScreen';
import { RegisterScreen } from './screens/RegisterScreen';
import { SearchSitterScreen } from './screens/SearchSitterScreen';
import { TrackAppointmentScreen } from './screens/TrackAppointmentScreen';
import { AppointmentHistoryScreen } from './screens/AppointmentHistoryScreen';
import { OwnerProfileScreen } from './screens/OwnerProfileScreen';
import { WizardRatingScreen } from './screens/WizardRatingScreen';
import { CommissionsScreen } from './screens/CommissionsScreen';
import { HeaderNavigation } from './components/HeaderNavigation';
import { LoyaltyRewards } from './components/LoyaltyRewards';
import { RibbitAqui } from './components/RibbitAqui';
import { AccessibilitySettings } from './components/AccessibilitySettings';
import { Pet, Booking, Sitter, Commission } from './types';

export default function App() {
  const [view, setView] = useState<'welcome' | 'login' | 'register' | 'app'>('welcome');
  const [activeTab, setActiveTab] = useState<'search' | 'commissions' | 'track' | 'history' | 'profile'>('search');
  const [userName, setUserName] = useState('');
  const [userPets, setUserPets] = useState<Pet[]>([]);
  const [userIcon, setUserIcon] = useState('viking');
  const [userProfile, setUserProfile] = useState<any>(null);
  const [bookingToRate, setBookingToRate] = useState<Booking | null>(null);

  // Active commissions state
  const [commissions, setCommissions] = useState<Commission[]>(() => {
    const saved = localStorage.getItem('cuidadores_de_quati_commissions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return [
      {
        id: 'COM-4921',
        clientName: 'Lorde Artur de Bragança',
        clientAvatar: 'viking',
        sitterName: 'Você (Cuidador)',
        sitterAvatar: 'wizard',
        petName: 'Banzé',
        petEspecie: 'Quati Guerreiro',
        petDetails: 'Nível 15, adora frutas do bosque e treinar combates leves com galhos de árvore.',
        dates: 'Amanhã - 14:00 até 18:00',
        price: 60,
        status: 'pendente',
        messages: [
          { id: 'm1', sender: 'client', text: 'Saudações, nobre cuidador! Meu Quati Banzé precisa de abrigo por uma tarde. Ele está bem alimentado, mas é muito ativo!', time: '14:30' },
          { id: 'm2', sender: 'client', text: 'Poderia me informar as coordenadas da sua taverna (localização) e o que você costuma servir de banquete?', time: '14:31' }
        ],
        clientLocation: { x: 42, y: 55, address: 'Rua das Amoras, Recanto Místico nº 12' },
        foodInstructions: 'Apenas frutas frescas (bananas e mamão) e ovos cozidos. Evitar rações industrializadas!'
      },
      {
        id: 'COM-9811',
        clientName: 'Maga Valéria das Estrelas',
        clientAvatar: 'witch',
        sitterName: 'Você (Cuidador)',
        sitterAvatar: 'wizard',
        petName: 'Fígaro',
        petEspecie: 'Gato Feiticeiro',
        petDetails: 'Adora cochilar sob a luz da lua e miar para constelações.',
        dates: '28 de Junho - Dia Inteiro',
        price: 80,
        status: 'negociando',
        messages: [
          { id: 'm1', sender: 'client', text: 'Olá! Figaro está um pouco manhoso essa semana, mas muito dócil.', time: 'Ontem' },
          { id: 'm2', sender: 'sitter', text: 'Saudações! Entendido, cuidarei dele com todos os feitiços de proteção e carinho na taverna!', time: 'Ontem' }
        ],
        clientLocation: { x: 20, y: 30, address: 'Torre Celestial, Sala de Observação nº 4' },
        foodInstructions: 'Mistura de salmão cozido no vapor com erva do gato silvestre. Comer 2 vezes ao dia.'
      }
    ];
  });

  // Save commissions when updated
  useEffect(() => {
    localStorage.setItem('cuidadores_de_quati_commissions', JSON.stringify(commissions));
  }, [commissions]);

  // User XP and loyal gamification points
  const [userXp, setUserXp] = useState<number>(() => {
    const saved = localStorage.getItem('cuidadores_de_quati_user_xp');
    return saved ? parseInt(saved, 10) : 120; // Default to 120 XP so they have progress & unlocked reward on load!
  });

  const handleAddXp = (amount: number) => {
    setUserXp(prev => {
      const next = prev + amount;
      localStorage.setItem('cuidadores_de_quati_user_xp', next.toString());
      
      // Level calculation check (each 200 XP is a level)
      const currentLevel = Math.floor(prev / 200) + 1;
      const nextLevel = Math.floor(next / 200) + 1;
      if (nextLevel > currentLevel) {
        setTimeout(() => {
          alert(`⭐ LEVEL UP! Parabéns! Seu pet fidelidade subiu para o Nível ${nextLevel}! 🏆\nContinue acumulando para ganhar prêmios e mimos reais no clube! 🎀🐾`);
        }, 650);
      }
      return next;
    });
  };

  // Track the single active ongoing booking
  const [activeBooking, setActiveBooking] = useState<Booking | null>(null);

  // Initialize booking history with realistic completed services
  const [completedBookings, setCompletedBookings] = useState<Booking[]>([
    {
      id: 'OS-8302',
      sitter: {
        id: 1,
        nome: 'Aventureira Beatriz dos Bosques',
        rating: 4.9,
        reviews: 32,
        preco: 45,
        distancia: '0.8 km',
        tags: ['Guerreira Leal', 'Bosque Seguro'],
        bio: 'Apaixonada por criaturas místicas! Moro do lado da Grande Floresta e adoro treinar quatis batedores, cães leais e lobos de guerra.',
        x: 35,
        y: 45,
        avatar: 'viking',
        animaisAtendidos: 'Quatis heróicos, cães leais e lobos de montaria.',
        espacoOfertado: 'Forte amuralhado com paliçadas de madeira escura e feno limpo na grande sala do trono.',
        quantidadePetsCuidados: 47,
        comentarios: []
      },
      pets: [{ nome: 'Pipoca', especie: 'Cão', idade: '2 anos', cuidados: 'nao', quais: '', fotos: [] }],
      startDate: '2026-05-10T10:00',
      endDate: '2026-05-10T14:40',
      status: 'concluido',
      createdAt: '2026-05-10T09:30'
    },
    {
      id: 'OS-2194',
      sitter: {
        id: 4,
        nome: 'Sábio Rato Splinter',
        rating: 4.7,
        reviews: 15,
        preco: 35,
        distancia: '2.5 km',
        tags: ['Toca Secreta', 'Antídotos & Chás'],
        bio: 'Zelo pela paz espiritual e pelo equilíbrio místico das criaturas. Faço visitas secretas ao domicílio para abastecer o comedouro com sementes raras.',
        x: 25,
        y: 28,
        avatar: 'rat',
        animaisAtendidos: 'Pequenos quatis, porquinhos-da-taverna, ratinhos e aves mensageiras.',
        espacoOfertado: 'Toca subterrânea do clã, protegida contra ameaças de dragões e com suprimentos de ervas raras.',
        quantidadePetsCuidados: 18,
        comentarios: []
      },
      pets: [{ nome: 'Chico', especie: 'Gato', idade: '4 anos', cuidados: 'sim', quais: 'Remédio às 18h', fotos: [] }],
      startDate: '2026-04-22T08:00',
      endDate: '2026-04-22T12:00',
      status: 'concluido',
      createdAt: '2026-04-22T07:15'
    }
  ]);

  const handleRegisterSuccess = (name: string, pets: Pet[], icon: string, fullProfile?: any) => {
    setUserName(name);
    setUserPets(pets);
    setUserIcon(icon || 'wizard');
    setUserProfile(fullProfile || { nome: name });
    setView('app');
    setActiveTab('search');
  };

  const handleLoginSuccess = () => {
    setUserName('Dono de Pet');
    setUserPets([
      { nome: 'Pipoca', especie: 'Cão', idade: '2 anos', cuidados: 'nao', quais: '', fotos: [] },
      { nome: 'Chico', especie: 'Gato', idade: '4 anos', cuidados: 'sim', quais: 'Remédio às 18h', fotos: [] }
    ]);
    setUserIcon('wizard');
    setUserProfile({
      nome: 'Dono de Pet',
      email: 'dono@cuidadoresdequati.com',
      telefone: '(11) 98888-8888',
      cpf: '123.456.789-00',
      cep: '01001-000',
      logradouro: 'Praça da Sé',
      numero: '100',
      complemento: 'Taverna Principal',
      bairro: 'Sé',
      cidade: 'São Paulo',
      uf: 'SP',
      banco: 'Banco de Elite',
      agencia: '0001',
      conta: '98765-4',
      chavePix: 'dono@cuidadoresdequati.com'
    });
    setView('app');
    setActiveTab('search');
  };

  // Called when a new booking is confirmed in SearchSitterScreen.tsx
  const handleBookingConfirmed = (newBooking: Booking) => {
    setActiveBooking(newBooking);
    handleAddXp(50);

    // Also add as an active commission so the tutor can negotiate/chat in the Commissions tab!
    const newCommission: Commission = {
      id: `COM-${Math.floor(1000 + Math.random() * 9000)}`,
      clientName: userName || 'Você (Tutor)',
      clientAvatar: userIcon || 'viking',
      sitterName: newBooking.sitter.nome,
      sitterAvatar: newBooking.sitter.avatar,
      petName: newBooking.pets[0]?.nome || 'Pipoca',
      petEspecie: newBooking.pets[0]?.especie || 'Cão',
      petDetails: newBooking.pets[0]?.quais || 'Cuidados básicos padrão',
      dates: 'Hoje até o fim da hospedagem',
      price: newBooking.sitter.preco,
      status: 'aceito',
      messages: [
        { id: 'm1', sender: 'client', text: `Olá ${newBooking.sitter.nome}! Acabei de contratar seus serviços para cuidar do ${newBooking.pets[0]?.nome || 'Pipoca'}.`, time: 'Agora' },
        { id: 'm2', sender: 'sitter', text: 'Saudações! Fico extremamente feliz em cuidar do seu pet. Onde você está localizado e o que ele costuma comer?', time: 'Agora' }
      ],
      clientLocation: { x: 50, y: 50, address: 'Coordenadas enviadas pelo GPS da taverna' },
      foodInstructions: newBooking.pets[0]?.cuidados === 'sim' ? newBooking.pets[0].quais : 'Ração normal e petiscos permitidos'
    };

    setCommissions(prev => [newCommission, ...prev]);

    // Direct shift to active tracker for stellar user feedback!
    setActiveTab('track');
  };

  // Pre-instantiate active simulation for user testing
  const handleStartSimulatedBooking = () => {
    const mockSitter = {
      id: 3,
      nome: 'Arquimaga Juliana dos Quatis',
      rating: 4.8,
      reviews: 27,
      preco: 50,
      distancia: '1.9 km',
      tags: ['Quintal gramado', 'Hospedagem real'],
      bio: 'Lorde e protetora de feras amadas! Moro numa chácara magnífica com quintal medieval cercado de muros altos para diversão livre das feras.',
      x: 48,
      y: 68,
      avatar: 'wizard',
      animaisAtendidos: 'Cães guerreiros e Gatos feiticeiros livres.',
      espacoOfertado: 'Chácara com quintal verde de 300m² totalmente cercado com muros altos e área de repouso fresca.',
      quantidadePetsCuidados: 64,
      comentarios: []
    };
    
    const mockPets = userPets.length > 0 ? userPets : [
      { nome: 'Pipoca', especie: 'Cão', idade: '2 anos', cuidados: 'nao', quais: '' },
      { nome: 'Chico', especie: 'Gato', idade: '4 anos', cuidados: 'sim', quais: 'Remédio às 18h' }
    ];

    const simBooking: Booking = {
      id: `SIM-${Math.floor(1000 + Math.random() * 9000)}`,
      sitter: mockSitter,
      pets: mockPets,
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 86400000).toISOString(),
      status: 'em_andamento',
      createdAt: new Date().toISOString()
    };

    setActiveBooking(simBooking);
    setActiveTab('track');
  };

  // Complete ongoing active booking and shift to Wizard rating review process
  const handleCompleteBooking = (bookingId: string) => {
    if (activeBooking) {
      setBookingToRate(activeBooking);
      setActiveBooking(null);
    }
  };

  const handleRatingSubmit = (bookingId: string, rating: number, comment: string) => {
    if (bookingToRate && bookingToRate.id === bookingId) {
      const completed: Booking = {
        ...bookingToRate,
        status: 'concluido'
      };

      const newReview = {
        id: `com-${Date.now()}`,
        nome: userName || 'Tutor Secreto',
        rating,
        comentario: comment || 'Excelente!',
        data: 'Hoje'
      };

      completed.sitter = {
        ...bookingToRate.sitter,
        rating: parseFloat(((bookingToRate.sitter.rating * bookingToRate.sitter.reviews + rating) / (bookingToRate.sitter.reviews + 1)).toFixed(1)),
        reviews: bookingToRate.sitter.reviews + 1,
        comentarios: [newReview, ...(bookingToRate.sitter.comentarios || [])]
      };

      setCompletedBookings(prev => [completed, ...prev]);
      setBookingToRate(null);
      setActiveTab('history');
      handleAddXp(250); // Generous completion XP points!
    }
  };

  // Triggered when rebooking a caregiver from history
  const handleRebookClick = (sitter: Sitter) => {
    setActiveTab('search');
    // We could pre-initialize the search or filter by sitter id if needed.
    alert(`Preparamos os detalhes para você agendar novamente com ${sitter.nome}! Por favor, ajuste as datas de busca.`);
  };

  const handleLogout = () => {
    setView('welcome');
    setActiveBooking(null);
    setUserName('');
    setUserPets([]);
  };

  if (bookingToRate) {
    return (
      <div className="min-h-screen crt-effect">
        <WizardRatingScreen 
          bookingToRate={bookingToRate}
          onRatingSubmit={handleRatingSubmit}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-yellow-pastel text-brand-warm-dark font-sans selection:bg-brand-red selection:text-white overflow-x-hidden overflow-y-auto relative flex flex-col crt-effect">
      <BackgroundDecoration />

      {/* Global Navigation Header when inside App views */}
      {view === 'app' && (
        <HeaderNavigation 
          currentTab={activeTab} 
          onTabChange={setActiveTab}
          userName={userName}
          onLogout={handleLogout}
        />
      )}

      <div className="flex-1 w-full flex flex-col justify-start">
        <AnimatePresence mode="wait">
          {view === 'welcome' ? (
            <WelcomeScreen onLoginClick={() => setView('login')} />
          ) : view === 'login' ? (
            <LoginScreen 
              onBack={() => setView('welcome')} 
              onRegisterClick={() => setView('register')} 
              onSuccess={handleLoginSuccess}
            />
          ) : view === 'register' ? (
            <RegisterScreen 
              onBack={() => setView('login')} 
              onSuccess={(name, pets, icon, fullProfile) => handleRegisterSuccess(name, pets, icon, fullProfile)} 
            />
          ) : (
            <div key="app-view" className="w-full flex-1">
              <AnimatePresence mode="wait">
                {activeTab === 'search' ? (
                  <SearchSitterScreen 
                    onBack={handleLogout} 
                    registeredPets={userPets}
                    userName={userName}
                    onBookingConfirmed={handleBookingConfirmed}
                  />
                ) : activeTab === 'commissions' ? (
                  <CommissionsScreen 
                    commissions={commissions}
                    setCommissions={setCommissions}
                    isCuidador={userProfile?.isCuidador === true}
                    userName={userName}
                  />
                ) : activeTab === 'track' ? (
                  <TrackAppointmentScreen 
                    activeBooking={activeBooking}
                    onSitterFindClick={() => setActiveTab('search')}
                    onCompleteBooking={handleCompleteBooking}
                    onStartSimulatedBooking={handleStartSimulatedBooking}
                  />
                ) : activeTab === 'profile' ? (
                  <OwnerProfileScreen 
                    registeredPets={userPets}
                    userName={userName}
                    userIcon={userIcon}
                    userProfile={userProfile}
                  />
                ) : (
                  <AppointmentHistoryScreen 
                    completedBookings={completedBookings}
                    onRebookClick={handleRebookClick}
                    onSitterFindClick={() => setActiveTab('search')}
                  />
                )}
              </AnimatePresence>
              
              <RibbitAqui userName={userName} userIcon={userIcon} onAddXp={handleAddXp} />
              <LoyaltyRewards xp={userXp} onAddSimulatedXp={() => handleAddXp(50)} />
            </div>
          )}
        </AnimatePresence>
      </div>
      <AccessibilitySettings />
    </div>
  );
}
