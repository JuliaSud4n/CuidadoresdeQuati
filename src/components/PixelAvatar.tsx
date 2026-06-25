import React from 'react';

// Color Palette for NES / SNES Retro Mario Aesthetics
const PALETTE: Record<string, string> = {
  '.': 'transparent',
  'k': '#2F1F17', // Deep lineart chocolate-black
  'w': '#FFFFFF', // Clean white
  's': '#FFD1A9', // Warm skin tone
  'b': '#D4AF37', // Gold yellow (Viking beard / Wizard details)
  'g': '#708090', // Medieval armor slate-gray
  'r': '#E53E3E', // Crimson red
  'u': '#3182CE', // Alchemist blue
  'o': '#CD853F', // Classic domestic cat orange
  'p': '#FFC0CB', // Pink ears/nose
  'q': '#8B5A2B', // Forest brown (Quati)
  'c': '#F5E6CA', // Soft cream
  'e': '#FFD700', // Bright sun gold
  'h': '#2F593A', // Tavern guard green
};

const SPRITES: Record<string, string[]> = {
  viking: [
    '. . k k k k k k . . .',
    '. k g g g g g g k . .',
    'k g g g g g g g g k .',
    'k k k k k k k k k k .',
    '. k s s s s s s k . .',
    '. k s k s s k s k . .',
    '. k s s s s s s k . .',
    '. k b b b b b b k . .',
    'k b b b b b b b b k .',
    'k b k b b b b k b k .',
    '. k b b b b b b k . .',
    '. . k k k k k k . . .',
  ],
  wizard: [
    '. . . . k k . . . . .',
    '. . . k u u k . . . .',
    '. . k u u u u k . . .',
    '. k u u u u u u k . .',
    'k e e e e e e e e k .',
    '. k s s s s s s k . .',
    '. k s k s s k s k . .',
    '. k w w w w w w k . .',
    'k w w w w w w w w k .',
    'k w k w w w w k w k .',
    '. k w w w w w w k . .',
    '. . k k k k k k . . .',
  ],
  cat: [
    '. k . . . . . . k . .',
    'k o k . . . . k o k .',
    'k o o k k k k o o k .',
    'k o o o o o o o o k .',
    'k o k o o o o k o k .',
    'k o w k o o k w o k .',
    'k o o o o o o o o k .',
    '. k o o k k o o k . .',
    '. . k o o o o k . . .',
    '. . . k k k k . . . .',
    '. . . . . . . . . . .',
    '. . . . . . . . . . .',
  ],
  rat: [
    '. . . . . . . . . . .',
    '. . . k k k k . . . .',
    '. . k g g g g k . . .',
    '. k g g g g g g k . .',
    '. k g k g g k g k . .',
    'k g g p k k p g g k .',
    'k g g g g g g g g k .',
    '. k g g k k g g k . .',
    '. . k g g g g k . . .',
    '. . . k k k k . . . .',
    '. . . . . . . . . . .',
    '. . . . . . . . . . .',
  ],
  quati: [
    '. . . . . . . . . . .',
    '. k k . . . . k k . .',
    'k q q k k k k q q k .',
    'k q q c c c c q q k .',
    'k c k c q q c k c k .',
    'k c w k q q k w c k .',
    'k q q c c c c q q k .',
    '. k q q q q q q k . .',
    '. . k k k k k k . . .',
    '. . . . . . . . . . .',
    '. . . . . . . . . . .',
    '. . . . . . . . . . .',
  ],
  question: [
    '. . k k k k k k . . .',
    '. k e e e e e e k . .',
    'k e e k k k e e e k .',
    'k e e k . . k e e k .',
    '. k k . . k e e k . .',
    '. . . . k e e k . . .',
    '. . . . k e e k . . .',
    '. . . . . k k . . . .',
    '. . . . . . . . . . .',
    '. . . . k k . . . . .',
    '. . . k e e k . . . .',
    '. . . . k k . . . . .',
  ],
  flag_red: [
    '. k k k k k k k k k .',
    '. k r r r r r r r k .',
    '. k r e e e e e r k .',
    '. k r e k k k e r k .',
    '. k r e k w k e r k .',
    '. k r e k k k e r k .',
    '. k r e e e e e r k .',
    '. k r r r r r r r k .',
    '. k r r r r r r r k .',
    '. . k r r r r r k . .',
    '. . . k r r r k . . .',
    '. . . . k k k . . . .',
  ],
  flag_green: [
    '. k k k k k k k k k .',
    '. k h h h h h h h k .',
    '. k h e e e e e h k .',
    '. k h e k k k e h k .',
    '. k h e k w k e h k .',
    '. k h e k k k e h k .',
    '. k h e e e e e h k .',
    '. k h h h h h h h k .',
    '. k h h h h h h h k .',
    '. . k h h h h h k . .',
    '. . . k h h h k . . .',
    '. . . . k k k . . . .',
  ],
  caveira: [
    '. . . k k k k . . .',
    '. . k w w w w k . .',
    '. k w w w w w w k .',
    'k w w k w w k w w k',
    'k w k k w w k k w k',
    'k w w w w w w w w k',
    'k w w w k k w w w k',
    '. k w w w w w w k .',
    '. k w k w k w k w k',
    '. . k k k k k k . .',
    '. . . . . . . . . .',
    '. . . . . . . . . .',
  ],
  pirata: [
    '. . k r r r r k . . .',
    '. k r r r r r r k . .',
    'k r r r r r r r r k .',
    'k k k k k k k k k k .',
    '. k s s s s s s k . .',
    'b k s k s k s k k . .',
    '. k s s s s s s k . .',
    '. k k k k k k k k . .',
    '. . k k k k k k . . .',
    '. . . . . . . . . . .',
    '. . . . . . . . . . .',
    '. . . . . . . . . . .',
  ]
};

// Match emoji or description to corresponding premium pixel sprite name
const mapEmojiToSpriteType = (text: string | null | undefined): keyof typeof SPRITES => {
  if (!text) return 'question';
  const normalized = text.trim().toLowerCase();
  if (normalized.includes('flag_red')) {
    return 'flag_red';
  }
  if (normalized.includes('flag_green')) {
    return 'flag_green';
  }
  if (normalized.includes('caveira') || normalized.includes('skull') || normalized.includes('💀') || normalized.includes('🦴')) {
    return 'caveira';
  }
  if (normalized.includes('pirata') || normalized.includes('pirate') || normalized.includes('🏴‍☠️') || normalized.includes('⚓')) {
    return 'pirata';
  }
  if (normalized.includes('viking') || normalized.includes('ragnar') || normalized.includes('🧔') || normalized.includes('santos') || normalized.includes('beatriz') || normalized.includes('👩‍🦰') || normalized.includes('👨‍🦱')) {
    return 'viking';
  }
  if (normalized.includes('wizard') || normalized.includes('mago') || normalized.includes('eldrin') || normalized.includes('🧙‍♂️') || normalized.includes('🧙‍♀️') || normalized.includes('juliana') || normalized.includes('mendes')) {
    return 'wizard';
  }
  if (normalized.includes('cat') || normalized.includes('gato') || normalized.includes('gatuno') || normalized.includes('🐈')) {
    return 'cat';
  }
  if (normalized.includes('rat') || normalized.includes('rato') || normalized.includes('splinter') || normalized.includes('🐀') || normalized.includes('rodrigo')) {
    return 'rat';
  }
  if (normalized.includes('quati') || normalized.includes('🦝')) {
    return 'quati';
  }
  if (normalized.includes('?') || normalized.includes('question') || normalized.includes('desconhecido')) {
    return 'question';
  }
  
  // Default to question mark as requested: "caso não for inclusa, deve ser um ponto de interrogação em pixel art"
  return 'question';
};

interface PixelAvatarProps {
  sprite: string;
  size?: number | string;
  className?: string;
}

export const PixelAvatar: React.FC<PixelAvatarProps> = ({ sprite, size, className = '' }) => {
  const spriteType = mapEmojiToSpriteType(sprite);
  const grid = SPRITES[spriteType];

  const hasWidthClass = className.split(' ').some(c => c.startsWith('w-') || c.startsWith('size-'));
  const hasHeightClass = className.split(' ').some(c => c.startsWith('h-') || c.startsWith('size-'));

  const widthVal = size 
    ? (typeof size === 'number' ? `${size}px` : size) 
    : (hasWidthClass ? undefined : '100%');

  const heightVal = size 
    ? (typeof size === 'number' ? `${size}px` : size) 
    : (hasHeightClass ? undefined : '100%');

  return (
    <div 
      className={`relative inline-block select-none overflow-hidden pixel-avatar-lineart ${className}`}
      style={{
        width: widthVal,
        height: heightVal,
        imageRendering: 'pixelated',
      }}
    >
      <svg 
        viewBox="0 0 12 12" 
        width="100%" 
        height="100%" 
        style={{ imageRendering: 'pixelated', shapeRendering: 'crispEdges' }}
      >
        {grid.map((row, rIdx) => {
          const pixels = row.split(' ');
          return pixels.map((pixel, pIdx) => {
            const color = PALETTE[pixel] || 'transparent';
            if (color === 'transparent') return null;
            return (
              <rect
                key={`${rIdx}-${pIdx}`}
                x={pIdx}
                y={rIdx}
                width={1}
                height={1}
                fill={color}
              />
            );
          });
        })}
      </svg>
    </div>
  );
};
