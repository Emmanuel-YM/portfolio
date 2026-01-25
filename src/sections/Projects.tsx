import { Box, Typography, Stack, Link } from '@mui/material';
import LaunchIcon from '@mui/icons-material/Launch';
import { motion } from 'framer-motion';
import { Section } from '../components';
import { profile, featuredProducts } from '../data/profile';

export function Projects() {
  return (
    <Section
      id="projects"
      title="Projects & Research"
      subtitle="From fintech platforms to IoT systems and applied AI research"
      background="subtle"
      accentColor="blue"
    >
      {/* Featured Work - Simple list format */}
      <Box sx={{ mb: 6 }}>
        <Typography
          variant="overline"
          sx={{
            color: '#1E90FF',
            fontWeight: 600,
            display: 'block',
            mb: 3,
            letterSpacing: 1,
          }}
        >
          Featured Work
        </Typography>

        <Stack spacing={4}>
          {featuredProducts.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Box sx={{ maxWidth: 600 }}>
                {/* Timeline date badge */}
                <Typography
                  variant="caption"
                  sx={{
                    color: '#1E90FF',
                    fontWeight: 600,
                    display: 'inline-block',
                    mb: 0.75,
                    px: 1.5,
                    py: 0.5,
                    bgcolor: 'rgba(30, 144, 255, 0.08)',
                    borderRadius: 1,
                    fontSize: '0.7rem',
                    letterSpacing: 0.5,
                  }}
                >
                  {project.dates}
                </Typography>
                {/* Role with company links */}
                <Typography
                  variant="caption"
                  sx={{ color: 'text.hint', display: 'block', mb: 0.5 }}
                >
                  {project.role?.split('@')[0]}
                  {project.role?.includes('@') && ' @ '}
                  {project.links && project.links.length > 0 ? (
                    project.links.map((link, i) => (
                      <span key={link.label}>
                        <Link
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{
                            color: 'text.hint',
                            textDecoration: 'none',
                            '&:hover': {
                              color: '#1E90FF',
                            },
                          }}
                        >
                          {link.label}
                        </Link>
                        {i < project.links.length - 1 && ' & '}
                      </span>
                    ))
                  ) : (
                    project.role?.split('@')[1]
                  )}
                </Typography>
                <Typography
                  variant="h6"
                  component="h3"
                  sx={{
                    fontWeight: 600,
                    mb: 1,
                    '&:hover': { color: '#1E90FF' },
                    transition: 'color 0.2s',
                  }}
                >
                  {project.demoUrl ? (
                    <Link
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        color: 'inherit',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 0.75,
                      }}
                    >
                      {project.name}
                      <LaunchIcon sx={{ fontSize: '1rem', opacity: 0.6 }} />
                    </Link>
                  ) : (
                    project.name
                  )}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 1.5, textAlign: 'justify' }}
                >
                  {project.description}
                </Typography>
                <Stack direction="row" flexWrap="wrap" gap={1.5}>
                  {project.tags.map((tag) => (
                    <Typography
                      key={tag}
                      variant="caption"
                      sx={{ color: '#1E90FF', fontWeight: 500 }}
                    >
                      {tag}
                    </Typography>
                  ))}
                </Stack>
              </Box>
            </motion.div>
          ))}
        </Stack>
      </Box>

      {/* Divider */}
      <Box sx={{ borderTop: '1px solid', borderColor: 'divider', my: 6 }} />

      {/* Other Projects - Simple list */}
      <Box>
        <Typography
          variant="overline"
          sx={{
            color: 'text.secondary',
            fontWeight: 600,
            display: 'block',
            mb: 3,
            letterSpacing: 1,
          }}
        >
          Other Projects
        </Typography>

        <Stack spacing={3}>
          {profile.projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Box sx={{ maxWidth: 600 }}>
                {/* Timeline date badge */}
                <Typography
                  variant="caption"
                  sx={{
                    color: 'text.secondary',
                    fontWeight: 600,
                    display: 'inline-block',
                    mb: 0.75,
                    px: 1.5,
                    py: 0.5,
                    bgcolor: 'grey.100',
                    borderRadius: 1,
                    fontSize: '0.7rem',
                    letterSpacing: 0.5,
                  }}
                >
                  {project.dates}
                </Typography>
                <Typography
                  variant="subtitle1"
                  component="h3"
                  sx={{
                    fontWeight: 600,
                    mb: 0.5,
                    '&:hover': { color: '#1E90FF' },
                    transition: 'color 0.2s',
                  }}
                >
                  {project.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                  {project.role}
                </Typography>
                <Stack direction="row" flexWrap="wrap" gap={1.5}>
                  {project.tags.map((tag) => (
                    <Typography
                      key={tag}
                      variant="caption"
                      sx={{ color: 'text.hint', fontWeight: 500 }}
                    >
                      {tag}
                    </Typography>
                  ))}
                </Stack>
              </Box>
            </motion.div>
          ))}
        </Stack>
      </Box>
    </Section>
  );
}
