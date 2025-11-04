import React from 'react';
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme';
import { Button } from '../components/Button';

// PUBLIC_INTERFACE
export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, rgba(37,99,235,0.08), ${theme.colors.background})`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Sequence from={10}>
        <div
          style={{
            textAlign: 'center',
            transform: `translateY(${(1 - s) * 20}px)`,
            opacity: s,
          }}
        >
          <div
            style={{
              fontFamily: theme.typography.fontFamily,
              fontWeight: 900,
              color: theme.colors.text,
              fontSize: 48,
              marginBottom: 10,
            }}
          >
            Write better notes.
          </div>
          <div
            style={{
              fontFamily: theme.typography.fontFamily,
              color: theme.colors.textMuted,
              fontSize: 20,
              marginBottom: 24,
            }}
          >
            Organize life with Ocean Notes.
          </div>
          <Button label="Get Started" variant="primary" />
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
