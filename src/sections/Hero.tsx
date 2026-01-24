import { useState } from 'react';
import { Box, Container, Typography, Stack, Link, useTheme, useMediaQuery, Button, Modal, IconButton, CircularProgress } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import CloseIcon from '@mui/icons-material/Close';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { profile } from '../data/profile';
import { GhanaMap, MapLegend } from '../components';

// Google Drive file IDs extracted from URLs
const VIDEO_ID = '1s7-6Mqedo3rXyauFVzfuRYq1A6owtTZw';
const CV_ID = '1dI1eNxe2lx06e8a1blNcVVzMbEvQF2Hf';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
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
  const [videoOpen, setVideoOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [videoLoading, setVideoLoading] = useState(true);
  const [cvLoading, setCvLoading] = useState(true);

  const handleVideoOpen = () => {
    setVideoLoading(true);
    setVideoOpen(true);
  };

  const handleCvOpen = () => {
    setCvLoading(true);
    setCvOpen(true);
  };

  return (
    <Box
      component="section"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        py: { xs: 8, md: 10 },
        position: 'relative',
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
            gap: { xs: 6, md: 10 },
            alignItems: 'center',
          }}
        >
          {/* Left side - Text content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Status indicator */}
            <motion.div variants={itemVariants}>
              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 4 }}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    bgcolor: '#22C55E',
                    boxShadow: '0 0 0 3px rgba(34, 197, 94, 0.2)',
                  }}
                />
                <Typography
                  sx={{
                    fontSize: '0.875rem',
                    color: 'text.secondary',
                    fontWeight: 500,
                  }}
                >
                  Available for opportunities
                </Typography>
              </Stack>
            </motion.div>

            {/* Name */}
            <motion.div variants={itemVariants}>
              <Typography
                variant="h1"
                component="h1"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: '2.5rem', sm: '3.25rem', md: '3.75rem', lg: '4.25rem' },
                  lineHeight: 1.1,
                  letterSpacing: '-0.03em',
                  mb: 2,
                }}
              >
                {profile.name}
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
                  fontSize: { xs: '1.25rem', md: '1.5rem' },
                  mb: 3,
                }}
              >
                Software Engineer & Educator
              </Typography>
            </motion.div>

            {/* Summary */}
            <motion.div variants={itemVariants}>
              <Typography
                sx={{
                  color: 'text.secondary',
                  maxWidth: 480,
                  mb: 4,
                  lineHeight: 1.7,
                  fontSize: '1.05rem',
                }}
              >
                Building fintech platforms and IoT systems while teaching the next generation of engineers. Based in {profile.location}.
              </Typography>
            </motion.div>

            {/* Quick Links - Video, CV, Contact */}
            <motion.div variants={itemVariants}>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1.5}
                sx={{ mb: 4 }}
              >
                {/* Watch Intro Video */}
                <Button
                  variant="contained"
                  startIcon={<PlayArrowIcon />}
                  onClick={handleVideoOpen}
                  sx={{
                    bgcolor: 'text.primary',
                    color: 'background.paper',
                    fontWeight: 600,
                    px: 3,
                    py: 1.25,
                    borderRadius: 2,
                    textTransform: 'none',
                    fontSize: '0.9rem',
                    '&:hover': {
                      bgcolor: 'text.primary',
                      opacity: 0.9,
                    },
                  }}
                >
                  Watch Intro
                </Button>

                {/* View CV */}
                <Button
                  variant="outlined"
                  startIcon={<DescriptionOutlinedIcon />}
                  onClick={handleCvOpen}
                  sx={{
                    borderColor: 'divider',
                    color: 'text.primary',
                    fontWeight: 600,
                    px: 3,
                    py: 1.25,
                    borderRadius: 2,
                    textTransform: 'none',
                    fontSize: '0.9rem',
                    '&:hover': {
                      borderColor: 'text.secondary',
                      bgcolor: 'transparent',
                    },
                  }}
                >
                  View CV
                </Button>

                {/* Contact */}
                <Button
                  variant="outlined"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  sx={{
                    borderColor: 'divider',
                    color: 'text.primary',
                    fontWeight: 600,
                    px: 3,
                    py: 1.25,
                    borderRadius: 2,
                    textTransform: 'none',
                    fontSize: '0.9rem',
                    '&:hover': {
                      borderColor: 'text.secondary',
                      bgcolor: 'transparent',
                    },
                  }}
                >
                  Get in Touch
                </Button>
              </Stack>
            </motion.div>

            {/* Social links */}
            <motion.div variants={itemVariants}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography
                  sx={{
                    fontSize: '0.8rem',
                    color: 'text.disabled',
                    mr: 1,
                  }}
                >
                  Connect
                </Typography>
                {[
                  { icon: <LinkedInIcon sx={{ fontSize: '1.2rem' }} />, href: profile.contact.linkedin, label: 'LinkedIn' },
                  { icon: <GitHubIcon sx={{ fontSize: '1.2rem' }} />, href: 'https://github.com/Emmanuel-YM', label: 'GitHub' },
                ].map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 36,
                      height: 36,
                      borderRadius: 1.5,
                      border: '1px solid',
                      borderColor: 'divider',
                      color: 'text.secondary',
                      transition: 'all 0.15s ease',
                      '&:hover': {
                        color: 'text.primary',
                        borderColor: 'text.secondary',
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    {social.icon}
                  </Link>
                ))}
              </Stack>
            </motion.div>

            {/* Mobile map hint */}
            <motion.div variants={itemVariants}>
              <Typography
                sx={{
                  color: 'text.disabled',
                  fontSize: '0.875rem',
                  display: { xs: 'block', lg: 'none' },
                  mt: 4,
                }}
              >
                ↓ Explore the interactive map below
              </Typography>
            </motion.div>
          </motion.div>

          {/* Right side - Ghana Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6, ease: 'easeOut' }}
          >
            <Box
              sx={{
                display: { xs: 'none', lg: 'block' },
                position: 'relative',
              }}
            >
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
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
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.4 }}
          sx={{
            position: 'absolute',
            bottom: 32,
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        >
          <Box
            component={motion.div}
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            sx={{
              width: 24,
              height: 40,
              borderRadius: 12,
              border: '2px solid',
              borderColor: 'divider',
              display: 'flex',
              justifyContent: 'center',
              pt: 1,
            }}
          >
            <Box
              sx={{
                width: 3,
                height: 8,
                borderRadius: 2,
                bgcolor: 'text.disabled',
              }}
            />
          </Box>
        </Box>
      )}

      {/* Video Modal */}
      <Modal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        closeAfterTransition
      >
        <AnimatePresence>
          {videoOpen && (
            <Box
              component={motion.div}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: { xs: '95%', sm: '90%', md: '80%' },
                maxWidth: 900,
                bgcolor: 'background.paper',
                borderRadius: 3,
                boxShadow: 24,
                overflow: 'hidden',
              }}
            >
              {/* Header */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  px: 3,
                  py: 2,
                  borderBottom: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Typography sx={{ fontWeight: 600 }}>Introduction Video</Typography>
                <Stack direction="row" spacing={1}>
                  <IconButton
                    size="small"
                    href={`https://drive.google.com/file/d/${VIDEO_ID}/view`}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ color: 'text.secondary' }}
                  >
                    <OpenInNewIcon fontSize="small" />
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={() => setVideoOpen(false)}
                    sx={{ color: 'text.secondary' }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Stack>
              </Box>

              {/* Video embed */}
              <Box
                sx={{
                  position: 'relative',
                  paddingTop: '56.25%', // 16:9 aspect ratio
                  bgcolor: '#000',
                }}
              >
                {/* Loading state */}
                {videoLoading && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: '#000',
                      zIndex: 1,
                    }}
                  >
                    <Box
                      component={motion.div}
                      animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      sx={{
                        width: 60,
                        height: 60,
                        borderRadius: '50%',
                        bgcolor: 'text.primary',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 2,
                      }}
                    >
                      <PlayArrowIcon sx={{ fontSize: 32, color: 'background.paper' }} />
                    </Box>
                    <Typography
                      component={motion.p}
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      sx={{ color: 'grey.400', fontSize: '0.875rem' }}
                    >
                      Loading video...
                    </Typography>
                  </Box>
                )}
                <iframe
                  src={`https://drive.google.com/file/d/${VIDEO_ID}/preview`}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    opacity: videoLoading ? 0 : 1,
                    transition: 'opacity 0.3s ease',
                  }}
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  title="Introduction Video"
                  onLoad={() => setVideoLoading(false)}
                />
              </Box>
            </Box>
          )}
        </AnimatePresence>
      </Modal>

      {/* CV Modal */}
      <Modal
        open={cvOpen}
        onClose={() => setCvOpen(false)}
        closeAfterTransition
      >
        <AnimatePresence>
          {cvOpen && (
            <Box
              component={motion.div}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: { xs: '95%', sm: '90%', md: '80%' },
                maxWidth: 900,
                height: { xs: '90vh', md: '85vh' },
                bgcolor: 'background.paper',
                borderRadius: 3,
                boxShadow: 24,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Header */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  px: 3,
                  py: 2,
                  borderBottom: '1px solid',
                  borderColor: 'divider',
                  flexShrink: 0,
                }}
              >
                <Typography sx={{ fontWeight: 600 }}>Curriculum Vitae</Typography>
                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    variant="outlined"
                    href={`https://docs.google.com/document/d/${CV_ID}/export?format=pdf`}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      textTransform: 'none',
                      fontSize: '0.8rem',
                      borderColor: 'divider',
                      color: 'text.primary',
                      '&:hover': {
                        borderColor: 'text.secondary',
                      },
                    }}
                  >
                    Download PDF
                  </Button>
                  <IconButton
                    size="small"
                    href={`https://docs.google.com/document/d/${CV_ID}/view`}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ color: 'text.secondary' }}
                  >
                    <OpenInNewIcon fontSize="small" />
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={() => setCvOpen(false)}
                    sx={{ color: 'text.secondary' }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Stack>
              </Box>

              {/* CV embed */}
              <Box
                sx={{
                  flex: 1,
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                {/* Loading state */}
                {cvLoading && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: 'background.paper',
                      zIndex: 1,
                    }}
                  >
                    <CircularProgress
                      size={48}
                      thickness={3}
                      sx={{ color: 'text.primary', mb: 2 }}
                    />
                    <Typography
                      component={motion.p}
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      sx={{ color: 'text.secondary', fontSize: '0.875rem' }}
                    >
                      Loading document...
                    </Typography>
                  </Box>
                )}
                <iframe
                  src={`https://docs.google.com/document/d/${CV_ID}/preview`}
                  style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    opacity: cvLoading ? 0 : 1,
                    transition: 'opacity 0.3s ease',
                  }}
                  title="CV Preview"
                  onLoad={() => setCvLoading(false)}
                />
              </Box>
            </Box>
          )}
        </AnimatePresence>
      </Modal>
    </Box>
  );
}
