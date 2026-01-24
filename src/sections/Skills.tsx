import { Box, Typography, Grid, Paper, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import { Section, SkillChip } from '../components';
import { profile } from '../data/profile';

const skillCategories = [
  {
    title: 'Core Technologies',
    description: 'Primary tools for building web applications',
    skills: profile.skills.core,
    variant: 'primary' as const,
  },
  {
    title: 'Real-time & IoT',
    description: 'Building connected systems',
    skills: profile.skills.realtime_iot,
    variant: 'secondary' as const,
  },
  {
    title: 'Quality & Security',
    description: 'Ensuring reliable, secure code',
    skills: profile.skills.quality,
    variant: 'secondary' as const,
  },
  {
    title: 'Other Technologies',
    description: 'Additional tools in my toolkit',
    skills: profile.skills.other,
    variant: 'secondary' as const,
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      subtitle="Technologies and tools I use to bring ideas to life"
      accentColor="red"
    >
      <Grid container spacing={4}>
        {skillCategories.map((category, categoryIndex) => (
          <Grid size={{ xs: 12, md: 6 }} key={category.title}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  height: '100%',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  bgcolor: category.variant === 'primary' ? 'background.paper' : 'background.subtle',
                }}
              >
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h5" sx={{ fontWeight: 600, mb: 0.5 }}>
                    {category.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'justify' }}>
                    {category.description}
                  </Typography>
                </Box>
                <Stack direction="row" flexWrap="wrap" gap={1.5}>
                  {category.skills.map((skill, index) => (
                    <SkillChip
                      key={skill}
                      skill={skill}
                      index={index}
                      variant={category.variant}
                    />
                  ))}
                </Stack>
              </Paper>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}
