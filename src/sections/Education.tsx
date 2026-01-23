import { Box, Typography, Grid, Paper, Stack, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import SchoolIcon from '@mui/icons-material/School';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { Section } from '../components';
import { profile } from '../data/profile';

export function Education() {
  return (
    <Section
      id="education"
      title="Education"
      subtitle="Foundation in electrical engineering and computer science"
      background="subtle"
      accentColor="gold"
    >
      <Grid container spacing={4}>
        {profile.education.map((edu, index) => (
          <Grid size={{ xs: 12, md: 6 }} key={edu.school}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  height: '100%',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    borderColor: '#FCD116',
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)',
                  },
                }}
              >
                {/* Accent */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    bgcolor: '#FCD116',
                  }}
                />

                {/* Icon */}
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 2,
                    bgcolor: 'grey.100',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 3,
                  }}
                >
                  <SchoolIcon sx={{ fontSize: 28, color: '#FCD116' }} />
                </Box>

                {/* School name */}
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
                  {edu.school}
                </Typography>

                {/* Degree */}
                <Typography
                  variant="subtitle1"
                  sx={{ color: 'text.secondary', fontWeight: 500, mb: 2 }}
                >
                  {edu.degree}
                </Typography>

                {/* Meta info */}
                <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: 2 }}>
                  <Chip
                    label={edu.dates}
                    size="small"
                    sx={{
                      bgcolor: '#FCD116',
                      color: 'primary.contrastText',
                      fontWeight: 500,
                    }}
                  />
                  <Chip
                    icon={<LocationOnIcon sx={{ fontSize: '1rem !important' }} />}
                    label={edu.location}
                    size="small"
                    sx={{
                      bgcolor: 'grey.100',
                      color: 'text.secondary',
                      fontWeight: 500,
                      '& .MuiChip-icon': {
                        color: 'text.secondary',
                      },
                    }}
                  />
                </Stack>

                {/* Details */}
                {edu.details.length > 0 && (
                  <Box sx={{ mt: 2 }}>
                    {edu.details.map((detail, i) => (
                      <Typography
                        key={i}
                        variant="body2"
                        sx={{
                          color: 'text.secondary',
                          fontWeight: 600,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                        }}
                      >
                        <Box
                          component="span"
                          sx={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            bgcolor: '#FCD116',
                          }}
                        />
                        {detail}
                      </Typography>
                    ))}
                  </Box>
                )}
              </Paper>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}
