import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Box, Typography } from '@mui/material';
import Sidebar from './components/organisms/Sidebar';
import TopBar from './components/organisms/TopBar';
import Greeting from './components/molecules/Greeting';
import DashboardLayout from './components/templates/DashboardLayout';
import Home from './pages/Home';
import CashAcceleration from './pages/CashAcceleration';

// Custom dark theme to match the brand specs
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#6c5dd3',
      dark: '#5d4ebc'
    },
    background: {
      default: '#0c0c0e',
      paper: '#121214'
    },
    text: {
      primary: '#ffffff',
      secondary: '#a2a2ad'
    }
  },
  typography: {
    fontFamily: "'Outfit', 'Inter', sans-serif"
  }
});

function MainLayout() {
  const location = useLocation();
  const activePage = location.pathname;

  const renderHeader = () => {
    if (activePage === '/' || activePage === '/home') {
      return <Greeting />;
    }
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
        <Typography variant="h4" sx={{ fontSize: '28px', fontWeight: 700, color: 'text.primary' }}>
          Cash acceleration
        </Typography>
        <Typography variant="body2" sx={{ fontSize: '14px', color: 'text.secondary' }}>
          Place to create new cash kicks to run your business
        </Typography>
      </Box>
    );
  };

  return (
    <DashboardLayout
      sidebar={<Sidebar />}
      topbar={<TopBar>{renderHeader()}</TopBar>}
    >
      <Box className="fade-in-content" key={activePage}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/cash" element={<CashAcceleration />} />
          <Route path="/cash-acceleration" element={<CashAcceleration />} />
        </Routes>
      </Box>
    </DashboardLayout>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <Router>
        <MainLayout />
      </Router>
    </ThemeProvider>
  );
}
