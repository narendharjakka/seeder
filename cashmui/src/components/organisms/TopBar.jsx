import React from 'react';
import { Box } from '@mui/material';
import UserProfile from '../molecules/UserProfile';

export default function TopBar({ children }) {
  return (
    <Box
      component="header"
      sx={{
        height: 70,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 32px',
        backgroundColor: 'background.default',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        position: 'fixed',
        top: 0,
        left: 250,
        right: 0,
        zIndex: 999
      }}
    >
      <Box sx={{ flexGrow: 1 }}>
        {children}
      </Box>

      <UserProfile initials="NJ" onClick={() => alert('Profile options coming soon!')} />
    </Box>
  );
}
