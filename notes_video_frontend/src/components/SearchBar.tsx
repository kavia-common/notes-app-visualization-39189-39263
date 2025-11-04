import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme';
import { Icon } from './Icon';

// PUBLIC_INTERFACE
export const SearchBar: React.FC<{
  placeholder?: string;
  from?: number;
}> = ({ placeholder = 'Search...', from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - from, fps, config: { damping: 200 } });
  const glow = interpolate(s, [0, 1], [0, 1]);

  return (
    <div
      style={{
        height: 44,
        borderRadius: theme.radii.md,
        border: `1px solid ${theme.colors.border}`,
        background: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '0 12px',
        boxShadow: `0 0 0 ${glow * 2}px rgba(37, 99, 235, 0.08) inset`,
      }}
    >
      <Icon name="search" color={theme.colors.textMuted} />
      <div
        style={{
          color: theme.colors.textMuted,
          fontFamily: theme.typography.fontFamily,
          fontSize: 16,
        }}
      >
        {placeholder}
      </div>
      <div style={{ marginLeft: 'auto', display: 'inline-flex', gap: 6 }}>
        <kbd
          style={{
            border: `1px solid ${theme.colors.border}`,
            borderRadius: theme.radii.sm,
            padding: '2px 6px',
            background: '#f3f4f6',
            fontSize: 12,
            color: theme.colors.textMuted,
            fontFamily: theme.typography.fontFamily,
          }}
        >
          ⌘K
        </kbd>
      </div>
    </div>
  );
};
