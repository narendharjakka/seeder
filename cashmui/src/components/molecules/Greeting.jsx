import React, { useState, useEffect } from 'react';
import { Box, Typography } from '@mui/material';

export default function Greeting() {
  const [greeting, setGreeting] = useState('Good afternoon');
  const [formattedDate, setFormattedDate] = useState('');

  useEffect(() => {
    const updateTimeBasedContent = () => {
      const now = new Date();
      const hour = now.getHours();
      
      let greetingText = 'Good afternoon';
      if (hour >= 5 && hour < 12) {
        greetingText = 'Good morning';
      } else if (hour >= 12 && hour < 17) {
        greetingText = 'Good afternoon';
      } else if (hour >= 17 && hour < 22) {
        greetingText = 'Good evening';
      } else {
        greetingText = 'Good night';
      }
      setGreeting(greetingText);

      const options = { month: 'long', day: 'numeric', year: 'numeric' };
      setFormattedDate(now.toLocaleDateString('en-US', options));
    };

    updateTimeBasedContent();
    const interval = setInterval(updateTimeBasedContent, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
      <Typography 
        variant="h4" 
        sx={{ 
          fontSize: '28px', 
          fontWeight: 700, 
          color: 'text.primary',
          display: 'flex',
          alignItems: 'center',
          gap: 1
        }}
      >
        {greeting} <span>👋</span>
      </Typography>
      <Typography 
        variant="body2" 
        sx={{ 
          fontSize: '14px', 
          color: 'text.secondary' 
        }}
      >
        {formattedDate}
      </Typography>
    </Box>
  );
}
