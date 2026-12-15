import React from 'react';
import { IllustrationKey } from '../types/learning';

interface SvgIllustrationProps {
  name: IllustrationKey;
  className?: string;
}

export const SvgIllustration: React.FC<SvgIllustrationProps> = ({
  name,
  className = 'w-20 h-20',
}) => {
  switch (name) {
    case 'apple':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M50 22 C52 10, 62 6, 68 12 C62 18, 56 22, 50 22Z" fill="#22C55E" />
          <path d="M50 24 L50 12" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <path
            d="M50 26 C30 20, 16 36, 20 60 C24 82, 38 90, 50 86 C62 90, 76 82, 80 60 C84 36, 70 20, 50 26Z"
            fill="#EF4444"
          />
          <ellipse cx="36" cy="44" rx="7" ry="12" transform="rotate(-20 36 44)" fill="#FCA5A5" opacity="0.65" />
        </svg>
      );
    case 'banana':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M22 70 C40 88, 78 76, 84 26 C85 20, 78 16, 74 22 C66 56, 40 66, 20 60 C15 59, 16 66, 22 70Z"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="2.5"
          />
          <path d="M77 20 L82 14" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <path d="M35 68 C52 68, 66 56, 74 36" stroke="#FEF9C3" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'orange':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="50" cy="55" r="32" fill="#F97316" />
          <ellipse cx="38" cy="42" rx="9" ry="6" transform="rotate(-30 38 42)" fill="#FED7AA" opacity="0.7" />
          <path d="M50 23 C54 12, 68 12, 70 20 C62 24, 56 26, 50 23Z" fill="#22C55E" />
          <circle cx="50" cy="24" r="3" fill="#15803D" />
        </svg>
      );
    case 'strawberry':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M24 38 C22 58, 38 86, 50 88 C62 86, 78 58, 76 38 C74 26, 26 26, 24 38Z"
            fill="#F43F5E"
          />
          <path d="M34 30 L50 18 L66 30 L56 34 L50 26 L44 34 Z" fill="#22C55E" />
          <circle cx="38" cy="48" r="2.2" fill="#FEF08A" />
          <circle cx="50" cy="46" r="2.2" fill="#FEF08A" />
          <circle cx="62" cy="48" r="2.2" fill="#FEF08A" />
          <circle cx="44" cy="62" r="2.2" fill="#FEF08A" />
          <circle cx="56" cy="62" r="2.2" fill="#FEF08A" />
          <circle cx="50" cy="74" r="2.2" fill="#FEF08A" />
        </svg>
      );
    case 'watermelon':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M14 44 A36 36 0 0 0 86 44 Z" fill="#16A34A" />
          <path d="M20 44 A30 30 0 0 0 80 44 Z" fill="#DCFCE7" />
          <path d="M24 44 A26 26 0 0 0 76 44 Z" fill="#EF4444" />
          <circle cx="38" cy="54" r="2.4" fill="#1E293B" />
          <circle cx="50" cy="58" r="2.4" fill="#1E293B" />
          <circle cx="62" cy="54" r="2.4" fill="#1E293B" />
        </svg>
      );
    case 'grape':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M50 26 L50 14" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <path d="M50 20 C60 12, 70 16, 68 24 C60 26, 54 24, 50 20Z" fill="#22C55E" />
          <circle cx="38" cy="40" r="11" fill="#8B5CF6" />
          <circle cx="62" cy="40" r="11" fill="#8B5CF6" />
          <circle cx="50" cy="42" r="11" fill="#A78BFA" />
          <circle cx="42" cy="58" r="11" fill="#7C3AED" />
          <circle cx="58" cy="58" r="11" fill="#7C3AED" />
          <circle cx="50" cy="74" r="11" fill="#6D28D9" />
        </svg>
      );
    case 'cat':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <polygon points="22,42 26,16 44,30" fill="#FB923C" />
          <polygon points="78,42 74,16 56,30" fill="#FB923C" />
          <polygon points="27,38 29,22 40,31" fill="#FDBA74" />
          <polygon points="73,38 71,22 60,31" fill="#FDBA74" />
          <ellipse cx="50" cy="56" rx="32" ry="28" fill="#FDBA74" />
          <circle cx="38" cy="50" r="4.5" fill="#1E293B" />
          <circle cx="62" cy="50" r="4.5" fill="#1E293B" />
          <circle cx="39.5" cy="48.5" r="1.5" fill="#FFFFFF" />
          <circle cx="63.5" cy="48.5" r="1.5" fill="#FFFFFF" />
          <polygon points="46,58 54,58 50,63" fill="#F43F5E" />
          <path d="M42 66 Q50 72 58 66" stroke="#7C2D12" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M16 54 L30 56 M16 62 L30 61 M84 54 L70 56 M84 62 L70 61" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'dog':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <ellipse cx="22" cy="48" rx="11" ry="22" transform="rotate(14 22 48)" fill="#92400E" />
          <ellipse cx="78" cy="48" rx="11" ry="22" transform="rotate(-14 78 48)" fill="#92400E" />
          <circle cx="50" cy="52" r="29" fill="#D97706" />
          <ellipse cx="50" cy="62" rx="17" ry="14" fill="#FEF3C7" />
          <circle cx="39" cy="46" r="4.5" fill="#1E293B" />
          <circle cx="61" cy="46" r="4.5" fill="#1E293B" />
          <ellipse cx="50" cy="56" rx="6" ry="4.5" fill="#1E293B" />
          <path d="M44 65 Q50 72 56 65" stroke="#78350F" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'duck':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <ellipse cx="48" cy="66" rx="28" ry="20" fill="#FACC15" />
          <circle cx="56" cy="38" r="18" fill="#FDE047" />
          <ellipse cx="76" cy="40" rx="11" ry="6" fill="#F97316" />
          <circle cx="60" cy="34" r="3.5" fill="#1E293B" />
          <path d="M32 62 Q46 54 54 68 Q40 76 32 62Z" fill="#EAB308" />
        </svg>
      );
    case 'fish':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <polygon points="72,50 92,32 92,68" fill="#0284C7" />
          <ellipse cx="46" cy="50" rx="30" ry="22" fill="#38BDF8" />
          <path d="M44 28 Q52 14 60 28Z" fill="#0EA5E9" />
          <circle cx="30" cy="45" r="5" fill="#FFFFFF" />
          <circle cx="29" cy="45" r="2.5" fill="#0F172A" />
          <path d="M22 56 Q28 60 33 56" stroke="#0369A1" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'bird':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="48" cy="54" r="26" fill="#38BDF8" />
          <polygon points="72,48 88,54 72,60" fill="#F59E0B" />
          <ellipse cx="42" cy="58" rx="14" ry="10" fill="#0284C7" />
          <circle cx="58" cy="46" r="4" fill="#0F172A" />
          <circle cx="59" cy="44.5" r="1.5" fill="#FFFFFF" />
          <path d="M42 80 L42 90 M54 80 L54 90" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'rabbit':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <ellipse cx="38" cy="26" rx="8" ry="20" fill="#FCE7F3" stroke="#F472B6" strokeWidth="2.5" />
          <ellipse cx="62" cy="26" rx="8" ry="20" fill="#FCE7F3" stroke="#F472B6" strokeWidth="2.5" />
          <circle cx="50" cy="60" r="26" fill="#FFFFFF" stroke="#F472B6" strokeWidth="2.5" />
          <circle cx="40" cy="55" r="3.8" fill="#1E293B" />
          <circle cx="60" cy="55" r="3.8" fill="#1E293B" />
          <polygon points="47,62 53,62 50,66" fill="#EC4899" />
          <path d="M44 70 Q50 75 56 70" stroke="#EC4899" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'lion':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="50" cy="52" r="36" fill="#EA580C" />
          <circle cx="28" cy="28" r="9" fill="#F59E0B" />
          <circle cx="72" cy="28" r="9" fill="#F59E0B" />
          <circle cx="50" cy="54" r="24" fill="#FACC15" />
          <circle cx="40" cy="48" r="3.8" fill="#1E293B" />
          <circle cx="60" cy="48" r="3.8" fill="#1E293B" />
          <polygon points="46,56 54,56 50,61" fill="#78350F" />
          <path d="M44 65 Q50 70 56 65" stroke="#78350F" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'frog':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="32" cy="34" r="12" fill="#22C55E" />
          <circle cx="68" cy="34" r="12" fill="#22C55E" />
          <circle cx="32" cy="34" r="6" fill="#FFFFFF" />
          <circle cx="68" cy="34" r="6" fill="#FFFFFF" />
          <circle cx="32" cy="34" r="3" fill="#0F172A" />
          <circle cx="68" cy="34" r="3" fill="#0F172A" />
          <ellipse cx="50" cy="60" rx="34" ry="24" fill="#4ADE80" />
          <ellipse cx="50" cy="66" rx="22" ry="13" fill="#DCFCE7" />
          <path d="M36 58 Q50 68 64 58" stroke="#15803D" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'elephant':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <ellipse cx="22" cy="52" rx="16" ry="24" fill="#94A3B8" />
          <ellipse cx="78" cy="52" rx="16" ry="24" fill="#94A3B8" />
          <circle cx="50" cy="48" r="24" fill="#CBD5E1" />
          <path d="M44 54 Q44 82 60 80" stroke="#94A3B8" strokeWidth="10" fill="none" strokeLinecap="round" />
          <circle cx="40" cy="44" r="3.8" fill="#1E293B" />
          <circle cx="60" cy="44" r="3.8" fill="#1E293B" />
        </svg>
      );
    case 'butterfly':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <ellipse cx="32" cy="38" rx="20" ry="18" fill="#F472B6" />
          <ellipse cx="68" cy="38" rx="20" ry="18" fill="#F472B6" />
          <ellipse cx="34" cy="64" rx="16" ry="14" fill="#38BDF8" />
          <ellipse cx="66" cy="64" rx="16" ry="14" fill="#38BDF8" />
          <rect x="46" y="26" width="8" height="48" rx="4" fill="#334155" />
          <path d="M48 26 Q40 12 34 16 M52 26 Q60 12 66 16" stroke="#334155" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'sun':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <g stroke="#F59E0B" strokeWidth="6" strokeLinecap="round">
            <line x1="50" y1="8" x2="50" y2="18" />
            <line x1="50" y1="82" x2="50" y2="92" />
            <line x1="8" y1="50" x2="18" y2="50" />
            <line x1="82" y1="50" x2="92" y2="50" />
            <line x1="20" y1="20" x2="27" y2="27" />
            <line x1="73" y1="73" x2="80" y2="80" />
            <line x1="80" y1="20" x2="73" y2="27" />
            <line x1="27" y1="73" x2="20" y2="80" />
          </g>
          <circle cx="50" cy="50" r="24" fill="#FACC15" />
          <circle cx="42" cy="46" r="3" fill="#78350F" />
          <circle cx="58" cy="46" r="3" fill="#78350F" />
          <path d="M42 56 Q50 63 58 56" stroke="#78350F" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <polygon
            points="50,10 61,36 89,38 67,56 74,84 50,69 26,84 33,56 11,38 39,36"
            fill="#FACC15"
            stroke="#EA580C"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="42" cy="48" r="2.8" fill="#78350F" />
          <circle cx="58" cy="48" r="2.8" fill="#78350F" />
          <path d="M44 56 Q50 61 56 56" stroke="#78350F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M62 16 C38 18, 22 38, 26 62 C30 82, 52 92, 74 80 C54 80, 44 64, 46 46 C48 32, 54 22, 62 16Z"
            fill="#FDE047"
            stroke="#EAB308"
            strokeWidth="3"
          />
        </svg>
      );
    case 'flower':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M50 56 L50 92" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
          <circle cx="50" cy="24" r="14" fill="#F472B6" />
          <circle cx="70" cy="40" r="14" fill="#F472B6" />
          <circle cx="62" cy="62" r="14" fill="#F472B6" />
          <circle cx="38" cy="62" r="14" fill="#F472B6" />
          <circle cx="30" cy="40" r="14" fill="#F472B6" />
          <circle cx="50" cy="46" r="13" fill="#FACC15" />
        </svg>
      );
    case 'tree':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="42" y="58" width="16" height="32" rx="4" fill="#92400E" />
          <circle cx="50" cy="34" r="24" fill="#22C55E" />
          <circle cx="34" cy="46" r="18" fill="#16A34A" />
          <circle cx="66" cy="46" r="18" fill="#16A34A" />
          <circle cx="50" cy="38" r="18" fill="#4ADE80" opacity="0.6" />
        </svg>
      );
    case 'house':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <polygon points="14,48 50,16 86,48" fill="#EF4444" />
          <rect x="22" y="48" width="56" height="40" rx="4" fill="#FEF08A" />
          <rect x="42" y="60" width="16" height="28" rx="3" fill="#92400E" />
          <rect x="28" y="56" width="10" height="10" rx="2" fill="#38BDF8" />
          <rect x="62" y="56" width="10" height="10" rx="2" fill="#38BDF8" />
        </svg>
      );
    case 'car':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M22 54 L32 32 L68 32 L78 54 Z" fill="#38BDF8" />
          <rect x="12" y="50" width="76" height="24" rx="10" fill="#0EA5E9" />
          <circle cx="30" cy="76" r="10" fill="#1E293B" />
          <circle cx="30" cy="76" r="4.5" fill="#CBD5E1" />
          <circle cx="70" cy="76" r="10" fill="#1E293B" />
          <circle cx="70" cy="76" r="4.5" fill="#CBD5E1" />
        </svg>
      );
    case 'bus':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="12" y="28" width="76" height="44" rx="10" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <rect x="20" y="36" width="18" height="16" rx="3" fill="#BAE6FD" />
          <rect x="42" y="36" width="18" height="16" rx="3" fill="#BAE6FD" />
          <rect x="64" y="36" width="18" height="16" rx="3" fill="#BAE6FD" />
          <circle cx="30" cy="74" r="9" fill="#1E293B" />
          <circle cx="70" cy="74" r="9" fill="#1E293B" />
        </svg>
      );
    case 'book':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="20" y="18" width="60" height="68" rx="8" fill="#0EA5E9" />
          <rect x="26" y="18" width="54" height="62" rx="6" fill="#38BDF8" />
          <rect x="34" y="30" width="36" height="12" rx="3" fill="#FFFFFF" />
          <rect x="26" y="72" width="54" height="8" rx="3" fill="#F8FAFC" />
        </svg>
      );
    case 'pencil':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <g transform="rotate(-35 50 50)">
            <rect x="38" y="20" width="24" height="52" rx="3" fill="#FACC15" />
            <rect x="38" y="14" width="24" height="10" rx="3" fill="#F472B6" />
            <polygon points="38,72 62,72 50,90" fill="#FDE68A" />
            <polygon points="46,84 54,84 50,90" fill="#1E293B" />
          </g>
        </svg>
      );
    case 'schoolbag':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M36 28 C36 14, 64 14, 64 28" stroke="#0284C7" strokeWidth="6" fill="none" />
          <rect x="24" y="28" width="52" height="58" rx="14" fill="#38BDF8" />
          <rect x="32" y="54" width="36" height="24" rx="8" fill="#0EA5E9" />
          <circle cx="50" cy="42" r="5" fill="#FACC15" />
        </svg>
      );
    case 'ball':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="50" cy="50" r="34" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="4" />
          <path d="M50 16 A34 34 0 0 1 84 50 L50 50 Z" fill="#F97316" />
          <path d="M50 84 A34 34 0 0 1 16 50 L50 50 Z" fill="#0EA5E9" />
          <circle cx="50" cy="50" r="10" fill="#FACC15" />
        </svg>
      );
    case 'cake':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="47" y="18" width="6" height="16" fill="#38BDF8" />
          <path d="M50 8 C54 14, 54 19, 50 20 C46 19, 46 14, 50 8Z" fill="#F97316" />
          <rect x="22" y="34" width="56" height="20" rx="8" fill="#F472B6" />
          <rect x="18" y="52" width="64" height="30" rx="8" fill="#FDE68A" />
          <path d="M22 52 Q32 62 42 52 Q52 62 62 52 Q72 62 78 52" fill="#F472B6" />
        </svg>
      );
    case 'icecream':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <polygon points="34,48 66,48 50,88" fill="#F59E0B" />
          <circle cx="50" cy="36" r="18" fill="#F472B6" />
          <circle cx="38" cy="42" r="11" fill="#FDE047" />
          <circle cx="62" cy="42" r="11" fill="#38BDF8" />
        </svg>
      );
    case 'umbrella':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M16 48 A34 34 0 0 1 84 48 Z" fill="#0EA5E9" />
          <path d="M34 48 A16 34 0 0 1 66 48 Z" fill="#FACC15" />
          <path d="M50 48 L50 80 C50 88, 62 88, 62 80" stroke="#78350F" strokeWidth="5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'clock':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="50" cy="50" r="34" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="6" />
          <line x1="50" y1="50" x2="50" y2="28" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="50" y1="50" x2="68" y2="50" stroke="#F97316" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="50" cy="50" r="4" fill="#1E293B" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M50 84 C20 64, 12 42, 24 26 C34 14, 48 20, 50 30 C52 20, 66 14, 76 26 C88 42, 80 64, 50 84Z"
            fill="#F43F5E"
          />
        </svg>
      );
    case 'shape-circle':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="50" cy="50" r="34" fill="#0EA5E9" stroke="#0369A1" strokeWidth="4" />
        </svg>
      );
    case 'shape-square':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="18" y="18" width="64" height="64" rx="8" fill="#22C55E" stroke="#15803D" strokeWidth="4" />
        </svg>
      );
    case 'shape-triangle':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <polygon
            points="50,16 86,82 14,82"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'shape-rectangle':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="10" y="28" width="80" height="44" rx="8" fill="#F97316" stroke="#C2410C" strokeWidth="4" />
        </svg>
      );
    case 'color-red':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="14" y="14" width="72" height="72" rx="22" fill="#EF4444" stroke="#B91C1C" strokeWidth="4" />
        </svg>
      );
    case 'color-blue':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="14" y="14" width="72" height="72" rx="22" fill="#0EA5E9" stroke="#0369A1" strokeWidth="4" />
        </svg>
      );
    case 'color-yellow':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="14" y="14" width="72" height="72" rx="22" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" />
        </svg>
      );
    case 'color-green':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="14" y="14" width="72" height="72" rx="22" fill="#22C55E" stroke="#15803D" strokeWidth="4" />
        </svg>
      );
    case 'color-pink':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="14" y="14" width="72" height="72" rx="22" fill="#F472B6" stroke="#BE185D" strokeWidth="4" />
        </svg>
      );
    case 'color-orange':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="14" y="14" width="72" height="72" rx="22" fill="#F97316" stroke="#C2410C" strokeWidth="4" />
        </svg>
      );
  }
};
