import {
  Award,
  Briefcase,
  Building2,
  CalendarClock,
  Landmark,
  ShieldCheck,
  Trophy,
  Truck,
} from 'lucide-react';
import type { ContractModuleId } from '../types/clm';

export function BscEmblem({ size = 38 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Escudo Legal Barcelona SC"
    >
      <path
        d="M32 3L57 12V30C57 46.5 44.5 56.5 32 61C19.5 56.5 7 46.5 7 30V12L32 3Z"
        fill="#FFD500"
        stroke="#000000"
        strokeWidth="3.5"
      />
      <path d="M12.5 16H51.5V25H12.5V16Z" fill="#000000" />
      <text
        x="32"
        y="22.5"
        textAnchor="middle"
        fill="#FFD500"
        fontFamily="Montserrat, sans-serif"
        fontWeight="900"
        fontSize="8.5"
        letterSpacing="1"
      >
        BSC
      </text>
      <path
        d="M17 28H47V34C47 43.5 39.5 50 32 53C24.5 50 17 43.5 17 34V28Z"
        fill="#EB3326"
      />
      <path d="M29 28H35V51.8L32 53L29 51.8V28Z" fill="#FFD500" />
      <circle cx="32" cy="39" r="5" fill="#000000" />
      <circle cx="32" cy="39" r="2.2" fill="#FFD500" />
    </svg>
  );
}

export function ModuleIcon({
  moduleId,
  size = 18,
}: {
  moduleId: ContractModuleId;
  size?: number;
}) {
  switch (moduleId) {
    case 'jugadores':
      return <Trophy size={size} />;
    case 'auspicios':
      return <Award size={size} />;
    case 'administradores':
      return <Briefcase size={size} />;
    case 'creditos':
      return <Landmark size={size} />;
    case 'licencias':
      return <ShieldCheck size={size} />;
    case 'acuerdos_pagos':
      return <CalendarClock size={size} />;
    case 'proveedores':
      return <Truck size={size} />;
    default:
      return <Building2 size={size} />;
  }
}

export function formatUSD(amount: number): string {
  return new Intl.NumberFormat('es-EC', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function daysUntil(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(target.getTime())) return 999;
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}
