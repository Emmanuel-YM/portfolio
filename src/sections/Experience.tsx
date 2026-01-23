import { Box } from '@mui/material';
import { Section, TimelineItem } from '../components';
import { profile } from '../data/profile';

export function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      subtitle="Building products and leading teams across fintech, education, and social impact"
      accentColor="gold"
    >
      <Box sx={{ maxWidth: 900 }}>
        {profile.experience.map((exp, index) => (
          <TimelineItem
            key={`${exp.company}-${exp.dates}`}
            experience={exp}
            index={index}
            isLast={index === profile.experience.length - 1}
          />
        ))}
      </Box>
    </Section>
  );
}
