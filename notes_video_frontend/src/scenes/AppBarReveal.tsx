import React from 'react';
import { AbsoluteFill } from 'remotion';
import { theme } from '../theme';
import { AppBar } from '../components/AppBar';

// PUBLIC_INTERFACE
export const AppBarReveal: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: theme.colors.background,
      }}
    >
      <AppBar from={5} />
    </AbsoluteFill>
  );
};
