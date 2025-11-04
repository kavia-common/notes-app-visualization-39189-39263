import React from 'react';
import { theme } from '../theme';

// PUBLIC_INTERFACE
export const Icon: React.FC<{
  name: 'plus' | 'edit' | 'trash' | 'search' | 'logo';
  size?: number;
  color?: string;
}> = ({ name, size = 20, color = theme.colors.text }) => {
  const common = {
    width: size,
    height: size,
    fill: 'none' as const,
    stroke: color,
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  if (name === 'plus') {
    return (
      <svg {...common} viewBox="0 0 24 24">
        <path d="M12 5v14M5 12h14" />
      </svg>
    );
  }
  if (name === 'edit') {
    return (
      <svg {...common} viewBox="0 0 24 24">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 113 3L7 19l-4 1 1-4 12.5-12.5z" />
      </svg>
    );
  }
  if (name === 'trash') {
    return (
      <svg {...common} viewBox="0 0 24 24">
        <path d="M3 6h18" />
        <path d="M8 6V4h8v2" />
        <path d="M6 6l1 14h10l1-14" />
      </svg>
    );
  }
  if (name === 'search') {
    return (
      <svg {...common} viewBox="0 0 24 24">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3-3" />
      </svg>
    );
  }
  // logo
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} stroke="none" fill={color}>
      <circle cx="12" cy="12" r="8" fill={theme.colors.primary} opacity={0.15} />
      <path d="M6 9h12v6H6z" fill={theme.colors.primary} />
      <circle cx="9" cy="12" r="1.2" fill={theme.colors.surface} />
      <rect x="11" y="11" width="6" height="2" rx="1" fill={theme.colors.surface} />
    </svg>
  );
};
