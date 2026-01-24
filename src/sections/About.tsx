import { Box, Typography, Stack, Tooltip } from '@mui/material';
import { motion } from 'framer-motion';
import { Section } from '../components';

const skills = [
  'React/TypeScript/JavaScript',
  'Node.js',
  'Python',
  'FastAPI',
  'WebSockets',
  'MQTT',
  'Blockchain (Stellar/Hedera)',
  'IoT Systems',
];

export function About() {
  return (
    <Section
      id="about"
      title="About"
      background="subtle"
      accentColor="red"
    >
      {/* Main content - single column for better alignment */}
      <Box sx={{ maxWidth: 720 }}>
        <Typography
          variant="body1"
          sx={{
            color: 'text.secondary',
            mb: 3,
            lineHeight: 1.8,
            fontSize: '1.0625rem',
            textAlign: 'justify',
          }}
        >
          I'm a software engineer passionate about building innovative solutions that make a real difference.
          With expertise spanning full-stack development, IoT systems, and embedded technologies, I thrive on
          tackling complex challenges that require both technical depth and creative problem-solving.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: 'text.secondary',
            mb: 3,
            lineHeight: 1.8,
            fontSize: '1.0625rem',
            textAlign: 'justify',
          }}
        >
          Currently, I'm engineering fintech solutions at{' '}
          <Box component="span" sx={{ color: 'text.primary', fontWeight: 500 }}>
            hiveonline
          </Box>
          , building digital cooperative platforms that enable financial inclusion for underserved communities across Africa.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: 'text.secondary',
            mb: 5,
            lineHeight: 1.8,
            fontSize: '1.0625rem',
            textAlign: 'justify',
          }}
        >
          My work often sits at the intersection of technology and social impact—from digitizing savings groups
          in underserved communities to building AI-powered agricultural tools with the Rwanda Space Agency.
        </Typography>

        {/* Skills - two column grid */}
        <Box sx={{ mb: 5 }}>
          <Typography
            variant="overline"
            sx={{
              color: 'text.secondary',
              fontWeight: 600,
              display: 'block',
              mb: 2,
              letterSpacing: 1,
            }}
          >
            Technologies I work with
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
              gap: 0.5,
            }}
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    py: 0.5,
                    fontSize: '0.9375rem',
                    display: 'flex',
                    alignItems: 'center',
                    '&::before': {
                      content: '"▹"',
                      color: '#CE1126',
                      mr: 1.5,
                      fontSize: '0.875rem',
                    },
                  }}
                >
                  {skill}
                </Typography>
              </motion.div>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Stats row */}
      <Box sx={{ pt: 5, borderTop: '1px solid', borderColor: 'divider' }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={{ xs: 3, sm: 6, md: 8 }}
        >
          {[
            { value: '5+', label: 'Years Experience', tooltip: null },
            { value: '10+', label: 'Projects Delivered', tooltip: null },
            { value: '8', label: 'Countries Impacted', tooltip: 'India, USA, Ghana, Mozambique, Kenya, Lebanon, Rwanda, South Africa' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Tooltip
                title={stat.tooltip || ''}
                arrow
                disableHoverListener={!stat.tooltip}
                placement="top"
              >
                <Stack
                  direction="row"
                  alignItems="baseline"
                  spacing={1}
                  sx={stat.tooltip ? { cursor: 'help' } : {}}
                >
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      color: '#CE1126',
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {stat.label}
                  </Typography>
                </Stack>
              </Tooltip>
            </motion.div>
          ))}
        </Stack>
      </Box>
    </Section>
  );
}
