import { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Stack,
  Button,
  TextField,
  Link,
  IconButton,
  Snackbar,
  Alert,
} from '@mui/material';
import { motion } from 'framer-motion';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SendIcon from '@mui/icons-material/Send';
import GitHubIcon from '@mui/icons-material/GitHub';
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

export function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to a backend/email service
    // For now, we'll open the user's email client with pre-filled content
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
    setSnackbar({ open: true, message: 'Opening your email client...', severity: 'success' });
  };

  return (
    <Section
      id="contact"
      title="Get in Touch"
      subtitle="Have a project in mind or want to collaborate? I'd love to hear from you."
      accentColor="green"
    >
      <Grid container spacing={6}>
        {/* Contact info */}
        <Grid size={{ xs: 12, md: 5 }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Stack spacing={3}>
              {contactInfo.map((item) => (
                <Box
                  key={item.label}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 2,
                      bgcolor: 'grey.100',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#006B3F',
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </Box>
                  <Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 0.25 }}>
                      {item.label}
                    </Typography>
                    {item.href ? (
                      <Link
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        sx={{
                          color: 'text.primary',
                          fontWeight: 500,
                          '&:hover': {
                            color: '#006B3F',
                          },
                        }}
                      >
                        {item.value}
                      </Link>
                    ) : (
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {item.value}
                      </Typography>
                    )}
                  </Box>
                </Box>
              ))}
            </Stack>

            {/* Social links */}
            <Box sx={{ mt: 4, pt: 4, borderTop: '1px solid', borderColor: 'divider' }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Connect with me
              </Typography>
              <Stack direction="row" spacing={1}>
                <IconButton
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  sx={{
                    bgcolor: 'grey.100',
                    '&:hover': {
                      bgcolor: '#006B3F',
                      color: 'primary.contrastText',
                    },
                  }}
                >
                  <LinkedInIcon />
                </IconButton>
                <IconButton
                  href={`mailto:${profile.contact.email}`}
                  aria-label="Email"
                  sx={{
                    bgcolor: 'grey.100',
                    '&:hover': {
                      bgcolor: '#006B3F',
                      color: 'primary.contrastText',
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
                    bgcolor: 'grey.100',
                    '&:hover': {
                      bgcolor: '#006B3F',
                      color: 'primary.contrastText',
                    },
                  }}
                >
                  <GitHubIcon />
                </IconButton>
              </Stack>
            </Box>
          </motion.div>
        </Grid>

        {/* Contact form */}
        <Grid size={{ xs: 12, md: 7 }}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Paper
              elevation={0}
              component="form"
              onSubmit={handleSubmit}
              sx={{
                p: 4,
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 3,
              }}
            >
              <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
                Send a Message
              </Typography>
              <Stack spacing={3}>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Your Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      variant="outlined"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Your Email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      variant="outlined"
                    />
                  </Grid>
                </Grid>
                <TextField
                  fullWidth
                  label="Message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  multiline
                  rows={5}
                  variant="outlined"
                />
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  endIcon={<SendIcon />}
                  sx={{ alignSelf: 'flex-start', px: 4 }}
                >
                  Send Message
                </Button>
              </Stack>
            </Paper>
          </motion.div>
        </Grid>
      </Grid>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Section>
  );
}
