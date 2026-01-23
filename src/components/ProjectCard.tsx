import {
  Box,
  Typography,
  Stack,
  Link,
} from '@mui/material';
import LaunchIcon from '@mui/icons-material/Launch';
import { motion } from 'framer-motion';
import { ProjectItem } from '../data/profile';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Box
        component="article"
        sx={{
          py: 2.5,
          borderBottom: '1px solid',
          borderColor: 'divider',
          transition: 'all 0.2s ease',
          '&:hover': {
            '& .project-title': {
              color: 'primary.main',
            },
          },
        }}
      >
        {/* Date and context */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
          sx={{ mb: 1 }}
        >
          <Typography
            variant="caption"
            sx={{
              color: 'text.hint',
              fontWeight: 500,
            }}
          >
            {project.dates}
          </Typography>
          {project.links.length > 0 && (
            <Link
              href={project.links[0].url}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                color: 'text.secondary',
                fontSize: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                '&:hover': {
                  color: 'primary.main',
                },
              }}
            >
              {project.links[0].label}
              <LaunchIcon sx={{ fontSize: '0.7rem' }} />
            </Link>
          )}
        </Stack>

        {/* Title */}
        <Typography
          variant="subtitle1"
          component="h3"
          className="project-title"
          sx={{
            fontWeight: 600,
            mb: 0.5,
            transition: 'color 0.2s ease',
            lineHeight: 1.3,
          }}
        >
          {project.name}
        </Typography>

        {/* Role */}
        <Typography
          variant="body2"
          sx={{
            color: 'text.secondary',
            mb: 1.5,
          }}
        >
          {project.role}
        </Typography>

        {/* First bullet as summary */}
        {project.bullets.length > 0 && (
          <Typography
            variant="body2"
            sx={{
              color: 'text.secondary',
              lineHeight: 1.6,
              mb: 1.5,
              fontSize: '0.875rem',
            }}
          >
            {project.bullets[0]}
          </Typography>
        )}

        {/* Tech stack */}
        <Stack direction="row" flexWrap="wrap" gap={1.5}>
          {project.tags.map((tag) => (
            <Typography
              key={tag}
              variant="caption"
              sx={{
                color: 'text.hint',
                fontWeight: 500,
                fontSize: '0.75rem',
              }}
            >
              {tag}
            </Typography>
          ))}
        </Stack>
      </Box>
    </motion.div>
  );
}
