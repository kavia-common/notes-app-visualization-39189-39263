import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { Intro } from './scenes/Intro';
import { AppBarReveal } from './scenes/AppBarReveal';
import { NotesShowcase } from './scenes/NotesShowcase';
import { AddNoteFlow } from './scenes/AddNoteFlow';
import { EditNoteFlow } from './scenes/EditNoteFlow';
import { SearchAndFilter } from './scenes/SearchAndFilter';
import { DeleteUndo } from './scenes/DeleteUndo';
import { Outro } from './scenes/Outro';

// PUBLIC_INTERFACE
export const NotesShowcaseVideo: React.FC = () => {
  // Timeline plan (30fps):
  // Intro: 90f (3.0s)
  // AppBarReveal: 60f (2.0s)
  // NotesShowcase: 210f (7.0s)
  // AddNoteFlow: 150f (5.0s)
  // EditNoteFlow: 120f (4.0s)
  // SearchAndFilter: 150f (5.0s)
  // DeleteUndo: 150f (5.0s)
  // Outro: 180f (6.0s)
  // Total: 1,110f ≈ 37.0s
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={90}>
        <Intro />
      </Sequence>
      <Sequence from={90} durationInFrames={60}>
        <AppBarReveal />
      </Sequence>
      <Sequence from={150} durationInFrames={210}>
        <NotesShowcase />
      </Sequence>
      <Sequence from={360} durationInFrames={150}>
        <AddNoteFlow />
      </Sequence>
      <Sequence from={510} durationInFrames={120}>
        <EditNoteFlow />
      </Sequence>
      <Sequence from={630} durationInFrames={150}>
        <SearchAndFilter />
      </Sequence>
      <Sequence from={780} durationInFrames={150}>
        <DeleteUndo />
      </Sequence>
      <Sequence from={930} durationInFrames={180}>
        <Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
