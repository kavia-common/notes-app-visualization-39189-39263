import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { theme, placeholderNotes } from '../theme';
import { AppBar } from '../components/AppBar';
import { NotesGrid } from '../components/NotesGrid';

// PUBLIC_INTERFACE
export const SearchAndFilter: React.FC = () => {
  const filtered = placeholderNotes.map((n) =>
    n.tags?.includes('work') ? n : { ...n, accent: '#e5e7eb' }
  );

  return (
    <AbsoluteFill style={{ background: theme.colors.background }}>
      <AppBar />
      <Sequence from={8}>
        <NotesGrid notes={filtered} />
      </Sequence>
      <Sequence from={12}>
        <div
          style={{
            position: 'absolute',
            left: 60,
            right: 60,
            top: 116,
            height: 4,
            background: `linear-gradient(90deg, ${theme.colors.primary}, transparent)`,
            opacity: 0.35,
          }}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
