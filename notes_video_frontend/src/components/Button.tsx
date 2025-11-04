import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme';

// PUBLIC_INTERFACE
export const Button: React.FC<{
  label: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  icon?: React.ReactNode;
  width?: number;
  from?: number;
}> = ({ label, variant = 'primary', icon, width, from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appear = spring({
    frame: frame - from,
    fps,
    config: { damping: 200 },
  });

  const base: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 10,
    padding: '12px 18px',
    borderRadius: theme.radii.md,
    border: '1px solid transparent',
    fontFamily: theme.typography.fontFamily,
    fontSize: 18,
    fontWeight: 600,
    color: theme.colors.surface,
    boxShadow: theme.shadows.sm,
    width,
    transform: `translateY(${(1 - appear) * 8}px) scale(${0.96 + appear * 0.04})`,
    opacity: appear,
  };

  const variants: Record<string, React.CSSProperties> = {
    primary: { background: theme.colors.primary },
    secondary: {
      background: theme.colors.secondary,
      color: theme.colors.text,
      borderColor: 'transparent',
    },
    ghost: {
      background: 'transparent',
      color: theme.colors.primary,
      borderColor: theme.colors.border,
    },
  };

  return (
    <div style={{ ...base, ...variants[variant] }}>
      {icon ? <span style={{ display: 'inline-flex' }}>{icon}</span> : null}
      <span>{label}</span>
    </div>
  );
};
