import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme';

// PUBLIC_INTERFACE
export const Chip: React.FC<{
  text: string;
  from?: number;
  accent?: string;
}> = ({ text, from = 0, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: frame - from,
    fps,
    config: { damping: 200 },
  });

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '6px 10px',
        borderRadius: theme.radii.round,
        background: accent ? `${accent}15` : '#e5f0ff',
        color: theme.colors.text,
        border: `1px solid ${accent ?? theme.colors.border}`,
        fontFamily: theme.typography.fontFamily,
        fontSize: 14,
        transform: `translateY(${(1 - s) * 10}px)`,
        opacity: s,
      }}
    >
      {text}
    </div>
  );
};
