/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Trophy, Sword, MessageSquare, ArrowRight, Zap, RefreshCw } from 'lucide-react';
import { Booking } from '../types';

interface WizardRatingScreenProps {
  bookingToRate: Booking;
  onRatingSubmit: (bookingId: string, rating: number, comment: string) => void;
}

// Generate retro console beep sounds using browser's AudioContext (safe & client-side only - no downloads!)
const playRetroBeep = (type: 'button' | 'star' | 'complete' | 'magic') => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    
    if (type === 'star') {
      // Ascending cute coin sound
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.setValueAtTime(880.00, ctx.currentTime + 0.1); // A5
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } else if (type === 'button') {
      // Short blip
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(329.63, ctx.currentTime); // E4
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } else if (type === 'magic') {
      // Sparkling magical arpeggio
      const notes = [440, 554, 659, 880]; // A4, C#5, E5, A5
      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.08);
        gain.gain.setValueAtTime(0.06, ctx.currentTime + index * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + index * 0.08 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + index * 0.08);
        osc.stop(ctx.currentTime + index * 0.08 + 0.3);
      });
    } else if (type === 'complete') {
      // Epic fanfare bleeps
      const fan = [523.25, 523.25, 523.25, 659.25, 587.33, 698.46, 783.99]; // C5 C5 C5 E5 D5 F5 G5
      fan.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.15);
        gain.gain.setValueAtTime(0.05, ctx.currentTime + index * 0.15);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + index * 0.15 + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + index * 0.15);
        osc.stop(ctx.currentTime + index * 0.15 + 0.15);
      });
    }
  } catch (error) {
    // Graceful fallback for browsers inhibiting auto-audio policy
    console.debug('AudioContext not allowed or ready yet', error);
  }
};

export const WizardRatingScreen = ({ bookingToRate, onRatingSubmit }: WizardRatingScreenProps) => {
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [transitionProgress, setTransitionProgress] = useState(0);

  // Dialog & Rating step logic states
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [givenRatings, setGivenRatings] = useState<number[]>([5, 5, 5, 5]);
  const [ratingsFinalized, setRatingsFinalized] = useState(false);
  const [hoveredStars, setHoveredStars] = useState<number | null>(null);

  // Sequenced Dialogue animations states
  const [showRightBubble, setShowRightBubble] = useState(false);
  const [showLeftBubble, setShowLeftBubble] = useState(false);
  const [countdown, setCountdown] = useState(7);

  // Sparkles container lists for retro pixel potion fireworks!
  const [portalParticles, setPortalParticles] = useState<Array<{ id: number; x: number; y: number; color: string }>>([]);

  const questionsList = [
    {
      magoRight: "Saudações, nobre viajor! Gostou da estalagem e do repouso que seu pequeno quati viveu na nossa hospedagem?",
      magoLeft: "Grave sua runa de bronze para o cuidado geral! Quantas estrelas de ouro de avaliação ele merece?",
      attribute: "Descanso & Cuidado Geral"
    },
    {
      magoRight: "As rações frescas de frutas do bosque e mel selvagem foram servidas de acordo com as ordens reais?",
      magoLeft: "Avalie com suas estrelas a alimentação & fartura do banquete oferecido à fera!",
      attribute: "Alimentação & Fartura"
    },
    {
      magoRight: "Os pergaminhos de diário de bordo enviados pelas corujas mensageiras acalmaram o seu coração no caminho?",
      magoLeft: "Avalie a clareza e fidelidade das novidades escritas pelo guardião!",
      attribute: "Diários & Pergaminhos"
    },
    {
      magoRight: "Por fim, você voltaria a beber um hidromel e selar um novo pacto de guarda na nossa estalagem?",
      magoLeft: "Insira a última runa de ouro da recomendação suprema!",
      attribute: "Recomendação Real"
    }
  ];

  // Sequenced bubbles visibility logic when changing index with 7 seconds delay
  useEffect(() => {
    if (!isTransitioning) {
      setShowRightBubble(true);
      setShowLeftBubble(false);
      setCountdown(7);

      const intervalId = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(intervalId);
            setShowLeftBubble(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => {
        clearInterval(intervalId);
      };
    }
  }, [currentQuestionIndex, isTransitioning]);

  // Simulated progress timer for pixel cat transition screen loading
  useEffect(() => {
    playRetroBeep('magic');
    const interval = setInterval(() => {
      setTransitionProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsTransitioning(false);
            playRetroBeep('complete');
          }, 400);
          return 100;
        }
        return prev + 12.5; // Smooth progression ticks for retro feel
      });
    }, 280);
    return () => clearInterval(interval);
  }, []);

  // Spawn visual sparkles when ratings complete
  useEffect(() => {
    if (ratingsFinalized) {
      playRetroBeep('complete');
      const tempParticles = [];
      const colors = ['#D4AF37', '#CD853F', '#8B4513', '#2F593A', '#A12D2D', '#D2B48C'];
      for (let i = 0; i < 40; i++) {
        tempParticles.push({
          id: i,
          x: Math.random() * 80 + 10,
          y: Math.random() * 50 + 20,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
      setPortalParticles(tempParticles);
    }
  }, [ratingsFinalized]);

  const handleSelectStar = (stars: number) => {
    playRetroBeep('star');
    const updated = [...givenRatings];
    updated[currentQuestionIndex] = stars;
    setGivenRatings(updated);
  };

  const handleConfirmStep = () => {
    playRetroBeep('button');
    if (currentQuestionIndex < questionsList.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setRatingsFinalized(true);
    }
  };

  const handleSubmitAll = () => {
    playRetroBeep('magic');
    const avgRating = Math.round(givenRatings.reduce((a, b) => a + b, 0) / givenRatings.length);
    const textComments = `Avaliação via Estalagem Travellers Rest: Descanso Geral: ${givenRatings[0]}⭐, Alimentação: ${givenRatings[1]}⭐, Diário de Bordo: ${givenRatings[2]}⭐, Recomendou: ${givenRatings[3]}⭐. O tutor achou o Hospedeiro espetacular!`;
    
    onRatingSubmit(bookingToRate.id, avgRating, textComments);
  };

  // PIXEL ART CAT SVG RENDER (Renders 24x24 pixel grid cleanly as scalable SVG rectangles!)
  const renderPixelCatSVG = (color: string = '#2B1A0A', eyeColor: string = '#00FF00', scaleClass = '') => {
    // 16x16 grid text mapping representation for a cute sitting pixel cat
    const grid = [
      "0000000000000000",
      "0010000000010000",
      "0111000000111000",
      "0111111111111000",
      "0110011110011000",
      "0114011114011000",
      "1111111111111100",
      "1111111111111100",
      "1111155551111100",
      "0111111111111000",
      "0011111111110011",
      "0001111111100111",
      "0000111111000111",
      "0000111111001111",
      "0000110011001110",
      "0000000000000000"
    ];

    return (
      <svg viewBox="0 0 16 16" className={`w-32 h-32 image-rendering-pixelated ${scaleClass}`} id="pixel-cat-svg">
        {grid.map((row, yIdx) => {
          return row.split('').map((char, xIdx) => {
            if (char === '0') return null;
            let pixelColor = color;
            if (char === '4') pixelColor = eyeColor; // Eyes
            if (char === '5') pixelColor = '#FFB6C1'; // Pink nose/mouth

            return (
              <rect 
                key={`${xIdx}-${yIdx}`} 
                x={xIdx} 
                y={yIdx} 
                width="1.05" 
                height="1.05" 
                fill={pixelColor} 
                />
            );
          });
        })}
      </svg>
    );
  };

  // PIXEL ART WIZARD SVG RENDER (Beautiful pointing pixel art wizard holding standard retro assets!)
  const renderPixelWizardSVG = (robeColor: string, beardColor: string, staffGemColor: string, direction: 'left' | 'right') => {
    // 16x16 detailed grid of retro wizard with pointy hood and long dress robe
    const grid = [
      "0000000100000000",
      "0000001110000000",
      "0000011111000000",
      "0000115251100000",
      "0000022222000000",
      "0003333333300000",
      "0000111111000000",
      "0061111111170000",
      "0001111111100000",
      "0001111111100000",
      "0011111111110000",
      "0111111111111000"
    ];

    const flipClass = direction === 'left' ? '' : 'scale-x-[-1]';

    return (
      <svg viewBox="0 0 16 12" className={`w-40 h-40 image-rendering-pixelated ${flipClass}`} id={`wizard-pixel-svg-${direction}`}>
        {grid.map((row, yIdx) => {
          return row.split('').map((char, xIdx) => {
            if (char === '0') return null;
            let pixelColor = robeColor; // '1' Default Robe
            if (char === '2') pixelColor = '#FFE0BD'; // Skin peach
            if (char === '3') pixelColor = beardColor; // Beard grey/white
            if (char === '5') pixelColor = '#FFD700'; // Gold belt/buckles/gems
            if (char === '6') pixelColor = staffGemColor; // Wizard Wand/Staff glowing gem
            if (char === '7') pixelColor = '#8B4513'; // Wooden staff base

            return (
              <rect 
                key={`${xIdx}-${yIdx}`} 
                x={xIdx} 
                y={yIdx} 
                width="1.06" 
                height="1.06" 
                fill={pixelColor} 
                />
            );
          });
        })}
      </svg>
    );
  };

  // FULL SCREEN TRANSITION STATE WITH PIXEL ART RUNNING CAT
  if (isTransitioning) {
    return (
      <div 
        className="fixed inset-0 bg-[#2F1F17] z-[9999] flex flex-col items-center justify-center font-mono text-[#D4AF37] text-center p-6 space-y-8 select-none"
        id="pixel-cat-transition-state"
      >
        {/* Retro 8-bit grid patterns background overlays */}
        <div className="absolute inset-0 bg-[radial-gradient(#8B5A2B_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />
        
        {/* Animated Pixel Art Cat with float-bounce */}
        <div className="relative animate-bounce duration-[1s]">
          {renderPixelCatSVG('#8B5A2B', '#EADCC9', 'animate-pulse')}
          <span className="absolute -bottom-2 -left-6 bg-[#A63A2B] text-white text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 border-4 border-[#2F1F17] [box-shadow:4px_4px_0px_rgba(0,0,0,0.25)]">
            MIAU! 🪵
          </span>
        </div>

        {/* Dynamic 8-bit text block */}
        <div className="space-y-4 max-w-md relative z-10">
          <h2 className="text-xl md:text-2xl font-black uppercase text-[#F5E6CA] tracking-widest leading-normal [text-shadow:3px_3px_0px_#2F1F17]">
            🪵 ENTRANDO NA TABERNA DE AVALIAÇÃO...
          </h2>
          <p className="text-[11px] text-[#DFC8AD] font-bold uppercase tracking-wider leading-relaxed">
            Seu quati descansou muito bem! Limpando as canecas, assando carnes no espeto e polindo as mesas de madeira para colher seu pergaminho de feedback. Aguarde...
          </p>
        </div>

        {/* Progress bar retro console styled */}
        <div className="w-64 h-7 border-4 border-[#2F1F17] bg-black/60 p-1 relative overflow-hidden">
          <div 
            className="h-full bg-[#D4AF37] transition-all duration-300"
            style={{ width: `${transitionProgress}%` }}
          />
          <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-white mix-blend-difference uppercase">
            CARREGANDO {transitionProgress}%
          </span>
        </div>
      </div>
    );
  }

  // CORE CASTELO EVALUATION SCREEN (100% retro game styled medieval layout)
  return (
    <div 
      className="fixed inset-0 bg-[#1D120C] z-50 flex flex-col justify-between overflow-y-auto font-mono text-[#FFF3E3] p-4 md:p-8 select-none border-t-[8px] border-b-[8px] border-[#2F1F17]"
      id="medieval-castle-rating-screen"
      style={{
        fontFamily: '"JetBrains Mono", Courier, monospace',
        backgroundImage: 'linear-gradient(#2F1F17 2px, transparent 2px), linear-gradient(90deg, #2F1F17 2px, transparent 2px)',
        backgroundSize: '40px 40px',
        imageRendering: 'pixelated'
      }}
    >
      {/* GLOWING RETRO FIRE TORCHES */}
      <div className="absolute top-10 left-10 w-2.5 h-16 bg-[#2F1F17] border-2 border-[#8B5A2B] rounded none" style={{ imageRendering: 'pixelated' }}>
        <div className="w-5 h-5 -translate-y-4 -translate-x-1.5 bg-[#A63A2B] animate-ping absolute" />
        <div className="w-4 h-4 -translate-y-3 -translate-x-1 bg-[#D4AF37] absolute" />
      </div>
      <div className="absolute top-10 right-10 w-2.5 h-16 bg-[#2F1F17] border-2 border-[#8B5A2B] rounded none" style={{ imageRendering: 'pixelated' }}>
        <div className="w-5 h-5 -translate-y-4 -translate-x-1.5 bg-[#A63A2B] animate-ping absolute" />
        <div className="w-4 h-4 -translate-y-3 -translate-x-1 bg-[#D4AF37] absolute" />
      </div>

      {/* RATING SCREEN HEADER BAR */}
      <header className="w-full max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 border-4 border-[#2F1F17] bg-[#F5E6CA] text-[#2F1F17] p-4 rounded-none [box-shadow:6px_6px_0px_#000] relative z-10">
        <div className="flex items-center gap-3">
          <span className="text-4xl">🍺</span>
          <div>
            <h1 className="text-base md:text-lg font-serif font-black tracking-wider text-[#A63A2B] [text-shadow:1px_1px_0px_rgba(255,255,255,0.7)] uppercase">
              TABERNA DE FEEDBACKS CUIDADORES DE QUATI
            </h1>
            <p className="text-[9px] text-[#2F593A] font-bold uppercase tracking-wider">
              ESTALAGEM DE COMPANHEIROS E FERAS DO REINO
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-[#2F1F17] px-3 py-1.5 rounded-none border border-[#8B5A2B] text-[10px] font-bold text-[#F5E6CA]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#A63A2B] animate-pulse" />
          REGISTRO DO BANQUETE: {bookingToRate.id}
        </div>
      </header>

      {/* CORE ACTION: CASTLE CHAMBER WITH WIZARDS AND DIALOGS */}
      <main className="w-full max-w-5xl mx-auto flex-1 flex flex-col justify-center my-6 md:my-10 relative z-10 space-y-8">
        
        {/* CASTLE STAGE WINDOW TO THE COSMOS */}
        <div className="w-full border-8 border-[#2F1F17] bg-[#5C3317] rounded-none p-6 md:p-8 relative min-h-[460px] flex flex-col justify-between [box-shadow:8px_8px_0px_#000]">
          
          {/* Wood Board brick visuals */}
          <div className="absolute inset-0 bg-[#3a2210] pointer-events-none opacity-40" />
          
          {/* Castle Gate Background SVG */}
          <div className="absolute inset-0 z-0 opacity-45 overflow-hidden pointer-events-none">
            <svg viewBox="0 0 200 100" width="100%" height="100%" preserveAspectRatio="none" className="image-rendering-pixelated">
              {/* Stone Wall Background */}
              <rect x="0" y="0" width="200" height="100" fill="#423E3B" />
              {/* Individual castle brick patterns */}
              <rect x="5" y="10" width="40" height="15" fill="#363230" stroke="#1D1A19" strokeWidth="1" />
              <rect x="50" y="5" width="30" height="12" fill="#363230" stroke="#1D1A19" strokeWidth="1" />
              <rect x="150" y="10" width="45" height="15" fill="#363230" stroke="#1D1A19" strokeWidth="1" />
              <rect x="10" y="45" width="35" height="15" fill="#363230" stroke="#1D1A19" strokeWidth="1" />
              <rect x="155" y="40" width="35" height="15" fill="#363230" stroke="#1D1A19" strokeWidth="1" />
              
              {/* Arched Castle Gate */}
              <path d="M 65 100 L 65 35 A 35 35 0 0 1 135 35 L 135 100 Z" fill="#2E1B0E" stroke="#1D1206" strokeWidth="3" />
              <line x1="82" y1="35" x2="82" y2="100" stroke="#1D1206" strokeWidth="1.5" />
              <line x1="100" y1="35" x2="100" y2="100" stroke="#1D1206" strokeWidth="2" />
              <line x1="118" y1="35" x2="118" y2="100" stroke="#1D1206" strokeWidth="1.5" />
              
              {/* Iron braces */}
              <line x1="65" y1="50" x2="135" y2="50" stroke="#1D1A19" strokeWidth="2.5" />
              <line x1="65" y1="75" x2="135" y2="75" stroke="#1D1A19" strokeWidth="2.5" />
            </svg>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 h-4 bg-[#2F1F17] border-t-2 border-[#8B5A2B] pointer-events-none z-0" />

          {/* RATING COMPLETED VIEW SUCCESS SPLASH CHANT */}
          <AnimatePresence mode="wait">
            {ratingsFinalized ? (
              <motion.div 
                key="magic-spell-concluding"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex-1 flex flex-col items-center justify-center text-center space-y-6 relative z-10 py-8"
              >
                {/* Simulated floating sparkles particle explosion */}
                {portalParticles.map((pt) => (
                  <motion.div
                    key={pt.id}
                    style={{
                      position: 'absolute',
                      left: `${pt.x}%`,
                      top: `${pt.y}%`,
                      width: '8px',
                      height: '8px',
                      backgroundColor: pt.color,
                      imageRendering: 'pixelated'
                    }}
                    animate={{
                      y: [-20, -120],
                      scale: [1, 2, 0],
                      opacity: [1, 1, 0]
                    }}
                    transition={{
                      duration: 1.5 + Math.random() * 1.5,
                      repeat: Infinity,
                      ease: 'easeOut'
                    }}
                  />
                ))}

                <div className="w-20 h-20 bg-[#2F1F17] border-4 border-[#D4AF37] rounded-none flex items-center justify-center text-5xl [box-shadow:4px_4px_0px_#000] animate-bounce">
                  👑
                </div>

                <div className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-serif font-black text-[#FFF3E3] uppercase tracking-widest [text-shadow:3px_3px_0px_#000]">
                    AVALIAÇÃO GRAVADA!
                  </h2>
                  <p className="text-xs text-[#FFF3E3] font-bold uppercase tracking-widest max-w-xl mx-auto leading-relaxed">
                    Seu pergaminho de feedback foi selado com cera real e pendurado no mural de honra da nossa estalagem! O guardião recebeu sua merecida recompensa de ouro.
                  </p>
                </div>

                {/* Score Summary Box in Retro Terminal style */}
                <div className="bg-[#FFF3E3] border-4 border-[#2F1F17] p-5 rounded-none max-w-md w-full [box-shadow:4px_4px_0px_#000] text-[#2F1F17]">
                  <span className="text-[10px] text-[#A63A2B] uppercase font-black block mb-2 tracking-widest">REGISTROS DA ESTALAGEM:</span>
                  <div className="space-y-1 text-[11px] font-bold text-left uppercase">
                    <div className="flex justify-between border-b border-[#2F1F17]/10 pb-1">
                      <span className="text-[#8B5A2B]">1. DESCANSO DO QUATI:</span>
                      <span className="text-amber-600">{"★".repeat(givenRatings[0])}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#2F1F17]/10 pb-1">
                      <span className="text-[#8B5A2B]">2. FARTURA BANQUETE:</span>
                      <span className="text-amber-600">{"★".repeat(givenRatings[1])}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#2F1F17]/10 pb-1">
                      <span className="text-[#8B5A2B]">3. MENSAGENS CORUJA:</span>
                      <span className="text-amber-600">{"★".repeat(givenRatings[2])}</span>
                    </div>
                    <div className="flex justify-between pb-1">
                      <span className="text-[#8B5A2B]">4. RECOMENDAÇÃO:</span>
                      <span className="text-amber-600">{"★".repeat(givenRatings[3])}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSubmitAll}
                  className="px-8 py-4 bg-brand-green hover:bg-[#1E3F27] text-[#FFF3E3] font-black uppercase tracking-widest text-xs rounded-none [box-shadow:4px_4px_0px_#2F1F17] border-4 border-[#2F1F17] hover:translate-y-1 hover:[box-shadow:2px_2px_0px_#2F1F17] transition-all"
                >
                  Confirmar Pergaminho Real & Retornar ➔
                </button>
              </motion.div>
            ) : (
              /* THE HERO CORE INTERACTIVE TWO WIZARDS SPEECH BUBBLES EXCHANGE GAME */
              <div key="wizards-conversation" className="flex-1 flex flex-col justify-between relative z-10 space-y-8">
                
                {/* WIZARDS AND TALKS GRID RENDER */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end relative">
                  
                  {/* LEFT REGION: MAGO DA ESQUERDA (Evaluation stars receiver wizard!) */}
                  <div className="flex flex-col items-center space-y-4">
                    {/* Left wizard dialog speech bubble containing ONLY the stars evaluation controls with delayed reveal */}
                    <AnimatePresence mode="wait">
                      {showLeftBubble ? (
                        <motion.div
                          key={`left-bubble-${currentQuestionIndex}`}
                          initial={{ opacity: 0, scale: 0.8, y: 15 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ type: "spring", stiffness: 140, damping: 14 }}
                          className="relative bg-[#FFF3E3] border-4 border-[#2F1F17] p-4 rounded-none w-full min-h-[115px] [box-shadow:4px_4px_0px_#000] flex flex-col justify-center items-center text-[#2F1F17] z-10 text-center"
                        >
                          {/* Arrow clip pointing to the blue wizard */}
                          <div className="absolute bottom-[-14px] left-[50px] w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-[#2F1F17]" />
                          
                          {/* ONLY stars interactive block */}
                          <div className="space-y-2">
                            <span className="text-[9px] uppercase tracking-widest font-black text-amber-800 block animate-pulse">
                              ⭐ AVALIAÇÃO DE ESTRELAS ⭐
                            </span>
                            <div className="flex items-center gap-2 bg-[#2F1F17] p-2 rounded-none border-2 border-[#8B5A2B] justify-center">
                              {[1, 2, 3, 4, 5].map((val) => {
                                const isFilled = val <= givenRatings[currentQuestionIndex];
                                return (
                                  <button
                                    key={val}
                                    type="button"
                                    onClick={() => handleSelectStar(val)}
                                    onMouseEnter={() => setHoveredStars(val)}
                                    onMouseLeave={() => setHoveredStars(null)}
                                    className="text-xl sm:text-2xl hover:scale-125 focus:outline-none transition-transform"
                                  >
                                    <span className={isFilled ? "text-yellow-400 fill-yellow-400 drop-shadow-[0_0_8px_rgba(234,179,8,0.7)]" : "text-stone-500"}>
                                      ★
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                            <span className="text-[10px] font-bold text-stone-600 block">RECONHECER {givenRatings[currentQuestionIndex]} RUNAS</span>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key={`left-preparing-${currentQuestionIndex}`}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="relative bg-[#2F1F17]/95 border-4 border-[#8B5A2B] p-4 rounded-none w-full min-h-[115px] [box-shadow:4px_4px_0px_#000] flex flex-col justify-center items-center text-[#FFF3E3] z-10 text-center"
                        >
                          <div className="absolute bottom-[-14px] left-[50px] w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-[#8B5A2B]" />
                          <div className="space-y-2 w-full">
                            <span className="text-[9px] uppercase tracking-widest font-black text-[#D4AF37] block animate-pulse">
                              🔮 Canalizando Runas Mágicas...
                            </span>
                            <p className="text-[9px] text-stone-300 font-bold uppercase max-w-[200px] mx-auto leading-tight">
                              Ouvindo atentamente o Mago Vermelho...
                            </p>
                            <div className="w-full bg-black/40 h-3 border-2 border-[#8B5A2B] p-0.5 mt-1.5 relative overflow-hidden">
                              <div 
                                className="h-full bg-[#D4AF37] transition-all duration-1000"
                                style={{ width: `${((7 - countdown) / 7) * 100}%` }}
                              />
                            </div>
                            <span className="text-[8px] text-[#D4AF37] font-black uppercase tracking-wider block">
                              Revelação em {countdown} segundos
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Left Mage Sprite (Pointed Caped Dress in Blue) */}
                    <div className="relative">
                      {renderPixelWizardSVG('#1E3A8A', '#DFC8AD', '#00FFFF', 'left')}
                      <span className="absolute -bottom-2 -translate-x-1/2 left-1/2 px-2 py-0.5 bg-[#2F1F17] border border-[#8B5A2B] text-[9px] font-black text-[#F5E6CA] uppercase tracking-wider whitespace-nowrap">
                        Mago Azul
                      </span>
                    </div>
                  </div>

                  {/* RIGHT REGION: MAGO DA DIREITA (Questions / Dialogue starting wizard!) */}
                  <div className="flex flex-col items-center space-y-4">
                    {/* Right wizard dialog speech bubble with immediate fade-in */}
                    <AnimatePresence mode="wait">
                      {showRightBubble && (
                        <motion.div
                          key={`right-bubble-${currentQuestionIndex}`}
                          initial={{ opacity: 0, scale: 0.8, y: 15 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ type: "spring", stiffness: 140, damping: 14 }}
                          className="relative bg-[#FFF3E3] border-4 border-[#2F1F17] p-4 rounded-none w-full min-h-[115px] [box-shadow:4px_4px_0px_#000] flex flex-col justify-between text-[#2F1F17] z-10"
                        >
                          {/* Arrow clip */}
                          <div className="absolute bottom-[-14px] right-[50px] w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-[#2F1F17]" />
                          
                          <div className="space-y-1.5">
                            <span className="text-[9px] uppercase tracking-widest font-black text-[#A63A2B]">
                              [ DIÁLOGO DE CUIDADOS ]
                            </span>
                            <p className="text-[11.5px] text-[#2F1F17] tracking-wide leading-relaxed font-bold uppercase italic">
                              “{questionsList[currentQuestionIndex].magoRight}”
                            </p>
                          </div>

                          <div className="text-[9px] font-bold text-stone-500 uppercase tracking-widest mt-2 block text-right border-t border-stone-200 pt-1">
                            ORDEM {currentQuestionIndex + 1} DE {questionsList.length} • {questionsList[currentQuestionIndex].attribute}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Right Mage Sprite (Pointed Caped Dress in Ruby Red) */}
                    <div className="relative">
                      {renderPixelWizardSVG('#991B1B', '#FFF3E3', '#CD853F', 'right')}
                      <span className="absolute -bottom-2 -translate-x-1/2 left-1/2 px-2 py-0.5 bg-[#2F1F17] border border-[#2F593A] text-[9px] font-black text-[#F5E6CA] uppercase tracking-wider whitespace-nowrap">
                        Mago Vermelho
                      </span>
                    </div>
                  </div>

                </div>

                {/* BOTTOM CONFIRM RUNA DIALOGUE CONTROLS */}
                <div className="border-t-4 border-[#2F1F17] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 select-none">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-[#D4AF37] animate-ping inline-block rounded-none" />
                    <span className="text-[10px] font-black text-[#FFF3E3] uppercase tracking-widest">
                      PERGAMINHO: {givenRatings[currentQuestionIndex] || 5} estrelas para {questionsList[currentQuestionIndex].attribute}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleConfirmStep}
                    disabled={!showLeftBubble}
                    className="px-6 py-3 bg-[#D4AF37] disabled:opacity-45 disabled:pointer-events-none text-brand-warm-dark font-black uppercase tracking-widest text-[#2F1F17] text-xs rounded-none [box-shadow:4px_4px_0px_rgba(0,0,0,0.3)] hover:translate-y-1 hover:[box-shadow:2px_2px_0px_rgba(0,0,0,0.3)] border-4 border-[#2F1F17] transition-all flex items-center gap-1 group"
                  >
                    Gravar em Bronze
                    <MessageSquare size={14} className="group-hover:scale-110 transition-transform" />
                  </button>
                </div>

              </div>
            )}
          </AnimatePresence>

        </div>
      </main>

      {/* FOOTER RETRO COPYRIGHT PANEL */}
      <footer className="w-full text-center text-[10px] text-[#8B5A2B] uppercase font-black py-4 mt-6 border-t border-[#2F1F17]">
        © ENCONTRO DOS ESTALAGEIROS DE CUIDADOS • ESTILO COZY RETRO TRAVELLERS REST
      </footer>
    </div>
  );
};
