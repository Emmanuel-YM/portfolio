import { Box, Typography, Stack, Link } from '@mui/material';
import { motion } from 'framer-motion';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import SchoolIcon from '@mui/icons-material/School';
import LaunchIcon from '@mui/icons-material/Launch';
import StarIcon from '@mui/icons-material/Star';
import { Section } from '../components';
import { profile } from '../data/profile';

// School data with logos and colors
const schoolData: Record<string, { logo: string; color: string; website: string; gradientEnd: string }> = {
  'Carnegie Mellon University': {
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/b/bb/Carnegie_Mellon_University_seal.svg/1200px-Carnegie_Mellon_University_seal.svg.png',
    color: '#C41230',
    gradientEnd: '#8B0A20',
    website: 'https://www.cmu.edu/',
  },
  'Ashesi University': {
    logo: 'https://i.pinimg.com/736x/0e/1a/a0/0e1aa0bb4648488189482ea16a0ce792.jpg',
    color: '#8B2332',
    gradientEnd: '#5C1720',
    website: 'https://www.ashesi.edu.gh/',
  },
};

export function Education() {
  return (
    <Section
      id="education"
      title="Education"
      subtitle="Foundation in electrical engineering and computer science"
      accentColor="cocoa"
    >
      {/* Timeline container */}
      <Box
        sx={{
          position: 'relative',
          maxWidth: 900,
          mx: 'auto',
        }}
      >
        {/* Central timeline line - visible on md and up */}
        <Box
          sx={{
            display: { xs: 'none', md: 'block' },
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: 3,
            background: 'linear-gradient(180deg, #C41230 0%, #FCD116 50%, #8B2332 100%)',
            borderRadius: 2,
            transform: 'translateX(-50%)',
          }}
        />

        {/* Education entries */}
        <Stack spacing={{ xs: 6, md: 0 }}>
          {profile.education.map((edu, index) => {
            const school = schoolData[edu.school] || {
              logo: '',
              color: '#FCD116',
              gradientEnd: '#D4A843',
              website: '',
            };
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={edu.school}
                initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', md: isLeft ? 'row' : 'row-reverse' },
                    alignItems: { xs: 'flex-start', md: 'center' },
                    gap: { xs: 0, md: 4 },
                    position: 'relative',
                    py: { xs: 0, md: 4 },
                  }}
                >
                  {/* Timeline node - visible on md and up */}
                  <Box
                    sx={{
                      display: { xs: 'none', md: 'flex' },
                      position: 'absolute',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      zIndex: 2,
                    }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: '50%',
                          background: `linear-gradient(135deg, ${school.color}, ${school.gradientEnd})`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: `0 0 0 4px white, 0 0 20px ${school.color}50`,
                          overflow: 'hidden',
                        }}
                      >
                        {school.logo ? (
                          <Box
                            component="img"
                            src={school.logo}
                            alt={`${edu.school} logo`}
                            sx={{
                              width: '75%',
                              height: '75%',
                              objectFit: 'contain',
                              borderRadius: '50%',
                            }}
                          />
                        ) : (
                          <SchoolIcon sx={{ fontSize: 28, color: 'white' }} />
                        )}
                      </Box>
                    </motion.div>
                  </Box>

                  {/* Content side */}
                  <Box
                    sx={{
                      flex: 1,
                      width: { xs: '100%', md: 'calc(50% - 48px)' },
                      textAlign: { xs: 'left', md: isLeft ? 'right' : 'left' },
                    }}
                  >
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Box
                        sx={{
                          position: 'relative',
                          p: { xs: 3, md: 4 },
                          borderRadius: 4,
                          background: 'white',
                          boxShadow: '0 4px 30px rgba(0,0,0,0.06)',
                          border: '1px solid',
                          borderColor: 'rgba(0,0,0,0.06)',
                          overflow: 'hidden',
                          transition: 'all 0.4s ease',
                          '&:hover': {
                            boxShadow: `0 20px 50px ${school.color}20`,
                            borderColor: `${school.color}30`,
                            '& .hover-gradient': {
                              opacity: 1,
                            },
                          },
                        }}
                      >
                        {/* Hover gradient overlay */}
                        <Box
                          className="hover-gradient"
                          sx={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: `linear-gradient(${isLeft ? '135deg' : '225deg'}, ${school.color}05, transparent 60%)`,
                            opacity: 0,
                            transition: 'opacity 0.4s ease',
                            pointerEvents: 'none',
                          }}
                        />

                        {/* Mobile logo */}
                        <Box
                          sx={{
                            display: { xs: 'flex', md: 'none' },
                            alignItems: 'center',
                            gap: 2,
                            mb: 2,
                          }}
                        >
                          <Box
                            sx={{
                              width: 48,
                              height: 48,
                              borderRadius: '50%',
                              background: `linear-gradient(135deg, ${school.color}, ${school.gradientEnd})`,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              overflow: 'hidden',
                              boxShadow: `0 4px 15px ${school.color}30`,
                            }}
                          >
                            {school.logo ? (
                              <Box
                                component="img"
                                src={school.logo}
                                alt={`${edu.school} logo`}
                                sx={{
                                  width: '75%',
                                  height: '75%',
                                  objectFit: 'contain',
                                  borderRadius: '50%',
                                }}
                              />
                            ) : (
                              <SchoolIcon sx={{ fontSize: 24, color: 'white' }} />
                            )}
                          </Box>
                          <Box
                            sx={{
                              height: 2,
                              flex: 1,
                              background: `linear-gradient(90deg, ${school.color}30, transparent)`,
                              borderRadius: 1,
                            }}
                          />
                        </Box>

                        {/* School name with link */}
                        <Link
                          href={school.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          underline="none"
                          sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 1,
                            color: school.color,
                            mb: 1,
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              gap: 1.5,
                            },
                          }}
                        >
                          <Typography
                            variant="h5"
                            sx={{
                              fontWeight: 700,
                              fontSize: { xs: '1.25rem', md: '1.4rem' },
                              position: 'relative',
                            }}
                          >
                            {edu.school}
                          </Typography>
                          <LaunchIcon sx={{ fontSize: '1rem', opacity: 0.7 }} />
                        </Link>

                        {/* Degree */}
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 500,
                            color: 'text.primary',
                            fontSize: { xs: '1rem', md: '1.1rem' },
                            mb: 2,
                          }}
                        >
                          {edu.degree}
                        </Typography>

                        {/* Meta info */}
                        <Stack
                          direction={{ xs: 'column', sm: 'row' }}
                          spacing={{ xs: 1, sm: 3 }}
                          sx={{
                            mb: 2.5,
                            justifyContent: { xs: 'flex-start', md: isLeft ? 'flex-end' : 'flex-start' },
                          }}
                        >
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <CalendarTodayIcon sx={{ fontSize: 16, color: school.color, opacity: 0.8 }} />
                            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                              {edu.dates}
                            </Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <LocationOnIcon sx={{ fontSize: 16, color: school.color, opacity: 0.8 }} />
                            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                              {edu.location}
                            </Typography>
                          </Box>
                        </Stack>

                        {/* GPA highlight */}
                        {edu.details.length > 0 && (
                          <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + index * 0.1 }}
                          >
                            <Box
                              sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 1.5,
                                px: 2.5,
                                py: 1.5,
                                borderRadius: 3,
                                background: `linear-gradient(135deg, ${school.color}10, ${school.color}20)`,
                                border: '1px solid',
                                borderColor: `${school.color}25`,
                              }}
                            >
                              <StarIcon sx={{ fontSize: 22, color: school.color }} />
                              {edu.details.map((detail, i) => (
                                <Typography
                                  key={i}
                                  variant="body1"
                                  sx={{
                                    fontWeight: 700,
                                    color: school.color,
                                    fontSize: '1.1rem',
                                    letterSpacing: 0.5,
                                  }}
                                >
                                  {detail}
                                </Typography>
                              ))}
                            </Box>
                          </motion.div>
                        )}

                        {/* Decorative corner accent */}
                        <Box
                          sx={{
                            position: 'absolute',
                            [isLeft ? 'right' : 'left']: -1,
                            top: '50%',
                            transform: 'translateY(-50%)',
                            width: 4,
                            height: 60,
                            background: `linear-gradient(180deg, transparent, ${school.color}, transparent)`,
                            borderRadius: 2,
                            display: { xs: 'none', md: 'block' },
                          }}
                        />
                      </Box>
                    </motion.div>
                  </Box>

                  {/* Empty side for layout */}
                  <Box
                    sx={{
                      flex: 1,
                      display: { xs: 'none', md: 'block' },
                      width: 'calc(50% - 48px)',
                    }}
                  />
                </Box>
              </motion.div>
            );
          })}
        </Stack>

        {/* Timeline end cap */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, type: 'spring', stiffness: 200 }}
        >
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              position: 'absolute',
              left: '50%',
              bottom: -20,
              transform: 'translateX(-50%)',
              width: 16,
              height: 16,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #FCD116, #D4A843)',
              boxShadow: '0 0 0 4px white, 0 4px 15px rgba(252, 209, 22, 0.4)',
            }}
          />
        </motion.div>
      </Box>

      {/* Bottom flourish */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <Box
          sx={{
            mt: 8,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Box
            sx={{
              height: 2,
              width: 60,
              background: 'linear-gradient(90deg, transparent, #C41230)',
              borderRadius: 1,
            }}
          />
          <SchoolIcon sx={{ fontSize: 24, color: '#FCD116' }} />
          <Box
            sx={{
              height: 2,
              width: 60,
              background: 'linear-gradient(90deg, #8B2332, transparent)',
              borderRadius: 1,
            }}
          />
        </Box>
      </motion.div>
    </Section>
  );
}
