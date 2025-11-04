import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { theme, placeholderNotes } from '../theme';
import { AppBar } from '../components/AppBar';
import { NotesGrid } from '../components/NotesGrid';

// PUBLIC_INTERFACE
export const EditNoteFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 10) * 0.01;

  return (
    <AbsoluteFill style={{ background: theme.colors.background }}>
      <AppBar />
      <NotesGrid notes={placeholderNotes} />
      <Sequence from={15}>
        <div
          style={{
            position: 'absolute',
            left: 60 + (0 % 3) * ((1920 - 120 - 36) / 3 + 18),
            top: 140 + Math.floor(0 / 3) * (220 + 18),
            width: (1920 - 120 - 36) / 3,
            height: 220,
            borderRadius: 16,
            border: `2px solid ${theme.colors.primary}`,
            boxShadow: `0 0 0 6px rgba(37,99,235,0.15)`,
            transform: `scale(${pulse})`,
            transition: 'transform 0.2s',
          }}
        />
      </Sequence>
      <Sequence from={30}>
        <div
          style={{
            position: 'absolute',
            left: 60 + (0 % 3) * ((1920 - 120 - 36) / 3 + 18) + 20,
            top: 140 + Math.floor(0 / 3) * (220 + 18) + 60,
            width: (1920 - 120 - 36) / 3 - 40,
            height: 12,
            borderRadius: 6,
            background: theme.colors.primary,
            opacity: 0.25,
          }}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
