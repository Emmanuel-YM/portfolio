import {
  Box,
  Typography,
  Stack,
  Link,
} from '@mui/material';
import LaunchIcon from '@mui/icons-material/Launch';
import { motion } from 'framer-motion';
import { ProjectItem } from '../data/profile';

interface FeaturedCardProps {
  project: ProjectItem;
  index: number;
}

export function FeaturedCard({ project, index }: FeaturedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ height: '100%' }}
    >
      <Box
        component="article"
        sx={{
          p: { xs: 2.5, md: 3 },
          borderRadius: 2,
          bgcolor: 'background.paper',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          transition: 'all 0.2s ease',
          '&:hover': {
            bgcolor: 'grey.50',
            '& .project-title': {
              color: 'primary.main',
            },
          },
        }}
      >
        {/* Role/Context */}
        <Typography
          variant="caption"
          sx={{
            color: 'text.secondary',
            fontWeight: 500,
            letterSpacing: 0.5,
            display: 'block',
            mb: 1,
          }}
        >
          {project.role}
        </Typography>

        {/* Title with link */}
        <Typography
          variant="h6"
          component="h3"
          className="project-title"
          sx={{
            fontWeight: 600,
            mb: 1.5,
            transition: 'color 0.2s ease',
            lineHeight: 1.3,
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
                '&:hover': {
                  color: 'primary.main',
                },
              }}
            >
              {project.name}
              <LaunchIcon sx={{ fontSize: '1rem', opacity: 0.7 }} />
            </Link>
          ) : (
            project.name
          )}
        </Typography>

        {/* Description */}
        {project.description && (
          <Typography
            variant="body2"
            sx={{
              color: 'text.secondary',
              lineHeight: 1.7,
              mb: 2,
              flexGrow: 1,
            }}
          >
            {project.description}
          </Typography>
        )}

        {/* Tech stack */}
        <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mt: 'auto' }}>
          {project.tags.map((tag) => (
            <Typography
              key={tag}
              variant="caption"
              sx={{
                color: 'primary.main',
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
