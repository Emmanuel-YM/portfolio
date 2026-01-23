import { useState, useEffect } from 'react';
import {
  AppBar,
  Box,
  Container,
  IconButton,
  Stack,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useScrollTrigger,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { motion, AnimatePresence } from 'framer-motion';
import { navItems } from '../data/profile';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 50,
  });

  // Scroll spy effect
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => item.href.slice(1));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <AppBar
        component={motion.header}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        position="fixed"
        sx={{
          bgcolor: trigger ? 'rgba(255, 255, 255, 0.95)' : 'transparent',
          backdropFilter: trigger ? 'blur(10px)' : 'none',
          borderBottom: trigger ? '1px solid' : 'none',
          borderColor: 'divider',
          transition: 'all 0.3s ease',
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: { xs: 64, md: 72 },
            }}
          >
            {/* Logo with Ghana flag colors */}
            <Box
              component="a"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                textDecoration: 'none',
                cursor: 'pointer',
              }}
            >
              {/* Mini Ghana flag */}
              <Stack direction="row" sx={{ width: 24, height: 16, borderRadius: 0.5, overflow: 'hidden' }}>
                <Box sx={{ flex: 1, bgcolor: '#CE1126' }} />
                <Box sx={{ flex: 1, bgcolor: '#FCD116' }} />
                <Box sx={{ flex: 1, bgcolor: '#006B3F' }} />
              </Stack>
              <Box
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: '1.1rem', md: '1.25rem' },
                  color: 'text.primary',
                  letterSpacing: '-0.02em',
                  '&:hover': {
                    color: '#FCD116',
                  },
                }}
              >
                E<span style={{ color: '#FCD116' }}>.</span>Annor
              </Box>
            </Box>

            {/* Desktop Navigation */}
            {!isMobile && (
              <Stack direction="row" spacing={1} alignItems="center">
                {navItems.map((item) => (
                  <Button
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    sx={{
                      color: activeSection === item.href.slice(1)
                        ? 'primary.main'
                        : trigger ? 'text.secondary' : 'text.secondary',
                      fontWeight: activeSection === item.href.slice(1) ? 600 : 500,
                      fontSize: '0.875rem',
                      px: 2,
                      py: 1,
                      minWidth: 'auto',
                      position: 'relative',
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        bottom: 4,
                        left: '50%',
                        transform: activeSection === item.href.slice(1) ? 'translateX(-50%) scaleX(1)' : 'translateX(-50%) scaleX(0)',
                        width: '60%',
                        height: 2,
                        bgcolor: 'primary.main',
                        borderRadius: 1,
                        transition: 'transform 0.2s ease',
                      },
                      '&:hover': {
                        bgcolor: 'transparent',
                        color: 'primary.main',
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                ))}
                <Button
                  variant="contained"
                  size="small"
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#contact');
                  }}
                  sx={{ ml: 2 }}
                >
                  Get in Touch
                </Button>
              </Stack>
            )}

            {/* Mobile Menu Button */}
            {isMobile && (
              <IconButton
                aria-label="open navigation menu"
                onClick={handleDrawerToggle}
                sx={{
                  color: trigger ? 'text.primary' : 'text.primary',
                }}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Box>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <Drawer
            anchor="right"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            PaperProps={{
              sx: {
                width: '100%',
                maxWidth: 320,
                bgcolor: 'background.paper',
              },
            }}
          >
            <Box sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                <IconButton onClick={handleDrawerToggle} aria-label="close navigation menu">
                  <CloseIcon />
                </IconButton>
              </Box>
              <List sx={{ mt: 2 }}>
                {navItems.map((item) => (
                  <ListItem key={item.href} disablePadding>
                    <ListItemButton
                      onClick={() => handleNavClick(item.href)}
                      sx={{
                        py: 2,
                        borderRadius: 2,
                        mb: 0.5,
                        bgcolor: activeSection === item.href.slice(1) ? 'primary.main' : 'transparent',
                        color: activeSection === item.href.slice(1) ? 'primary.contrastText' : 'text.primary',
                        '&:hover': {
                          bgcolor: activeSection === item.href.slice(1) ? 'primary.dark' : 'grey.100',
                        },
                      }}
                    >
                      <ListItemText
                        primary={item.label}
                        primaryTypographyProps={{
                          fontWeight: activeSection === item.href.slice(1) ? 600 : 500,
                        }}
                      />
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
              <Button
                variant="contained"
                fullWidth
                size="large"
                onClick={() => handleNavClick('#contact')}
                sx={{ mt: 3 }}
              >
                Get in Touch
              </Button>
            </Box>
          </Drawer>
        )}
      </AnimatePresence>

      {/* Spacer */}
      <Box sx={{ height: { xs: 64, md: 72 } }} />
    </>
  );
}
