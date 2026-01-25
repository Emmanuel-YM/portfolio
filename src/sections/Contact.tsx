import { useState } from 'react';
import {
  Box,
  Typography,
  Stack,
  Button,
  TextField,
  Link,
  IconButton,
  Snackbar,
  Alert,
  CircularProgress,
} from '@mui/material';
import { motion } from 'framer-motion';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SendIcon from '@mui/icons-material/Send';
import GitHubIcon from '@mui/icons-material/GitHub';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import { Section } from '../components';
import { profile } from '../data/profile';

interface FormData {
  name: string;
  email: string;
  message: string;
}

const contactInfo = [
  {
    icon: <EmailIcon />,
    label: 'Email',
    value: profile.contact.email,
    href: `mailto:${profile.contact.email}`,
  },
  {
    icon: <LinkedInIcon />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/yaw-annor',
    href: profile.contact.linkedin,
  },
  {
    icon: <PhoneIcon />,
    label: 'Phone',
    value: profile.contact.phone,
    href: `tel:${profile.contact.phone}`,
  },
  {
    icon: <LocationOnIcon />,
    label: 'Location',
    value: 'Kigali, Rwanda',
    href: null,
  },
];

const socialLinks = [
  {
    icon: <LinkedInIcon />,
    href: profile.contact.linkedin,
    label: 'LinkedIn',
    hoverColor: '#0A66C2',
  },
  {
    icon: <GitHubIcon />,
    href: 'https://github.com/Emmanuel-YM',
    label: 'GitHub',
    hoverColor: '#333',
  },
  {
    icon: <EmailIcon />,
    href: `mailto:${profile.contact.email}`,
    label: 'Email',
    hoverColor: '#CE1126',
  },
];

// Web3Forms access key from environment variable
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

// Theme color - using gold from Ghana flag
const PRIMARY_COLOR = '#D4A843';
const PRIMARY_DARK = '#B8923A';

export function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          subject: `Portfolio Contact from ${formData.name}`,
          message: formData.message,
          from_name: 'Portfolio Contact Form',
        }),
      });

      const result = await response.json();

      if (result.success) {
        setIsSuccess(true);
        setFormData({ name: '', email: '', message: '' });
        setSnackbar({ open: true, message: 'Message sent successfully! I\'ll get back to you soon.', severity: 'success' });
        setTimeout(() => setIsSuccess(false), 3000);
      } else {
        throw new Error(result.message || 'Failed to send message');
      }
    } catch {
      setSnackbar({ open: true, message: 'Failed to send message. Please try again or email directly.', severity: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Section
      id="contact"
      title="Let's Connect"
      subtitle="Have an exciting project or opportunity? I'd love to hear from you."
      accentColor="green"
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1.4fr' },
          gap: { xs: 4, md: 6 },
          maxWidth: 1000,
          mx: 'auto',
        }}
      >
        {/* Left side - Contact info & social */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Box
            sx={{
              height: '100%',
              p: { xs: 3, md: 3.5 },
              borderRadius: 3,
              background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${PRIMARY_DARK} 100%)`,
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Background decorations */}
            <Box
              sx={{
                position: 'absolute',
                top: -40,
                right: -40,
                width: 150,
                height: 150,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.1)',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                bottom: -20,
                left: -20,
                width: 80,
                height: 80,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.08)',
              }}
            />

            {/* Header */}
            <Box sx={{ position: 'relative', zIndex: 1 }}>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    background: 'rgba(255,255,255,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 2,
                  }}
                >
                  <RocketLaunchIcon sx={{ fontSize: 26 }} />
                </Box>
              </motion.div>

              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  mb: 1,
                  fontSize: { xs: '1.3rem', md: '1.5rem' },
                }}
              >
                Let's Build Together
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  opacity: 0.9,
                  mb: 3,
                  lineHeight: 1.7,
                  fontSize: '0.95rem',
                }}
              >
                Full-stack apps, IoT systems, or AI solutions - I'm ready to bring your ideas to life.
              </Typography>

              {/* Contact items */}
              <Stack spacing={2} sx={{ mb: 3 }}>
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.08 }}
                  >
                    <Box
                      component={item.href ? Link : 'div'}
                      href={item.href || undefined}
                      target={item.href?.startsWith('http') ? '_blank' : undefined}
                      rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        textDecoration: 'none',
                        color: 'inherit',
                        py: 0.75,
                        px: 1,
                        mx: -1,
                        borderRadius: 1.5,
                        transition: 'all 0.3s ease',
                        cursor: item.href ? 'pointer' : 'default',
                        '&:hover': item.href ? {
                          background: 'rgba(255,255,255,0.15)',
                          transform: 'translateX(4px)',
                        } : {},
                      }}
                    >
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: 1.5,
                          bgcolor: 'rgba(255,255,255,0.2)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          '& svg': { fontSize: 20 },
                        }}
                      >
                        {item.icon}
                      </Box>
                      <Box>
                        <Typography
                          variant="caption"
                          sx={{ opacity: 0.8, display: 'block', lineHeight: 1.2, fontSize: '0.75rem' }}
                        >
                          {item.label}
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500, fontSize: '0.9rem' }}>
                          {item.value}
                        </Typography>
                      </Box>
                    </Box>
                  </motion.div>
                ))}
              </Stack>

              {/* Social links */}
              <Box sx={{ pt: 2.5, borderTop: '1px solid rgba(255,255,255,0.2)' }}>
                <Typography variant="body2" sx={{ opacity: 0.8, mb: 1.5, display: 'block', fontSize: '0.85rem' }}>
                  Connect on social
                </Typography>
                <Stack direction="row" spacing={1.5}>
                  {socialLinks.map((social, index) => (
                    <motion.div
                      key={social.label}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
                      whileHover={{ y: -3 }}
                    >
                      <IconButton
                        href={social.href}
                        target={social.href.startsWith('http') ? '_blank' : undefined}
                        rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        aria-label={social.label}
                        sx={{
                          width: 44,
                          height: 44,
                          bgcolor: 'rgba(255,255,255,0.2)',
                          color: 'white',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            bgcolor: 'white',
                            color: social.hoverColor,
                          },
                        }}
                      >
                        {social.icon}
                      </IconButton>
                    </motion.div>
                  ))}
                </Stack>
              </Box>
            </Box>
          </Box>
        </motion.div>

        {/* Right side - Contact form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              p: { xs: 3, md: 3.5 },
              borderRadius: 3,
              background: 'white',
              boxShadow: '0 4px 30px rgba(0,0,0,0.06)',
              border: '1px solid',
              borderColor: 'rgba(0,0,0,0.06)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Success overlay */}
            {isSuccess && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'rgba(255,255,255,0.95)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 10,
                }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <CheckCircleIcon sx={{ fontSize: 64, color: PRIMARY_COLOR, mb: 1.5 }} />
                </motion.div>
                <Typography variant="h6" sx={{ fontWeight: 600, color: PRIMARY_COLOR }}>
                  Message Sent!
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  I'll get back to you soon
                </Typography>
              </motion.div>
            )}

            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                mb: 0.5,
                color: PRIMARY_COLOR,
                fontSize: '1.35rem',
              }}
            >
              Send a Message
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3, fontSize: '0.9rem' }}>
              Fill out the form below and I'll respond within 24 hours
            </Typography>

            <Stack spacing={3}>
              {/* Name & Email row */}
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                  gap: 2,
                }}
              >
                <TextField
                  fullWidth
                  label="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      '&:hover fieldset': {
                        borderColor: PRIMARY_COLOR,
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: PRIMARY_COLOR,
                      },
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: PRIMARY_COLOR,
                    },
                  }}
                />
                <TextField
                  fullWidth
                  label="Your Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      '&:hover fieldset': {
                        borderColor: PRIMARY_COLOR,
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: PRIMARY_COLOR,
                      },
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: PRIMARY_COLOR,
                    },
                  }}
                />
              </Box>

              {/* Message */}
              <TextField
                fullWidth
                label="Your Message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                multiline
                rows={5}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    '&:hover fieldset': {
                      borderColor: PRIMARY_COLOR,
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: PRIMARY_COLOR,
                    },
                  },
                  '& .MuiInputLabel-root.Mui-focused': {
                    color: PRIMARY_COLOR,
                  },
                }}
              />

              {/* Submit button */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={isSubmitting}
                  endIcon={isSubmitting ? <CircularProgress size={18} color="inherit" /> : <SendIcon />}
                  sx={{
                    py: 1.5,
                    px: 4,
                    borderRadius: 2.5,
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${PRIMARY_DARK} 100%)`,
                    color: 'white',
                    boxShadow: `0 6px 20px ${PRIMARY_COLOR}40`,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      boxShadow: `0 8px 28px ${PRIMARY_COLOR}50`,
                    },
                    '&:disabled': {
                      background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${PRIMARY_DARK} 100%)`,
                      color: 'white',
                      opacity: 0.7,
                    },
                  }}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </motion.div>
            </Stack>
          </Box>
        </motion.div>
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          variant="filled"
          sx={{ borderRadius: 2 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Section>
  );
}
