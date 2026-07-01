import React from 'react';
import { Avatar } from '@mui/material';

export default function CustomAvatar({ initials = 'NJ', sx = {} }) {
  return (
    <Avatar
      sx={{
        width: 36,
        height: 36,
        backgroundColor: '#6c5dd3',
        fontSize: '14px',
        fontWeight: 700,
        color: '#ffffff',
        ...sx
      }}
    >
      {initials}
    </Avatar>
  );
}
