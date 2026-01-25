import { Box, Typography, Chip, Stack, Link, useTheme, useMediaQuery } from '@mui/material';
import LaunchIcon from '@mui/icons-material/Launch';
import { motion } from 'framer-motion';
import { ExperienceItem, ExperienceProjectLink } from '../data/profile';

interface TimelineItemProps {
  experience: ExperienceItem;
  index: number;
  isLast: boolean;
}

// Helper component for rendering project links
function ProjectLinks({ projectLinks }: { projectLinks: ExperienceProjectLink[] }) {
  if (!projectLinks || projectLinks.length === 0) return null;

  return (
    <Box sx={{ mt: 2 }}>
      <Typography
        variant="caption"
        sx={{
          color: 'text.secondary',
          fontWeight: 600,
          display: 'block',
          mb: 1,
          textTransform: 'uppercase',
          letterSpacing: 0.5,
        }}
      >
        Project Links
      </Typography>
      <Stack direction="row" flexWrap="wrap" gap={1}>
        {projectLinks.map((project) => (
          <Chip
            key={project.company}
            label={project.company}
            component="a"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            clickable
            size="small"
            icon={<LaunchIcon sx={{ fontSize: '0.875rem !important' }} />}
            sx={{
              bgcolor: 'grey.100',
              color: 'text.secondary',
              fontWeight: 500,
              fontSize: '0.75rem',
              '&:hover': {
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                '& .MuiChip-icon': {
                  color: 'primary.contrastText',
                },
              },
              '& .MuiChip-icon': {
                color: 'text.secondary',
              },
            }}
          />
        ))}
      </Stack>
    </Box>
  );
}

export function TimelineItem({ experience, index, isLast }: TimelineItemProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const hasSubRoles = experience.subRoles && experience.subRoles.length > 0;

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
              width: 16,
              flexShrink: 0,
              position: 'relative',
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                left: 0,
                top: 6,
                width: 8,
                height: 8,
                borderRadius: '50%',
                bgcolor: 'primary.main',
              }}
            />
            {!isLast && (
              <Box
                sx={{
                  position: 'absolute',
                  left: 3,
                  top: 18,
                  bottom: 0,
                  width: 2,
                  bgcolor: 'grey.200',
                }}
              />
            )}
          </Box>
        )}

        {/* Content */}
        <Box sx={{ flexGrow: 1, pl: isMobile ? 1.5 : 4 }}>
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

          {/* Multi-role company entry */}
          {hasSubRoles ? (
            <>
              {/* Company header */}
              <Box sx={{ mb: 2 }}>
                <Stack direction="row" alignItems="center" gap={1}>
                  {experience.website ? (
                    <Link
                      href={experience.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        color: 'text.primary',
                        fontWeight: 600,
                        fontSize: '1.125rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.5,
                        textDecoration: 'none',
                        '&:hover': {
                          color: 'accent.teal',
                        },
                      }}
                    >
                      {experience.company}
                      <LaunchIcon sx={{ fontSize: '0.875rem' }} />
                    </Link>
                  ) : (
                    <Typography variant="h6" component="h3" sx={{ fontWeight: 600 }}>
                      {experience.company}
                    </Typography>
                  )}
                </Stack>
                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    mt: 0.5,
                  }}
                >
                  {experience.dates} · {experience.location}
                </Typography>
              </Box>

              {/* Sub-roles list */}
              <Box sx={{ position: 'relative' }}>
                {experience.subRoles!.map((subRole, subIndex) => (
                  <Box
                    key={subIndex}
                    sx={{
                      position: 'relative',
                      pb: subIndex < experience.subRoles!.length - 1 ? 3 : 0,
                    }}
                  >
                    {/* Role separator dot - aligns with main timeline */}
                    {subIndex > 0 && (
                      <Box
                        sx={{
                          position: 'absolute',
                          left: isMobile ? -14 : -35,
                          top: 6,
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          bgcolor: 'grey.300',
                          zIndex: 1,
                        }}
                      />
                    )}

                    {/* Role content */}
                    <Box>
                      <Typography
                        variant="body1"
                        sx={{
                          fontWeight: 600,
                          color: 'text.primary',
                          lineHeight: 1.4,
                        }}
                      >
                        {subRole.role}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'text.secondary',
                          mt: 0.25,
                          mb: 1.5,
                        }}
                      >
                        {subRole.dates}
                      </Typography>

                      {/* Role bullets */}
                      {subRole.bullets.length > 0 && (
                        <Box component="ul" sx={{ pl: 2, m: 0, mb: 1.5 }}>
                          {subRole.bullets.map((bullet, i) => (
                            <Typography
                              component="li"
                              variant="body2"
                              key={i}
                              sx={{
                                color: 'text.secondary',
                                mb: 0.75,
                                lineHeight: 1.6,
                                textAlign: 'justify',
                                '&::marker': {
                                  color: 'primary.main',
                                },
                              }}
                            >
                              {bullet}
                            </Typography>
                          ))}
                        </Box>
                      )}

                      {/* Role project links */}
                      {subRole.projectLinks && <ProjectLinks projectLinks={subRole.projectLinks} />}
                    </Box>
                  </Box>
                ))}
              </Box>
            </>
          ) : (
            <>
              {/* Single role - original layout */}
              <Stack direction="row" alignItems="center" flexWrap="wrap" gap={1} sx={{ mb: 0.5 }}>
                <Typography variant="h5" component="h3" sx={{ fontWeight: 600 }}>
                  {experience.role}
                </Typography>
              </Stack>

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                gap={1}
                sx={{ mb: 2 }}
              >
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
                      textAlign: 'justify',
                      '&::marker': {
                        color: 'primary.main',
                      },
                    }}
                  >
                    {bullet}
                  </Typography>
                ))}
              </Box>

              {/* Project Links */}
              {experience.projectLinks && <ProjectLinks projectLinks={experience.projectLinks} />}
            </>
          )}
        </Box>
      </Box>
    </motion.div>
  );
}
