import React from 'react';
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme, placeholderNotes } from '../theme';
import { AppBar } from '../components/AppBar';
import { NotesGrid } from '../components/NotesGrid';
import { Icon } from '../components/Icon';

// PUBLIC_INTERFACE
export const DeleteUndo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 20, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill style={{ background: theme.colors.background }}>
      <AppBar />
      <NotesGrid notes={placeholderNotes} />
      <Sequence from={18}>
        <div
          style={{
            position: 'absolute',
            left: 60 + (1 % 3) * ((1920 - 120 - 36) / 3 + 18),
            top: 140 + Math.floor(1 / 3) * (220 + 18),
            width: (1920 - 120 - 36) / 3,
            height: 220,
            borderRadius: 16,
            background: '#ffffff',
            opacity: 1 - Math.min(1, (frame - 18) / 20),
            transform: `scale(${1 - Math.min(0.1, (frame - 18) / 200)}) translateY(${Math.min(
              20,
              frame - 18
            )}px)`,
            boxShadow: theme.shadows.sm,
          }}
        />
      </Sequence>
      <Sequence from={45}>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: 60,
            transform: 'translateX(-50%)',
            background: theme.colors.surface,
            border: `1px solid ${theme.colors.border}`,
            boxShadow: theme.shadows.md,
            borderRadius: 999,
            padding: '10px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            opacity: s,
          }}
        >
          <Icon name="trash" color={theme.colors.error} />
          <div
            style={{
              fontFamily: theme.typography.fontFamily,
              color: theme.colors.text,
              fontSize: 16,
            }}
          >
            Note deleted
          </div>
          <div style={{ width: 10 }} />
          <div
            style={{
              fontFamily: theme.typography.fontFamily,
              color: theme.colors.primary,
              fontWeight: 700,
              cursor: 'default',
            }}
          >
            Undo
          </div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
