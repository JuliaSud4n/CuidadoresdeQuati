/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface MinimalistCarrotLogoProps {
  className?: string;
}

export const MinimalistCarrotLogo = ({ className = "w-full h-full text-white" }: MinimalistCarrotLogoProps) => (
  <svg 
    viewBox="0 0 100 100" 
    className={className}
    fill="none" 
    stroke="currentColor" 
    strokeWidth="4" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    {/* Carrot Body - More Rounded */}
    <path 
      d="M35 30 C35 20 65 20 65 30 C65 50 55 85 50 90 C45 85 35 50 35 30 Z" 
      fill="currentColor" 
      fillOpacity="0.1" 
    />
    
    {/* Leaves - More Rounded/Playful */}
    <path d="M50 25 C50 10 35 10 30 15" />
    <path d="M50 25 C50 10 65 10 70 15" />
    <path d="M50 25 L50 10" />

    {/* Texture lines - Softer */}
    <path d="M42 45 L48 45" strokeWidth="2.5" opacity="0.4" />
    <path d="M54 62 L60 62" strokeWidth="2.5" opacity="0.4" />
  </svg>
);
