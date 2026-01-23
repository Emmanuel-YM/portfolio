import { Box, Container, Typography, Stack, Link, useTheme, useMediaQuery } from '@mui/material';
import { motion } from 'framer-motion';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import GitHubIcon from '@mui/icons-material/GitHub';
import { profile } from '../data/profile';
import { GhanaMap, MapLegend } from '../components';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export function Hero() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box
      component="section"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        py: { xs: 6, md: 8 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background gradient inspired by Ghana flag */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(180deg, rgba(206,17,38,0.03) 0%, rgba(252,209,22,0.03) 50%, rgba(0,107,63,0.03) 100%)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="xl">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
            gap: { xs: 6, md: 8 },
            alignItems: 'center',
          }}
        >
          {/* Left side - Text content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Ghana flag accent */}
            <motion.div variants={itemVariants}>
              <Stack direction="row" spacing={0.5} sx={{ mb: 3 }}>
                <Box sx={{ width: 40, height: 4, bgcolor: '#CE1126', borderRadius: 1 }} />
                <Box sx={{ width: 40, height: 4, bgcolor: '#FCD116', borderRadius: 1 }} />
                <Box sx={{ width: 40, height: 4, bgcolor: '#006B3F', borderRadius: 1 }} />
              </Stack>
            </motion.div>

            {/* Greeting */}
            <motion.div variants={itemVariants}>
              <Typography
                variant="overline"
                sx={{
                  color: 'text.secondary',
                  fontWeight: 500,
                  letterSpacing: 2,
                  mb: 1,
                  display: 'block',
                }}
              >
                Ghanaian Software Engineer
              </Typography>
            </motion.div>

            {/* Name */}
            <motion.div variants={itemVariants}>
              <Typography
                variant="h1"
                component="h1"
                sx={{
                  mb: 1,
                  fontWeight: 700,
                  fontSize: { xs: '2.5rem', sm: '3rem', md: '3.5rem' },
                  lineHeight: 1.1,
                }}
              >
                {profile.name.split(' ').slice(0, -1).join(' ')}{' '}
                <Box component="span" sx={{ color: '#FCD116' }}>
                  {profile.name.split(' ').slice(-1)}
                </Box>
              </Typography>
            </motion.div>

            {/* Role */}
            <motion.div variants={itemVariants}>
              <Typography
                variant="h5"
                component="h2"
                sx={{
                  color: 'text.secondary',
                  fontWeight: 500,
                  mb: 3,
                }}
              >
                Software Engineer & Educator
              </Typography>
            </motion.div>

            {/* Summary */}
            <motion.div variants={itemVariants}>
              <Typography
                variant="body1"
                sx={{
                  color: 'text.secondary',
                  maxWidth: 500,
                  mb: 4,
                  lineHeight: 1.8,
                  fontSize: '1.05rem',
                }}
              >
                Building fintech platforms, IoT systems, and teaching the next generation
                of engineers. Explore my journey through the regions of Ghana below.
              </Typography>
            </motion.div>

            {/* Social links & Location */}
            <motion.div variants={itemVariants}>
              <Stack
                direction="row"
                spacing={2}
                alignItems="center"
                sx={{ mb: 2 }}
              >
                <Link
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  sx={{
                    color: 'text.secondary',
                    '&:hover': { color: '#FCD116' },
                    transition: 'color 0.2s ease',
                  }}
                >
                  <LinkedInIcon sx={{ fontSize: '1.5rem' }} />
                </Link>
                <Link
                  href={`mailto:${profile.contact.email}`}
                  aria-label="Send Email"
                  sx={{
                    color: 'text.secondary',
                    '&:hover': { color: '#FCD116' },
                    transition: 'color 0.2s ease',
                  }}
                >
                  <EmailIcon sx={{ fontSize: '1.5rem' }} />
                </Link>
                <Link
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  sx={{
                    color: 'text.secondary',
                    '&:hover': { color: '#FCD116' },
                    transition: 'color 0.2s ease',
                  }}
                >
                  <GitHubIcon sx={{ fontSize: '1.5rem' }} />
                </Link>
                <Box sx={{ width: 1, height: 20, bgcolor: 'divider', mx: 1 }} />
                <Typography
                  variant="caption"
                  sx={{ color: 'text.hint' }}
                >
                  {profile.location}
                </Typography>
              </Stack>
            </motion.div>

            {/* Instruction for map */}
            <motion.div variants={itemVariants}>
              <Typography
                variant="body2"
                sx={{
                  color: 'text.hint',
                  fontStyle: 'italic',
                  display: { xs: 'block', lg: 'none' },
                  mt: 2,
                }}
              >
                Scroll down to explore the map
              </Typography>
            </motion.div>
          </motion.div>

          {/* Right side - Ghana Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6, ease: 'easeOut' }}
          >
            <Box
              sx={{
                display: { xs: 'none', lg: 'block' },
                position: 'relative',
              }}
            >
              {/* Map title */}
              <Typography
                variant="overline"
                sx={{
                  color: 'text.hint',
                  fontWeight: 600,
                  letterSpacing: 2,
                  textAlign: 'center',
                  display: 'block',
                  mb: 2,
                }}
              >
                Click a region to navigate
              </Typography>

              <GhanaMap />
              <MapLegend />
            </Box>
          </motion.div>
        </Box>

        {/* Mobile map section */}
        <Box
          sx={{
            display: { xs: 'block', lg: 'none' },
            mt: 6,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <Typography
              variant="overline"
              sx={{
                color: 'text.hint',
                fontWeight: 600,
                letterSpacing: 2,
                textAlign: 'center',
                display: 'block',
                mb: 2,
              }}
            >
              Explore My Journey
            </Typography>
            <GhanaMap />
            <MapLegend />
          </motion.div>
        </Box>
      </Container>

      {/* Scroll indicator */}
      {!isMobile && (
        <Box
          component={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          sx={{
            position: 'absolute',
            bottom: 30,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <Typography variant="caption" sx={{ color: 'text.hint', letterSpacing: 1 }}>
            SCROLL
          </Typography>
          <Box
            component={motion.div}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            sx={{
              width: 1,
              height: 30,
              bgcolor: 'grey.400',
            }}
          />
        </Box>
      )}
    </Box>
  );
}
