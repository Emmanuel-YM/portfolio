import { Box, Typography, Link } from '@mui/material';
import { motion } from 'framer-motion';
import { Section } from '../components';
import { profile } from '../data/profile';
import { useRef, useState } from 'react';

// Documentation URLs for all skills
const skillDocs: Record<string, string> = {
  // Core
  'React': 'https://react.dev/',
  'TypeScript': 'https://www.typescriptlang.org/',
  'JavaScript': 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  'Node.js': 'https://nodejs.org/',
  'Express': 'https://expressjs.com/',
  'Python': 'https://www.python.org/',
  'FastAPI': 'https://fastapi.tiangolo.com/',
  'Redux': 'https://redux.js.org/',
  'REST APIs': 'https://restfulapi.net/',
  'MongoDB': 'https://www.mongodb.com/',
  'PostgreSQL': 'https://www.postgresql.org/',
  'Offline-first/PWA': 'https://web.dev/progressive-web-apps/',
  'Microservices': 'https://microservices.io/',
  // Real-time & IoT
  'WebSockets': 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API',
  'MQTT': 'https://mqtt.org/',
  'Raspberry Pi': 'https://www.raspberrypi.org/',
  'Embedded Systems': 'https://www.embedded.com/',
  'Arduino': 'https://www.arduino.cc/',
  'Sensor Integration': 'https://www.zipitwireless.com/blog/what-are-iot-sensors-types-uses-and-examples',
  'Edge Computing': 'https://www.redhat.com/en/topics/edge-computing/what-is-edge-computing',
  'Data Pipelines': 'https://www.ibm.com/topics/data-pipeline',
  // Quality
  'Cypress': 'https://www.cypress.io/',
  'Jest': 'https://jestjs.io/',
  'Testing Strategies': 'https://martinfowler.com/articles/practical-test-pyramid.html',
  'Secure-by-design thinking': 'https://owasp.org/www-project-secure-coding-practices-quick-reference-guide/',
  'CI/CD': 'https://www.redhat.com/en/topics/devops/what-is-ci-cd',
  'GitHub Actions': 'https://docs.github.com/en/actions',
  'Agile/Scrum': 'https://www.scrum.org/',
  'Code Review': 'https://google.github.io/eng-practices/review/',
  'Documentation': 'https://www.writethedocs.org/',
  // Other
  'Java': 'https://www.java.com/',
  'C/C++': 'https://en.cppreference.com/',
  'Drupal': 'https://www.drupal.org/',
  'Git': 'https://git-scm.com/',
  'Docker': 'https://www.docker.com/',
  'Linux': 'https://www.linux.org/',
  'ArcGIS': 'https://www.esri.com/en-us/arcgis/about-arcgis/overview',
  'Servant Leadership': 'https://www.greenleaf.org/what-is-servant-leadership/',
  'Team Collaboration': 'https://slack.com/blog/collaboration/10-tips-for-successful-team-collaboration',
  'Cross-functional Communication': 'https://quantive.com/resources/articles/cross-functional-collaboration',
};

const categories = [
  {
    id: 'core',
    title: 'Core',
    skills: profile.skills.core,
    color: '#D4A843',
    gridArea: 'core',
  },
  {
    id: 'iot',
    title: 'Real-time & IoT',
    skills: profile.skills.realtime_iot,
    color: '#006B3F',
    gridArea: 'iot',
  },
  {
    id: 'quality',
    title: 'Quality',
    skills: profile.skills.quality,
    color: '#CE1126',
    gridArea: 'quality',
  },
  {
    id: 'other',
    title: 'Other',
    skills: profile.skills.other,
    color: '#64748B',
    gridArea: 'other',
  },
];

// Individual skill pill with hover interactions
function SkillPill({ skill, color, index, categoryIndex }: {
  skill: string;
  color: string;
  index: number;
  categoryIndex: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const docUrl = skillDocs[skill];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.5,
        delay: categoryIndex * 0.15 + index * 0.05,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.97 }}
      style={{ cursor: docUrl ? 'pointer' : 'default' }}
    >
      <Link
        href={docUrl}
        target="_blank"
        rel="noopener noreferrer"
        underline="none"
        sx={{
          display: 'block',
          position: 'relative',
          px: 2.25,
          py: 0.875,
          borderRadius: '100px',
          background: isHovered
            ? `linear-gradient(135deg, ${color} 0%, ${color}cc 100%)`
            : `${color}0a`,
          border: '1px solid',
          borderColor: isHovered ? color : `${color}30`,
          color: isHovered ? '#fff' : color,
          fontSize: '0.85rem',
          fontWeight: 500,
          whiteSpace: 'nowrap',
          transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: isHovered
            ? `0 12px 28px -8px ${color}50, 0 0 0 1px ${color}20`
            : '0 2px 8px rgba(0,0,0,0.04)',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: '-100%',
            width: '200%',
            height: '100%',
            background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)`,
            transform: 'skewX(-20deg)',
            transition: 'left 0.6s ease',
          },
        }}
      >
        {/* Shimmer on hover */}
        {isHovered && (
          <Box
            component={motion.div}
            initial={{ left: '-100%' }}
            animate={{ left: '100%' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            sx={{
              position: 'absolute',
              top: 0,
              width: '60%',
              height: '100%',
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
              transform: 'skewX(-20deg)',
              pointerEvents: 'none',
            }}
          />
        )}
        <span style={{ position: 'relative', zIndex: 1 }}>{skill}</span>
      </Link>
    </motion.div>
  );
}

// Category card component
function CategoryCard({ category, index }: {
  category: typeof categories[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      style={{ height: '100%' }}
    >
      <Box
        sx={{
          height: '100%',
          p: { xs: 2, md: 2.5 },
          borderRadius: 3,
          background: 'rgba(255,255,255,0.6)',
          backdropFilter: 'blur(20px)',
          border: '1px solid',
          borderColor: `${category.color}15`,
          position: 'relative',
          overflow: 'hidden',
          transition: 'all 0.4s ease',
          '&:hover': {
            borderColor: `${category.color}30`,
            boxShadow: `0 20px 40px -20px ${category.color}20`,
            '& .category-indicator': {
              transform: 'scaleX(1)',
            },
          },
        }}
      >

        {/* Category header */}
        <Box sx={{ mb: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.5,
              }}
            >
              <Box
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: category.color,
                  boxShadow: `0 0 10px ${category.color}60`,
                }}
              />
            </motion.div>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 600,
                color: category.color,
                letterSpacing: 0.5,
                fontSize: '0.75rem',
              }}
            >
              {category.title}
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: 'text.disabled',
                fontSize: '0.65rem',
                ml: 'auto',
              }}
            >
              {category.skills.length}
            </Typography>
          </Box>
        </Box>

        {/* Skills grid */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 1,
            alignItems: 'flex-start',
          }}
        >
          {category.skills.map((skill, skillIndex) => (
            <SkillPill
              key={skill}
              skill={skill}
              color={category.color}
              index={skillIndex}
              categoryIndex={index}
            />
          ))}
        </Box>
      </Box>
    </motion.div>
  );
}

export function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <Section
      id="skills"
      title="Skills"
      subtitle="Technologies and tools I use to bring ideas to life"
      accentColor="black"
    >
      {/* Desktop grid layout */}
      <Box
        ref={containerRef}
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
          gridTemplateRows: { md: 'auto auto' },
          gap: 2,
          mt: 1,
        }}
      >
        {categories.map((category, index) => (
          <CategoryCard
            key={category.id}
            category={category}
            index={index}
          />
        ))}
      </Box>

      {/* Summary stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <Box
          sx={{
            mt: 3,
            pt: 2,
            borderTop: '1px solid',
            borderColor: 'divider',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: { xs: 2, md: 4 },
            flexWrap: 'wrap',
          }}
        >
          <Box sx={{ textAlign: 'center' }}>
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, type: 'spring', stiffness: 200 }}
            >
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #D4A843, #006B3F)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  lineHeight: 1,
                }}
              >
                {profile.skills.core.length +
                  profile.skills.realtime_iot.length +
                  profile.skills.quality.length +
                  profile.skills.other.length}
              </Typography>
            </motion.div>
            <Typography
              variant="caption"
              sx={{ color: 'text.secondary', fontWeight: 500, mt: 0.5, display: 'block' }}
            >
              Total Technologies
            </Typography>
          </Box>

          <Box
            sx={{
              width: 1,
              height: 30,
              bgcolor: 'divider',
              display: { xs: 'none', md: 'block' },
            }}
          />

          <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', justifyContent: 'center' }}>
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9 + i * 0.1 }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box
                    sx={{
                      width: 20,
                      height: 3,
                      borderRadius: 1,
                      background: `linear-gradient(90deg, ${cat.color}, ${cat.color}50)`,
                    }}
                  />
                  <Typography
                    variant="caption"
                    sx={{ color: 'text.secondary', fontWeight: 500 }}
                  >
                    {cat.title}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: cat.color, fontWeight: 700 }}
                  >
                    {cat.skills.length}
                  </Typography>
                </Box>
              </motion.div>
            ))}
          </Box>
        </Box>
      </motion.div>
    </Section>
  );
}
