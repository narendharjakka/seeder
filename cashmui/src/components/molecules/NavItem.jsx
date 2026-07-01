import React from 'react';
import { ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';

export default function NavItem({ label, icon: IconComponent, selected, onClick }) {
  return (
    <ListItem disablePadding>
      <ListItemButton
        onClick={onClick}
        selected={selected}
        sx={{
          borderRadius: '12px',
          padding: '10px 16px',
          color: selected ? '#ffffff' : 'text.secondary',
          '&.Mui-selected': {
            backgroundColor: 'rgba(108, 93, 211, 0.1)',
            color: '#ffffff',
            '& .MuiListItemIcon-root': {
              color: '#6c5dd3'
            },
            '&:hover': {
              backgroundColor: 'rgba(108, 93, 211, 0.15)'
            }
          },
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            color: '#ffffff',
            '& .MuiListItemIcon-root': {
              color: '#ffffff'
            }
          }
        }}
      >
        <ListItemIcon sx={{ minWidth: 36, color: 'inherit', transition: 'color 0.2s' }}>
          <IconComponent />
        </ListItemIcon>
        <ListItemText 
          primary={label} 
          primaryTypographyProps={{ sx: { fontSize: '14px', fontWeight: 600 } }} 
        />
      </ListItemButton>
    </ListItem>
  );
}
