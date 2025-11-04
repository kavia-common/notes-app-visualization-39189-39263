import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { theme } from '../theme';
import { AppBar } from '../components/AppBar';
import { Modal } from '../components/Modal';
import { Button } from '../components/Button';

// PUBLIC_INTERFACE
export const AddNoteFlow: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: theme.colors.background }}>
      <AppBar />
      <Sequence from={10}>
        <Modal title="Add New Note" from={0}>
          <div style={{ display: 'grid', gap: 12 }}>
            <input
              readOnly
              value="Project Ideas"
              style={{
                height: 44,
                borderRadius: 10,
                border: `1px solid ${theme.colors.border}`,
                padding: '0 12px',
                fontFamily: theme.typography.fontFamily,
                fontSize: 16,
              }}
            />
            <textarea
              readOnly
              value="Sketch concepts for onboarding flow and empty states."
              style={{
                height: 120,
                borderRadius: 10,
                border: `1px solid ${theme.colors.border}`,
                padding: 12,
                fontFamily: theme.typography.fontFamily,
                fontSize: 16,
                resize: 'none',
              }}
            />
            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 6 }}>
              <Button label="Cancel" variant="ghost" />
              <Button label="Add Note" variant="primary" />
            </div>
          </div>
        </Modal>
      </Sequence>
    </AbsoluteFill>
  );
};
