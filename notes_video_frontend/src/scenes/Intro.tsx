import React from 'react';
import { AbsoluteFill, interpolate, Sequence, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme';
import { Icon } from '../components/Icon';

// PUBLIC_INTERFACE
export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const s = spring({ frame, fps, config: { damping: 100, mass: 0.6 } });
  const bgShift = interpolate(frame, [0, 120], [0, 40]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, rgba(37,99,235,0.08), rgba(249,250,251,1))`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: -80,
          background: `radial-gradient(1000px 600px at ${50 + bgShift * 0.1}% ${40 + bgShift * 0.05}%, rgba(37,99,235,0.15), transparent)`,
          filter: 'blur(40px)',
        }}
      />
      <Sequence from={10}>
        <div
          style={{
            position: 'absolute',
            top: height / 2 - 120,
            left: width / 2 - 60,
            transform: `scale(${0.8 + s * 0.2}) translateY(${(1 - s) * 20}px)`,
            opacity: s,
          }}
        >
          <Icon name="logo" size={120} color={theme.colors.primary} />
        </div>
      </Sequence>
      <Sequence from={25}>
        <div
          style={{
            position: 'absolute',
            top: height / 2 + 20,
            width: '100%',
            textAlign: 'center',
            fontFamily: theme.typography.fontFamily,
            fontSize: 56,
            fontWeight: 900,
            color: theme.colors.text,
            opacity: s,
          }}
        >
          Ocean Notes
        </div>
      </Sequence>
      <Sequence from={45}>
        <div
          style={{
            position: 'absolute',
            top: height / 2 + 96,
            width: '100%',
            textAlign: 'center',
            fontFamily: theme.typography.fontFamily,
            fontSize: 22,
            color: theme.colors.textMuted,
            opacity: Math.min(1, (frame - 45) / 20),
          }}
        >
          Fast, elegant, and organized — with a calming ocean vibe.
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
