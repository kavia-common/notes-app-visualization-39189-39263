import React from 'react';
import { Note } from '../theme';
import { NoteCard } from './NoteCard';

// PUBLIC_INTERFACE
export const NotesGrid: React.FC<{
  notes: Note[];
  from?: number;
}> = ({ notes, from = 0 }) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        top: 140,
        bottom: 80,
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 18,
      }}
    >
      {notes.map((n, i) => (
        <NoteCard key={n.id} note={n} index={i} from={from} />
      ))}
    </div>
  );
};
