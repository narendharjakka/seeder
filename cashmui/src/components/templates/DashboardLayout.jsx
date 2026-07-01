import React from 'react';
import { Box } from '@mui/material';

export default function DashboardLayout({ sidebar, topbar, children }) {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: 'background.default' }}>
      {sidebar}
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', pl: '250px', pt: '70px' }}>
        {topbar}
        <Box component="main" sx={{ flexGrow: 1, p: 4 }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
