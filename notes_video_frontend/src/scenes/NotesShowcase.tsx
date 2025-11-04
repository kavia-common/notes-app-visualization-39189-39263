import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { theme, placeholderNotes } from '../theme';
import { AppBar } from '../components/AppBar';
import { NotesGrid } from '../components/NotesGrid';

// PUBLIC_INTERFACE
export const NotesShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: theme.colors.background }}>
      <AppBar from={0} />
      <Sequence from={8}>
        <NotesGrid notes={placeholderNotes} from={12} />
      </Sequence>
    </AbsoluteFill>
  );
};
