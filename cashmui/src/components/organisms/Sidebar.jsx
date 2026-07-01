import React from 'react';
import { Box, Typography, List } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import Logo from '../atoms/Logo';
import NavItem from '../molecules/NavItem';

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  return (
    <Box
      component="aside"
      sx={{
        width: 250,
        height: '100vh',
        backgroundColor: 'background.paper',
        borderRight: '1px solid rgba(255, 255, 255, 0.05)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '24px 16px',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 1000
      }}
    >
      <Box>
        {/* Brand header */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4, pl: 1 }}>
          <Logo />
          <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: 0.5, color: '#ffffff' }}>
            Seeder
          </Typography>
        </Box>

        {/* Navigation items */}
        <List sx={{ display: 'flex', flexDirection: 'column', gap: 1, padding: 0 }}>
          <NavItem
            label="Home"
            icon={HomeIcon}
            selected={currentPath === '/' || currentPath === '/home'}
            onClick={() => navigate('/')}
          />
          <NavItem
            label="Cash Acceleration"
            icon={TrendingUpIcon}
            selected={currentPath === '/cash' || currentPath === '/cash-acceleration'}
            onClick={() => navigate('/cash')}
          />
        </List>
      </Box>

      {/* Bottom item */}
      <Box>
        <List sx={{ padding: 0 }}>
          <NavItem
            label="Watch how to"
            icon={PlayArrowIcon}
            selected={false}
            onClick={() => alert('Watch tutorial coming soon!')}
          />
        </List>
      </Box>
    </Box>
  );
}
