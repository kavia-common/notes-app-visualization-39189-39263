import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme';
import { Icon } from './Icon';
import { SearchBar } from './SearchBar';
import { Button } from './Button';

// PUBLIC_INTERFACE
export const AppBar: React.FC<{
  title?: string;
  from?: number;
}> = ({ title = 'Ocean Notes', from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const slide = spring({ frame: frame - from, fps, config: { damping: 200 } });
  const y = interpolate(slide, [0, 1], [-40, 0]);
  const opacity = slide;

  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        top: 40,
        height: 72,
        borderRadius: theme.radii.lg,
        background: theme.colors.surface,
        boxShadow: theme.shadows.md,
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        transform: `translateY(${y}px)`,
        opacity,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Icon name="logo" size={28} color={theme.colors.primary} />
        <div
          style={{
            fontFamily: theme.typography.fontFamily,
            fontWeight: 800,
            fontSize: 22,
            color: theme.colors.text,
          }}
        >
          {title}
        </div>
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ width: Math.min(640, width * 0.35), marginRight: 16 }}>
        <SearchBar placeholder="Search notes..." />
      </div>
      <Button label="New Note" icon={<Icon name="plus" color={theme.colors.surface} />} />
    </div>
  );
};
