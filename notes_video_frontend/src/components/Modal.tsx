import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme';

// PUBLIC_INTERFACE
export const Modal: React.FC<{
  title: string;
  from?: number;
  children?: React.ReactNode;
}> = ({ title, from = 0, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - from, fps, config: { damping: 200 } });

  const backdropOpacity = interpolate(s, [0, 1], [0, 0.6]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: '#0f172a',
          opacity: backdropOpacity,
        }}
      />
      <div
        style={{
          position: 'relative',
          width: 840,
          background: theme.colors.surface,
          borderRadius: theme.radii.xl,
          boxShadow: theme.shadows.lg,
          border: `1px solid ${theme.colors.border}`,
          padding: 24,
          transform: `scale(${0.96 + s * 0.04}) translateY(${(1 - s) * 12}px)`,
          opacity: s,
        }}
      >
        <div
          style={{
            fontFamily: theme.typography.fontFamily,
            fontWeight: 800,
            color: theme.colors.text,
            fontSize: 24,
            marginBottom: 16,
          }}
        >
          {title}
        </div>
        {children}
      </div>
    </div>
  );
};
