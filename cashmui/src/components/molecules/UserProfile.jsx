import React from 'react';
import { Box } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import CustomAvatar from '../atoms/CustomAvatar';

export default function UserProfile({ initials = 'NJ', onClick }) {
  return (
    <Box 
      onClick={onClick}
      sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }}
    >
      <CustomAvatar initials={initials} />
      <KeyboardArrowDownIcon sx={{ color: '#a2a2ad', fontSize: 16 }} />
    </Box>
  );
}
