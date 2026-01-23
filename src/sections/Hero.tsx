import { Box, Container, Typography, Button, Stack, Link, useTheme, useMediaQuery } from '@mui/material';
import { motion } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import GitHubIcon from '@mui/icons-material/GitHub';
import { profile } from '../data/profile';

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

  const handleScrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Box
      component="section"
      sx={{
        minHeight: { xs: 'calc(100vh - 64px)', md: 'calc(100vh - 72px)' },
        display: 'flex',
        alignItems: 'center',
        py: { xs: 8, md: 12 },
        position: 'relative',
      }}
    >
      <Container maxWidth="md">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Greeting */}
          <motion.div variants={itemVariants}>
            <Typography
              variant="body1"
              sx={{
                color: 'primary.main',
                fontWeight: 500,
                mb: 2,
              }}
            >
              Hi, I'm
            </Typography>
          </motion.div>

          {/* Name */}
          <motion.div variants={itemVariants}>
            <Typography
              variant="h1"
              component="h1"
              sx={{
                mb: 1.5,
                fontWeight: 700,
              }}
            >
              {profile.name.split(' ').slice(0, -1).join(' ')}{' '}
              <Box component="span" sx={{ color: 'primary.main' }}>
                {profile.name.split(' ').slice(-1)}
              </Box>
            </Typography>
          </motion.div>

          {/* Role */}
          <motion.div variants={itemVariants}>
            <Typography
              variant="h4"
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

          {/* Summary - shorter version */}
          <motion.div variants={itemVariants}>
            <Typography
              variant="body1"
              sx={{
                color: 'text.secondary',
                maxWidth: 560,
                mb: 4,
                lineHeight: 1.75,
                fontSize: '1.1rem',
              }}
            >
              I build accessible, user-centered digital experiences. Currently focused on
              fintech platforms, IoT systems, and teaching the next generation of engineers at ALU.
            </Typography>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              alignItems={{ xs: 'flex-start', sm: 'center' }}
            >
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                onClick={handleScrollToProjects}
                sx={{
                  px: 3.5,
                  py: 1.25,
                }}
              >
                View My Work
              </Button>
              <Button
                variant="outlined"
                size="large"
                href={`mailto:${profile.contact.email}`}
                sx={{
                  px: 3.5,
                  py: 1.25,
                  borderColor: 'grey.300',
                  color: 'text.primary',
                  '&:hover': {
                    borderColor: 'primary.main',
                    bgcolor: 'transparent',
                  },
                }}
              >
                Get In Touch
              </Button>
            </Stack>
          </motion.div>

          {/* Social links */}
          <motion.div variants={itemVariants}>
            <Stack
              direction="row"
              spacing={2}
              sx={{ mt: 5 }}
            >
              <Link
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                sx={{
                  color: 'text.secondary',
                  '&:hover': {
                    color: 'primary.main',
                  },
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
                  '&:hover': {
                    color: 'primary.main',
                  },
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
                  '&:hover': {
                    color: 'primary.main',
                  },
                  transition: 'color 0.2s ease',
                }}
              >
                <GitHubIcon sx={{ fontSize: '1.5rem' }} />
              </Link>
            </Stack>
          </motion.div>

          {/* Location - subtle */}
          <motion.div variants={itemVariants}>
            <Typography
              variant="caption"
              sx={{
                color: 'text.hint',
                display: 'block',
                mt: 4,
              }}
            >
              {profile.location}
            </Typography>
          </motion.div>
        </motion.div>
      </Container>

      {/* Scroll indicator - simplified */}
      {!isMobile && (
        <Box
          component={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          sx={{
            position: 'absolute',
            bottom: 40,
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        >
          <Box
            component={motion.div}
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            sx={{
              width: 1,
              height: 40,
              bgcolor: 'grey.300',
            }}
          />
        </Box>
      )}
    </Box>
  );
}
