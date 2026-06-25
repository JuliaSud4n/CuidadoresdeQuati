/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

const floatingIcons = [
  { top: '5%', left: '5%', size: 36, delay: 0, rotate: 15, emoji: '🛡️' },
  { top: '15%', left: '85%', size: 32, delay: 1, rotate: -10, emoji: '⚔️' },
  { top: '45%', left: '8%', size: 35, delay: 0.5, rotate: 125, emoji: '🧪' },
  { top: '65%', left: '92%', size: 40, delay: 1.5, rotate: 45, emoji: '🍖' },
  { top: '80%', left: '15%', size: 30, delay: 2, rotate: -30, emoji: '🐾' },
  { top: '12%', left: '55%', size: 25, delay: 2.5, rotate: 15, emoji: '👑' },
  { top: '88%', left: '75%', size: 45, delay: 0.8, rotate: 200, emoji: '🔑' },
  { top: '42%', left: '75%', size: 35, delay: 3, rotate: -60, emoji: '🛡️' },
  { top: '60%', left: '35%', size: 22, delay: 1.2, rotate: 15, emoji: '📜' },
  { top: '2%', left: '78%', size: 38, delay: 0.2, rotate: -15, emoji: '🏰' },
  { top: '30%', left: '25%', size: 28, delay: 1.8, rotate: 80, emoji: '🍖' },
  { top: '55%', left: '60%', size: 32, delay: 0.4, rotate: -45, emoji: '💎' },
  { top: '25%', left: '45%', size: 20, delay: 2.2, rotate: 10, emoji: '🧪' },
  { top: '75%', left: '44%', size: 34, delay: 0.7, rotate: 160, emoji: '🐾' },
  { top: '50%', left: '20%', size: 24, delay: 1.3, rotate: -20, emoji: '⚔️' },
];

export const FloatingPattern = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-35">
      {floatingIcons.map((icon, index) => (
        <motion.div
          key={index}
          initial={{ y: 0, rotate: icon.rotate }}
          animate={{ 
            y: [-8, 8, -8],
            rotate: [icon.rotate - 8, icon.rotate + 8, icon.rotate - 8]
          }}
          transition={{
            duration: 6 + Math.random() * 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: icon.delay
          }}
          style={{
            position: 'absolute',
            top: icon.top,
            left: icon.left,
            fontSize: `${icon.size}px`,
            lineHeight: 1,
            userSelect: 'none',
          }}
          className="filter drop-shadow-md select-none"
        >
          {icon.emoji}
        </motion.div>
      ))}
    </div>
  );
};

