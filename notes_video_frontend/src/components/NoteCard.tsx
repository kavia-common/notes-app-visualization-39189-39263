import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme, Note } from '../theme';
import { Chip } from './Chip';

// PUBLIC_INTERFACE
export const NoteCard: React.FC<{
  note: Note;
  index: number;
  from?: number;
}> = ({ note, index, from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = spring({
    frame: frame - (from + index * 3),
    fps,
    config: { damping: 200 },
  });

  const scale = interpolate(s, [0, 1], [0.96, 1]);
  const y = interpolate(s, [0, 1], [8, 0]);
  const opacity = s;

  return (
    <div
      style={{
        position: 'relative',
        background: theme.colors.surface,
        borderRadius: theme.radii.lg,
        border: `1px solid ${theme.colors.border}`,
        padding: 16,
        boxShadow: theme.shadows.sm,
        transform: `translateY(${y}px) scale(${scale})`,
        opacity,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        height: 220,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 4,
          borderTopLeftRadius: theme.radii.lg,
          borderBottomLeftRadius: theme.radii.lg,
          background: note.accent ?? theme.colors.primary,
          opacity: 0.85,
        }}
      />
      <div
        style={{
          fontFamily: theme.typography.fontFamily,
          fontWeight: 700,
          color: theme.colors.text,
          fontSize: 20,
          paddingLeft: 8,
        }}
      >
        {note.title}
      </div>
      <div
        style={{
          flex: 1,
          fontFamily: theme.typography.fontFamily,
          color: theme.colors.textMuted,
          fontSize: 16,
          lineHeight: 1.5,
          paddingLeft: 8,
        }}
      >
        {note.body}
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', paddingLeft: 8 }}>
        {(note.tags ?? []).map((t, i) => (
          <Chip key={t} text={t} accent={note.accent} from={from + index * 3 + i * 2} />
        ))}
      </div>
    </div>
  );
};
