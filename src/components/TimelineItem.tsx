import { Box, Typography, Chip, Stack, Link, useTheme, useMediaQuery } from '@mui/material';
import LaunchIcon from '@mui/icons-material/Launch';
import { motion } from 'framer-motion';
import { ExperienceItem } from '../data/profile';

interface TimelineItemProps {
  experience: ExperienceItem;
  index: number;
  isLast: boolean;
}

export function TimelineItem({ experience, index, isLast }: TimelineItemProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Box
        sx={{
          display: 'flex',
          position: 'relative',
          pb: isLast ? 0 : { xs: 4, md: 6 },
        }}
      >
        {/* Timeline line and dot */}
        {!isMobile && (
          <Box
            sx={{
              width: 200,
              flexShrink: 0,
              pr: 4,
              position: 'relative',
            }}
          >
            {/* Dot */}
            <Box
              sx={{
                position: 'absolute',
                right: -6,
                top: 6,
                width: 12,
                height: 12,
                borderRadius: '50%',
                bgcolor: 'primary.main',
                border: '3px solid',
                borderColor: 'background.default',
                boxShadow: '0 0 0 3px rgba(212, 168, 67, 0.2)',
                zIndex: 1,
              }}
            />
            {/* Line */}
            {!isLast && (
              <Box
                sx={{
                  position: 'absolute',
                  right: 0,
                  top: 18,
                  bottom: 0,
                  width: 2,
                  bgcolor: 'grey.200',
                }}
              />
            )}
            {/* Date */}
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                fontWeight: 500,
                textAlign: 'right',
                pt: 0.5,
              }}
            >
              {experience.dates}
            </Typography>
          </Box>
        )}

        {/* Mobile timeline indicator */}
        {isMobile && (
          <Box
            sx={{
              width: 24,
              flexShrink: 0,
              position: 'relative',
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                left: 0,
                top: 6,
                width: 10,
                height: 10,
                borderRadius: '50%',
                bgcolor: 'primary.main',
              }}
            />
            {!isLast && (
              <Box
                sx={{
                  position: 'absolute',
                  left: 4,
                  top: 20,
                  bottom: 0,
                  width: 2,
                  bgcolor: 'grey.200',
                }}
              />
            )}
          </Box>
        )}

        {/* Content */}
        <Box sx={{ flexGrow: 1, pl: isMobile ? 2 : 4 }}>
          {/* Mobile date */}
          {isMobile && (
            <Typography
              variant="caption"
              sx={{
                color: 'text.secondary',
                fontWeight: 500,
                display: 'block',
                mb: 1,
              }}
            >
              {experience.dates}
            </Typography>
          )}

          {/* Company and role */}
          <Stack direction="row" alignItems="center" flexWrap="wrap" gap={1} sx={{ mb: 0.5 }}>
            <Typography variant="h5" component="h3" sx={{ fontWeight: 600 }}>
              {experience.role}
            </Typography>
          </Stack>

          <Stack direction="row" alignItems="center" gap={1} sx={{ mb: 2 }}>
            {experience.website ? (
              <Link
                href={experience.website}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: 'accent.teal',
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                }}
              >
                {experience.company}
                <LaunchIcon sx={{ fontSize: '1rem' }} />
              </Link>
            ) : (
              <Typography variant="body1" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                {experience.company}
              </Typography>
            )}
            <Chip
              label={experience.location}
              size="small"
              sx={{
                bgcolor: 'grey.100',
                color: 'text.secondary',
                fontWeight: 500,
                fontSize: '0.75rem',
                height: 24,
              }}
            />
          </Stack>

          {/* Bullets */}
          <Box component="ul" sx={{ pl: 2.5, m: 0 }}>
            {experience.bullets.map((bullet, i) => (
              <Typography
                component="li"
                variant="body2"
                key={i}
                sx={{
                  color: 'text.secondary',
                  mb: 1,
                  lineHeight: 1.6,
                  '&::marker': {
                    color: 'primary.main',
                  },
                }}
              >
                {bullet}
              </Typography>
            ))}
          </Box>
        </Box>
      </Box>
    </motion.div>
  );
}
