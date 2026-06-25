/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FloatingPattern } from './FloatingPattern';

export const BackgroundDecoration = () => {
  return (
    <>
      <FloatingPattern />
      {/* Medieval Castle Battlements Side Elements */}
      <div className="absolute top-0 left-0 right-0 h-4 bg-[#2F1F17] flex justify-between px-4 pointer-events-none z-20">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="w-6 h-6 bg-[#2F1F17] -mt-1 border-r border-[#1e1313]" style={{ imageRendering: 'pixelated' }} />
        ))}
      </div>
      
      {/* Decorative medieval wall banners */}
      <div className="absolute top-4 left-6 w-8 h-24 bg-brand-red border-l-4 border-r-4 border-b-8 border-b-transparent border-[#2F1F17] opacity-65 pointer-events-none z-10 shadow-lg" />
      <div className="absolute top-4 right-6 w-8 h-24 bg-brand-green border-l-4 border-r-4 border-b-8 border-b-transparent border-[#2F1F17] opacity-65 pointer-events-none z-10 shadow-lg" />

      {/* Floating castle torch indicator */}
      <div className="fixed top-24 left-4 pointer-events-none select-none opacity-40 z-0 hidden lg:block">
        <div className="text-4xl animate-bounce">🔥</div>
        <div className="w-2 h-12 bg-amber-950 mx-auto border-2 border-stone-900 rounded" />
      </div>

      <div className="fixed top-24 right-4 pointer-events-none select-none opacity-40 z-0 hidden lg:block">
        <div className="text-4xl animate-bounce">🔥</div>
        <div className="w-2 h-12 bg-amber-950 mx-auto border-2 border-stone-900 rounded" />
      </div>

      {/* Persistent Decorative 8-Bit Text */}
      <div className="fixed bottom-0 w-full h-24 flex justify-around items-end px-10 pb-4 pointer-events-none select-none overflow-hidden z-0">
        <div className="text-[100px] font-extrabold text-[#2F1F17] opacity-[0.06] tracking-widest font-mono select-none">
          GUILDA
        </div>
        <div className="text-[100px] font-extrabold text-[#2F1F17] opacity-[0.06] tracking-widest font-mono select-none">
          MÍSTICA
        </div>
      </div>
    </>
  );
};

