import { Box, Container, Typography, Stack, Link, IconButton, Divider } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import GitHubIcon from '@mui/icons-material/GitHub';
import { profile } from '../data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'background.dark',
        color: 'common.white',
        py: 6,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'center', md: 'flex-start' }}
          spacing={4}
        >
          {/* Brand and info */}
          <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: 1,
              }}
            >
              Emmanuel Annor
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: 'grey.400',
                maxWidth: 300,
                textAlign: 'justify',
              }}
            >
              Software Engineer building impactful solutions at the intersection of fintech, IoT, and education.
            </Typography>
          </Box>

          {/* Quick links */}
          <Stack
            direction="row"
            spacing={4}
            sx={{
              '& a': {
                color: 'grey.400',
                textDecoration: 'none',
                fontSize: '0.875rem',
                transition: 'color 0.2s ease',
                '&:hover': {
                  color: 'common.white',
                },
              },
            }}
          >
            <Link href="#about">About</Link>
            <Link href="#experience">Experience</Link>
            <Link href="#projects">Projects</Link>
            <Link href="#contact">Contact</Link>
          </Stack>

          {/* Social links */}
          <Stack direction="row" spacing={1}>
            <IconButton
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              sx={{
                color: 'grey.400',
                '&:hover': {
                  color: 'common.white',
                  bgcolor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              <LinkedInIcon />
            </IconButton>
            <IconButton
              href={`mailto:${profile.contact.email}`}
              aria-label="Email"
              sx={{
                color: 'grey.400',
                '&:hover': {
                  color: 'common.white',
                  bgcolor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              <EmailIcon />
            </IconButton>
            <IconButton
              href="https://github.com/Emmanuel-YM"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              sx={{
                color: 'grey.400',
                '&:hover': {
                  color: 'common.white',
                  bgcolor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              <GitHubIcon />
            </IconButton>
          </Stack>
        </Stack>

        <Divider sx={{ my: 4, borderColor: 'grey.800' }} />

        {/* Bottom bar */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
        >
          <Typography variant="caption" sx={{ color: 'grey.500' }}>
            {currentYear} Emmanuel Yaw Manu Annor. All rights reserved.
          </Typography>
          <Typography variant="caption" sx={{ color: 'grey.500' }}>
            Kigali, Rwanda • GMT+2 • Open to remote opportunities
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
